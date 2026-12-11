// Generates 64.html (slide 64, without appliance mode the reply of a flow can reach a stateful firewall in another Availability Zone).
// Run: node slide/src/64.gen.mjs. Timeline and loop are written by hand in 64.js and 64.live.js.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { figure, pk, T, RED } from "./64.world.mjs";
const dir = path.dirname(fileURLToPath(import.meta.url));
let s = figure("s64");
s += `<g id="s64-sb1">${T(1014, 530, "no match: dropped", { mono: true, fill: RED })}</g>`;
s += `<g id="s64-x"><circle cx="902" cy="530" r="30" fill="${RED}" stroke="#141b4d" stroke-width="4"/><path d="M890 518 L914 542 M914 518 L890 542" stroke="#fff" stroke-width="7" stroke-linecap="round"/></g>`;
s += pk("s64", "rq") + pk("s64", "rp") + `<g id="s64-ambg" class="amb">${pk("s64", "amb")}</g>`;
fs.writeFileSync(path.join(dir, "64.html"), `<svg id="s64-svg" xmlns="http://www.w3.org/2000/svg" width="1728" height="720" viewBox="0 0 1728 720" style="position:absolute;left:0;top:0;overflow:visible">${s}</svg>\n`);
console.log("64.html written");
