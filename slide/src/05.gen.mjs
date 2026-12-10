// Generates 05.html, 05.js and 05.live.js (slide 05, CIDR explained). Run: node slide/src/05.gen.mjs
// Body is 1728 x 760 (one-line title). The address uses the monospace advance CW so the octet brackets sit under the
// right characters; slide 04 ends on the same figure (label centre at body y 80 on both slides).
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
// Write next to this file, so the output lands in slide/src whatever folder the generator runs from.
const dir = path.dirname(fileURLToPath(import.meta.url));
const MONO = "Consolas, 'Courier New', monospace";
const FS = 112, CW = 61.6; // 0.55 em per character
const ADDR = "10.0.0.0/16", ax0 = 864 - (ADDR.length * CW) / 2, AY = 135;
const oct = [[0, 2], [3, 1], [5, 1], [7, 1]]; // [first character, length] of the four octets
const CY = "#00a4a6", OR = "#ff9900", ICE = "#cbd5f5", RED = "#ff5c5c";
const T = (x, y, txt, o = {}) => `<text x="${x}" y="${y}" font-size="${o.fs ?? 40}" font-weight="${o.w ?? 700}" fill="${o.fill ?? "#fff"}" text-anchor="${o.a ?? "start"}"${o.id ? ` id="${o.id}"` : ""}${o.mono ? ` font-family="${MONO}"` : ""}${o.extra ?? ""}>${txt}</text>`;

const addr = T(864, AY, ADDR, { a: "middle", fs: FS, fill: OR, mono: true, id: "s05-addr", extra: ` textLength="${ADDR.length * CW}" lengthAdjust="spacing" stroke="#0a0f3a" stroke-width="7" paint-order="stroke" stroke-linejoin="round"` });

// F1: brackets under the four octets and the sum
let br = "";
oct.forEach(([i, n]) => {
  const x1 = ax0 + i * CW + 4, x2 = ax0 + (i + n) * CW - 4;
  br += `<path d="M${x1} 162 v14 h${x2 - x1} v-14" fill="none" stroke="${CY}" stroke-width="4"/>` + T((x1 + x2) / 2, 224, "8 bits", { a: "middle", fill: ICE, w: 400 });
});
const f1 = `<g id="s05-oct">${br}</g>` + T(864, 330, "4 octets x 8 bits = 32 bits", { a: "middle", fs: 56, id: "s05-sum" });

// F2: 32 cells, 16 locked, 16 free; counter doubling to 65,536
const CELL = 40, GAP = 4, OG = 36, R0 = 114, RY = 392;
const cx0 = (i) => R0 + Math.floor(i / 8) * (8 * (CELL + GAP) - GAP + OG) + (i % 8) * (CELL + GAP);
let cells = "", flk = "";
for (let i = 0; i < 32; i++) {
  const locked = i < 16;
  cells += `<rect id="s05-c${i}" x="${cx0(i)}" y="${RY}" width="${CELL}" height="${CELL}" fill="rgba(0,0,0,0)" stroke="${ICE}" stroke-width="3"/>`;
  if (i >= 16) flk += `<rect class="amb" id="s05-f${i - 16}" x="${cx0(i)}" y="${RY}" width="${CELL}" height="${CELL}" fill="${CY}" opacity="0"/>`;
}
const L1 = cx0(0), L2 = cx0(15) + CELL, F1x = cx0(16), F2x = cx0(31) + CELL;
const brk = (x1, x2, c, txt, tc) => `<path d="M${x1} 452 v14 h${x2 - x1} v-14" fill="none" stroke="${c}" stroke-width="4"/>` + T((x1 + x2) / 2, 518, txt, { a: "middle", fill: tc });
let nums = "";
nums = T(890, 650, (2 ** 16).toLocaleString("en-US"), { a: "end", fs: 80, id: "s05-num" });
const f2 = `<g id="s05-cellsg">${cells}</g><g id="s05-flkg">${flk}</g><g id="s05-lockinfo">${brk(L1, L2, OR, "16 bits locked", OR)}${brk(F1x, F2x, CY, "16 bits free", "#4fd1d3")}</g>
<g id="s05-count"><text x="600" y="650" font-size="80" font-weight="700" fill="#fff" text-anchor="end">2<tspan dy="-32" font-size="52">16</tspan><tspan dy="32"> =</tspan></text>${nums}${T(910, 650, "addresses", { fs: 56, fill: ICE, w: 400 })}</g>`;

// F3: prefix table with a locked-bit strip per row
const rows = [["/16", 16, "65,536"], ["/20", 20, "4,096"], ["/24", 24, "256"], ["/28", 28, "16"]];
let tbl = T(290, 250, "prefix", { fill: ICE, w: 400 }) + T(510, 250, "locked bits", { fill: ICE, w: 400 }) + T(1440, 250, "addresses", { fill: ICE, w: 400, a: "end" });
rows.forEach(([p, L, n], r) => {
  const y = 345 + r * 100;
  let st = "";
  for (let i = 0; i < 32; i++) st += `<rect x="${510 + i * 14}" y="${y - 46}" width="12" height="40" ${i < L ? `fill="${OR}" stroke="${OR}"` : `fill="none" stroke="${CY}"`} stroke-width="2"/>`;
  tbl += `<g id="s05-r${r}">${T(290, y, p, { fs: 64, mono: true })}${st}${T(1440, y, n, { fs: 72, a: "end", fill: "#fff" })}</g>`;
});
const f3 = `<g id="s05-tbl">${tbl}</g>`;

// F4: a /24 subnet drawn as 256 cells, five of them kept by AWS
const GX = 300, GY = 266, P = 24;
const kept = [0, 1, 2, 3, 255];
let grid = T(GX, 242, "subnet 10.0.1.0/24", { mono: true, fill: OR });
for (let i = 0; i < 256; i++) {
  const x = GX + (i % 16) * P, y = GY + Math.floor(i / 16) * P, k = kept.includes(i);
  grid += `<rect x="${x}" y="${y}" width="22" height="22" ${k ? `fill="${RED}" stroke="${RED}"` : `fill="rgba(0,164,166,0.18)" stroke="${CY}"`} stroke-width="2"/>`;
  if (k) grid += `<path d="M${x + 4} ${y + 4} L${x + 18} ${y + 18} M${x + 18} ${y + 4} L${x + 4} ${y + 18}" stroke="#0a0f3a" stroke-width="3" stroke-linecap="round"/><rect class="amb" id="s05-k${kept.indexOf(i)}" x="${x - 2}" y="${y - 2}" width="26" height="26" fill="none" stroke="${RED}" stroke-width="3"/>`;
}
const f4 = `<g id="s05-grid">${grid}${T(810, 340, "5 addresses kept by AWS", { fs: 56, fill: RED })}${T(810, 404, "the first four and the last one", { fill: ICE, w: 400 })}<g id="s05-range"><rect x="810" y="470" width="600" height="92" rx="46" fill="${OR}"/>${T(1110, 534, "VPC: /16 to /28", { fs: 56, fill: "#141b4d", a: "middle" })}</g></g>`;

const html = `<svg id="s05-svg" xmlns="http://www.w3.org/2000/svg" width="1728" height="760" viewBox="0 0 1728 760" style="position:absolute;left:0;top:0;overflow:hidden" font-family="Arimo, Arial, sans-serif">
<g id="s05-world" transform="translate(0,-15)">
${addr}
${f1}
${f2}
${f3}
${f4}
</g>
</svg>
`;
fs.writeFileSync(path.join(dir, "05.html"), html);

const hide = ["oct", "sum", "cellsg", "flkg", "lockinfo", "count", "tbl", "grid"];
let js = `// Generated by 05.gen.mjs; edit the generator, not this file.
// Beat 1 (rest at F1): the address from slide 04 in four octets
tl.set([${hide.map((k) => `S + "-${k}"`).join(", ")}], { opacity: 0 }, 0);
tl.fromTo(S + "-addr", { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "none" }, 0.2);
tl.fromTo(S + "-oct", { opacity: 0, y: -16 }, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out", immediateRender: false }, 0.5);
tl.fromTo(S + "-sum", { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out", immediateRender: false }, 0.9);
tl.fromTo(S + "-cellsg", { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out", immediateRender: false }, 1.1);
beat(2); // 16 cells lock, 16 stay free: 2^16 = 65,536 addresses
for (let i = 0; i < 16; i++) tl.fromTo(S + "-c" + i, { fill: "rgba(255,153,0,0)", stroke: "#cbd5f5" }, { fill: "#ff9900", stroke: "#ff9900", duration: 0.3, immediateRender: false }, 2.0 + i * 0.015);
for (let i = 16; i < 32; i++) tl.fromTo(S + "-c" + i, { stroke: "#cbd5f5" }, { stroke: "#00a4a6", duration: 0.3, immediateRender: false }, 2.0 + (i - 16) * 0.015);
tl.fromTo([S + "-lockinfo", S + "-flkg"], { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "power1.out", immediateRender: false }, 2.2);
tl.fromTo(S + "-count", { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none", immediateRender: false }, 2.3);
for (let i = 0; i < 16; i++) tl.fromTo(S + "-c" + (16 + i), { fill: "rgba(0,164,166,0)" }, { fill: "rgba(0,164,166,0.55)", duration: 0.15, immediateRender: false }, 2.6 + i * 0.04);
tl.fromTo(S + "-num", { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: "power2.out", immediateRender: false }, 2.8);
beat(3); // the prefix table
["oct", "sum", "cellsg", "flkg", "lockinfo", "count"].forEach((k) => tl.fromTo(S + "-" + k, { opacity: 1 }, { opacity: 0, duration: 0.4, immediateRender: false }, 4.2));
tl.fromTo(S + "-tbl", { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none", immediateRender: false }, 4.5);
for (let r = 0; r < 4; r++) tl.fromTo(S + "-r" + r, { opacity: 0, x: 40 }, { opacity: 1, x: 0, duration: 0.45, ease: "power2.out", immediateRender: false }, 4.5 + r * 0.12);
beat(4); // a subnet keeps five addresses; a VPC runs from /16 to /28
tl.fromTo(S + "-tbl", { opacity: 1 }, { opacity: 0, duration: 0.4, immediateRender: false }, 6.4);
tl.fromTo(S + "-grid", { opacity: 0 }, { opacity: 1, duration: 0.6, ease: "power1.out", immediateRender: false }, 6.7);
tl.fromTo(S + "-range", { scale: 0.9, transformOrigin: "50% 50%" }, { scale: 1, duration: 0.5, ease: "back.out(1.6)", transformOrigin: "50% 50%", immediateRender: false }, 7.3);
`;
fs.writeFileSync(path.join(dir, "05.js"), js);
const live = `// Generated by 05.gen.mjs; edit the generator, not this file. The free bits flicker; the five kept addresses pulse a red ring.
for (let i = 0; i < 16; i++) gsap.fromTo(S + "-f" + i, { opacity: 0.05 }, { opacity: 0.6, duration: 0.5 + (i % 5) * 0.12, ease: "sine.inOut", yoyo: true, repeat: forever, delay: (i * 0.23) % 1.7 });
for (let k = 0; k < 5; k++) gsap.fromTo(S + "-k" + k, { scale: 1, opacity: 0.9, transformOrigin: "50% 50%" }, { scale: 1.8, opacity: 0, transformOrigin: "50% 50%", duration: 1.4, ease: "power1.out", repeat: forever, delay: k * 0.15 });
`;
fs.writeFileSync(path.join(dir, "05.live.js"), live);
console.log("05 written");
