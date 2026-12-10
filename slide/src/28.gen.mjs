// Generates 28.html and 28.js (slide 28, one Transit Gateway with a dev and a prod route table, dev -> prod blocked, isometric).
// Run: node slide/src/28.gen.mjs. Geometry helpers live in 22.world.mjs.
import fs from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";
import "../../scripts/iso-theme.mjs";
import * as K from "../../scripts/iso-kit.mjs";
import { W, H, TEAL, PURPLE, ground, disc, vpcSlab, trim, ribbon, off } from "./22.world.mjs";

const dir = path.dirname(fileURLToPath(import.meta.url));
const S = 1.25;
K.view({ ox: 864, oy: 360, s: S });
const TOPZ = 32, SIZE = 104, HUB_R = 118, HUB_Z = 20, HUB_H = 30, HUB_TOP = HUB_Z + HUB_H;
const CYAN = "#4cc3ff", PINK = "#ff8fd0";
// VPCs by screen offset from the hub: dev on the left, prod on the right, shared services in front.
const V = {
  dev1: { at: ground(-440, -78, S), kind: "dev", lbl: "Dev VPC" },
  dev2: { at: ground(-350, 120, S), kind: "dev", lbl: "Dev VPC" },
  prod1: { at: ground(440, -78, S), kind: "prod", lbl: "Prod VPC" },
  prod2: { at: ground(350, 120, S), kind: "prod", lbl: "Prod VPC" },
  shared: { at: ground(0, 262, S), kind: "shared", lbl: "Shared services" },
};
const COL = { dev: CYAN, prod: PINK, shared: PURPLE };
const TOPC = { dev: "#0c3a55", prod: "#47204a", shared: "#2a1766" };
const depth = (k) => V[k].at[0] + V[k].at[1];
const keys = Object.keys(V).sort((a, b) => depth(a) - depth(b));

const base = disc({ id: "s28-plat", cx: 0, cy: 0, r: 390, z: 0, h: 14, edge: TEAL, top: "#0f2f55" });
const slab = (k) => {
  const [x, y] = V[k].at, v = V[k];
  const lbl = v.kind === "shared"
    ? K.label({ x: x - SIZE / 2, y: y + SIZE / 2, z: TOPZ, text: v.lbl, anchor: "end", icon: "group-vpc", dx: -8, dy: -4 })
    : K.label({ x: x - SIZE / 2, y: y - SIZE / 2, z: TOPZ, text: v.lbl, anchor: "middle", icon: "group-vpc", dy: -30 });
  return `<g class="s28-far" id="s28-${k}">` + vpcSlab({ cx: x, cy: y, size: SIZE, edge: "#7aa116", top: "#16345a" }) +
    lbl + K.billboard({ x, y, z: TOPZ, icon: "res-ec2-instance", size: 80, lift: 6 }) + `</g>`;
};
const spokes = keys.map((k) => {
  const [a, b] = trim([0, 0], V[k].at, HUB_R - 8, SIZE / 2 - 6);
  return `<g class="s28-far s28-sp" id="s28-sp-${k}">` + ribbon({ a, b, z: TOPZ, h: 6, width: 18, color: COL[V[k].kind], top: "#16102e", sw: 2.5 }) + `</g>`;
}).join("");

// The hub: purple platform, Transit Gateway icon in the middle, a dev tile and a prod tile on its top.
const TILE = 40;
const tD = ground(-112, 20, S), tP = ground(112, 20, S);
const tile = (c, col, top) => K.slab({ x: c[0] - TILE / 2, y: c[1] - TILE / 2, w: TILE, d: TILE, z: HUB_TOP, h: 10, edge: col, top, sw: 3 });
const hl = (id, c, col) => K.zone({ id, x: c[0] - TILE / 2 - 8, y: c[1] - TILE / 2 - 8, w: TILE + 16, d: TILE + 16, z: HUB_TOP + 10, color: col, sw: 5, dash: "10 8" });
const [hx, hy] = K.iso(0, 0, HUB_TOP);
const ping = `<ellipse class="amb" id="s28-ping" cx="${hx}" cy="${hy}" rx="${HUB_R * 1.2 * S}" ry="${HUB_R * 0.7 * S}" fill="none" stroke="${PURPLE}" stroke-width="5" opacity="0"/>`;
const hub = `<g id="s28-hub">` +
  disc({ cx: 0, cy: 0, r: HUB_R, z: HUB_Z, h: HUB_H, edge: PURPLE, top: "#2a1766", sw: 3.5 }) + ping +
  tile(tD, CYAN, "#0c3a55") + tile(tP, PINK, "#47204a") + hl("s28-hlD", tD, CYAN) + hl("s28-hlP", tP, PINK) +
  K.billboard({ x: 0, y: 0, z: HUB_TOP, icon: "service-transit-gateway", size: 112, lift: 8, glow: PURPLE }) +
  K.label({ x: tD[0], y: tD[1], z: HUB_TOP, text: "dev table", anchor: "middle", fill: CYAN, dy: 50 }) +
  K.label({ x: tP[0], y: tP[1], z: HUB_TOP, text: "prod table", anchor: "middle", fill: PINK, dy: 50 }) +
  `</g>`;
const hubLbl = K.label({ id: "s28-hublbl", x: 0, y: 0, z: HUB_Z, text: "Transit Gateway", anchor: "middle", dy: 112 });
const blkLbl = K.label({ id: "s28-blklbl", x: 0, y: 0, z: HUB_TOP, text: "Blocked", anchor: "middle", fill: "#ff5c5c", size: 56, dy: -190 });
const green = K.zone({ id: "s28-shgl", x: V.shared.at[0] - SIZE / 2 - 8, y: V.shared.at[1] - SIZE / 2 - 8, w: SIZE + 16, d: SIZE + 16, z: TOPZ + 12, color: "#3ddc84", sw: 6, dash: "14 8" });

// Packets (all orange; the blocked one turns red at the hub).
const PZ = TOPZ + 40, HZ = HUB_TOP + 40;
const P = (k) => [V[k].at[0], V[k].at[1], PZ];
const pHub = [0, 0, HZ], pTD = [tD[0], tD[1], HZ];
const pk = (id, k, blocked = false) => K.packet({ id, x: P(k)[0], y: P(k)[1], z: PZ, blocked });
const packets = pk("s28-pkD", "dev1") + pk("s28-pkR", "dev1", true) + pk("s28-pkS1", "dev2") + pk("s28-pkS2", "prod2");
const allowLbl = K.label({ id: "s28-allow", x: V.shared.at[0] + SIZE / 2, y: V.shared.at[1] - SIZE / 2, z: TOPZ, text: "Allowed", anchor: "start", fill: "#3ddc84", size: 56, dx: 18, dy: 30 });
const blockMark = K.block({ id: "s28-blk", x: 0, y: 0, z: HUB_TOP + 68, r: 34 });

const world = `<g id="s28-camx"><g id="s28-cam">${base}${spokes}${keys.map(slab).join("")}${hub}${hubLbl}${blkLbl}${green}${blockMark}${packets}${allowLbl}</g></g>`;
const card = (id, name, col, assoc, prop) => `<div id="s28-${id}" class="sm-rt s28-rt" style="border-color:${col}"><div class="s28-rt-title" style="color:${col}"><span class="ico"></span>Route table: ${name}</div><div class="s28-line"><b>Association:</b> ${assoc}</div><div class="s28-line"><b>Propagation:</b> ${prop}</div></div>\n`;
fs.writeFileSync(path.join(dir, "28.html"), K.svg("s28", W, H, K.defs("s28") + world) +
  card("rtD", "dev", CYAN, "dev VPCs", "dev, shared") + card("rtP", "prod", PINK, "prod VPCs", "prod, shared"));

const cam = K.camTo([0, 0, HUB_TOP], [400, 360], 1.3);
const [dx1, dy1] = off(P("dev1"), pTD), [dx2, dy2] = off(P("dev1"), pHub);
const [sx1, sy1] = off(P("dev2"), pHub), [sx2, sy2] = off(P("dev2"), P("shared"));
const [px1, py1] = off(P("prod2"), pHub), [px2, py2] = off(P("prod2"), P("shared"));
const o = "immediateRender: false";
const js = `// Generated by 28.gen.mjs; edit the generator, not this file.
const q = (id) => S + "-" + id;
const rise = (sel, at, dy = 40, dur = 0.6, st = 0) => tl.fromTo(sel, { opacity: 0, y: dy }, { opacity: 1, y: 0, duration: dur, ease: "power2.out", stagger: st }, at);
const dim = (v, at) => tl.fromTo(S + " .s28-far, " + q("plat"), { opacity: v ? 1 : 0 }, { opacity: v ? 0 : 1, duration: 0.7, ${o} }, at);
// GSAP rescales an unchanged x with the scale under svgOrigin, so the translation lives on an outer group and the scale on the inner one.
const zoom = (x0, s0, x1, y1, s1, at, dur, y0 = 0) => {
  tl.fromTo(q("camx"), { x: x0, y: y0 }, { x: x1, y: y1, duration: dur, ease: "power3.inOut", ${o} }, at);
  tl.fromTo(q("cam"), { scale: s0, svgOrigin: "0 0" }, { scale: s1, svgOrigin: "0 0", duration: dur, ease: "power3.inOut", ${o} }, at);
};
const mv = (id, a, b, at, dur, ease = "power1.inOut") => tl.fromTo(q(id), { x: a[0], y: a[1] }, { x: b[0], y: b[1], duration: dur, ease, ${o} }, at);
tl.set(q("pkR"), { x: ${dx2}, y: ${dy2} }, 0);
tl.set([q("pkD"), q("pkR"), q("pkS1"), q("pkS2"), q("blk"), q("blklbl"), q("shgl"), q("allow"), q("hlD"), q("hlP"), q("rtD"), q("rtP")], { x: 0, y: 0, opacity: 0 }, 0);
// Beat 1 (F1 1.5): the Transit Gateway with its two route tables, dev and prod VPCs on spokes, shared services in front
rise(q("plat"), 0.2, 40, 0.5);
rise(S + " .s28-far:not(.s28-sp)", 0.35, 50, 0.5, 0.08);
rise(q("hub"), 0.7, 80, 0.6);
fade: tl.fromTo(S + " .s28-sp", { opacity: 0, y: -20 }, { opacity: 1, y: 0, duration: 0.35, ease: "power2.out", stagger: 0.08 }, 0.9);
tl.fromTo(q("hublbl"), { opacity: 0 }, { opacity: 1, duration: 0.4 }, 1.0);
beat(2); // F2: the camera drops to the hub, the dev route table card
zoom(0, 1, ${cam.x}, ${cam.y}, ${cam.scale}, 1.8, 1.2);
dim(true, 1.8);
tl.fromTo(q("hlD"), { opacity: 0 }, { opacity: 1, duration: 0.4, ${o} }, 2.5);
tl.fromTo(q("rtD"), { opacity: 0, x: 60 }, { opacity: 1, x: 0, duration: 0.6, ease: "power3.out", ${o} }, 2.5);
beat(3); // F3: the prod route table card
tl.fromTo(q("rtD"), { opacity: 1 }, { opacity: 0, duration: 0.3, ${o} }, 3.7);
tl.fromTo(q("hlD"), { opacity: 1 }, { opacity: 0, duration: 0.3, ${o} }, 3.7);
tl.fromTo(q("hlP"), { opacity: 0 }, { opacity: 1, duration: 0.4, ${o} }, 4.0);
tl.fromTo(q("rtP"), { opacity: 0, x: 60 }, { opacity: 1, x: 0, duration: 0.6, ease: "power3.out", ${o} }, 4.0);
beat(4); // F4: back to the wide shot; dev -> prod is blocked at the hub, dev and prod both reach shared services
zoom(${cam.x}, ${cam.scale}, 0, 0, 1, 5.7, 1.1, ${cam.y});
dim(false, 5.7);
tl.fromTo([q("rtP"), q("hlP")], { opacity: 1 }, { opacity: 0, duration: 0.3, ${o} }, 5.7);
tl.fromTo([q("pkD"), q("pkS1"), q("pkS2")], { opacity: 0 }, { opacity: 1, duration: 0.15, ${o} }, 6.4);
mv("pkD", [0, 0], [${dx1}, ${dy1}], 6.4, 0.5); mv("pkD", [${dx1}, ${dy1}], [${dx2}, ${dy2}], 6.9, 0.35);
tl.fromTo(q("pkD"), { opacity: 1 }, { opacity: 0, duration: 0.1, ${o} }, 7.25);
tl.fromTo(q("pkR"), { opacity: 0 }, { opacity: 1, duration: 0.1, ${o} }, 7.25);
tl.fromTo(q("blk"), { opacity: 0, scale: 0.3, svgOrigin: "${K.iso(0, 0, HUB_TOP + 68).join(" ")}" }, { opacity: 1, scale: 1, svgOrigin: "${K.iso(0, 0, HUB_TOP + 68).join(" ")}", duration: 0.3, ease: "back.out(2)", ${o} }, 7.2);
tl.fromTo(q("blklbl"), { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.3, ${o} }, 7.25);
mv("pkS1", [0, 0], [${sx1}, ${sy1}], 6.4, 0.5); mv("pkS1", [${sx1}, ${sy1}], [${sx2}, ${sy2}], 6.9, 0.5);
mv("pkS2", [0, 0], [${px1}, ${py1}], 6.4, 0.5); mv("pkS2", [${px1}, ${py1}], [${px2}, ${py2}], 6.9, 0.5);
tl.fromTo([q("shgl"), q("allow")], { opacity: 0 }, { opacity: 1, duration: 0.3, ${o} }, 7.3);
`;
fs.writeFileSync(path.join(dir, "28.js"), js.replace("fade: tl", "tl"));
console.log("24: html + js written");
