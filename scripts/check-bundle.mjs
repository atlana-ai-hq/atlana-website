// Fails if the 3D scene chunks (those containing three.js) exceed the gzipped budget,
// or if three.js leaks into a chunk the home page loads up front. Run after `next build`.
import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join } from "node:path";
import { gzipSync } from "node:zlib";

const BUDGET = 250 * 1024;
const dir = ".next/static/chunks";
const files = [];
(function walk(d) {
  for (const n of readdirSync(d)) {
    const p = join(d, n);
    if (statSync(p).isDirectory()) walk(p);
    else if (n.endsWith(".js")) files.push(p);
  }
})(dir);

let total = 0;
const scene = [];
for (const f of files) {
  const src = readFileSync(f);
  if (!src.includes("WebGLRenderer")) continue;
  const gz = gzipSync(src, { level: 9 }).length;
  total += gz;
  scene.push(f);
  console.log(`scene chunk ${f}: ${(gz / 1024).toFixed(1)} KB gzipped`);
}
if (!scene.length) {
  console.error("check-bundle: no chunk contains three.js (WebGLRenderer); did the build run?");
  process.exit(1);
}

// three must not be in the scripts referenced by the prerendered home page.
const home = ".next/server/app/index.html";
let leaked = [];
if (existsSync(home)) {
  const html = readFileSync(home, "utf8");
  leaked = scene.filter((f) => html.includes(f.slice(dir.length + 1).split("/").pop()));
}

console.log(`scene total: ${(total / 1024).toFixed(1)} KB gzipped (budget ${BUDGET / 1024} KB)`);
if (leaked.length) {
  console.error(`check-bundle: three.js is in the initial home page JS: ${leaked.join(", ")}`);
  process.exit(1);
}
if (total > BUDGET) {
  console.error("check-bundle: scene over budget");
  process.exit(1);
}
