// Builds _site/ for GitHub Pages: the single deck's presenter page (the page `hyperframes present` serves) as
// _site/index.html, plus the shared player bundles and the composition, so View, Present (P) and ?mode=audience
// work from a static host without a server. Usage: npm run site
import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const deck = path.join(root, "slide");
const out = path.join(root, "_site");
const bin = path.join(root, "node_modules/hyperframes/bin/hyperframes.mjs");

// `present` builds its page in memory and serves it at "/" with root-absolute routes. Pages serves the site under
// /<repo>/, so every absolute route becomes relative to the page. A path left absolute would 404 there.
const rewrites = [
  ['"\\u002fplayer.js"', '"hf/player.js"'],
  ['"\\u002fslideshow.js"', '"hf/slideshow.js"'],
  ['"/composition/', '"composition/'],
];

function startPresent() {
  return new Promise((resolve, reject) => {
    const child = spawn(process.execPath, [bin, "present", deck, "--no-open", "--port", "4310"], { stdio: ["ignore", "pipe", "pipe"] });
    let log = "";
    const timer = setTimeout(() => { child.kill(); reject(new Error(`present did not start\n${log}`)); }, 30000);
    const onData = (buf) => {
      log += buf;
      const m = log.match(/http:\/\/localhost:(\d+)/);
      if (m) { clearTimeout(timer); resolve({ child, base: `http://localhost:${m[1]}` }); }
    };
    child.stdout.on("data", onData);
    child.stderr.on("data", onData);
    child.on("exit", (code) => { clearTimeout(timer); reject(new Error(`present exited with ${code}\n${log}`)); });
  });
}

async function get(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${url}: HTTP ${res.status}`);
  return res.text();
}

fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(path.join(out, "hf"), { recursive: true });
fs.mkdirSync(path.join(out, "composition"), { recursive: true });

const { child, base } = await startPresent();
try {
  let page = await get(`${base}/`);
  for (const [from, to] of rewrites) {
    if (!page.includes(from)) throw new Error(`expected ${from} in the present page; check the hyperframes version`);
    page = page.replaceAll(from, to);
  }
  const leftover = page.match(/["'(](\/|\\u002f)[a-z_]/i);
  if (leftover) throw new Error(`absolute path left in the present page near ${JSON.stringify(page.slice(leftover.index, leftover.index + 40))}`);
  fs.writeFileSync(path.join(out, "index.html"), page);
  fs.writeFileSync(path.join(out, "hf", "player.js"), await get(`${base}/player.js`));
  fs.writeFileSync(path.join(out, "hf", "slideshow.js"), await get(`${base}/slideshow.js`));
} finally {
  child.kill();
}

// Only what the composition loads at run time; src/, .work/ and export/ stay in the repository.
fs.copyFileSync(path.join(deck, "index.html"), path.join(out, "composition", "index.html"));
fs.cpSync(path.join(deck, "assets"), path.join(out, "composition", "assets"), { recursive: true });
console.log(`_site ready: ${fs.statSync(path.join(out, "index.html")).size} bytes page, assets copied`);
