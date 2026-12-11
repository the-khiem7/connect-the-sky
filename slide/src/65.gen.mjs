// Generates 65.html (slide 65, appliance mode on the inspection VPC attachment keeps both directions of a flow on one firewall).
// Run: node slide/src/65.gen.mjs. Timeline and loop are written by hand in 65.js and 65.live.js.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { figure, pk, T, ICE, ORANGE, OK } from "./64.world.mjs";
const dir = path.dirname(fileURLToPath(import.meta.url));
let s = figure("s65");
s += `<g id="s65-tg">${T(630, 170, "appliance mode", { a: "middle", fill: ORANGE })}<rect id="s65-tk" x="580" y="192" width="100" height="50" rx="25" fill="rgba(255,255,255,0.1)" stroke="${ORANGE}" stroke-width="3"/><circle id="s65-kn" cx="605" cy="217" r="18" fill="${ICE}"/></g>`;
s += `<g id="s65-sa2">${T(1014, 262, "reply: match, allowed", { mono: true, fill: OK, w: 400 })}</g>`;
s += `<g id="s65-ok"><circle cx="902" cy="210" r="30" fill="${OK}" stroke="#141b4d" stroke-width="4"/><path d="M888 210 L899 222 L917 198" fill="none" stroke="#0a0f3a" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></g>`;
s += `<g id="s65-c"><rect x="2" y="636" width="790" height="80" rx="18" fill="rgba(255,153,0,0.12)" stroke="${ORANGE}" stroke-width="3"/>${T(397, 690, "on the inspection VPC attachment", { a: "middle" })}</g>`;
s += pk("s65", "rp") + `<g id="s65-ambg" class="amb">${pk("s65", "amb")}</g>`;
fs.writeFileSync(path.join(dir, "65.html"), `<svg id="s65-svg" xmlns="http://www.w3.org/2000/svg" width="1728" height="720" viewBox="0 0 1728 720" style="position:absolute;left:0;top:0;overflow:visible">${s}</svg>\n`);
console.log("65.html written");
