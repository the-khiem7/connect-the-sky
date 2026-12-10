// Generates 30.html (slide 30, one VPN or Direct Connect attachment on the hub links core banking to every team).
// Run: node slide/src/30.gen.mjs. Timeline and loop are written by hand in 30.js and 30.live.js.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const dir = path.dirname(fileURLToPath(import.meta.url));
const IC = (f, x, y, s) => `<image href="assets/aws-icons/${f}.svg" x="${x}" y="${y}" width="${s}" height="${s}"/>`;
const T = (x, y, text, o = {}) => `<text x="${x}" y="${y}" text-anchor="${o.a ?? "start"}" font-size="${o.size ?? 40}" font-weight="${o.w ?? 700}" fill="${o.fill ?? "#fff"}"${o.mono ? ' font-family="Consolas, Courier New, monospace"' : ""}>${text}</text>`;
const GREEN = "#7aa116", PURPLE = "#8c4fff", ICE = "#cbd5f5", ORANGE = "#ff9900";
const teams = ["Mobile App", "Payments", "Fraud", "Lending", "Data"];
const HX = 800, HY = 380, VX = 1350, VW = 378;
const ry = (i) => 140 + i * 120; // centre of team row i
let s = `<defs><radialGradient id="s30-sphere" cx="35%" cy="30%" r="75%"><stop offset="0" stop-color="#fff2cc"/><stop offset="0.35" stop-color="#ffb43a"/><stop offset="1" stop-color="#e07800"/></radialGradient><radialGradient id="s30-glow"><stop offset="0" stop-color="#ff9900" stop-opacity="0.75"/><stop offset="1" stop-color="#ff9900" stop-opacity="0"/></radialGradient></defs>`;
// Bank data center with core banking
s += `<g id="s30-dc"><rect x="2" y="150" width="336" height="460" rx="4" fill="rgba(203,213,245,0.06)" stroke="${ICE}" stroke-width="3"/>${IC("group-corporate-data-center", 10, 156, 48)}${T(70, 192, "Data center")}<rect x="112" y="258" width="116" height="116" rx="20" fill="#dfe6f5"/>${IC("res-server", 122, 268, 96)}${T(170, 410, "Core banking", { a: "middle" })}${T(170, 470, "172.16.0.0/16", { a: "middle", mono: true, fill: ORANGE })}</g>`;
// Hub, spokes and team VPCs
teams.forEach((t, i) => {
  const y = ry(i) - 50;
  s += `<path id="s30-sp${i}" pathLength="1" d="M${HX + 56} ${HY} L${VX} ${ry(i)}" fill="none" stroke="${PURPLE}" stroke-width="6" stroke-linecap="round"/>`;
  s += `<g id="s30-v${i}"><rect x="${VX + 2}" y="${y + 2}" width="${VW - 4}" height="96" rx="6" fill="rgba(122,161,22,0.08)" stroke="${GREEN}" stroke-width="3"/>${IC("group-vpc", VX + 12, y + 26, 48)}${T(VX + 72, y + 63, t)}</g>`;
});
s += `<g id="s30-hub">${IC("service-transit-gateway", HX - 56, HY - 56, 112)}</g><g id="s30-hublbl">${T(HX + 30, HY + 110, "Transit", { a: "middle" })}${T(HX + 30, HY + 156, "Gateway", { a: "middle" })}</g>`;
// Five per-VPC links, each with its own VPN, crossed out
teams.forEach((t, i) => {
  s += `<path id="s30-lk${i}" pathLength="1" d="M340 ${HY} L${VX} ${ry(i)}" fill="none" stroke="#ff9900" stroke-width="5" stroke-dasharray="1" stroke-linecap="round"/>`;
});
s += `<g id="s30-lkx"><circle cx="545" cy="${HY}" r="44" fill="#ff5c5c" stroke="#141b4d" stroke-width="4"/><path d="M527 ${HY - 18} L563 ${HY + 18} M563 ${HY - 18} L527 ${HY + 18}" stroke="#fff" stroke-width="9" stroke-linecap="round"/></g>`;
s += `<g id="s30-lklbl"><rect x="350" y="20" width="840" height="76" rx="20" fill="rgba(255,92,92,0.14)" stroke="#ff5c5c" stroke-width="3"/>${T(770, 74, "Peering cannot share one link home", { a: "middle" })}</g>`;
// One attachment on the hub
s += `<path id="s30-att" pathLength="1" d="M338 ${HY} L${HX - 56} ${HY}" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round"/>`;
s += `<g id="s30-attico">${IC("service-site-to-site-vpn", 455, HY - 100, 80)}${IC("service-direct-connect", 545, HY - 100, 80)}${T(540, HY - 128, "VPN or", { a: "middle" })}</g>`;
s += `<g id="s30-attlbl">${T(540, HY + 70, "Direct Connect", { a: "middle" })}</g>`;
// Route table card (zoomed)
s += `<g id="s30-rt"><rect x="400" y="2" width="720" height="214" rx="16" fill="#0d1330" stroke="${PURPLE}" stroke-width="3"/>${IC("res-router", 424, 14, 64)}${T(504, 62, "Hub route table")}${T(430, 116, "10.1.0.0/16 -&gt; Payments", { mono: true, fill: ICE })}<rect x="416" y="136" width="688" height="64" rx="12" fill="rgba(255,153,0,0.18)" stroke="${ORANGE}" stroke-width="3"/>${T(430, 182, "172.16.0.0/16 -&gt; vpn", { mono: true, fill: ORANGE })}</g>`;
const pk = (id) => `<g id="s30-${id}" opacity="0"><circle r="30" fill="url(#s30-glow)"/><circle r="13" fill="url(#s30-sphere)"/></g>`;
s += pk("pk") + `<g id="s30-ambg" class="amb">${pk("amb")}</g><g id="s30-ambf" class="amb"><path id="s30-fl" d="M338 ${HY} L${HX - 56} ${HY}" fill="none" stroke="${ORANGE}" stroke-width="6" stroke-dasharray="8 22" stroke-linecap="round"/></g>`;
fs.writeFileSync(path.join(dir, "30.html"), `<svg id="s30-svg" xmlns="http://www.w3.org/2000/svg" width="1728" height="760" viewBox="0 0 1728 760" style="position:absolute;left:0;top:0;overflow:visible">${s}</svg>\n`);
console.log("30.html written");
