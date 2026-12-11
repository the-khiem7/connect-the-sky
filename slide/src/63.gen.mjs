// Generates 63.html (slide 63, inside the inspection VPC: the Gateway Load Balancer spreads flows over the firewall VMs, wrapped in GENEVE).
// Run: node slide/src/63.gen.mjs. Timeline and loop are written by hand in 63.js and 63.live.js.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const dir = path.dirname(fileURLToPath(import.meta.url));
const IC = (f, x, y, s) => `<image href="assets/aws-icons/${f}.svg" x="${x}" y="${y}" width="${s}" height="${s}"/>`;
const TILE = (f, x, y, s) => `<rect x="${x}" y="${y}" width="${s}" height="${s}" rx="12" fill="#dfe6f5"/>${IC(f, x + 7, y + 7, s - 14)}`;
const T = (x, y, text, o = {}) => `<text x="${x}" y="${y}" text-anchor="${o.a ?? "start"}" font-size="${o.size ?? 40}" font-weight="${o.w ?? 700}" fill="${o.fill ?? "#fff"}"${o.mono ? ' font-family="Consolas, Courier New, monospace"' : ""}>${text}</text>`;
const GREEN = "#7aa116", PURPLE = "#8c4fff", ICE = "#cbd5f5", ORANGE = "#ff9900", OK = "#3ddc84";
export const Y = 290, FW = [120, 225, 330, 435], FX = 1150;
let s = "";
const ln = (id, d, col = ICE, w = 5) => `<path id="s63-${id}" pathLength="1" d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>`;
s += `<g id="s63-vpc"><rect x="236" y="2" width="1490" height="516" fill="rgba(122,161,22,0.06)" stroke="${GREEN}" stroke-width="3"/>${IC("group-vpc", 240, 6, 48)}${T(300, 44, "Inspection VPC")}`;
s += ln("l0", `M146 ${Y} H284`, PURPLE, 7) + ln("l1", `M356 ${Y} H514`) + ln("l2", `M606 ${Y} H814`);
FW.forEach((cy, i) => { s += ln("f" + i, `M906 ${Y} L${FX - 44} ${cy}`); });
s += IC("res-transit-gateway-attachment", 284, Y - 36, 72);
s += IC("res-eni", 524, Y - 36, 72) + T(560, Y + 100, "GWLB", { a: "middle" }) + T(560, Y + 146, "endpoint", { a: "middle" });
s += IC("res-gateway-load-balancer", 824, Y - 36, 72) + T(860, Y + 100, "Gateway", { a: "middle" }) + T(860, Y + 146, "Load Balancer", { a: "middle" });
s += `<rect x="1080" y="66" width="560" height="430" rx="8" fill="none" stroke="${ICE}" stroke-width="3" stroke-dasharray="10 8"/>`;
s += `</g>`;
FW.forEach((cy, i) => { s += `<g id="s63-w${i}">${TILE("res-firewall", FX - 32, cy - 32, 64)}${T(FX + 56, cy + 14, "firewall " + (i + 1))}</g>`; });
s += `<g id="s63-hub">${IC("service-transit-gateway", 34, Y - 56, 112)}${T(90, Y + 100, "Transit", { a: "middle" })}${T(90, Y + 146, "Gateway", { a: "middle" })}</g>`;
// Bottom band: one message per beat
const chip = (id, x, w, text, col) => `<g id="s63-${id}"><rect x="${x}" y="566" width="${w}" height="90" rx="20" fill="rgba(255,255,255,0.07)" stroke="${col}" stroke-width="3"/>${T(x + w / 2, 625, text, { a: "middle" })}</g>`;
s += chip("c1", 364, 1000, "each flow stays on one firewall", OK);
s += `<g id="s63-env"><rect x="200" y="548" width="1328" height="168" rx="14" fill="rgba(255,153,0,0.14)" stroke="${ORANGE}" stroke-width="4"/>${T(226, 618, "GENEVE", { fill: ORANGE })}${T(226, 676, "port 6081", { fill: ICE, w: 400 })}`;
s += `<rect x="520" y="566" width="988" height="132" rx="10" fill="rgba(14,19,60,0.95)" stroke="${ICE}" stroke-width="3"/>${T(546, 618, "original packet, unchanged", { fill: ICE, w: 400 })}${T(546, 676, "src 10.50.0.9  dst 10.1.0.20", { mono: true })}</g>`;
s += chip("c3", 364, 1000, "more traffic: add firewalls, no route changes", ORANGE);
const COL = ["#4cc3ff", "#ff8fd0", OK, ORANGE];
const pk = (id, c) => `<g id="s63-${id}" opacity="0"><circle r="28" fill="${c}" fill-opacity="0.25"/><circle r="13" fill="${c}"/></g>`;
FW.forEach((cy, i) => { s += pk("p" + i, COL[i]); });
s += `<g id="s63-ambg" class="amb">${FW.map((cy, i) => pk("a" + i, COL[i])).join("")}</g>`;
fs.writeFileSync(path.join(dir, "63.html"), `<svg id="s63-svg" xmlns="http://www.w3.org/2000/svg" width="1728" height="720" viewBox="0 0 1728 720" style="position:absolute;left:0;top:0;overflow:visible">${s}</svg>\n`);
console.log("63.html written");
