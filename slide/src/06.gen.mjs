// Generates 06.html and 06.js (slide 06, route table in the same isometric world as slide 04). Run: node slide/src/06.gen.mjs
import fs from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";
import "../../scripts/iso-theme.mjs";
import * as K from "../../scripts/iso-kit.mjs";
import { W, H, CAM3, CAM4, SUBZ, TOPZ, APP, IGW, NET, SUB_A, SUB_B, scene } from "./04.world.mjs";

const dir = path.dirname(fileURLToPath(import.meta.url));
const g = scene("s06");
const PZ = SUBZ + 14; // packet height above the ground
const pA = [APP.x, APP.y, PZ], pI = [IGW.x, IGW.y, PZ], pN = [NET.x, NET.y, PZ];
const pL = [SUB_B.x + SUB_B.w / 2, APP.y, PZ]; // local route target: the private subnet tile
const off = (a, b) => { const s = K.iso(...a), t = K.iso(...b); return [Math.round(t[0] - s[0]), Math.round(t[1] - s[1])]; };

const igw = K.billboard({ id: "s06-igw", ...IGW, z: TOPZ, icon: "res-internet-gateway", size: 96 });
const igwlbl = K.label({ id: "s06-igwlbl", ...IGW, z: TOPZ, text: "igw", anchor: "end", dx: -60, dy: -34 });
const [nx, ny] = K.iso(NET.x, NET.y, TOPZ);
const net = `<g id="s06-net"><rect x="${nx - 100}" y="${ny - 34}" width="200" height="64" rx="32" fill="rgba(10,15,58,0.85)" stroke="#ff9900" stroke-width="3" stroke-dasharray="12 8"/><text x="${nx}" y="${ny + 14}" text-anchor="middle" font-family="Arimo, Arial, sans-serif" font-size="40" font-weight="700" fill="#ff9900">Internet</text></g>`;
const outPath = `<path id="s06-outpath" d="${K.pathD([pA, pI, pN])}" fill="none" stroke="#ff9900" stroke-width="3" stroke-dasharray="10 10" stroke-opacity="0.55"/>`;
const localPath = `<path id="s06-localpath" d="${K.pathD([pA, pL])}" fill="none" stroke="#cbd5f5" stroke-width="3" stroke-dasharray="10 10" stroke-opacity="0.7"/>`;
const dot = K.packet({ id: "s06-dot", ...{ x: pA[0], y: pA[1], z: pA[2] } });
// Ambient layer (class amb, presented deck only): one wrapper per path, shown with its path, carrying a packet that keeps travelling it.
const ambL = `<g class="amb" id="s06-ambL" opacity="0">${K.packet({ id: "s06-pkL", x: pA[0], y: pA[1], z: pA[2] })}</g>`;
const ambO = `<g class="amb" id="s06-ambO" opacity="0">${K.packet({ id: "s06-pkO", x: pA[0], y: pA[1], z: pA[2] })}</g>`;

const scn = `<g id="s06-cam">` +
  `<g opacity="0.12">${g.cloud}</g><g opacity="0.12">${g.region}</g>` +
  [g.vpc, g.vpclbl, g.cidr, g.azA, g.azB, g.azAlbl, g.azBlbl, g.subA, g.subB, localPath, outPath, g.app, g.applbl, net, igw, igwlbl, ambL, ambO, dot].join("\n") + `</g>`;

const strip = (id, y, label, locked) => {
  let c = "";
  for (let i = 0; i < 32; i++) c += `<rect x="${96 + i * 16}" y="${y}" width="14" height="34" ${i < locked ? 'fill="#ff9900" stroke="#ff9900"' : 'fill="none" stroke="#cbd5f5"'} stroke-width="2"/>`;
  return `<g id="s06-${id}"><text x="0" y="${y + 30}" font-family="Consolas, 'Courier New', monospace" font-size="40" font-weight="700" fill="#fff">${label}</text>${c}</g>`;
};
const card = `<div id="s06-rt" class="sm-rt" style="left:1048px;top:20px;width:680px">
  <div class="rt-head"><span class="ico" role="img" aria-hidden="true" style="background-image:url('assets/aws-icons/res-router.svg');"></span>Route table</div>
  <table><thead><tr><th>Destination</th><th>Target</th></tr></thead><tbody>
    <tr id="s06-row1"><td>10.0.0.0/16</td><td>local</td></tr>
    <tr id="s06-row2"><td>0.0.0.0/0</td><td>igw</td></tr>
  </tbody></table>
  <p id="s06-igwnote" class="rt-note">igw = internet gateway</p>
</div>
<div id="s06-bits" class="sm-rt bits" style="left:1048px;top:388px;width:680px">
  <svg width="616" height="100" viewBox="0 0 616 100" aria-hidden="true">${strip("bitA", 4, "/16", 16)}${strip("bitB", 58, "/0", 0)}</svg>
  <p id="s06-bitcap" class="rt-note" style="margin:6px 0 0 0">no locked bit:<br><span style="color:#ff9900">matches everything</span></p>
</div>
<div id="s06-note" class="pill"><span class="ico" role="img" aria-hidden="true" style="background-image:url('assets/aws-icons/res-router.svg');"></span>The most specific route wins</div>
`;
fs.writeFileSync(path.join(dir, "06.html"), K.svg("s06", W, H, K.defs("s06") + scn) + card);

const [a1x, a1y] = off(pA, pI), [a2x, a2y] = off(pA, pN), [lx, ly] = off(pA, pL);
const o = "immediateRender: false";
const run = (at) => `
tl.fromTo(S + "-dot", { opacity: 0 }, { opacity: 1, duration: 0.08, ${o} }, ${at});
tl.fromTo(S + "-dot", { x: 0, y: 0 }, { x: ${a1x}, y: ${a1y}, duration: 0.55, ease: "none", ${o} }, ${at});
tl.fromTo(S + "-dot", { x: ${a1x}, y: ${a1y} }, { x: ${a2x}, y: ${a2y}, duration: 0.3, ease: "none", ${o} }, ${at + 0.55});
tl.fromTo(S + "-dot", { opacity: 1 }, { opacity: 0, duration: 0.08, ${o} }, ${at + 0.85});`;
const runLocal = (at) => `
tl.fromTo(S + "-dot", { opacity: 0 }, { opacity: 1, duration: 0.08, ${o} }, ${at});
tl.fromTo(S + "-dot", { x: 0, y: 0 }, { x: ${lx}, y: ${ly}, duration: 0.7, ease: "none", ${o} }, ${at});
tl.fromTo(S + "-dot", { opacity: 1 }, { opacity: 0, duration: 0.08, ${o} }, ${at + 0.7});`;
const c3 = CAM3, c4 = CAM4;
const js = `// Generated by 06.gen.mjs; edit the generator, not this file.
tl.set(S + "-dot", { x: 0, y: 0, opacity: 0 }, 0);
tl.set(S + "-bitA", { opacity: 0 }, 0);
// The camera starts where slide 04 ended and glides left and out to make room for the card
tl.fromTo(S + "-cam", { x: ${c3.x}, y: ${c3.y}, scale: ${c3.scale}, svgOrigin: "0 0" }, { x: ${c4.x}, y: ${c4.y}, scale: ${c4.scale}, svgOrigin: "0 0", duration: 1.0, ease: "power2.inOut" }, 0.2);
beat(2); // route table card with the local route; a packet takes the local route to the other subnet
tl.fromTo(S + "-rt", { opacity: 0, x: 80 }, { opacity: 1, x: 0, duration: 0.6, ease: "power3.out" }, 1.7);
tl.fromTo(S + "-localpath", { opacity: 0 }, { opacity: 1, duration: 0.4 }, 2.0);
tl.fromTo(S + "-row1 td", { backgroundColor: "rgba(255,153,0,0)" }, { backgroundColor: "rgba(255,153,0,0.25)", duration: 0.4 }, 2.1);${runLocal(2.3)}
beat(3); // 0.0.0.0/0 -> igw: the row, its bit strip with no locked bit, "matches everything"; the gateway appears and the packet goes out
tl.fromTo(S + "-row1 td", { backgroundColor: "rgba(255,153,0,0.25)" }, { backgroundColor: "rgba(255,153,0,0)", duration: 0.3, immediateRender: false }, 3.7);
tl.fromTo(S + "-row2", { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "power1.out" }, 3.7);
tl.fromTo(S + "-row2 td", { backgroundColor: "rgba(255,153,0,0)" }, { backgroundColor: "rgba(255,153,0,0.35)", duration: 0.4 }, 3.9);
tl.fromTo(S + "-igwnote", { opacity: 0 }, { opacity: 1, duration: 0.4 }, 4.0);
tl.fromTo(S + "-bits", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" }, 3.9);
tl.fromTo(S + "-bitcap", { opacity: 0 }, { opacity: 1, duration: 0.5 }, 4.3);
tl.fromTo(S + "-igw", { opacity: 0, y: -70 }, { opacity: 1, y: 0, duration: 0.5, ease: "back.out(1.5)" }, 3.8);
tl.fromTo(S + "-igwlbl", { opacity: 0 }, { opacity: 1, duration: 0.4 }, 4.1);
tl.fromTo(S + "-net", { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" }, 3.9);
tl.fromTo(S + "-outpath", { opacity: 0 }, { opacity: 1, duration: 0.4 }, 3.9);${run(4.3)}
beat(4); // the most specific route wins: /16 locks 16 bits, /0 locks none
tl.fromTo(S + "-bitA", { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "power1.out", immediateRender: false }, 5.6);
tl.fromTo(S + "-row2 td", { backgroundColor: "rgba(255,153,0,0.35)" }, { backgroundColor: "rgba(255,153,0,0)", duration: 0.4, immediateRender: false }, 5.6);
tl.fromTo(S + "-row1 td", { backgroundColor: "rgba(255,153,0,0)" }, { backgroundColor: "rgba(255,153,0,0.35)", duration: 0.4, immediateRender: false }, 5.7);
tl.fromTo(S + "-note", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, 6.0);
`;
fs.writeFileSync(path.join(dir, "06.js"), js);
const live = `// Generated by 06.gen.mjs; edit the generator, not this file. Packets keep taking the two routes: local to the other subnet, 0.0.0.0/0 out through the igw.
const follow = (amb, src) => { const a = document.querySelector(S + amb), p = document.querySelector(S + src); gsap.ticker.add(() => { a.style.opacity = gsap.getProperty(p, "opacity"); }); };
follow("-ambL", "-localpath"); follow("-ambO", "-outpath"); // a packet shows only once its path is drawn
const loop = (id, legs, gap, delay) => {
  const t = gsap.timeline({ repeat: forever, repeatDelay: gap, delay });
  t.set(S + id, { x: 0, y: 0, opacity: 0 });
  t.to(S + id, { opacity: 1, duration: 0.15, ease: "none" });
  legs.forEach((l, i) => t.to(S + id, { x: l[0], y: l[1], duration: l[2], ease: "none" }, i ? ">" : "<"));
  t.to(S + id, { opacity: 0, duration: 0.15, ease: "none" }, "-=0.15");
};
loop("-pkL", [[${lx}, ${ly}, 1.5]], 0.6, 0);
loop("-pkO", [[${a1x}, ${a1y}, 1.1], [${a2x}, ${a2y}, 0.8]], 0.7, 1);
`;
fs.writeFileSync(path.join(dir, "06.live.js"), live);
console.log("06: html + js + live written");
