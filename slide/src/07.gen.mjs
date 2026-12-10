// Generates 07.html, 07.js and 07.live.js (slide 07, two team accounts with a VPC each in one Region, isometric). Run: node slide/src/07.gen.mjs
// World: Region slab 600 x 600; VPC A at the left, VPC B at the right (they sit on the x = -y diagonal, so a straight
// line from A to B is horizontal on screen); the gap between A's right corner and B's left corner is 140 world units.
import fs from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";
import "../../scripts/iso-theme.mjs";
import * as K from "../../scripts/iso-kit.mjs";

const dir = path.dirname(fileURLToPath(import.meta.url));
const W = 1728, H = 760;
K.view({ ox: 864, oy: 55, s: 1.1 });
const REGION = { x: 0, y: 0, w: 600, d: 600, z: 0, h: 14 };
const ACC_A = { x: 10, y: 320, w: 260, d: 260, z: 18, h: 8 }; // account slabs (AWS account pink), one per team
const ACC_B = { x: 320, y: 10, w: 260, d: 260, z: 18, h: 8 };
const A = { x: 45, y: 355, w: 190, d: 190, z: 28, h: 12 };
const B = { x: 355, y: 45, w: 190, d: 190, z: 28, h: 12 };
const TOP = 40;
const PINK = "#e7157b";
const GREEN = "#7aa116", TEAL = "#00a4a6";
const centre = (v) => [v.x + v.w / 2, v.y + v.d / 2];
const [ax, ay] = centre(A), [bx, by] = centre(B);
const PZ = TOP + 40; // packet height
const start = [ax + 36, ay - 36, PZ], edge = [ACC_A.x + ACC_A.w, ACC_A.y, PZ], end = [bx - 36, by + 36, PZ];
const CAM = K.camTo([295, 295, TOP], [864, 400], 1.8);
const off = (a, b) => { const s = K.iso(...a), t = K.iso(...b); return [Math.round(t[0] - s[0]), Math.round(t[1] - s[1])]; };

const arrow = `<defs><marker id="s07-arrow" viewBox="0 0 12 12" refX="10" refY="6" markerWidth="10" markerHeight="10" orient="auto"><path d="M1 1 L11 6 L1 11 Z" fill="#cbd5f5"/></marker></defs>`;
const guide = `<path id="s07-guide" d="${K.pathD([start, end])}" fill="none" stroke="#cbd5f5" stroke-width="3" stroke-dasharray="12 12" stroke-opacity="0.6" marker-end="url(#s07-arrow)"/>`;

const scn = `<g id="s07-cam">` + [
  K.slab({ id: "s07-region", ...REGION, edge: TEAL, top: "#0f2f55" }),
  K.label({ id: "s07-regionlbl", x: 0, y: REGION.d, z: REGION.h, text: "Region", anchor: "end", icon: "group-region", dx: -14, dy: 30 }),
  K.slab({ id: "s07-accA", ...ACC_A, edge: PINK, top: "#3a1745" }),
  K.slab({ id: "s07-accB", ...ACC_B, edge: PINK, top: "#3a1745" }),
  K.slab({ id: "s07-vpcA", ...A, edge: GREEN, top: "#16345a" }),
  K.slab({ id: "s07-vpcB", ...B, edge: GREEN, top: "#16345a" }),
  K.label({ id: "s07-acclA", x: ACC_A.x, y: ACC_A.y, z: ACC_A.z + ACC_A.h, text: "Mobile App", anchor: "middle", icon: "group-account", dy: -112 }),
  K.label({ id: "s07-lblA", x: A.x, y: A.y, z: TOP, text: "VPC", anchor: "middle", icon: "group-vpc", dy: -60 }),
  K.label({ id: "s07-cidrA", x: A.x, y: A.y, z: TOP, text: "10.0.0.0/16", anchor: "middle", mono: true, fill: "#ff9900", dy: -12 }),
  K.label({ id: "s07-acclB", x: ACC_B.x, y: ACC_B.y, z: ACC_B.z + ACC_B.h, text: "Payments", anchor: "middle", icon: "group-account", dy: -112 }),
  K.label({ id: "s07-lblB", x: B.x, y: B.y, z: TOP, text: "VPC", anchor: "middle", icon: "group-vpc", dy: -60 }),
  K.label({ id: "s07-cidrB", x: B.x, y: B.y, z: TOP, text: "10.1.0.0/16", anchor: "middle", mono: true, fill: "#ff9900", dy: -12 }),
  guide,
  K.billboard({ id: "s07-appA", x: ax, y: ay, z: TOP, icon: "res-ec2-instance", size: 96 }),
  K.label({ id: "s07-appAlbl", x: ax, y: ay, z: TOP, text: "app", anchor: "middle", dy: 50 }),
  K.billboard({ id: "s07-appB", x: bx, y: by, z: TOP, icon: "res-ec2-instance", size: 96 }),
  K.label({ id: "s07-appBlbl", x: bx, y: by, z: TOP, text: "app", anchor: "middle", dy: 50 }),
  K.packet({ id: "s07-dot", x: start[0], y: start[1], z: PZ }),
  K.packet({ id: "s07-dotr", x: start[0], y: start[1], z: PZ, blocked: true }),
  `<g class="amb" id="s07-ambg" opacity="0">${K.packet({ id: "s07-pk", x: start[0], y: start[1], z: PZ })}${K.packet({ id: "s07-pkr", x: start[0], y: start[1], z: PZ, blocked: true })}</g>`, // ambient layer, presented deck only
  K.block({ id: "s07-block", x: edge[0], y: edge[1], z: PZ + 52, r: 30 }),
].join("\n") + `</g>`;

const card = (id, side, vpc, cidr) => `<div id="s07-${id}" class="sm-rt rt" style="left:${side}px;top:20px"><div class="rt-head"><span class="ico" role="img" aria-hidden="true" style="background-image:url('assets/aws-icons/res-router.svg');"></span>${vpc} route table</div><div class="rt-row"><span>${cidr}</span><span>local</span></div></div>`;
const html = K.svg("s07", W, H, K.defs("s07") + arrow + scn) +
  card("rtA", 24, "Mobile App", "10.0.0.0/16") + card("rtB", 1120, "Payments", "10.1.0.0/16") +
  `<div id="s07-nort" class="nort">No route between them</div>\n`;
fs.writeFileSync(path.join(dir, "07.html"), html);

const [ox, oy] = off(start, edge);
const o = "immediateRender: false";
const bounce = (at, inDur = 0.7, outDur = 0.5) => `
tl.fromTo([S + "-dot", S + "-dotr"], { x: 0, y: 0 }, { x: ${ox}, y: ${oy}, duration: ${inDur}, ease: "power1.in", ${o} }, ${at});
tl.fromTo([S + "-dot", S + "-dotr"], { x: ${ox}, y: ${oy} }, { x: 0, y: 0, duration: ${outDur}, ease: "power2.out", ${o} }, ${at + inDur + 0.15});`;
const js = `// Generated by 07.gen.mjs; edit the generator, not this file.
const rise = (id, at, dy = 40, dur = 0.7) => tl.fromTo(S + "-" + id, { opacity: 0, y: dy }, { opacity: 1, y: 0, duration: dur, ease: "power2.out" }, at);
const fade = (id, at, dur = 0.5) => tl.fromTo(S + "-" + id, { opacity: 0 }, { opacity: 1, duration: dur, ease: "power1.out" }, at);
tl.set([S + "-dot", S + "-dotr"], { x: 0, y: 0 }, 0);
tl.set([S + "-dot", S + "-dotr", S + "-block"], { opacity: 0 }, 0);
// Beat 1 (F1 1.5): the Region, two VPCs with a gap, an app in each
rise("region", 0.2, 40, 0.6); fade("regionlbl", 0.6, 0.4);
rise("accA", 0.3, 50, 0.6); rise("accB", 0.5, 50, 0.6); rise("vpcA", 0.5, 50, 0.6); rise("vpcB", 0.7, 50, 0.6); fade("acclA", 0.9, 0.4); fade("acclB", 1.0, 0.4);
fade("lblA", 0.95, 0.4); fade("cidrA", 1.0, 0.4); fade("lblB", 1.05, 0.4); fade("cidrB", 1.1, 0.4);
tl.fromTo(S + "-appA", { opacity: 0, y: -60 }, { opacity: 1, y: 0, duration: 0.5, ease: "back.out(1.5)" }, 0.8);
tl.fromTo(S + "-appB", { opacity: 0, y: -60 }, { opacity: 1, y: 0, duration: 0.5, ease: "back.out(1.5)" }, 0.95);
fade("appAlbl", 1.1, 0.4); fade("appBlbl", 1.2, 0.4); fade("guide", 1.1, 0.4);
beat(2); // the packet leaves A for B, reaches the edge and is stopped
tl.fromTo(S + "-dot", { opacity: 0 }, { opacity: 1, duration: 0.2, ${o} }, 1.7);
tl.fromTo([S + "-dot", S + "-dotr"], { x: 0, y: 0 }, { x: ${ox}, y: ${oy}, duration: 0.8, ease: "power1.in", ${o} }, 1.8);
tl.fromTo(S + "-dotr", { opacity: 0 }, { opacity: 1, duration: 0.15, ${o} }, 2.6);
tl.fromTo(S + "-dot", { opacity: 1 }, { opacity: 0, duration: 0.15, ${o} }, 2.6);
tl.fromTo(S + "-block", { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.35, ease: "back.out(2)", ${o} }, 2.6);
beat(3); // the camera drops to the gap, both route tables hold only local
tl.fromTo(S + "-cam", { x: 0, y: 0, scale: 1, svgOrigin: "0 0" }, { x: ${CAM.x}, y: ${CAM.y}, scale: ${CAM.scale}, svgOrigin: "0 0", duration: 1.2, ease: "power3.inOut" }, 3.7);
["regionlbl", "acclA", "acclB", "lblA", "cidrA", "lblB", "cidrB"].forEach((k) => tl.fromTo(S + "-" + k, { opacity: 1 }, { opacity: 0, duration: 0.5, ${o} }, 3.7));
tl.fromTo([S + "-dot", S + "-dotr"], { x: ${ox}, y: ${oy} }, { x: 0, y: 0, duration: 0.6, ease: "power2.out", ${o} }, 4.0);
tl.fromTo(S + "-region", { opacity: 1 }, { opacity: 0.12, duration: 0.8, ${o} }, 3.8);
tl.fromTo([S + "-accA", S + "-accB"], { opacity: 1 }, { opacity: 0.5, duration: 0.8, ${o} }, 3.8);
rise("rtA", 4.5, 20, 0.5); rise("rtB", 4.7, 20, 0.5); rise("nort", 5.0, 16, 0.5);
`;
fs.writeFileSync(path.join(dir, "07.js"), js);
const live = `// Generated by 07.gen.mjs; edit the generator, not this file. A packet keeps leaving A for B, hits the edge and is turned back.
const ambg = document.querySelector(S + "-ambg"), guide = document.querySelector(S + "-guide");
gsap.ticker.add(() => { ambg.style.opacity = gsap.getProperty(guide, "opacity"); }); // the packet shows once the guide line is drawn
const t = gsap.timeline({ repeat: forever, repeatDelay: 0.5 });
t.set(S + "-pk", { x: 0, y: 0, opacity: 0 });
t.set(S + "-pkr", { x: 0, y: 0, opacity: 0 });
t.to(S + "-pk", { opacity: 1, duration: 0.15, ease: "none" });
t.to(S + "-pk", { x: ${ox}, y: ${oy}, duration: 1.1, ease: "power1.in" }, "<");
t.set(S + "-pk", { opacity: 0 });
t.set(S + "-pkr", { x: ${ox}, y: ${oy}, opacity: 1 });
t.to(S + "-pkr", { x: 0, y: 0, duration: 0.6, ease: "power2.out" }, ">+0.15");
t.to(S + "-pkr", { opacity: 0, duration: 0.2, ease: "none" }, "-=0.2");
`;
fs.writeFileSync(path.join(dir, "07.live.js"), live);
console.log("07: html + js + live written");
