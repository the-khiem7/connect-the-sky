// Generates 61.html (slide 61, a packet is routed only by the Transit Gateway route table associated with the attachment it came from).
// Run: node slide/src/61.gen.mjs. Timeline and loop are written by hand in 61.js and 61.live.js.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { figure, T, ORANGE, RED, OK } from "./60.world.mjs";
const dir = path.dirname(fileURLToPath(import.meta.url));
let s = `<defs><radialGradient id="s61-sphere" cx="35%" cy="30%" r="75%"><stop offset="0" stop-color="#fff2cc"/><stop offset="0.35" stop-color="#ffb43a"/><stop offset="1" stop-color="#e07800"/></radialGradient><radialGradient id="s61-glow"><stop offset="0" stop-color="#ff9900" stop-opacity="0.75"/><stop offset="1" stop-color="#ff9900" stop-opacity="0"/></radialGradient></defs>`;
s += figure("s61", { hl: true });
// Destination and result labels: two spots between the association lines, chosen so no packet path crosses them
const lbl = (id, y, a, b, col) => `<g id="s61-${id}">${T(720, y, a, { a: "middle", mono: true, fill: ORANGE })}${T(720, y + 54, b, { a: "middle", fill: col })}</g>`;
s += lbl("l1", 215, "to 10.20.0.5", "no route: dropped", RED);
s += lbl("l2", 215, "to 10.30.0.5", "delivered", OK);
s += lbl("l3", 455, "reply to 10.10.0.5", "delivered", OK);
s += `<g id="s61-x"><circle cx="1060" cy="100" r="30" fill="${RED}" stroke="#141b4d" stroke-width="4"/><path d="M1048 88 L1072 112 M1072 88 L1048 112" stroke="#fff" stroke-width="7" stroke-linecap="round"/></g>`;
const pk = (id) => `<g id="s61-${id}" opacity="0"><circle r="30" fill="url(#s61-glow)"/><circle r="13" fill="url(#s61-sphere)"/></g>`;
s += pk("pk1") + pk("pk2") + pk("pk3") + `<g id="s61-ambg" class="amb">${pk("amb")}</g>`;
fs.writeFileSync(path.join(dir, "61.html"), `<svg id="s61-svg" xmlns="http://www.w3.org/2000/svg" width="1728" height="720" viewBox="0 0 1728 720" style="position:absolute;left:0;top:0;overflow:visible">${s}</svg>\n`);
console.log("61.html written");
