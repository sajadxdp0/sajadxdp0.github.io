import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";

import config from "../astro.config.mjs";

const root = resolve("dist");
const publicRoot = resolve("public");
const expectedOrigin = new URL(config.site).origin;
const failures = [];
const themeScript = readFileSync("src/scripts/theme.js", "utf8").trim();

function walk(directory) {
  if (!existsSync(directory)) return [];

  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name);
    return entry.isDirectory() ? walk(path) : [path];
  });
}

function localPathFromUrl(value, base = "/") {
  const url = new URL(value, new URL(base, expectedOrigin));
  if (url.origin !== expectedOrigin) return null;
  const path = decodeURIComponent(url.pathname);
  return join(root, path, path.endsWith("/") ? "index.html" : "");
}

function idsIn(html) {
  return [...html.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1]);
}

const files = walk(root);
const htmlFiles = files.filter((file) => file.endsWith(".html"));
const htmlByPath = new Map(htmlFiles.map((file) => [file, readFileSync(file, "utf8")]));
const idsByPath = new Map();
for (const [file, html] of htmlByPath) idsByPath.set(file, idsIn(html));
const indexablePaths = new Set();

for (const [file, html] of htmlByPath) {
  const relative = file.slice(root.length + 1);
  const ids = idsByPath.get(file);
  const duplicateIds = [...new Set(ids.filter((id, index) => ids.indexOf(id) !== index))];
  const h1Count = (html.match(/<h1\b/g) || []).length;
  const mainCount = (html.match(/<main\b/g) || []).length;
  const title = html.match(/<title>(.*?)<\/title>/)?.[1]?.trim();
  const description = html.match(/<meta name="description" content="([^"]*)"/)?.[1]?.trim();
  const canonical = html.match(/<link rel="canonical" href="([^"]*)"/)?.[1];
  const ogUrl = html.match(/<meta property="og:url" content="([^"]*)"/)?.[1];
  const twitterCard = html.match(/<meta name="twitter:card" content="([^"]*)"/)?.[1];
  const noindex = /<meta name="robots" content="[^"]*noindex/i.test(html);
  let canonicalUrl;
  try {
    canonicalUrl = canonical ? new URL(canonical) : null;
  } catch {
    canonicalUrl = null;
  }

  if (h1Count !== 1) failures.push(`${relative}: expected one h1, found ${h1Count}`);
  if (mainCount !== 1) failures.push(`${relative}: expected one main, found ${mainCount}`);
  if (!title) failures.push(`${relative}: missing title`);
  if (!description) failures.push(`${relative}: missing meta description`);
  if (!canonicalUrl || canonicalUrl.origin !== expectedOrigin) failures.push(`${relative}: invalid canonical URL`);
  if (ogUrl !== canonical) failures.push(`${relative}: og:url must match canonical`);
  if (twitterCard !== "summary_large_image") failures.push(`${relative}: missing Twitter card metadata`);
  if (duplicateIds.length) failures.push(`${relative}: duplicate IDs: ${duplicateIds.join(", ")}`);
  const theme = html.match(/<script>([\s\S]*?)<\/script>/);
  if (theme?.[1].trim() !== themeScript) failures.push(`${relative}: missing or altered theme script`);
  const scripts = html.replace(theme?.[0] ?? "", "").match(/<script\b[^>]*>/gi) ?? [];
  if (scripts.length) {
    failures.push(`${relative}: unexpected client-side script`);
  }
  if (!/<html lang="en">/.test(html)) failures.push(`${relative}: missing document language`);

  const expectedPath = relative === "index.html" ? "/" : `/${relative}`;
  if (canonicalUrl && canonicalUrl.pathname !== expectedPath) {
    failures.push(`${relative}: canonical path does not match the built file`);
  }
  if (!noindex && canonicalUrl) indexablePaths.add(canonicalUrl.pathname);

  const refs = new Set([...html.matchAll(/\s(?:href|src)="([^"]+)"/g)].map((match) => match[1]));
  for (const [, srcset] of html.matchAll(/\ssrcset="([^"]+)"/g)) {
    for (const candidate of srcset.split(",")) refs.add(candidate.trim().split(/\s+/)[0]);
  }
  for (const [, image] of html.matchAll(/<meta (?:property="og:image"|name="twitter:image") content="([^"]+)"/g)) {
    refs.add(image);
  }

  for (const [, css] of html.matchAll(/<style\b[^>]*>(.*?)<\/style>/gs)) {
    checkCssAssets(css, relative);
  }
  for (const ref of refs) {
    const targetPath = localPathFromUrl(ref, expectedPath);
    if (!targetPath) continue;
    if (!existsSync(targetPath)) {
      failures.push(`${relative}: missing local target ${ref}`);
      continue;
    }

    const hash = decodeURIComponent(new URL(ref, expectedOrigin).hash.slice(1));
    if (hash && idsByPath.has(targetPath) && !idsByPath.get(targetPath).includes(hash)) {
      failures.push(`${relative}: missing fragment #${hash} in ${ref}`);
    }
  }
}

for (const file of files.filter((path) => path.endsWith(".css"))) {
  checkCssAssets(readFileSync(file, "utf8"), file.slice(root.length + 1));
}

function checkCssAssets(css, relative) {
  for (const [, ref] of css.matchAll(/url\(["']?([^"')]+)["']?\)/g)) {
    const targetPath = localPathFromUrl(ref, `/${relative}`);
    if (targetPath && !existsSync(targetPath)) failures.push(`${relative}: missing CSS asset ${ref}`);
  }
}

const sitemapPath = join(root, "sitemap.xml");
if (!existsSync(sitemapPath)) {
  failures.push("sitemap.xml is missing");
} else {
  const sitemap = readFileSync(sitemapPath, "utf8");
  const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]);
  const paths = new Set();

  for (const value of urls) {
    const url = new URL(value);
    if (url.origin !== expectedOrigin) failures.push(`sitemap: unexpected origin ${value}`);
    paths.add(url.pathname);
    const targetPath = localPathFromUrl(value);
    if (!targetPath || !existsSync(targetPath)) failures.push(`sitemap: missing built page ${value}`);
  }

  for (const path of indexablePaths) {
    if (!paths.has(path)) failures.push(`sitemap: missing indexable page ${path}`);
  }
  for (const path of paths) {
    if (!indexablePaths.has(path)) failures.push(`sitemap: unexpected or no-index page ${path}`);
  }
}

const robots = readFileSync(join(root, "robots.txt"), "utf8");
if (!robots.includes(`Sitemap: ${expectedOrigin}/sitemap.xml`)) {
  failures.push("robots.txt does not reference the expected sitemap");
}

for (const publicFile of walk(publicRoot)) {
  const relative = publicFile.slice(publicRoot.length + 1);
  if (!existsSync(join(root, relative))) failures.push(`public asset was not copied to dist: ${relative}`);
}

if (failures.length) {
  console.error(`Site validation failed with ${failures.length} issue(s):`);
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}

console.log(`Site validation passed: ${htmlFiles.length} pages, local links, metadata, sitemap, CSS assets, and public files are consistent.`);
