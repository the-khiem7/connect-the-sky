#!/usr/bin/env node
// Assembles the single-file HyperFrames deck from per-slide fragments.
//
// Inputs, all under slide/src/:
//   deck.json   - deck title, event year and the slide order (list of slide numbers "01".."29")
//   NN.json     - one slide's metadata: label, layout, background, kicker, title, duration, fragments, notes
//   NN.html     - the slide's own markup (goes inside .fcaj-body, or fills the slide when "freeLayout" is true)
//   NN.css      - optional styles; every selector must start with #sNN so slides cannot restyle each other
//   NN.js       - optional timeline body; runs with `tl` (the slide's paused GSAP timeline, local seconds)
//                 and `S` (the slide's id selector, e.g. "#s03") in scope
//
// Output: slide/index.html (or <out>/index.html with --out, for a partial preview of --only slides).
//
// Why one generated file: a single-file deck needs one root clock first, one island listing every slide,
// absolute fragment times and literal page numbers; computing them by hand across 29 slides drifts as soon
// as one slide changes length.
//
// Usage:
//   node scripts/assemble.mjs                         -> slide/index.html with every slide
//   node scripts/assemble.mjs --only 03,04 --out slide/.work/b1
//                                                     -> preview deck holding only those slides, assets linked
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1")), "..");
const srcDir = path.join(root, "slide", "src");
const args = process.argv.slice(2);
const argVal = (name) => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : undefined;
};
const only = argVal("--only")?.split(",").map((s) => s.trim().padStart(2, "0"));
const outDir = path.resolve(root, argVal("--out") ?? "slide");

const W = 1920;
const H = 1080;
const deck = JSON.parse(fs.readFileSync(path.join(srcDir, "deck.json"), "utf8"));
// deck.json "live": playthrough speeds in the presented deck (1 = authored speed).
const liveCfg = { entrySpeed: 1, stepSpeed: 1.5, ...(deck.live ?? {}) };
const order = only ? deck.slides.filter((n) => only.includes(n)) : deck.slides;
if (!order.length) throw new Error("no slides selected");

const hasHeaderLayout = (layout) => layout === "content" || layout === "recap";
const read = (n, ext) => {
  const p = path.join(srcDir, `${n}.${ext}`);
  return fs.existsSync(p) ? fs.readFileSync(p, "utf8") : null;
};
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const round = (x) => Math.round(x * 1000) / 1000;

let t = 0;
let page = 0;
const scenes = [];
const styles = [];
const scripts = [];
const island = [];
const problems = [];

for (const n of order) {
  const meta = JSON.parse(read(n, "json") ?? "null");
  if (!meta) throw new Error(`slide/src/${n}.json missing`);
  const id = `s${n}`;
  const layout = meta.layout ?? "content"; // content | cover | opener | recap | closing
  const dur = Number(meta.duration ?? 8);
  const start = t;
  t = round(t + dur);
  const numbered = layout !== "cover" && layout !== "closing";
  if (numbered) page += 1;
  // Page numbers follow the full deck order even in a partial preview.
  const pageNo = deck.slides.indexOf(n) >= 0 && numbered ? deck.slides.filter((x, i) => i <= deck.slides.indexOf(n)).length - 1 : null;

  const bg = meta.background ?? { css: "navy" };
  // File backgrounds are CSS background images, not <img>: the same file used on two slides as <img>
  // makes check warn duplicate_media_discovery_risk.
  const bgImg = (file) => `background: url('assets/fcaj/backgrounds/${file}') center / cover no-repeat;`;
  const bgHtml = bg.file
    ? `<div class="fcaj-bg" id="${id}-bg" style="${bgImg(bg.file)}"></div>`
    : `<div class="fcaj-bg fcaj-bg--${bg.css}" id="${id}-bg"></div>`;
  const overlay = bg.overlay ? `<div class="fcaj-overlay" id="${id}-overlay" style="${bgImg(bg.overlay)}"></div>` : "";
  const hasHeader = layout === "content" || layout === "recap";
  const stripe = layout === "content" || layout === "recap" ? `<div class="fcaj-stripe"></div>` : "";
  // Header layout follows the content: titleLines (1 or 2, estimated from the length when absent) moves the body
  // up under a one-line title; "density": "dense" lifts the header; "footLow": true lowers the footer;
  // "bodyTop" (px) overrides the body top. layout-audit.mjs reports a title whose real line count differs.
  const titleLines = Number(meta.titleLines ?? (meta.title && meta.title.length <= 46 ? 1 : 2));
  const longTitle = titleLines > 1 ? " fcaj-title--long" : "";
  const headCls = hasHeaderLayout(layout)
    ? ` fcaj--t${titleLines}${meta.density === "dense" ? " fcaj--dense" : ""}${meta.footLow ? " fcaj--foot-low" : ""}`
    : meta.footLow ? " fcaj--foot-low" : "";
  const headStyle = meta.bodyTop ? ` style="--fcaj-body-top: ${Number(meta.bodyTop)}px"` : "";
  const header = hasHeader
    ? `<header class="fcaj-head"><p class="fcaj-kicker" id="${id}-kicker">${esc(meta.kicker ?? "")}</p><h1 class="fcaj-title${longTitle}" id="${id}-title">${esc(meta.title ?? "")}</h1></header>`
    : "";
  const body = read(n, "html") ?? `<div class="sb-box" id="${id}-todo">${esc(meta.title ?? id)}</div>`;
  const bodyWrap = meta.freeLayout ? body : `<div class="fcaj-body" id="${id}-body">${body}</div>`;
  const foot = `<footer class="fcaj-foot"><div class="fcaj-logo" role="img" aria-label="AWS First Cloud AI Journey"></div><p class="fcaj-copy">&copy; ${deck.year}, Amazon Web Services, Inc. or its affiliates. All rights reserved.</p>${numbered && pageNo ? `<p class="fcaj-page">${pageNo}</p>` : ""}</footer>`;

  scenes.push(
    `<div id="${id}" class="fcaj sm-slide sm-${layout}${headCls}"${headStyle} data-composition-id="${id}" data-start="${start}" data-duration="${dur}" data-label="${esc(meta.label ?? id)}" data-width="${W}" data-height="${H}">\n  ${bgHtml}${overlay}${stripe}\n  ${header}\n  ${bodyWrap}\n  ${foot}\n</div>`,
  );

  const css = read(n, "css");
  if (css) {
    const bad = css
      .replace(/\/\*[\s\S]*?\*\//g, "")
      .split("}")
      .map((r) => r.split("{")[0].trim())
      .filter((sel) => sel && !sel.startsWith("@") && !/^(from|to|\d+%)$/.test(sel))
      .flatMap((sel) => sel.split(",").map((s) => s.trim()))
      .filter((s) => s && !s.startsWith(`#${id}`));
    if (bad.length) problems.push(`${n}.css: selectors not scoped to #${id}: ${bad.join(" | ")}`);
    styles.push(`/* slide ${n} */\n${css}`);
  }

  const frags = (meta.fragments ?? []).map((f) => round(start + Number(f)));
  for (const f of frags) if (f <= start || f >= t) problems.push(`${n}.json: fragment ${f} outside (${start}, ${t})`);
  const entry = { sceneId: id };
  if (frags.length) entry.fragments = frags;
  if (meta.notes) entry.notes = meta.notes;
  island.push(entry);

  const js = read(n, "js") ?? "";
  // NN.live.js: ambient loops that run only in the presented deck. It runs in a setTimeout after the scene
  // script (tweens made while the script runs are adopted into the paused composition timeline and never move),
  // with S, forever (finite repeat count) and the .amb layers shown by the .live class.
  const live = read(n, "live.js");
  const headerTweens = hasHeader
    ? `tl.fromTo(S + "-kicker", { x: -24, opacity: 0 }, { x: 0, opacity: 1, duration: 0.5, ease: "power3.out" }, 0.15);\n  tl.fromTo(S + "-title", { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: "power3.out" }, 0.3);`
    : "";
  scripts.push(`(function () {
  const S = "#${id}";
  const tl = gsap.timeline({ paused: true });
  tl.fromTo(S + "-bg", { scale: 1.06, xPercent: 1.5 }, { scale: 1, xPercent: 0, duration: ${dur}, ease: "sine.out" }, 0);
  ${headerTweens}
  ${js.trim()}
  tl.to({}, { duration: ${dur} }, 0);
  register("${id}", tl);
  ${live ? `if (LIVE) setTimeout(function () {\n    const forever = 9999;\n    ${live.trim()}\n  }, 0);` : ""}
})();`);
}

if (problems.length) {
  console.error("assemble: problems found\n- " + problems.join("\n- "));
  process.exitCode = 1;
}

const total = t;

// The same icon file in several <img> tags makes check warn duplicate_media_discovery_risk, because each
// scene's images are discovered as media. A per-tag query string keeps the file itself unaltered and shared.
let imgN = 0;
for (let i = 0; i < scenes.length; i++) {
  scenes[i] = scenes[i].replace(/(<img\b[^>]*\bsrc=")(assets\/aws-icons\/[^"?]+)(?:\?[^"]*)?"/g, (_, pre, src) => `${pre}${src}?i=${++imgN}"`);
}
const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(deck.title)}</title>
<link rel="stylesheet" href="assets/fcaj/theme.css">
<link rel="stylesheet" href="assets/deck.css">
<style>
${styles.join("\n")}
</style>
<script src="assets/vendor/gsap.min.js"></script>
</head>
<body>
<script type="application/hyperframes-slideshow+json">
${JSON.stringify({ slides: island }, null, 2)}
</script>
<!-- Root clock: the runtime takes the first composition as the root and its length as the deck length. -->
<div id="deck-clock" data-composition-id="deck-clock" data-root="true" data-start="0" data-duration="${total}" data-width="${W}" data-height="${H}"></div>
${scenes.join("\n")}
<script>
window.__timelines = window.__timelines || {};
// Live playthrough. The slideshow only seeks, so in the presented deck each slide registers a stand-in clock
// and the real timeline is tweened to the sought time at real speed. Stills, check and render load the deck on
// its own, so LIVE is false there and the timeline is registered directly.
const LIVE = (function () {
  try { return window.top !== window && !!window.top.document.querySelector("hyperframes-slideshow"); } catch (e) { return false; }
})();
if (LIVE) document.documentElement.classList.add("live");
let currentSlide = null;
// Speeds of the playthrough: the entrance plays at authored speed, a fragment step plays faster, because a
// presenter who presses Next has already announced the beat and waits for it to land.
const ENTRY_SPEED = ${liveCfg.entrySpeed};
const STEP_SPEED = ${liveCfg.stepSpeed};
// The part of (from, t] in which something moves. The background settle and the length spacer span the whole
// slide and are ignored, so the idle stretch before a beat's first tween and after its last one is skipped
// instead of being waited out.
function motionWindow(tl, from, t) {
  let a = t, b = from;
  tl.getChildren(false, true, true).forEach(function (c) {
    const s = c.startTime(), d = c.totalDuration(), e = s + d;
    if (s <= 0.001 && d >= tl.duration() * 0.9) return;
    if (e <= from || s >= t) return;
    a = Math.min(a, Math.max(s, from));
    b = Math.max(b, Math.min(e, t));
  });
  return a < b ? [a, b] : null;
}
function follow(id, tl, t) {
  const entering = currentSlide !== id;
  const back = entering && currentSlide !== null &&
    +document.getElementById(id).dataset.start < +document.getElementById(currentSlide).dataset.start;
  currentSlide = id;
  gsap.killTweensOf(tl);
  const from = entering ? 0 : tl.time();
  if (back || t <= from) { tl.time(t); return; }
  const w = motionWindow(tl, from, t);
  if (!w) { tl.time(t); return; }
  tl.time(w[0]);
  gsap.to(tl, { time: w[1], duration: (w[1] - w[0]) / (entering ? ENTRY_SPEED : STEP_SPEED), ease: "none", onComplete: function () { tl.time(t); } });
}
function register(id, tl) {
  if (!LIVE) { window.__timelines[id] = tl; return; }
  const clock = gsap.timeline({ paused: true });
  clock.to({}, { duration: +document.getElementById(id).dataset.duration });
  const seek = clock.totalTime;
  clock.totalTime = function (t) {
    const r = seek.apply(clock, arguments);
    if (arguments.length) follow(id, tl, clock.time());
    return r;
  };
  window.__timelines[id] = clock;
}
(function () {
  const tl = gsap.timeline({ paused: true });
  tl.to({}, { duration: ${total} });
  window.__timelines["deck-clock"] = tl;
})();
${scripts.join("\n")}
</script>
<script src="assets/vendor/hyperframe.runtime.min.js"></script>
</body>
</html>
`;

fs.mkdirSync(outDir, { recursive: true });
if (outDir !== path.join(root, "slide")) {
  // A preview deck gets its own copy of the shared assets so present and snapshot resolve them.
  fs.cpSync(path.join(root, "slide", "assets"), path.join(outDir, "assets"), { recursive: true });
}
fs.writeFileSync(path.join(outDir, "index.html"), html);
console.log(`assemble: ${order.length} slides, ${total}s -> ${path.relative(root, path.join(outDir, "index.html"))}`);
