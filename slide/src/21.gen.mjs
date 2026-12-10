// Generates 21.html, 21.js and 21.live.js (slide 21, no edge-to-edge routing, isometric). Run: node slide/src/21.gen.mjs
// World: lane d = 0 runs along +x: Mobile App VPC, the peering bridge, Payments VPC with its NAT and internet gateway on the upper row
// and its VPN on the lower row, then the Internet (upper right) and the core banking data center (lower right).
import fs from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";
import "../../scripts/iso-theme.mjs";
import * as K from "../../scripts/iso-kit.mjs";
import { W, GREEN, fit, off, bridge, ok, HELPERS } from "./10.world.mjs";

const dir = path.dirname(fileURLToPath(import.meta.url));
const H = 760;
const T = 12, TOP = T;
// Lane coordinates: P(t, d) is the ground point at distance t along the screen-horizontal lane x + y = 2K (screen x = 1.732 * t * s)
// and d along the screen-vertical direction (1, 1), so a point below another on screen shares its t.
const K0 = 400, R2 = Math.SQRT2;
const P = (t, d = 0, z = 0) => [K0 + t + d / R2, K0 - t + d / R2, z];
const slabAt = (tc, a, dc = 0) => { const p = P(tc, dc); return { x: p[0] - a / 2, y: p[1] - a / 2, w: a, d: a, z: 0, h: T }; };
const A = slabAt(100, 200), B = slabAt(470, 320), DC = slabAt(800, 160, 130);
const DCX = 800;
const NATT = 450, IGWT = 570, NETT = 770, VPNT = 480, ROW = 120;
const corners = (v, z = 0) => [[v.x, v.y, z], [v.x + v.w, v.y, z], [v.x, v.y + v.d, z], [v.x + v.w, v.y + v.d, z]];
// Bounds: slab corners, the label above the Mobile App slab and the NAT label, the labels under the Payments and Core banking slabs, the Internet pill.
fit([...corners(A), ...corners(B), ...corners(DC), [A.x, A.y, 130], P(NATT, -ROW, 190), [B.x, B.y + B.d, -190], [DC.x + DC.w, DC.y + DC.d, -150], P(NETT + 130, -ROW)], [8, 150, W - 8, H - 12], 1.5);
const BZ = TOP + 20, DECK = BZ + 10, PZ = DECK + 20;
const br = bridge({ from: P(170).slice(0, 2), to: P(300).slice(0, 2), z: BZ, id: "s21-br" });
const at = (t, d = 0, z = TOP) => ({ x: P(t, d)[0], y: P(t, d)[1], z });
const pt = (t, d, z = PZ) => P(t, d, z);
// App packet routes: along the lane over the bridge, then toward each way out, stopping short of it.
const sA = pt(150, 0), turn = pt(335, 0), toNat = pt(NATT - 60, -ROW), toVpn = pt(VPNT - 75, ROW + 40);
// The VPN marker sits just above its packet, low enough to stay in the gap between the NAT gateway and Site-to-Site VPN labels.
const blk1 = at(NATT - 60, -ROW, PZ + 56), blk2 = at(VPNT - 75, ROW + 40, PZ + 24);
const seg = (pts) => pts.slice(1).map((p, i) => off(pts[i], p));
const cumOf = (steps) => steps.reduce((a, s) => [...a, [a.at(-1)[0] + s[0], a.at(-1)[1] + s[1]]], [[0, 0]]).slice(1);
const cumNat = cumOf(seg([sA, turn, toNat])), cumVpn = cumOf(seg([sA, turn, toVpn]));
// Payments' own packets leave by its gateways: up to the internet, down to the data center.
const rNet = [pt(NATT - 20, -ROW + 40), pt(NATT, -ROW), pt(IGWT, -ROW), pt(NETT - 30, -ROW)];
const rDc = [pt(VPNT - 20, ROW - 40), pt(VPNT, ROW), pt(DCX - 70, ROW)];
const cumNet = cumOf(seg(rNet)), cumDc = cumOf(seg(rDc));
const [nx, ny] = K.iso(...P(NETT, -ROW, PZ));
const pill = `<g id="s21-net"><rect x="${nx - 120}" y="${ny - 46}" width="240" height="68" rx="34" fill="rgba(10,15,58,0.6)" stroke="#ff9900" stroke-width="3" stroke-dasharray="10 8"/><text x="${nx}" y="${ny + 2}" text-anchor="middle" font-family="Arimo, Arial, sans-serif" font-size="40" font-weight="700" fill="#ff9900">Internet</text></g>`;
const gNet = `<path id="s21-routeN" d="${K.pathD([P(NATT, -ROW, PZ), P(IGWT, -ROW, PZ), P(NETT - 120, -ROW, PZ)])}" fill="none" stroke="#3ddc84" stroke-width="4" stroke-dasharray="12 12" stroke-opacity="0.55"/>`;
const gDc = `<path id="s21-routeD" d="${K.pathD([P(VPNT, ROW, PZ), P(DCX - 70, ROW, PZ)])}" fill="none" stroke="#3ddc84" stroke-width="4" stroke-dasharray="12 12" stroke-opacity="0.55"/>`;

const scn = `<g id="s21-cam">` + [
  K.slab({ id: "s21-a", ...A, edge: GREEN, top: "#16345a" }),
  K.slab({ id: "s21-b", ...B, edge: GREEN, top: "#16345a" }),
  K.slab({ id: "s21-dc", ...DC, edge: "#7d8998", top: "#1c2634" }),
  K.label({ id: "s21-lblA", x: A.x, y: A.y, z: TOP, text: "Mobile App", anchor: "middle", icon: "group-account", dy: -70 }),
  K.label({ id: "s21-cidrA", x: A.x, y: A.y, z: TOP, text: "10.0.0.0/16", anchor: "middle", mono: true, fill: "#ff9900", dy: -20 }),
  K.label({ id: "s21-lblB", x: B.x + B.w / 2, y: B.y + B.d, z: TOP, text: "Payments", anchor: "end", icon: "group-account", dx: -70, dy: 70 }),
  K.label({ id: "s21-cidrB", x: B.x + B.w / 2, y: B.y + B.d, z: TOP, text: "10.1.0.0/16", anchor: "end", mono: true, fill: "#ff9900", dx: -70, dy: 120 }),
  K.label({ id: "s21-lblD", x: DC.x + DC.w, y: DC.y + DC.d, z: TOP, text: "Core banking", anchor: "middle", icon: "group-corporate-data-center", dy: 62 }),
  K.label({ id: "s21-cidrD", x: DC.x + DC.w, y: DC.y + DC.d, z: TOP, text: "172.16.0.0/16", anchor: "middle", mono: true, fill: "#ff9900", dy: 112 }),
  br.posts, br.deck,
  K.billboard({ id: "s21-pcx", ...at(235, 0, DECK), icon: "res-vpc-peering", size: 96 }),
  K.billboard({ id: "s21-appA", ...at(100), icon: "res-ec2-instance", size: 96 }),
  K.label({ id: "s21-appAlbl", ...at(100), text: "app", anchor: "middle", dy: 50 }),
  gNet, gDc,
  K.billboard({ id: "s21-nat", ...at(NATT, -ROW), icon: "res-nat-gateway", size: 96 }),
  K.label({ id: "s21-natlbl", ...at(NATT, -ROW), text: "NAT gateway", anchor: "middle", dy: 50 }),
  K.billboard({ id: "s21-igw", ...at(IGWT, -ROW), icon: "res-internet-gateway", size: 96 }),
  K.label({ id: "s21-igwlbl", ...at(IGWT, -ROW), text: "Internet gateway", anchor: "middle", dy: -114 }),
  K.billboard({ id: "s21-vpn", ...at(VPNT, ROW), icon: "res-vpn-connection", size: 96 }),
  K.label({ id: "s21-vpnlbl", ...at(VPNT, ROW), text: "Site-to-Site VPN", anchor: "middle", dy: 50 }),
  pill,
  `<g class="amb">${K.packet({ id: "s21-ambA", x: sA[0], y: sA[1], z: PZ })}${K.packet({ id: "s21-ambA2", x: sA[0], y: sA[1], z: PZ })}${K.packet({ id: "s21-ambN", x: rNet[0][0], y: rNet[0][1], z: PZ })}${K.packet({ id: "s21-ambD", x: rDc[0][0], y: rDc[0][1], z: PZ })}</g>`,
  K.packet({ id: "s21-pk1", x: sA[0], y: sA[1], z: PZ }),
  K.packet({ id: "s21-pk1r", x: sA[0], y: sA[1], z: PZ, blocked: true }),
  K.packet({ id: "s21-pk2", x: sA[0], y: sA[1], z: PZ }),
  K.packet({ id: "s21-pk2r", x: sA[0], y: sA[1], z: PZ, blocked: true }),
  K.block({ id: "s21-block1", ...blk1, r: 32 }),
  K.block({ id: "s21-block2", ...blk2, r: 32 }),
].join("\n") + `</g>`;
const rule = `<div id="s21-rule"><p class="head">No edge-to-edge routing</p><p class="sub">no NAT, no internet gateway, no VPN, no Direct Connect</p></div>\n`;
fs.writeFileSync(path.join(dir, "21.html"), K.svg("s21", W, H, K.defs("s21") + scn) + rule);

const o = "immediateRender: false";
const kfs = (cum, durs, ease = "none") => cum.map(([x, y], i) => `{ x: ${x}, y: ${y}, duration: ${durs[i]}, ease: "${ease}" }`).join(", ");
const js = `// Generated by 21.gen.mjs; edit the generator, not this file.
${HELPERS}
tl.set([S + "-pk1", S + "-pk1r", S + "-pk2", S + "-pk2r", S + "-block1", S + "-block2", S + "-rule"], { opacity: 0 }, 0);
// Beat 1 (F1 1.5): Mobile App peered to Payments; Payments has a NAT gateway, an internet gateway and a VPN to core banking
rise("b", 0.2, 40, 0.5); rise("a", 0.35, 40, 0.5); rise("dc", 0.5, 40, 0.5);
["lblA", "cidrA", "lblB", "cidrB", "lblD", "cidrD"].forEach((k, i) => fade(k, 0.7 + i * 0.05, 0.4));
tl.fromTo(S + "-appA", { opacity: 0, y: -60 }, { opacity: 1, y: 0, duration: 0.4, ease: "back.out(1.5)" }, 0.8);
fade("appAlbl", 1.0, 0.4);
rise("br-posts", 0.8, -30, 0.4); rise("br-deck", 0.95, -40, 0.4);
tl.fromTo(S + "-pcx", { opacity: 0, y: -60 }, { opacity: 1, y: 0, duration: 0.4, ease: "back.out(1.6)" }, 1.1);
["nat", "igw", "vpn"].forEach((k, i) => tl.fromTo(S + "-" + k, { opacity: 0, y: -60 }, { opacity: 1, y: 0, duration: 0.4, ease: "back.out(1.6)" }, 0.9 + i * 0.1));
["natlbl", "igwlbl", "vpnlbl"].forEach((k, i) => fade(k, 1.2 + i * 0.05, 0.3));
fade("routeN", 1.1, 0.4); fade("routeD", 1.1, 0.4); fade("net", 1.2, 0.4);
beat(2);
// Beat 2 (F2): the app's packet crosses the peering, aims for the NAT gateway and is stopped
tl.fromTo(S + "-pk1", { opacity: 0 }, { opacity: 1, duration: 0.2, ${o} }, 1.8);
tl.fromTo([S + "-pk1", S + "-pk1r"], { x: 0, y: 0 }, { keyframes: [${kfs(cumNat, [1.0, 0.35], "power1.inOut")}], ${o} }, 1.9);
tl.fromTo(S + "-pk1r", { opacity: 0 }, { opacity: 1, duration: 0.15, ${o} }, 3.25);
tl.fromTo(S + "-pk1", { opacity: 1 }, { opacity: 0, duration: 0.15, ${o} }, 3.25);
tl.fromTo(S + "-block1", { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.35, ease: "back.out(2)", ${o} }, 3.25);
beat(3);
// Beat 3 (F3): a second packet aims for the VPN to core banking and is stopped too
tl.fromTo(S + "-pk2", { opacity: 0 }, { opacity: 1, duration: 0.2, ${o} }, 3.9);
tl.fromTo([S + "-pk2", S + "-pk2r"], { x: 0, y: 0 }, { keyframes: [${kfs(cumVpn, [1.0, 0.35], "power1.inOut")}], ${o} }, 4.0);
tl.fromTo(S + "-pk2r", { opacity: 0 }, { opacity: 1, duration: 0.15, ${o} }, 5.35);
tl.fromTo(S + "-pk2", { opacity: 1 }, { opacity: 0, duration: 0.15, ${o} }, 5.35);
tl.fromTo(S + "-block2", { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.35, ease: "back.out(2)", ${o} }, 5.35);
beat(4);
// Beat 4 (F4): the rule
fade("rule", 6.4, 0.5);
`;
fs.writeFileSync(path.join(dir, "21.js"), js);

const live = `// Generated by 21.gen.mjs. Payments' own packets keep leaving through its gateways; the app's keep trying each way out and are turned back.
gsap.fromTo(S + "-ambN", { x: 0, y: 0 }, { keyframes: [${kfs(cumNet, [0.35, 0.45, 0.5])}], repeat: forever, repeatDelay: 0.6 });
gsap.fromTo(S + "-ambD", { x: 0, y: 0 }, { keyframes: [${kfs(cumDc, [0.35, 0.8])}], repeat: forever, repeatDelay: 0.9, delay: 0.5 });
gsap.fromTo(S + "-ambA", { x: 0, y: 0 }, { keyframes: [${kfs(cumNat, [1.0, 0.35], "power1.in")}, { x: 0, y: 0, duration: 0.5, ease: "power2.out" }], repeat: forever, repeatDelay: 0.4 });
gsap.fromTo(S + "-ambA2", { x: 0, y: 0 }, { keyframes: [${kfs(cumVpn, [1.0, 0.35], "power1.in")}, { x: 0, y: 0, duration: 0.5, ease: "power2.out" }], repeat: forever, repeatDelay: 0.4, delay: 1.3 });
`;
fs.writeFileSync(path.join(dir, "21.live.js"), live);
console.log("21 written");
