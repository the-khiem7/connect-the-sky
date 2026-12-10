// Generates 33.html (slide 33, recap 4: three tiles). Run: node slide/src/33.gen.mjs. Timeline and loop are in 33.js and 33.live.js.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const dir = path.dirname(fileURLToPath(import.meta.url));
const IMG = (f, x, y, s) => `<image href="assets/aws-icons/${f}.svg" x="${x}" y="${y}" width="${s}" height="${s}"/>`;
const PL = (x, y, s) => `<rect x="${x - 8}" y="${y - 8}" width="${s + 16}" height="${s + 16}" rx="16" fill="#dfe6f5"/>`;
const P = "#8c4fff", O = "#ff9900";
const svg = (inner) => `<svg width="461" height="300" viewBox="0 0 461 300" aria-hidden="true" style="overflow:visible">${inner}</svg>`;
const flow = (d) => `<path class="s33-fl" d="${d}" fill="none" stroke="${O}" stroke-width="6" stroke-dasharray="8 22" stroke-linecap="round"/>`;
// Tile 1: one hub, one attachment per VPC
const ys = [50, 150, 250];
let a1 = "";
ys.forEach((y) => { a1 += `<path d="M66 ${y} L170 150" stroke="${P}" stroke-width="6" fill="none"/><path d="M395 ${y} L290 150" stroke="${P}" stroke-width="6" fill="none"/>`; });
ys.forEach((y) => { a1 += IMG("res-vpc", 10, y - 28, 56) + IMG("res-vpc", 395, y - 28, 56); });
a1 += IMG("service-transit-gateway", 170, 90, 120);
a1 += `<g class="amb">${ys.map((y) => flow(`M66 ${y} L170 150`) + flow(`M395 ${y} L290 150`)).join("")}</g>`;
// Tile 2: transitive through the hub, two route tables
const tbl = (x, c) => `<rect x="${x}" y="208" width="120" height="84" rx="12" fill="rgba(255,255,255,0.08)" stroke="${c}" stroke-width="4"/><path d="M${x + 16} 234 H${x + 104} M${x + 16} 252 H${x + 104} M${x + 16} 270 H${x + 80}" stroke="${c}" stroke-width="5" stroke-linecap="round"/>`;
let a2 = `<path d="M66 110 L170 110 M290 110 L395 110" stroke="${P}" stroke-width="6" fill="none"/><path d="M230 170 L160 208 M230 170 L300 208" stroke="${P}" stroke-width="5" fill="none"/>`;
a2 += IMG("res-vpc", 10, 82, 56) + IMG("res-vpc", 395, 82, 56) + IMG("service-transit-gateway", 170, 50, 120) + tbl(100, "#3ddc84") + tbl(241, "#01a88d");
a2 += `<g class="amb"><circle id="s33-pk" cx="66" cy="110" r="10" fill="${O}" opacity="0"/></g>`;
// Tile 3: one way out (NAT gateway) and one line home (data center)
let a3 = `<path d="M230 150 L88 68 M230 150 L373 232" stroke="${P}" stroke-width="6" fill="none"/>` + IMG("service-transit-gateway", 170, 90, 120) + IMG("res-nat-gateway", 40, 20, 96) + PL(325, 184, 96) + IMG("res-office-building", 325, 184, 96);
a3 += `<g class="amb">${flow("M230 150 L88 68")}${flow("M230 150 L373 232")}</g>`;
const tile = (id, art, head, sub) => `<div id="s33-t${id}" class="sm-tile"><div class="sm-tile-art">${svg(art)}</div><div><div class="sm-tile-head">${head}</div><div class="sm-tile-sub">${sub}</div></div></div>`;
fs.writeFileSync(path.join(dir, "33.html"), `<div class="sm-tiles">${tile(1, a1, "One hub", "one attachment per VPC")}${tile(2, a2, "Transitive", "separated by route tables")}${tile(3, a3, "One way out", "and one line home")}</div>\n`);
console.log("33.html written");
