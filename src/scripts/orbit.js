const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const { sin, cos, hypot, PI } = Math;

// Sweep a circular cross-section along a trefoil. Each sample stores its
// position and outward normal in model space, computed only once.
function trefoil() {
  const rings = 300, sides = 48;
  const points = new Float32Array(rings * sides * 6);
  let i = 0;
  const cosines = new Float32Array(sides), sines = new Float32Array(sides);
  for (let s = 0; s < sides; s++) {
    const a = 2 * PI * s / sides;
    cosines[s] = cos(a);
    sines[s] = sin(a);
  }
  for (let r = 0; r < rings; r++) {
    const t = 2 * PI * r / rings;
    const x = sin(t) + 2 * sin(2*t), y = cos(t) - 2 * cos(2*t), z = -sin(3*t);
    const dx = cos(t) + 4 * cos(2*t), dy = -sin(t) + 4 * sin(2*t), dz = -3 * cos(3*t);
    const xy = hypot(dx, dy), length = hypot(xy, dz);
    // Two perpendicular unit vectors in the plane normal to the tangent.
    const ux = dy / xy, uy = -dx / xy;
    const vx = -dz * uy / length, vy = dz * ux / length, vz = -xy / length;
    for (let s = 0; s < sides; s++) {
      const nx = ux * cosines[s] + vx * sines[s];
      const ny = uy * cosines[s] + vy * sines[s];
      const nz = vz * sines[s];
      points[i++] = x + .66 * nx;
      points[i++] = y + .66 * ny;
      points[i++] = z + .66 * nz;
      points[i++] = nx;
      points[i++] = ny;
      points[i++] = nz;
    }
  }
  return points;
}

/** @param {CanvasRenderingContext2D} ctx */
function renderer(ctx) {
  const size = ctx.canvas.width;
  const model = trefoil();
  const projected = new Float32Array(model.length / 6 * 4);
  const frame = ctx.createImageData(size, size);
  const pixels = frame.data;
  // One depth cell per dot spacing hides the far strands between dots.
  const stride = Math.ceil(size / 8);
  const depth = new Float32Array(stride * stride);

  /** @param {number} time */
  return function render(time) {
    const yaw = time * .26, pitch = .42 + .38 * sin(time * .32);
    const cy = cos(yaw), sy = sin(yaw), cx = cos(pitch), sx = sin(pitch);
    let minX = size, minY = size, maxX = 0, maxY = 0;
    depth.fill(-Infinity);
    pixels.fill(0);
    let count = 0;
    for (let i = 0; i < model.length; i += 6) {
      const x = model[i], y = model[i+1], z = model[i+2];
      const nx = model[i+3], ny = model[i+4], nz = model[i+5];
      const tiltedZ = y * sx + z * cx;
      const viewZ = tiltedZ * cy - x * sy;
      const normalZ = (ny * sx + nz * cx) * cy - nx * sy;
      if (normalZ <= 0) continue;
      const scale = size * 1.68 / (14 - viewZ);
      const px = size / 2 + (x * cy + tiltedZ * sy) * scale;
      const py = size / 2 + (y * cx - z * sx) * scale;
      minX = Math.min(minX, px);
      maxX = Math.max(maxX, px);
      minY = Math.min(minY, py);
      maxY = Math.max(maxY, py);
      const cell = (py >> 3) * stride + (px >> 3);
      depth[cell] = Math.max(depth[cell], viewZ);
      projected[count++] = px;
      projected[count++] = py;
      projected[count++] = viewZ;
      projected[count++] = .22 + .62 * normalZ - .24 * (ny * cx - nz * sx) + .09 * viewZ;
    }

    // Perspective shifts the silhouette of the asymmetric knot. Center its
    // visible bounds after projection, without moving the rotation axis.
    const offsetX = (size - 1 - minX - maxX) / 2;
    const offsetY = (size - 1 - minY - maxY) / 2;
    for (let i = 0; i < count; i += 4) {
      const z = projected[i+2];
      const cell = (projected[i+1] >> 3) * stride + (projected[i] >> 3);
      if (depth[cell] - z > .35) continue;
      const x = projected[i] + offsetX, y = projected[i+1] + offsetY;
      const light = Math.max(.12, Math.min(1, projected[i+3]));
      const radius = 1.75 + .13 * z;
      const left = Math.ceil(x - radius), right = x + radius;
      // Soft dot edges keep subpixel movement smooth on high-density screens.
      for (let py = Math.ceil(y - radius); py <= y + radius; py++) {
        const span = radius * radius - (py - y) ** 2;
        for (let px = left; px <= right; px++) {
          const coverage = span - (px - x) ** 2;
          if (coverage <= 0) continue;
          const offset = (py * size + px) * 4;
          pixels[offset] = 255;
          pixels[offset+1] = 49;
          pixels[offset+2] = 78;
          pixels[offset+3] = Math.max(pixels[offset+3], 255 * light * Math.min(1, coverage / 2));
        }
      }
    }
    ctx.putImageData(frame, 0, 0);
  };
}

/** @param {HTMLCanvasElement} canvas */
function animate(canvas) {
  /** @type {ReturnType<typeof renderer> | undefined} */
  let render;
  const interval = 1000 / 60;
  let request = 0, previous = 0, nextFrame = 0, elapsed = 0, visible = false;

  /** @param {number} now */
  function tick(now) {
    if (!render) return;
    if (now >= nextFrame - 1) {
      elapsed += Math.min(now - previous, 100) / 1000;
      previous = now;
      nextFrame = Math.max(nextFrame + interval, now);
      render(elapsed);
    }
    request = requestAnimationFrame(tick);
  }

  function update() {
    cancelAnimationFrame(request);
    canvas.hidden = reduced.matches;
    if (reduced.matches || !visible || document.hidden) return;
    if (!render) {
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        canvas.classList.add('static');
        return;
      }
      render = renderer(ctx);
    }
    previous = nextFrame = performance.now();
    request = requestAnimationFrame(tick);
  }

  reduced.addEventListener('change', update);
  document.addEventListener('visibilitychange', update);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    update();
  }).observe(canvas);
}

const canvas = document.querySelector('.orbit canvas');
if (canvas instanceof HTMLCanvasElement) animate(canvas);
