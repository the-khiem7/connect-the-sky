// Generates 33.html (slide 33, every way in or out crosses one inspection VPC: the hub route tables send each flow there first).
// Run: node slide/src/33.gen.mjs. Timeline and loop are written by hand in 33.js and 33.live.js.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const dir = path.dirname(fileURLToPath(import.meta.url));
const IC = (f, x, y, s) => `<image href="assets/aws-icons/${f}.svg" x="${x}" y="${y}" width="${s}" height="${s}"/>`;
const TILE = (f, x, y, s) => `<rect x="${x}" y="${y}" width="${s}" height="${s}" rx="12" fill="#dfe6f5"/>${IC(f, x + 7, y + 7, s - 14)}`;
const T = (x, y, text, o = {}) => `<text x="${x}" y="${y}" text-anchor="${o.a ?? "start"}" font-size="${o.size ?? 40}" font-weight="${o.w ?? 700}" fill="${o.fill ?? "#fff"}"${o.mono ? ' font-family="Consolas, Courier New, monospace"' : ""}>${text}</text>`;
const GREEN = "#7aa116", PURPLE = "#8c4fff", ICE = "#cbd5f5", ORANGE = "#ff9900", PINK = "#e7157b";
const HX = 740, HY = 490, ROW = (i) => 282 + i * 108, CY = (i) => ROW(i) + 46;
const edges = [
  { n: "Internet inbound", ic: (x, y) => TILE("res-internet", x, y, 64) },
  { n: "Third-party", ic: (x, y) => TILE("res-users", x, y, 64) },
  { n: "Data center", ic: (x, y) => IC("service-direct-connect", x, y, 64) },
  { n: "Office network", ic: (x, y) => IC("service-site-to-site-vpn", x, y, 64) },
];
const teams = ["Mobile App", "Payments", "Fraud"];
const path_ = (id, d, col, w) => `<path id="s33-${id}" pathLength="1" d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
let s = `<defs><radialGradient id="s33-sphere" cx="35%" cy="30%" r="75%"><stop offset="0" stop-color="#fff2cc"/><stop offset="0.35" stop-color="#ffb43a"/><stop offset="1" stop-color="#e07800"/></radialGradient><radialGradient id="s33-glow"><stop offset="0" stop-color="#ff9900" stop-opacity="0.75"/><stop offset="1" stop-color="#ff9900" stop-opacity="0"/></radialGradient></defs>`;
// Spokes first so boxes sit on top of the line ends
edges.forEach((e, i) => { s += path_("el" + i, `M502 ${CY(i)} L${HX - 56} ${HY}`, PURPLE, 6); });
teams.forEach((t, i) => { s += path_("tl" + i, `M${HX + 56} ${HY} L1350 ${CY(i)}`, PURPLE, 6); });
// Edge accounts
edges.forEach((e, i) => {
  const y = ROW(i);
  s += `<g id="s33-e${i}"><rect x="2" y="${y}" width="498" height="92" fill="rgba(14,19,60,0.92)" stroke="${PINK}" stroke-width="4"/>${IC("group-account", 0, y - 2, 40)}${e.ic(46, y + 14)}${T(124, y + 60, e.n)}</g>`;
});
// Team VPCs
teams.forEach((t, i) => {
  const y = ROW(i);
  s += `<g id="s33-t${i}"><rect x="1352" y="${y}" width="374" height="92" fill="rgba(122,161,22,0.08)" stroke="${GREEN}" stroke-width="3"/>${IC("group-vpc", 1362, y + 22, 48)}${T(1422, y + 59, t)}</g>`;
});
// Hub
s += `<g id="s33-hub">${IC("service-transit-gateway", HX - 56, HY - 56, 112)}</g><g id="s33-hublbl">${T(HX, 596, "Transit", { a: "middle" })}${T(HX, 642, "Gateway", { a: "middle" })}</g>`;
// Inspection VPC, shown whole: what is inside it is the next slide
const IY = 98;
s += path_("vl", `M${HX} ${HY - 56} V264`, PURPLE, 8);
s += `<g id="s33-vpc"><rect x="522" y="2" width="1204" height="260" fill="rgba(122,161,22,0.06)" stroke="${GREEN}" stroke-width="3"/>${IC("group-vpc", 526, 6, 48)}${T(586, 44, "Inspection VPC")}`;
s += IC("res-transit-gateway-attachment", HX - 36, IY - 36, 72);
[1000, 1124, 1248].forEach((cx) => { s += TILE("res-firewall", cx - 32, IY - 32, 64); });
s += `<path d="M${HX + 40} ${IY} H${1000 - 40}" fill="none" stroke="${ICE}" stroke-width="4" stroke-linecap="round"/>`;
s += T(1124, 196, "firewalls check", { a: "middle" }) + T(1124, 240, "every flow", { a: "middle" }) + `</g>`;
// The edge route table (F2): everything goes to the inspection VPC first
s += `<g id="s33-rt"><rect x="900" y="600" width="826" height="116" rx="10" fill="rgba(14,19,60,0.95)" stroke="${ORANGE}" stroke-width="3"/>${T(924, 642, "edge route table", { fill: ORANGE })}${T(924, 700, "0.0.0.0/0 -&gt; inspection", { mono: true, w: 400 })}</g>`;
const pk = (id) => `<g id="s33-${id}" opacity="0"><circle r="30" fill="url(#s33-glow)"/><circle r="13" fill="url(#s33-sphere)"/></g>`;
s += pk("pk") + `<g id="s33-ambg" class="amb">${pk("amb")}</g>`;
fs.writeFileSync(path.join(dir, "33.html"), `<svg id="s33-svg" xmlns="http://www.w3.org/2000/svg" width="1728" height="720" viewBox="0 0 1728 720" style="position:absolute;left:0;top:0;overflow:visible">${s}</svg>\n`);
console.log("33.html written");
