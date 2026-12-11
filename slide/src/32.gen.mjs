// Generates 32.html (slide 32, every way in and out of the bank gets its own account, all attached to the hub).
// Run: node slide/src/32.gen.mjs. Timeline and loop are written by hand in 32.js and 32.live.js.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const dir = path.dirname(fileURLToPath(import.meta.url));
const IC = (f, x, y, s) => `<image href="assets/aws-icons/${f}.svg" x="${x}" y="${y}" width="${s}" height="${s}"/>`;
const TILE = (f, x, y, s) => `<rect x="${x}" y="${y}" width="${s}" height="${s}" rx="14" fill="#dfe6f5"/>${IC(f, x + 8, y + 8, s - 16)}`;
const T = (x, y, text, o = {}) => `<text x="${x}" y="${y}" text-anchor="${o.a ?? "start"}" font-size="${o.size ?? 40}" font-weight="${o.w ?? 700}" fill="${o.fill ?? "#fff"}"${o.mono ? ' font-family="Consolas, Courier New, monospace"' : ""}>${text}</text>`;
const GREEN = "#7aa116", PURPLE = "#8c4fff", ICE = "#cbd5f5", ORANGE = "#ff9900", PINK = "#e7157b", OK = "#3ddc84";
const teams = ["Mobile App", "Payments", "Fraud", "Lending", "Data"];
const edges = [
  { n: "Internet inbound", sub: "customers", ic: (x, y) => TILE("res-internet", x, y, 72) },
  { n: "Third-party", sub: "partners", ic: (x, y) => TILE("res-users", x, y, 72) },
  { n: "Data center", sub: "Direct Connect", ic: (x, y) => IC("service-direct-connect", x, y, 72) },
  { n: "Office network", sub: "VPN", ic: (x, y) => IC("service-site-to-site-vpn", x, y, 72) },
];
const HX = 864, HY = 440;
const acct = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="rgba(14,19,60,0.92)" stroke="${PINK}" stroke-width="4"/>${IC("group-account", x - 2, y - 2, 56)}`;
const ln = (id, d) => `<path id="s32-${id}" pathLength="1" d="${d}" fill="none" stroke="${PURPLE}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>`;
const att = (id, x, y) => `<g id="s32-${id}">${IC("res-transit-gateway-attachment", x, y, 48)}</g>`;
const chip = (id, x, w, text, col) => `<g id="s32-${id}"><rect x="${x}" y="652" width="${w}" height="64" rx="16" fill="rgba(255,255,255,0.07)" stroke="${col}" stroke-width="3"/>${T(x + w / 2, 697, text, { a: "middle" })}</g>`;
let s = `<defs><radialGradient id="s32-sphere" cx="35%" cy="30%" r="75%"><stop offset="0" stop-color="#fff2cc"/><stop offset="0.35" stop-color="#ffb43a"/><stop offset="1" stop-color="#e07800"/></radialGradient><radialGradient id="s32-glow"><stop offset="0" stop-color="#ff9900" stop-opacity="0.75"/><stop offset="1" stop-color="#ff9900" stop-opacity="0"/></radialGradient></defs>`;
// Network account with the hub
s += `<g id="s32-net">${acct(664, 300, 400, 320)}${T(732, 342, "Network")}</g>`;
s += `<g id="s32-hub">${IC("service-transit-gateway", HX - 56, HY - 56, 112)}</g><g id="s32-hublbl">${T(HX, 570, "Transit Gateway", { a: "middle" })}</g>`;
// Team workload accounts on the right
teams.forEach((t, i) => {
  const y = 10 + i * 122, cy = y + 48;
  s += ln("tl" + i, `M${HX + 56} ${HY} H1180 V${cy} H1288`);
  s += `<g id="s32-t${i}">${acct(1288, y, 440, 96)}${T(1356, y + 62, t)}${IC("res-vpc", 1288 + 440 - 80, y + 16, 64)}</g>`;
  s += att("ta" + i, 1208, cy - 24);
});
// Edge accounts on the left
edges.forEach((e, i) => {
  const y = i * 160, cy = y + 70;
  s += ln("el" + i, `M438 ${cy} H560 V${HY} H${HX - 56}`);
  s += `<g id="s32-e${i}">${acct(2, y, 436, 140)}${T(70, y + 40, e.n)}${e.ic(22, y + 56)}${T(112, y + 110, e.sub, { fill: ICE })}</g>`;
  s += att("ea" + i, 458, cy - 24);
});
// Security account with the inspection VPC
s += ln("sl", `M912 240 V${HY - 56}`);
s += `<g id="s32-sec">${acct(604, 0, 520, 240)}${T(672, 42, "Security")}<rect x="628" y="62" width="472" height="110" fill="rgba(122,161,22,0.08)" stroke="${GREEN}" stroke-width="3"/>${IC("group-vpc", 630, 64, 48)}${TILE("res-firewall", 692, 98, 64)}${T(776, 148, "Inspection VPC")}</g>`;
s += att("sa", 888, 246);
s += `<g id="s32-flow">${T(864, 218, "every flow passes here", { a: "middle", fill: ORANGE })}</g>`;
// Why one account each
s += chip("c0", 284, 392, "own permissions", OK) + chip("c1", 706, 252, "own logs", ICE) + chip("c2", 988, 456, "small blast radius", ORANGE);
const pk = (id) => `<g id="s32-${id}" opacity="0"><circle r="30" fill="url(#s32-glow)"/><circle r="13" fill="url(#s32-sphere)"/></g>`;
s += `<g id="s32-ambg" class="amb">${pk("amb")}</g>`;
fs.writeFileSync(path.join(dir, "32.html"), `<svg id="s32-svg" xmlns="http://www.w3.org/2000/svg" width="1728" height="720" viewBox="0 0 1728 720" style="position:absolute;left:0;top:0;overflow:visible">${s}</svg>\n`);
console.log("32.html written");
