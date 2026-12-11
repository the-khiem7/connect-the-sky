// Generates 62.html (slide 62, SkyBank's split of duties: the Network account routes, the Security account decides what passes).
// Run: node slide/src/62.gen.mjs. Timeline and loop are written by hand in 62.js and 62.live.js.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const dir = path.dirname(fileURLToPath(import.meta.url));
const IC = (f, x, y, s) => `<image href="assets/aws-icons/${f}.svg" x="${x}" y="${y}" width="${s}" height="${s}"/>`;
const TILE = (f, x, y, s) => `<rect x="${x}" y="${y}" width="${s}" height="${s}" rx="12" fill="#dfe6f5"/>${IC(f, x + 7, y + 7, s - 14)}`;
const T = (x, y, text, o = {}) => `<text x="${x}" y="${y}" text-anchor="${o.a ?? "start"}" font-size="${o.size ?? 40}" font-weight="${o.w ?? 700}" fill="${o.fill ?? "#fff"}">${text}</text>`;
const PINK = "#e7157b", ICE = "#cbd5f5", ORANGE = "#ff9900", OK = "#3ddc84", PURPLE = "#8c4fff";
const box = (id, x, title, rows, team, col) => {
  let s = `<g id="s62-${id}"><rect x="${x}" y="2" width="836" height="510" fill="rgba(14,19,60,0.92)" stroke="${PINK}" stroke-width="4"/>${IC("group-account", x - 2, 0, 56)}${T(x + 68, 44, title)}`;
  rows.forEach((r, i) => { const y = 92 + i * 96; s += r.ic(x + 34, y) + T(x + 124, y + 50, r.t, { w: 400 }); });
  s += `</g><g id="s62-${id}b"><rect x="${x + 24}" y="392" width="440" height="96" rx="16" fill="rgba(255,255,255,0.06)" stroke="${col}" stroke-width="3"/>${TILE("res-users", x + 42, 408, 64)}${T(x + 124, 454, team, { fill: col })}</g>`;
  return s;
};
let s = "";
s += box("net", 2, "Network account", [
  { ic: (x, y) => IC("service-transit-gateway", x, y, 64), t: "Transit Gateway" },
  { ic: (x, y) => IC("res-transit-gateway-attachment", x + 4, y + 4, 56), t: "route tables, attachments" },
], "Network team", PURPLE);
s += box("sec", 890, "Security account", [
  { ic: (x, y) => TILE("res-firewall", x, y, 64), t: "inspection VPC" },
  { ic: (x, y) => IC("service-network-firewall", x + 4, y + 4, 56), t: "firewall rules, logs" },
], "Security team", ORANGE);
s += `<ellipse class="amb" id="s62-ping" cx="68" cy="124" rx="40" ry="40" fill="none" stroke="${PURPLE}" stroke-width="4" opacity="0"/>`;
// The two change requests (F2): each lands only in the account of the team that owns it
const req = (id, x, text, col) => `<g id="s62-${id}"><rect x="${x}" y="286" width="350" height="84" rx="14" fill="rgba(14,19,60,1)" stroke="${col}" stroke-width="3"/>${T(x + 24, 341, text)}<circle cx="${x + 310}" cy="328" r="24" fill="${OK}"/><path d="M${x + 298} 328 L${x + 308} 338 L${x + 324} 318" fill="none" stroke="#0a0f3a" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></g>`;
s += req("q0", 468, "new route", PURPLE) + req("q1", 1356, "new rule", ORANGE);
// Why two accounts (F3)
const chip = (id, x, w, text, col) => `<g id="s62-${id}"><rect x="${x}" y="560" width="${w}" height="80" rx="18" fill="rgba(255,255,255,0.07)" stroke="${col}" stroke-width="3"/>${T(x + w / 2, 614, text, { a: "middle" })}</g>`;
s += chip("c0", 96, 420, "own permissions", OK) + chip("c1", 586, 300, "own logs", ICE) + chip("c2", 956, 500, "small blast radius", ORANGE);
fs.writeFileSync(path.join(dir, "62.html"), `<svg id="s62-svg" xmlns="http://www.w3.org/2000/svg" width="1728" height="720" viewBox="0 0 1728 720" style="position:absolute;left:0;top:0;overflow:visible">${s}</svg>\n`);
console.log("62.html written");
