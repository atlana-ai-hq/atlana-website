// Checks internal links in the built pages: every href="/path#id" must point
// at a built page, and the #id must exist on it. Run after `next build`.
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const root = ".next/server/app";
const pages = new Map(); // "/path" -> html

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (name.endsWith(".html")) {
      let route = "/" + relative(root, p).replace(/\.html$/, "").replace(/(^|\/)index$/, "");
      if (route.startsWith("/_")) continue;
      pages.set(route.replace(/\/$/, "") || "/", readFileSync(p, "utf8"));
    }
  }
}
walk(root);

const ids = (html) => new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
const files = new Set(["/robots.txt", "/sitemap.xml", "/icon.svg", "/apple-icon.png"]);
let bad = 0;
for (const [route, html] of pages) {
  for (const [, href] of html.matchAll(/href="([^"]+)"/g)) {
    if (/^(https?:|mailto:|\/_next\/|\/brand\/)/.test(href)) continue;
    const [path, hash] = href.split("?")[0].split("#");
    const target = path === "" ? route : path.replace(/\/$/, "") || "/";
    if (!pages.has(target) && !files.has(target)) {
      console.error(`${route}: broken link ${href}`);
      bad++;
    } else if (hash && pages.has(target) && !ids(pages.get(target)).has(hash)) {
      console.error(`${route}: missing anchor ${href}`);
      bad++;
    }
  }
}
console.log(`${pages.size} pages checked, ${bad} problem(s)`);
process.exit(bad ? 1 : 0);
