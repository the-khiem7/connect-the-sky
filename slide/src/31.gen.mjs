// Generates 31.html (slide 31, two lanes from the bank's data center to the hub: VPN over the internet, Direct Connect through a colocation).
// Run: node slide/src/31.gen.mjs. Timeline and loop are written by hand in 31.js and 31.live.js.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const dir = path.dirname(fileURLToPath(import.meta.url));
const IC = (f, x, y, s) => `<image href="assets/aws-icons/${f}.svg" x="${x}" y="${y}" width="${s}" height="${s}"/>`;
const T = (x, y, text, o = {}) => `<text x="${x}" y="${y}" text-anchor="${o.a ?? "start"}" font-size="${o.size ?? 40}" font-weight="${o.w ?? 700}" fill="${o.fill ?? "#fff"}"${o.mono ? ' font-family="Consolas, Courier New, monospace"' : ""}>${text}</text>`;
const ICE = "#cbd5f5", ORANGE = "#ff9900", GREEN = "#3ddc84";
const HX = 1590, HY = 345, AY = 140, BY = 520;
const chip = (id, x, y, w, text, col) => `<g id="s31-${id}"><rect x="${x}" y="${y}" width="${w}" height="68" rx="16" fill="rgba(255,255,255,0.07)" stroke="${col}" stroke-width="3"/>${T(x + w / 2, y + 48, text, { a: "middle" })}</g>`;
const path_ = (id, d, col, w, extra = "") => `<path id="s31-${id}" pathLength="1" d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round"${extra}/>`;
let s = `<defs><radialGradient id="s31-sphere" cx="35%" cy="30%" r="75%"><stop offset="0" stop-color="#fff2cc"/><stop offset="0.35" stop-color="#ffb43a"/><stop offset="1" stop-color="#e07800"/></radialGradient><radialGradient id="s31-glow"><stop offset="0" stop-color="#ff9900" stop-opacity="0.75"/><stop offset="1" stop-color="#ff9900" stop-opacity="0"/></radialGradient></defs>`;
s += `<g id="s31-dc"><rect x="2" y="40" width="296" height="610" rx="4" fill="rgba(203,213,245,0.06)" stroke="${ICE}" stroke-width="3"/>${IC("group-corporate-data-center", 10, 46, 48)}${T(70, 82, "Data center")}<rect x="92" y="250" width="116" height="116" rx="20" fill="#dfe6f5"/>${IC("res-server", 102, 260, 96)}${T(150, 410, "Core banking", { a: "middle" })}</g>`;
s += `<g id="s31-hub">${IC("service-transit-gateway", HX - 56, HY - 56, 112)}</g><g id="s31-hublbl">${T(HX, HY + 110, "Transit", { a: "middle" })}${T(HX, HY + 156, "Gateway", { a: "middle" })}</g>`;
// Lane A: Site-to-Site VPN over the internet
const A1 = `M300 ${AY} H700`, A2 = `M1050 ${AY} H1400 L1527 ${HY - 15}`;
s += `<g id="s31-la">` + T(340, 66, "Site-to-Site VPN") +
  path_("la1", A1, ICE, 6) + path_("la2", A2, ICE, 6) +
  path_("la1d", A1, ICE, 6, ' stroke-dasharray="0.03 0.025" opacity="0"') + path_("la2d", A2, ICE, 6, ' stroke-dasharray="0.03 0.025" opacity="0"') +
  `<g id="s31-laico">${IC("service-site-to-site-vpn", 330, AY - 40, 80)}<rect x="738" y="${AY - 56}" width="112" height="112" rx="20" fill="#dfe6f5"/>${IC("res-internet", 746, AY - 48, 96)}${T(870, AY + 14, "Internet", { fill: ICE })}</g>` +
  `<g id="s31-lalock" transform="translate(600 ${AY})"><circle r="32" fill="#141b4d" stroke="${GREEN}" stroke-width="4"/><rect x="-13" y="-3" width="26" height="20" rx="4" fill="${GREEN}"/><path d="M-8 -3 V-10 a8 8 0 0 1 16 0 V-3" fill="none" stroke="${GREEN}" stroke-width="4.5"/></g>` +
  chip("lac1", 340, 205, 640, "encrypted, set up in hours", GREEN) + chip("lac2", 1000, 205, 420, "1.25 Gbps per tunnel", ICE) +
  `</g>`;
// Lane B: Direct Connect through a colocation
const B1 = `M300 ${BY} H700`, B2 = `M1110 ${BY} H1400 L1527 ${HY + 15}`;
s += `<g id="s31-lb">` + T(340, 446, "Direct Connect through a colocation") +
  path_("lb1", B1, "#fff", 10) + path_("lb2", B2, "#fff", 10) +
  `<g id="s31-lbico">${IC("service-direct-connect", 330, BY - 40, 80)}<rect x="738" y="${BY - 56}" width="112" height="112" rx="20" fill="#dfe6f5"/>${IC("res-office-building", 746, BY - 48, 96)}${T(870, BY + 14, "Colocation", { fill: ICE })}</g>` +
  chip("lbc1", 340, 575, 400, "1, 10, 100 Gbps", ORANGE) + chip("lbc2", 760, 575, 780, "steady latency, weeks to deliver", ICE) +
  `</g>`;
// Beat 3: roles and the label
s += `<g id="s31-tagb"><rect x="860" y="22" width="190" height="56" rx="28" fill="none" stroke="${ICE}" stroke-width="3" stroke-dasharray="10 8"/>${T(955, 63, "backup", { a: "middle", fill: ICE })}</g>`;
s += `<g id="s31-tagp"><rect x="1170" y="402" width="230" height="56" rx="28" fill="rgba(61,220,132,0.16)" stroke="${GREEN}" stroke-width="3"/>${T(1285, 443, "primary", { a: "middle", fill: GREEN })}</g>`;
s += `<g id="s31-hyb">${T(820, 366, "hybrid cloud", { a: "middle", size: 64, fill: ORANGE })}</g>`;
const pk = (id) => `<g id="s31-${id}" opacity="0"><circle r="30" fill="url(#s31-glow)"/><circle r="13" fill="url(#s31-sphere)"/></g>`;
s += `<g id="s31-ambA" class="amb">${pk("pa")}</g><g id="s31-ambB" class="amb">${pk("pb")}</g>`;
fs.writeFileSync(path.join(dir, "31.html"), `<svg id="s31-svg" xmlns="http://www.w3.org/2000/svg" width="1728" height="710" viewBox="0 0 1728 710" style="position:absolute;left:0;top:0;overflow:visible">${s}</svg>\n`);
console.log("31.html written");
