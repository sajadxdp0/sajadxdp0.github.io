const canvas = document.querySelector('.orbit canvas');
const pause = document.querySelector('.orbit input');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const { sin, cos, hypot, PI } = Math;

// Sweep a circular cross-section along a trefoil. Each sample stores its
// position and outward normal in model space, computed only once.
function trefoil() {
  const rings = 300, sides = 48;
  const points = new Float32Array(rings * sides * 6);
  let i = 0;
  for (let r = 0; r < rings; r++) {
    const t = 2 * PI * r / rings;
    const x = sin(t) + 2 * sin(2*t), y = cos(t) - 2 * cos(2*t), z = -sin(3*t);
    const dx = cos(t) + 4 * cos(2*t), dy = -sin(t) + 4 * sin(2*t), dz = -3 * cos(3*t);
    const xy = hypot(dx, dy), length = hypot(xy, dz);
    // Two perpendicular unit vectors in the plane normal to the tangent.
    const ux = dy / xy, uy = -dx / xy;
    const vx = -dz * uy / length, vy = dz * ux / length, vz = -xy / length;
    for (let s = 0; s < sides; s++) {
      const a = 2 * PI * s / sides;
      const nx = ux * cos(a) + vx * sin(a);
      const ny = uy * cos(a) + vy * sin(a);
      const nz = vz * sin(a);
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

function renderer(ctx) {
  const size = canvas.width;
  const model = trefoil();
  const projected = new Float32Array(model.length / 6 * 4);
  const frame = ctx.createImageData(size, size);
  const pixels = frame.data;
  // One depth cell per dot spacing hides the far strands between dots.
  const stride = Math.ceil(size / 8);
  const depth = new Float32Array(stride * stride);

  return function render(time) {
    const yaw = time * .32, pitch = .42 + .45 * sin(time * .43);
    const cy = cos(yaw), sy = sin(yaw), cx = cos(pitch), sx = sin(pitch);
    const centerY = size * (.515 + .026 * sin(time * .8));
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
      const py = centerY + (y * cx - z * sx) * scale;
      const cell = (py >> 3) * stride + (px >> 3);
      depth[cell] = Math.max(depth[cell], viewZ);
      projected[count++] = px;
      projected[count++] = py;
      projected[count++] = viewZ;
      projected[count++] = .22 + .62 * normalZ - .24 * (ny * cx - nz * sx) + .09 * viewZ;
    }

    for (let i = 0; i < count; i += 4) {
      const x = projected[i], y = projected[i+1], z = projected[i+2];
      if (depth[(y >> 3) * stride + (x >> 3)] - z > .35) continue;
      const light = Math.max(.12, Math.min(1, projected[i+3]));
      const radius = 1.75 + .13 * z;
      // Soft dot edges keep subpixel movement smooth on high-density screens.
      for (let py = Math.floor(y)-2; py <= y+2; py++) {
        for (let px = Math.floor(x)-2; px <= x+2; px++) {
          const coverage = radius * radius - (px-x)**2 - (py-y)**2;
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
    canvas.hidden = false;
  };
}

let render, request, previous, elapsed = 0, visible = false;
function tick(now) {
  const dt = now - previous;
  if (dt >= 1000 / 30 - 1) {
    elapsed += Math.min(dt, 100) / 1000;
    previous = now;
    render(elapsed);
  }
  request = requestAnimationFrame(tick);
}

function update() {
  cancelAnimationFrame(request);
  if (reduced.matches) canvas.hidden = true;
  if (reduced.matches || pause.checked || !visible || document.hidden) return;
  if (!render) {
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    render = renderer(ctx);
  }
  previous = performance.now();
  request = requestAnimationFrame(tick);
}

pause.addEventListener('change', update);
reduced.addEventListener('change', update);
document.addEventListener('visibilitychange', update);
new IntersectionObserver(([entry]) => {
  visible = entry.isIntersecting;
  update();
}).observe(canvas.parentElement);
