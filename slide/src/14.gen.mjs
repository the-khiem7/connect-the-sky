// Generates 14.html, 14.js and 14.live.js (slide 14, no edge-to-edge routing, isometric). Run: node slide/src/14.gen.mjs
// World: lane y = 160 runs along +x: VPC A, the peering bridge, VPC B with its NAT and internet gateway on the +x edge, the Internet.
import fs from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";
import "../../scripts/iso-theme.mjs";
import * as K from "../../scripts/iso-kit.mjs";
import { W, GREEN, fit, off, bridge, ok, HELPERS } from "./08.world.mjs";

const dir = path.dirname(fileURLToPath(import.meta.url));
const H = 760;
const T = 12, TOP = T;
// Lane coordinates: P(t, d) is the ground point at distance t along the screen-horizontal lane x + y = 2K (screen x = 1.732 * t * s)
// and d along the screen-vertical direction (1, 1), so a point below another on screen shares its t.
const K0 = 300, R2 = Math.SQRT2;
const P = (t, d = 0, z = 0) => [K0 + t + d / R2, K0 - t + d / R2, z];
const slabAt = (tc, a) => ({ x: K0 + tc - a / 2, y: K0 - tc - a / 2, w: a, d: a, z: 0, h: T });
const A = slabAt(100, 200), B = slabAt(450, 320);
const NATT = 470, IGWT = 590, NETT = 730, BLK = 385;
fit([P(0, 0), P(0, 160), P(610, 160), P(610, -160), [A.x, A.y, 110], [B.x, B.y, 110], P(NETT + 55, 0)], [8, 8, W - 8, H - 8], 1.5);
const BZ = TOP + 20, DECK = BZ + 10, PZ = DECK + 20;
const br = bridge({ from: P(180).slice(0, 2), to: P(310).slice(0, 2), z: BZ, id: "s14-br" });
const at = (t, d = 0, z = TOP) => ({ x: P(t, d)[0], y: P(t, d)[1], z });
const sA = P(150, 0, PZ), eA = P(360, 0, PZ), blk = at(BLK, 0, PZ + 56);
const route = [P(NATT, 150, PZ), P(NATT, 0, PZ), P(IGWT, 0, PZ), P(NETT - 20, 0, PZ)];
const [dAx, dAy] = off(sA, eA);
const steps = route.slice(1).map((p, i) => off(route[i], p));
const cum = steps.reduce((a, s) => [...a, [a.at(-1)[0] + s[0], a.at(-1)[1] + s[1]]], [[0, 0]]).slice(1);
const CAM = K.camTo(P(NATT + 60, 0, TOP + 30), [864, 456], 1.2);
const [nx, ny] = K.iso(...P(NETT, 0, PZ));
const pill = `<g id="s14-net"><rect x="${nx - 120}" y="${ny - 46}" width="240" height="68" rx="34" fill="rgba(10,15,58,0.6)" stroke="#ff9900" stroke-width="3" stroke-dasharray="10 8"/><text x="${nx}" y="${ny + 2}" text-anchor="middle" font-family="Arimo, Arial, sans-serif" font-size="40" font-weight="700" fill="#ff9900">Internet</text></g>`;
const guide = `<path id="s14-route" d="${K.pathD(route)}" fill="none" stroke="#3ddc84" stroke-width="4" stroke-dasharray="12 12" stroke-opacity="0.55"/>`;

const scn = `<g id="s14-cam">` + [
  K.slab({ id: "s14-a", ...A, edge: GREEN, top: "#16345a" }),
  K.slab({ id: "s14-b", ...B, edge: GREEN, top: "#16345a" }),
  K.label({ id: "s14-lblA", x: A.x, y: A.y, z: TOP, text: "VPC A", anchor: "middle", icon: "group-vpc", dy: -70 }),
  K.label({ id: "s14-cidrA", x: A.x, y: A.y, z: TOP, text: "10.0.0.0/16", anchor: "middle", mono: true, fill: "#ff9900", dy: -20 }),
  K.label({ id: "s14-lblB", x: B.x, y: B.y, z: TOP, text: "VPC B", anchor: "middle", icon: "group-vpc", dy: -70 }),
  K.label({ id: "s14-cidrB", x: B.x, y: B.y, z: TOP, text: "10.1.0.0/16", anchor: "middle", mono: true, fill: "#ff9900", dy: -20 }),
  br.posts, br.deck,
  K.billboard({ id: "s14-pcx", ...at(245, 0, DECK), icon: "res-vpc-peering", size: 96 }),
  K.billboard({ id: "s14-appA", ...at(100), icon: "res-ec2-instance", size: 96 }),
  K.label({ id: "s14-appAlbl", ...at(100), text: "app", anchor: "middle", dy: 50 }),
  K.billboard({ id: "s14-appB", ...at(NATT, 150), icon: "res-ec2-instance", size: 96 }),
  K.label({ id: "s14-appBlbl", ...at(NATT, 150), text: "app", anchor: "middle", dy: 50 }),
  guide,
  K.billboard({ id: "s14-nat", ...at(NATT), icon: "res-nat-gateway", size: 96 }),
  K.label({ id: "s14-natlbl", ...at(NATT), text: "NAT gateway", anchor: "middle", dx: 24, dy: -114 }),
  K.billboard({ id: "s14-igw", ...at(IGWT), icon: "res-internet-gateway", size: 96 }),
  K.label({ id: "s14-igwlbl", ...at(IGWT), text: "Internet gateway", anchor: "middle", dy: 50 }),
  pill,
  `<g class="amb">${K.packet({ id: "s14-ambA", x: sA[0], y: sA[1], z: PZ })}${K.packet({ id: "s14-ambB", x: route[0][0], y: route[0][1], z: PZ })}</g>`,
  K.packet({ id: "s14-pkA", x: sA[0], y: sA[1], z: PZ }),
  K.packet({ id: "s14-pkAr", x: sA[0], y: sA[1], z: PZ, blocked: true }),
  K.packet({ id: "s14-pkB", x: route[0][0], y: route[0][1], z: PZ }),
  K.block({ id: "s14-block", ...blk, r: 32 }),
  K.label({ id: "s14-blk", ...blk, text: "Blocked", anchor: "end", fill: "#ff5c5c", dx: -44, dy: 14 }),
  ok({ id: "s14-ok", ...at(NETT - 20, 0, PZ + 56) }),
].join("\n") + `</g>`;
const rule = `<div id="s14-rule"><p class="head">No edge-to-edge routing</p><p class="sub">no NAT, no internet gateway, no VPN, no Direct Connect</p></div>\n`;
fs.writeFileSync(path.join(dir, "14.html"), K.svg("s14", W, H, K.defs("s14") + scn) + rule);

const o = "immediateRender: false";
const kf = cum.map(([x, y], i) => `{ x: ${x}, y: ${y}, duration: ${[0.35, 0.45, 0.5][i]}, ease: "none" }`).join(", ");
const kfFrom = (arr) => arr;
const js = `// Generated by 14.gen.mjs; edit the generator, not this file.
${HELPERS}
tl.set([S + "-pkA", S + "-pkAr", S + "-pkB", S + "-block", S + "-blk", S + "-ok"], { opacity: 0 }, 0);
// Beat 1 (F1 1.5): VPC A bridged to VPC B; B has the NAT gateway and internet gateway on its edge to the Internet
rise("b", 0.2, 40, 0.5); rise("a", 0.35, 40, 0.5);
["lblA", "cidrA", "lblB", "cidrB"].forEach((k, i) => fade(k, 0.7 + i * 0.07, 0.4));
tl.fromTo(S + "-appA", { opacity: 0, y: -60 }, { opacity: 1, y: 0, duration: 0.4, ease: "back.out(1.5)" }, 0.8);
tl.fromTo(S + "-appB", { opacity: 0, y: -60 }, { opacity: 1, y: 0, duration: 0.4, ease: "back.out(1.5)" }, 0.9);
fade("appAlbl", 1.0, 0.4); fade("appBlbl", 1.05, 0.4);
rise("br-posts", 0.8, -30, 0.4); rise("br-deck", 0.95, -40, 0.4);
tl.fromTo(S + "-pcx", { opacity: 0, y: -60 }, { opacity: 1, y: 0, duration: 0.4, ease: "back.out(1.6)" }, 1.1);
tl.fromTo(S + "-nat", { opacity: 0, y: -60 }, { opacity: 1, y: 0, duration: 0.4, ease: "back.out(1.6)" }, 0.9);
tl.fromTo(S + "-igw", { opacity: 0, y: -60 }, { opacity: 1, y: 0, duration: 0.4, ease: "back.out(1.6)" }, 1.0);
fade("natlbl", 1.2, 0.3); fade("igwlbl", 1.3, 0.3); fade("route", 1.1, 0.4); fade("net", 1.2, 0.4);
beat(2);
// Beat 2 (F2 3.7): A's packet crosses the peering and is stopped before B's gateways
tl.fromTo(S + "-pkA", { opacity: 0 }, { opacity: 1, duration: 0.2, ${o} }, 1.8);
tl.fromTo([S + "-pkA", S + "-pkAr"], { x: 0, y: 0 }, { x: ${dAx}, y: ${dAy}, duration: 1.2, ease: "power1.inOut", ${o} }, 1.9);
tl.fromTo(S + "-pkAr", { opacity: 0 }, { opacity: 1, duration: 0.15, ${o} }, 3.1);
tl.fromTo(S + "-pkA", { opacity: 1 }, { opacity: 0, duration: 0.15, ${o} }, 3.1);
tl.fromTo(S + "-block", { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.35, ease: "back.out(2)", ${o} }, 3.1);
fade("blk", 3.2, 0.3);
beat(3);
// Beat 3 (F3 5.9): B's own packet goes out through its NAT gateway and internet gateway
tl.fromTo(S + "-pkB", { opacity: 0, x: 0, y: 0 }, { opacity: 1, duration: 0.2, ${o} }, 3.9);
tl.fromTo(S + "-pkB", { x: 0, y: 0 }, { keyframes: [${kf}], ${o} }, 4.0);
tl.fromTo(S + "-ok", { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.3, ease: "back.out(2)", ${o} }, 5.4);
beat(4);
// Beat 4 (F4 8.0): the camera drops onto the gateways, the rule
tl.fromTo(S + "-cam", { x: 0, y: 0, scale: 1, svgOrigin: "0 0" }, { x: ${CAM.x}, y: ${CAM.y}, scale: ${CAM.scale}, svgOrigin: "0 0", duration: 1.2, ease: "power3.inOut" }, 6.2);
["lblA", "cidrA", "lblB", "cidrB"].forEach((k) => gone(k, 6.2, 0.4));
fade("rule", 7.0, 0.5);
`;
fs.writeFileSync(path.join(dir, "14.js"), js);

const live = `// Generated by 14.gen.mjs. B's own packets keep leaving through its gateways; A's keep trying and are turned back.
gsap.fromTo(S + "-ambB", { x: 0, y: 0 }, { keyframes: [${kf}], repeat: forever, repeatDelay: 0.6 });
gsap.fromTo(S + "-ambA", { x: 0, y: 0 }, { keyframes: [{ x: ${dAx}, y: ${dAy}, duration: 1.2, ease: "power1.in" }, { x: 0, y: 0, duration: 0.5, ease: "power2.out" }], repeat: forever, repeatDelay: 0.4 });
`;
fs.writeFileSync(path.join(dir, "14.live.js"), live);
console.log("14 written");
