// Generates 60.html (slide 60, association picks the Transit Gateway route table an attachment reads; propagation fills the tables).
// Run: node slide/src/60.gen.mjs. Timeline and loop are written by hand in 60.js and 60.live.js.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { figure, tables, att, AX, CX, CY, RY } from "./60.world.mjs";
const dir = path.dirname(fileURLToPath(import.meta.url));
let s = figure("s60", { asLabel: true, asLabelX: 690 });
// Propagation: each attachment installs its CIDR into every table that lists it; the curve bows away from the association line.
let p = "", amb = "";
tables.forEach((t, i) => t.rows.forEach((r, k) => {
  const y0 = CY(r), y1 = RY(i, k) - 12, d = y1 >= y0 ? 70 : -70;
  const dd = `M${AX + 30} ${y0} C${AX + 230} ${y0 + d} ${CX - 230} ${y1 + d} ${CX - 8} ${y1}`;
  p += `<path id="s60-p${i}${k}" pathLength="1" d="${dd}" fill="none" stroke="${att[r].col}" stroke-width="6" stroke-linecap="round"/>`;
  amb += `<path pathLength="1" d="${dd}" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-dasharray="0.03 0.07" opacity="0.8"/>`;
}));
s = s.replace(`<g id="s60-a0">`, `${p}<g id="s60-ambg" class="amb">${amb}</g><g id="s60-a0">`);
fs.writeFileSync(path.join(dir, "60.html"), `<svg id="s60-svg" xmlns="http://www.w3.org/2000/svg" width="1728" height="720" viewBox="0 0 1728 720" style="position:absolute;left:0;top:0;overflow:visible">${s}</svg>\n`);
console.log("60.html written");
