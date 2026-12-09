#!/usr/bin/env node
// Drives the presented deck and prints numbers that show live motion: after each ArrowRight press, the opacity
// of every slide title that is part-way through its entrance (playthrough), then a loop target's value twice
// 0.7 s apart (ambient). Usage: node scripts/live-probe.mjs [presses] [url] [loopSelector]
import puppeteer from "puppeteer-core";

const presses = Number(process.argv[2] ?? 4);
const url = process.argv[3] ?? "http://localhost:3104/";
const loopSel = process.argv[4];
const exe = "C:/Program Files/Google/Chrome/Application/chrome.exe";

const browser = await puppeteer.launch({ executablePath: exe, headless: "new", args: ["--window-size=1920,1080"] });
const page = await browser.newPage();
await page.setViewport({ width: 1920, height: 1080 });
await page.goto(url, { waitUntil: "domcontentloaded" });
await new Promise((r) => setTimeout(r, 6000));
const frame = page.frames().find((f) => f.url().includes("/composition/index.html")) ?? page.mainFrame();
console.log("frame:", frame.url());

const sample = () =>
  frame.evaluate(() => {
    const out = {};
    document.querySelectorAll("[id^='s0'], [id^='s1'], [id^='s2']").forEach((el) => {
      if (!/^s\d\d-/.test(el.id) || el.id.endsWith("-bg")) return;
      const o = +getComputedStyle(el).opacity;
      if (o > 0.02 && o < 0.98 && Object.keys(out).length < 4) out[el.id] = +o.toFixed(2);
    });
    return { live: document.documentElement.classList.contains("live"), midEntrance: out };
  });

console.log("initial", JSON.stringify(await sample()));
for (let i = 1; i <= presses; i++) {
  await page.keyboard.press("ArrowRight");
  await new Promise((r) => setTimeout(r, 120));
  const a = await sample();
  await new Promise((r) => setTimeout(r, 1500));
  const b = await sample();
  console.log(`press ${i}: +0.12s ${JSON.stringify(a.midEntrance)}  +1.6s ${JSON.stringify(b.midEntrance)}`);
}
if (loopSel) {
  const read = () => frame.evaluate((s) => { const e = document.querySelector(s); const c = e && getComputedStyle(e); return e ? (e.getAttribute("stroke-dashoffset") ?? c.strokeDashoffset) + " | " + (e.getAttribute("transform") ?? c.transform) + " | r=" + e.getAttribute("r") + " op=" + c.opacity : "missing"; }, loopSel);
  const v1 = await read();
  await new Promise((r) => setTimeout(r, 700));
  const v2 = await read();
  console.log(`loop ${loopSel}: ${v1}  ->  ${v2}  ${v1 !== v2 ? "MOVES" : "STILL"}`);
}
await browser.close();
