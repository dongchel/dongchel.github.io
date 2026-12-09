// scripts/build.js — assembles the deployable site in _site/.
//
//   node scripts/build.js
//
// No dependencies. It:
//   1. copies only the files the pages actually use (no old CVs, no unused images);
//   2. writes the news / publication lists from assets/js/data.js straight into the
//      HTML, so they are visible without JavaScript and to search engines;
//   3. writes sitemap.xml with each page's last-changed date from git;
//   4. fails if a page links to a local file that didn't get copied.
// The GitHub Actions workflow (.github/workflows/deploy.yml) runs this on every push.

const fs = require("fs");
const path = require("path");
const vm = require("vm");
const { execSync } = require("child_process");

const ROOT = path.resolve(__dirname, "..");
const OUT = path.join(ROOT, "_site");
const SITE_URL = "https://dongchel.github.io";
const PAGES = ["index.html", "research.html", "publications.html", "404.html"];
const SITEMAP_PAGES = ["index.html", "research.html", "publications.html"];

const rel = (p) => path.join(ROOT, p);
function copy(file) {
  const dest = path.join(OUT, file);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.copyFileSync(rel(file), dest);
}

// ---- load data.js and render.js the same way the browser does ----
const dataSrc = fs.readFileSync(rel("assets/js/data.js"), "utf8");
const data = vm.runInNewContext(dataSrc + "\n;({ NEWS, PUBLICATIONS });");
const Render = require(rel("assets/js/render.js"));

// ---- 1. copy files ----
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT);
fs.writeFileSync(path.join(OUT, ".nojekyll"), "");
["robots.txt", "assets/css/site.css", "assets/js/data.js", "assets/js/render.js", "assets/js/site.js"].forEach(copy);
fs.readdirSync(rel("assets/fonts")).forEach((f) => copy(`assets/fonts/${f}`));
fs.readdirSync(rel("assets/img/research")).forEach((f) => copy(`assets/img/research/${f}`));
data.PUBLICATIONS.forEach((p) => copy(p.preview));

// local files referenced from the pages (images, icons, the CV PDF, …)
const localRef = /(?:href|src|content)="(?:https:\/\/dongchel\.github\.io)?\/?((?:assets)\/[^"?#]+)/g;

// ---- 2. pages, with data.js content written in ----
const fillRe = /(<(\w+)\b[^>]*\bdata-render="([^"]+)"[^>]*)>([\s\S]*?)(<\/\2>)/g;
for (const page of PAGES) {
  let html = fs.readFileSync(rel(page), "utf8");
  html = html.replace(fillRe, (all, open, tag, key, _inner, close) => {
    const out = Render.forKey(key, data);
    if (out === null) throw new Error(`${page}: unknown data-render="${key}"`);
    return `${open} data-prerendered>${out}${close}`;
  });
  fs.writeFileSync(path.join(OUT, page), html);
  for (const m of html.matchAll(localRef)) {
    if (!fs.existsSync(path.join(OUT, m[1]))) {
      if (!fs.existsSync(rel(m[1]))) throw new Error(`${page} links to missing file ${m[1]}`);
      copy(m[1]);
    }
  }
}

// ---- 3. sitemap ----
function lastChanged(file) {
  try {
    return execSync(`git log -1 --format=%cs -- "${file}" assets/js/data.js`, { cwd: ROOT }).toString().trim();
  } catch (e) {
    return "";
  }
}
const urls = SITEMAP_PAGES.map((p) => {
  const loc = p === "index.html" ? `${SITE_URL}/` : `${SITE_URL}/${p}`;
  const mod = lastChanged(p);
  return `  <url><loc>${loc}</loc>${mod ? `<lastmod>${mod}</lastmod>` : ""}</url>`;
});
fs.writeFileSync(
  path.join(OUT, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`
);

// ---- summary ----
let n = 0, bytes = 0;
(function walk(d) {
  for (const f of fs.readdirSync(d)) {
    const p = path.join(d, f);
    if (fs.statSync(p).isDirectory()) walk(p); else { n++; bytes += fs.statSync(p).size; }
  }
})(OUT);
console.log(`_site: ${n} files, ${(bytes / 1024 / 1024).toFixed(2)} MB`);
