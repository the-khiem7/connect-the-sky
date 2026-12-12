// Builds ONE self-contained HTML file of the whole deck: dist/cloudmastery-deck.html
// Why: the presenter page loads the player, the slideshow runtime and the composition from separate files, and the
// composition loads CSS, scripts, fonts, icons and images by relative path. A single file has to carry all of them,
// so the composition is inlined (assets as data URIs) and handed to the player through its `srcdoc` attribute.
// Usage: node scripts/build-single.mjs   (runs build-pages.mjs first so the player files match the installed hyperframes)
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const site = path.join(root, "_site");
const deckDir = path.join(root, "slide");
const outFile = path.join(root, "dist", "cloudmastery-deck.html");

const built = spawnSync(process.execPath, [path.join(root, "scripts", "build-pages.mjs")], { stdio: "inherit" });
if (built.status !== 0) throw new Error("build-pages.mjs failed");

const MIME = { ".svg": "image/svg+xml", ".webp": "image/webp", ".png": "image/png", ".jpg": "image/jpeg", ".woff2": "font/woff2", ".woff": "font/woff" };
const dataUri = (file) => {
  const mime = MIME[path.extname(file).toLowerCase()];
  if (!mime) throw new Error(`no mime type for ${file}`);
  return `data:${mime};base64,${fs.readFileSync(file).toString("base64")}`;
};
const safeScript = (s) => s.replace(/<\/script/gi, "<\\/script");

// CSS: every url(...) is resolved against the stylesheet's own folder.
const inlineCss = (cssFile) =>
  fs.readFileSync(cssFile, "utf8").replace(/\/\*[\s\S]*?\*\//g, "").replace(/url\(\s*(["']?)([^)"']+)\1\s*\)/g, (m, _q, u) => {
    if (/^(data:|#|https?:)/.test(u)) return m;
    return `url("${dataUri(path.resolve(path.dirname(cssFile), u))}")`;
  });

let comp = fs.readFileSync(path.join(deckDir, "index.html"), "utf8");
comp = comp.replace(/<link rel="stylesheet" href="([^"]+)">/g, (_m, h) => `<style>${inlineCss(path.join(deckDir, h))}</style>`);
comp = comp.replace(/<script src="([^"]+)"><\/script>/g, (_m, s) => `<script>${safeScript(fs.readFileSync(path.join(deckDir, s), "utf8"))}</script>`);
// Icons: href/src="assets/...svg" with an optional ?query used only to make img tags unique.
comp = comp.replace(/(href|src)="(assets\/[^"?]+)(\?[^"]*)?"/g, (_m, attr, p) => `${attr}="${dataUri(path.join(deckDir, p))}"`);
comp = comp.replace(/url\((["']?)(assets\/[^)"']+)\1\)/g, (_m, _q, p) => `url("${dataUri(path.join(deckDir, p))}")`);
const left = comp.match(/(?:href|src)="assets\/|url\(["']?assets\//);
if (left) throw new Error(`relative asset left in composition near ${JSON.stringify(comp.slice(left.index, left.index + 60))}`);

let page = fs.readFileSync(path.join(site, "index.html"), "utf8");
const loader = /\.then\(function\(\)\{\["hf\/player\.js","hf\/slideshow\.js"\]\.forEach\(function\(src\)\{[^}]*\}\)\}\);<\/script>/;
if (!loader.test(page)) throw new Error("script loader of the present page not recognised; check the hyperframes upgrade");
const runtime = ["player.js", "slideshow.js"].map((f) => `<script>${safeScript(fs.readFileSync(path.join(site, "hf", f), "utf8"))}</script>`).join("\n");
// The service-worker cleanup stays; the two runtime files now run inline, in order, after it.
page = page.replace(loader, () => ";</script>\n" + runtime);
const tag = '<hyperframes-player interactive src="composition/index.html">';
if (!page.includes(tag)) throw new Error("player tag not recognised");
const srcdoc = comp.replace(/&/g, "&amp;").replace(/"/g, "&quot;");
page = page.replace(tag, () => `<hyperframes-player interactive srcdoc="${srcdoc}">`);

fs.mkdirSync(path.dirname(outFile), { recursive: true });
fs.writeFileSync(outFile, page);
console.log(`${path.relative(root, outFile)}  ${(fs.statSync(outFile).size / 1048576).toFixed(2)} MB`);
