// Writes the low-fidelity storyboard markup slide/src/NN.html from the "Visual outline" table of content/outline.md:
// one labelled grey box per slide and one numbered marker per beat, with matching fragment times in NN.json.
// Skips a slide whose NN.html already exists, so it never overwrites a built slide.
import fs from "node:fs";
const md = fs.readFileSync("content/outline.md", "utf8");
const sec = md.split("## Visual outline")[1].split("\n## ")[0];
const rows = sec.split("\n").filter((l) => /^\| \d+ \|/.test(l));
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/`/g, "");
for (const r of rows) {
  const c = r.split(" | ").map((x) => x.replace(/^\| ?| ?\|$/g, ""));
  const nn = c[0].padStart(2, "0");
  const visual = c[1], beats = c[3];
  const jp = `slide/src/${nn}.json`, hp = `slide/src/${nn}.html`;
  if (fs.existsSync(hp)) continue;
  const meta = JSON.parse(fs.readFileSync(jp, "utf8"));
  const list = beats === "none" ? [] : beats.split(/; (?=F\d)/).map((b) => b.replace(/^F\d+ /, ""));
  meta.fragments = list.map((_, i) => 1.5 + i * 2);
  meta.duration = Math.max(8, 1.5 + list.length * 2 + 2);
  fs.writeFileSync(jp, JSON.stringify(meta, null, 2) + "\n");
  const id = `s${nn}`;
  const top = meta.layout === "content" || meta.layout === "recap" ? 0 : 140;
  const marks = list.map((b, i) => `<p style="margin:10px 0;font-size:34px;text-align:left"><span class="sb-marker">${i + 1}</span>${esc(b)}</p>`).join("");
  const title = meta.freeLayout && meta.layout !== "cover" && meta.layout !== "closing" ? `<p class="sm-label" style="font-size:56px;font-weight:700;margin:0 0 24px">${esc(meta.title)}</p>` : "";
  const inset = meta.freeLayout ? `left:120px;right:120px;top:${top}px;bottom:160px;` : "";
  const cover = meta.layout === "cover" || meta.layout === "closing" ? `<p class="sm-label" style="font-size:64px;font-weight:700">${esc(meta.title)}</p>` : "";
  fs.writeFileSync(hp, `<div class="sb-box" id="${id}-sb" style="${inset}flex-direction:column;align-items:flex-start;justify-content:flex-start">${title}${cover}<p style="margin:0 0 20px;font-size:30px;color:#cbd5f5">STORYBOARD - ${esc(visual)}</p>${marks}</div>\n`);
}
