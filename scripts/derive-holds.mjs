#!/usr/bin/env node
// Measures each slide's holds from its beats and writes slide/src/NN.holds.json, then assembles again until the
// holds stop changing. The holds are the fragment times the slideshow stops on; they are measured in a browser
// because a beat ends where its longest tween ends, and only the running timeline knows that.
//
// Usage: node scripts/derive-holds.mjs [--only 03,04 --out slide/.work/b1]   (same arguments as assemble.mjs)
//   --chrome <path> or CHROME_PATH when no local Chrome or Edge is found at the usual places.
// Exit code 1 when a slide script throws (a beat out of order, an empty beat) or the holds do not settle.
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { pathToFileURL } from "node:url";
import puppeteer from "puppeteer-core";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1")), "..");
const args = process.argv.slice(2);
const val = (n) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : undefined; };
const outDir = path.resolve(root, val("--out") ?? "slide");
const assembleArgs = args.filter((a, i) => a !== "--chrome" && args[i - 1] !== "--chrome");

const chromeCandidates = [
  val("--chrome"), process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome", "/usr/bin/chromium", "/usr/bin/chromium-browser",
];
const executablePath = chromeCandidates.find((p) => p && fs.existsSync(p));
if (!executablePath) throw new Error("no Chrome or Edge found: pass --chrome <path> or set CHROME_PATH");

const assemble = () => {
  try { execFileSync(process.execPath, [path.join(root, "scripts", "assemble.mjs"), ...assembleArgs], { stdio: "pipe" }); }
  catch (e) { /* problems (a missing holds file on the first pass) exit 1 but still write the deck */ }
};

const browser = await puppeteer.launch({ executablePath, headless: "new", args: ["--allow-file-access-from-files"] });
let changed = [];
let failed = false;
for (let pass = 1; pass <= 3; pass++) {
  assemble();
  const page = await browser.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e.message ?? e)));
  await page.goto(pathToFileURL(path.join(outDir, "index.html")).href, { waitUntil: "load" });
  await page.waitForFunction(() => window.__holds && document.readyState === "complete", { timeout: 30000 });
  const measured = await page.evaluate(() => window.__holds);
  await page.close();
  if (errors.length) { console.error("derive-holds: slide script errors\n- " + errors.join("\n- ")); failed = true; break; }
  changed = [];
  for (const [id, m] of Object.entries(measured)) {
    const file = path.join(root, "slide", "src", `${id.slice(1)}.holds.json`);
    const text = JSON.stringify(m, null, 2) + "\n";
    if (!fs.existsSync(file) || fs.readFileSync(file, "utf8") !== text) { fs.writeFileSync(file, text); changed.push(id); }
  }
  console.log(`derive-holds: pass ${pass}, ${Object.keys(measured).length} slides measured, ${changed.length} changed${changed.length ? ": " + changed.join(" ") : ""}`);
  if (!changed.length) break;
  if (pass === 3) { console.error("derive-holds: holds still changing after 3 passes"); failed = true; }
}
await browser.close();
if (!failed) {
  // The last pass measured what was built, so the deck is current; assemble once more only to print its summary.
  try { execFileSync(process.execPath, [path.join(root, "scripts", "assemble.mjs"), ...assembleArgs], { stdio: "inherit" }); }
  catch { failed = true; }
}
process.exitCode = failed ? 1 : 0;
