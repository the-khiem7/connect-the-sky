// Generates 38.html (slide 36, Questions?: the talk's icons on two elliptical orbits). Run: node slide/src/38.gen.mjs.
// Orbit data lives in the generator and is repeated in 38.live.js, which moves the icons along the same ellipses.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const dir = path.dirname(fileURLToPath(import.meta.url));
const CX = 960, CY = 500;
const R = Math.PI / 180;
const IMG = (f) => `<image href="assets/aws-icons/${f}.svg" x="-52" y="-52" width="104" height="104"/>`;
const nitro = `<rect x="-50" y="-34" width="100" height="68" rx="10" fill="#1b2a5e" stroke="#4f8cff" stroke-width="5"/><rect x="-30" y="-20" width="34" height="34" rx="5" fill="#8c4fff"/><path d="M14 -16 H40 M14 -2 H40 M14 12 H30" stroke="#4f8cff" stroke-width="5" stroke-linecap="round"/>` + [-36, -22, -8, 6, 20, 34].map((x) => `<rect x="${x}" y="34" width="8" height="14" fill="#ff9900"/>`).join("");
const shield = `<path d="M0 -52 L44 -34 V6 C44 32 22 46 0 54 C-22 46 -44 32 -44 6 V-34 Z" fill="rgba(221,52,76,0.14)" stroke="#dd344c" stroke-width="6" stroke-dasharray="8 6" stroke-linejoin="round"/><path d="M-16 2 L-4 14 L18 -12" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`;
// Orbits: angle in degrees from the right, clockwise on screen
const ORB = [
  { rx: 560, ry: 235, icons: [["res-vpc", 45], ["nitro", 135], ["shield", 225], ["res-vpc-peering", 315]] },
  { rx: 790, ry: 345, icons: [["service-transit-gateway", 0], ["res-nat-gateway", 90], ["service-site-to-site-vpn", 180], ["service-direct-connect", 270]] },
];
let s = "";
ORB.forEach((o, k) => { s += `<ellipse id="s38-ring${k}" pathLength="1" cx="${CX}" cy="${CY}" rx="${o.rx}" ry="${o.ry}" fill="none" stroke="#cbd5f5" stroke-opacity="0.45" stroke-width="3" stroke-dasharray="1" stroke-dashoffset="0"/>`; });
let n = 0;
ORB.forEach((o) => o.icons.forEach(([ic, a]) => {
  const x = (CX + o.rx * Math.cos(a * R)).toFixed(1), y = (CY + o.ry * Math.sin(a * R)).toFixed(1);
  const body = ic === "nitro" ? nitro : ic === "shield" ? shield : IMG(ic);
  s += `<g transform="translate(${x} ${y})"><g id="s38-ic${n}">${body}</g></g>`;
  n++;
}));
// Question bubbles between the orbits, ambient only
const bub = [[25, 0], [75, 1], [150, 2], [205, 3], [255, 4], [330, 5]];
bub.forEach(([a, i]) => {
  const x = (CX + 675 * Math.cos(a * R)).toFixed(1), y = (CY + 290 * Math.sin(a * R)).toFixed(1);
  s += `<g transform="translate(${x} ${y})" class="amb"><g id="s38-bb${i}" opacity="0"><rect x="-34" y="-34" width="68" height="60" rx="18" fill="rgba(255,255,255,0.16)" stroke="#cbd5f5" stroke-width="3"/><path d="M-14 26 L-22 44 L4 26 Z" fill="rgba(255,255,255,0.16)" stroke="#cbd5f5" stroke-width="3" stroke-linejoin="round"/><text x="0" y="14" text-anchor="middle" font-size="40" font-weight="700" fill="#fff" font-family="Arimo, Arial, sans-serif">?</text></g></g>`;
});
fs.writeFileSync(path.join(dir, "38.html"), `<svg id="s38-svg" xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080" style="position:absolute;left:0;top:0;overflow:visible">${s}</svg>\n<p id="s38-q">Questions?</p>\n`);
console.log("38.html written");
