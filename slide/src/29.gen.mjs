// Generates 29.html (slide 29, centralized egress: five team NAT gateways give way to one egress VPC behind the hub).
// Run: node slide/src/29.gen.mjs. Timeline and loop are written by hand in 29.js and 29.live.js.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const dir = path.dirname(fileURLToPath(import.meta.url));
const IC = (f, x, y, s) => `<image href="assets/aws-icons/${f}.svg" x="${x}" y="${y}" width="${s}" height="${s}"/>`;
const T = (x, y, text, o = {}) => `<text x="${x}" y="${y}" text-anchor="${o.a ?? "start"}" font-size="${o.size ?? 40}" font-weight="${o.w ?? 700}" fill="${o.fill ?? "#fff"}"${o.mono ? ' font-family="Consolas, Courier New, monospace"' : ""}>${text}</text>`;
const GREEN = "#7aa116", PURPLE = "#8c4fff", ICE = "#cbd5f5";
const teams = ["Mobile App", "Payments", "Fraud", "Lending", "Data"];
const MID = 290;
let s = `<defs><radialGradient id="s29-sphere" cx="35%" cy="30%" r="75%"><stop offset="0" stop-color="#fff2cc"/><stop offset="0.35" stop-color="#ffb43a"/><stop offset="1" stop-color="#e07800"/></radialGradient><radialGradient id="s29-glow"><stop offset="0" stop-color="#ff9900" stop-opacity="0.75"/><stop offset="1" stop-color="#ff9900" stop-opacity="0"/></radialGradient></defs>`;
// Team VPCs, each with its own NAT gateway
teams.forEach((t, i) => {
  const y = i * 120;
  s += `<g id="s29-t${i}"><rect x="2" y="${y + 2}" width="376" height="96" rx="6" fill="rgba(122,161,22,0.08)" stroke="${GREEN}" stroke-width="3"/>${IC("group-vpc", 12, y + 26, 48)}${T(72, y + 63, t)}</g>`;
  s += `<g id="s29-nat${i}">${IC("res-nat-gateway", 290, y + 14, 72)}</g>`;
});
// Counters
s += `<g id="s29-c5"><rect x="2" y="622" width="696" height="118" rx="24" fill="rgba(255,153,0,0.10)" stroke="#ff9900" stroke-width="3"/>${T(40, 706, "5", { size: 88, fill: "#ff9900" })}${T(110, 697, "NAT gateways, one per team")}</g>`;
s += `<g id="s29-c2"><rect x="2" y="622" width="696" height="118" rx="24" fill="rgba(255,153,0,0.10)" stroke="#ff9900" stroke-width="3"/>${T(40, 706, "2", { size: 88, fill: "#ff9900" })}${T(110, 697, "NAT gateways, one per AZ")}</g>`;
// Route chip (F2) and trade-off chip (F4) share one slot
s += `<g id="s29-route"><rect x="730" y="622" width="996" height="118" rx="24" fill="rgba(140,79,255,0.14)" stroke="${PURPLE}" stroke-width="3"/>${T(762, 697, "Every team VPC: 0.0.0.0/0 -&gt; hub", { mono: true })}</g>`;
s += `<g id="s29-trade"><rect x="730" y="622" width="996" height="118" rx="24" fill="rgba(255,153,0,0.12)" stroke="#ff9900" stroke-width="3"/>${T(762, 676, "NAT gateway: 0.059 USD per hour,")}${T(762, 724, "but 0.02 USD per GB through the hub", { fill: "#ff9900" })}</g>`;
// Spokes and hub
teams.forEach((t, i) => { s += `<path id="s29-sp${i}" pathLength="1" d="M380 ${50 + i * 120} L504 ${MID}" fill="none" stroke="${PURPLE}" stroke-width="6" stroke-linecap="round"/>`; });
s += `<g id="s29-hub">${IC("service-transit-gateway", 504, MID - 56, 112)}</g>${`<g id="s29-hublbl">${T(580, MID + 110, "Transit", { a: "middle" })}${T(580, MID + 156, "Gateway", { a: "middle" })}</g>`}`;
// Egress VPC in the Network account
s += `<g id="s29-egress"><rect x="740" y="2" width="760" height="576" rx="6" fill="rgba(122,161,22,0.06)" stroke="${GREEN}" stroke-width="3"/>${IC("group-vpc", 750, 8, 48)}${T(810, 44, "Egress VPC, Network account")}</g>`;
const NATY = [160, 420];
["a", "b"].forEach((az, i) => {
  const cy = NATY[i];
  s += `<g id="s29-az${az}"><rect x="1000" y="${cy - 96}" width="300" height="${i ? 200 + 6 : 200 + 6}" rx="4" fill="none" stroke="${ICE}" stroke-width="3" stroke-dasharray="10 8"/>${T(1014, cy - 58, "AZ " + az, { fill: ICE })}</g>`;
  s += `<g id="s29-nt${az}">${IC("res-nat-gateway", 1102, cy - 48, 96)}${T(1150, cy + 86, "NAT gateway", { a: "middle" })}</g>`;
});
s += `<g id="s29-fw">${IC("service-network-firewall", 774, MID - 56, 112)}${T(830, MID + 100, "Firewall", { a: "middle" })}</g>`;
s += `<g id="s29-igw">${IC("res-internet-gateway", 1352, MID - 48, 96)}${T(1400, MID + 86, "Internet", { a: "middle" })}${T(1400, MID + 130, "gateway", { a: "middle" })}</g>`;
s += `<g id="s29-net"><rect x="1574" y="${MID - 56}" width="112" height="112" rx="20" fill="#dfe6f5"/>${IC("res-internet", 1582, MID - 48, 96)}${T(1630, MID + 86, "Internet", { a: "middle" })}</g>`;
const line = (id, d) => `<path id="s29-${id}" pathLength="1" d="${d}" fill="none" stroke="${ICE}" stroke-width="5" stroke-linecap="round"/>`;
s += line("lhf", `M616 ${MID} H774`) + line("lfa", `M886 ${MID} C 950 ${MID} 960 160 1102 160`) + line("lfb", `M886 ${MID} C 950 ${MID} 960 420 1102 420`);
s += line("lai", `M1198 160 C 1290 160 1300 ${MID} 1352 ${MID}`) + line("lbi", `M1198 420 C 1290 420 1300 ${MID} 1352 ${MID}`) + line("lin", `M1448 ${MID} H1582`);
// Rest-state packet of beat 3 and the ambient packets
const pk = (id, o = 1) => `<g id="s29-${id}" opacity="${o}"><circle r="30" fill="url(#s29-glow)"/><circle r="13" fill="url(#s29-sphere)"/></g>`;
s += pk("pk", 0);
s += `<g id="s29-ambg" class="amb">${pk("amb", 0)}</g>`;
s += `<g id="s29-ambn" class="amb">${[0, 1, 2, 3, 4].map((i) => `<circle id="s29-nd${i}" cx="368" cy="${50 + i * 120}" r="10" fill="#ff9900" opacity="0"/>`).join("")}</g>`;
fs.writeFileSync(path.join(dir, "29.html"), `<svg id="s29-svg" xmlns="http://www.w3.org/2000/svg" width="1728" height="760" viewBox="0 0 1728 760" style="position:absolute;left:0;top:0;overflow:visible">${s}</svg>\n`);
console.log("29.html written");
