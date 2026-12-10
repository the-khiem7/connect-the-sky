// Generates 12.html, 12.js and 12.live.js (slide 12, the data center zoom chain, isometric). Run: node slide/src/12.gen.mjs
// One continuous camera: campus -> hall -> row -> rack -> server. The world is placed so that the server pulled out of
// its rack sits exactly where slide 13 draws its server (same projection, same pixels); the last camera is the identity,
// the rack and the hall fade, the lid lifts, and the frame equals the first hold of slide 13.
// World: x runs to the lower right, y to the lower left, z up. The pulled-out server has its back corner at (0,0,0).
import fs from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";
import "../../scripts/iso-theme.mjs";
import * as K from "../../scripts/iso-kit.mjs";

const dir = path.dirname(fileURLToPath(import.meta.url));
K.view({ ox: 360, oy: 140, s: 1 });
const W = 1728, H = 680;
const r1 = (n) => Math.round(n * 10) / 10;
const iso = K.iso;
const P = (list) => list.map(([x, y, z]) => iso(x, y, z).join(",")).join(" ");
const poly = (pts, fill, extra = "") => `<polygon points="${P(pts)}" fill="${fill}"${extra}/>`;
// A vertical rectangle on a plane x = c (xface) or y = c (yface).
const xface = (x, ya, yb, za, zb, fill, extra = "") => poly([[x, ya, za], [x, yb, za], [x, yb, zb], [x, ya, zb]], fill, extra);
const yface = (y, xa, xb, za, zb, fill, extra = "") => poly([[xa, y, za], [xb, y, za], [xb, y, zb], [xa, y, zb]], fill, extra);

// ---- Geometry ----
const SW = 580, SD = 380, SH = 70;           // server: along x, along y, height (as slide 13)
const SLOT = 80, SLOTS = 8, HERO_K = 4;      // slot pitch, slots per rack, the slot the server leaves from
const Z0 = -340;                             // hall floor top
const slotZ = (k) => Z0 + 20 + SLOT * k;     // z of the server in slot k (slot 4 -> 0)
const RACK_TOP = slotZ(SLOTS - 1) + SH + 10; // top plate bottom
const PITCH = 460, RW = 440;                 // rack pitch and width along y
const ROW_SHIFTS = [-2400, -1200, 0];        // rows along x; the last one is the nearest to the viewer
const NR = 5, HERO_J = 2;                    // racks per row, the rack the camera stops at
const rackY0 = (j) => -30 + PITCH * (j - HERO_J);
const HALL = { x0: -3380, x1: 1000, y0: -1450, y1: 1830 };
const WALL_TOP = 400;
const GROUND = { x0: -4300, x1: 1900, y0: -2300, y1: 2700 };

const EDGE = "rgba(214,222,255,0.45)";
const C = { srvTop: "#2f3590", srvL: "#1c2060", srvR: "#12163f", cab: "#0a0d2b", floor: "#10133a", ground: "#0c1033", wallL: "#2a2f78", wallR: "#1c2060", roof: "#4a50a8" };

// ---- Server unit in a rack (closed 1U box with a front plate on +x) ----
const ledA = [[], []], ledB = [[], []], ledC = [[], []]; // overlays per scene part (1 = before the hero, 2 = after it)
let part = 0;
function unit(rx, y0, k, bright, idx) {
  const x0 = rx - 420, y = y0 + 30, z = slotZ(k), xf = x0 + SW;
  let s = K.prism([[x0, y], [x0 + SW, y], [x0 + SW, y + SD], [x0, y + SD]], { z, h: SH, top: C.srvTop, sideL: C.srvL, sideR: C.srvR, edge: EDGE, sw: 1.5, topOpacity: 1 });
  s += yface(y + SD, x0, x0 + SW, z, z + SH, "none", ` stroke="none"`);
  s += xface(xf, y + 130, y + SD - 24, z + 16, z + SH - 16, "#0a0d2b", ` stroke="rgba(214,222,255,0.3)" stroke-width="1.5"`);
  const led = (dy, col) => xface(xf, y + dy, y + dy + 24, z + 28, z + 42, col);
  s += led(28, "#1f6b45") + led(64, "#1f6b45") + led(100, "#8a5a1a");
  const at = (dy) => xface(xf, y + dy, y + dy + 24, z + 28, z + 42, "#fff");
  if (bright) {
    ledA[idx].push(xface(xf, y + 28, y + 52, z + 28, z + 42, "#3ddc84"));
    ledB[idx].push(xface(xf, y + 64, y + 88, z + 28, z + 42, "#3ddc84"));
    ledC[idx].push(xface(xf, y + 100, y + 124, z + 28, z + 42, "#ff9900"));
  } else if (k % 3 === (Math.round(rx / 1200) + 3) % 3) {
    ledA[idx].push(xface(xf, y + 28, y + 52, z + 28, z + 42, "#3ddc84"));
    ledC[idx].push(xface(xf, y + 100, y + 124, z + 28, z + 42, "#ff9900"));
  }
  return s;
}

// A rack as { low: base, posts, servers below the hero slot; up: servers above it, top plate }.
// A rack seen from far: one cabinet and three merged paths (slots, dim LEDs, shelf lines), so a camera move never
// turns hundreds of tiny shapes into content that comes and goes.
function simpleRack(rx, j) {
  const y0 = rackY0(j), xa = rx - 480, xb = rx + 160;
  const sub = (pts) => "M" + pts.map(([x, y, z]) => iso(x, y, z).join(" ")).join(" L") + " Z";
  const ks = [...Array(SLOTS).keys()];
  const rect = (x, ya, yb, za, zb) => sub([[x, ya, za], [x, yb, za], [x, yb, zb], [x, ya, zb]]);
  let s = K.prism([[xa, y0], [xb, y0], [xb, y0 + RW], [xa, y0 + RW]], { z: Z0, h: RACK_TOP + 10 - Z0, top: "#262b70", sideL: "#1a1e56", sideR: "#12163f", edge: EDGE, sw: 1.5, topOpacity: 1 });
  s += `<path d="${ks.map((k) => rect(xb, y0 + 120, y0 + RW - 30, slotZ(k) + 14, slotZ(k) + 56)).join(" ")}" fill="#0a0d2b"/>`;
  s += `<path d="${ks.map((k) => rect(xb, y0 + 36, y0 + 60, slotZ(k) + 28, slotZ(k) + 42) + " " + rect(xb, y0 + 72, y0 + 96, slotZ(k) + 28, slotZ(k) + 42)).join(" ")}" fill="#1f6b45"/>`;
  s += `<path d="${ks.map((k) => "M" + iso(xa, y0 + RW, slotZ(k) + SH + 5).join(" ") + " L" + iso(xb, y0 + RW, slotZ(k) + SH + 5).join(" ")).join(" ")}" fill="none" stroke="#0a0d2b" stroke-width="6"/>`;
  const idx = part;
  ks.forEach((k) => {
    if (k % 3 !== (Math.round(rx / 1200) + 3) % 3) return;
    ledA[idx].push(xface(xb, y0 + 36, y0 + 60, slotZ(k) + 28, slotZ(k) + 42, "#3ddc84"));
    ledC[idx].push(xface(xb, y0 + 72, y0 + 96, slotZ(k) + 28, slotZ(k) + 42, "#ff9900"));
  });
  return { low: s, up: "" };
}

function rack(rx, j, hero) {
  if (!hero) return simpleRack(rx, j);
  const y0 = rackY0(j), xa = rx - 480, xb = rx + 160;
  let low = "", mid = "", up = "";
  low += xface(xa + 10, y0, y0 + RW, Z0 + 10, RACK_TOP + 10, C.cab) + yface(y0 + 10, xa, xb, Z0 + 10, RACK_TOP + 10, C.cab);
  low += K.slab({ x: xa, y: y0, w: xb - xa, d: RW, z: Z0, h: 10, edge: EDGE, top: "#171c52", side: "#0f1340", sw: 1.5 });
  for (const [px, py] of [[xa, y0], [xb - 40, y0], [xa, y0 + RW - 40]]) {
    low += K.prism([[px, py], [px + 40, py], [px + 40, py + 40], [px, py + 40]], { z: Z0 + 10, h: RACK_TOP - Z0 - 10, top: "#262b70", sideL: "#1a1e56", sideR: "#10133a", edge: EDGE, sw: 1.5, topOpacity: 1 });
  }
  for (let k = 0; k < SLOTS; k++) {
    if (k === HERO_K && hero) {
      mid += K.prism([[rx - 420, y0 + 30], [rx + 160, y0 + 30], [rx + 160, y0 + 30 + SD], [rx - 420, y0 + 30 + SD]], { z: slotZ(k), h: SH, top: "#05071f", sideL: "#05071f", sideR: "#05071f", edge: "rgba(214,222,255,0.2)", sw: 1.5, topOpacity: 1 });
      continue;
    }
    const u = unit(rx, y0, k, hero, hero ? (k < HERO_K ? 0 : 1) : part);
    if (k < HERO_K || !hero) low += u; else up += u;
  }
  const top = K.slab({ x: xa, y: y0, w: xb - xa, d: RW, z: RACK_TOP, h: 10, edge: EDGE, top: "#3a3f95", side: "#1c2060", sw: 1.5 });
  if (hero) up += top; else low += top;
  return { low: low + mid, up };
}

// ---- Interior before the hero (part 0) and after it (part 1) ----
const air = [];
let int1 = "", int2 = "";
part = 0;
// hall floor and interior back walls
int1 += K.slab({ x: HALL.x0, y: HALL.y0, w: HALL.x1 - HALL.x0, d: HALL.y1 - HALL.y0, z: Z0 - 20, h: 20, edge: "#7aa6ff", top: C.floor, side: "#0f1340", sw: 8, topOpacity: 1 });
int1 += xface(HALL.x0, HALL.y0, HALL.y1, Z0, WALL_TOP, "#171c52", ` stroke="${EDGE}" stroke-width="6"`);
int1 += yface(HALL.y0, HALL.x0, HALL.x1, Z0, WALL_TOP, "#1c2060", ` stroke="${EDGE}" stroke-width="6"`);
const ZONE = "#ff9900";
const rowZone = K.zone({ id: "s12-rowzone", x: -540, y: rackY0(0) - 50, w: 780, d: rackY0(NR - 1) + RW + 50 - (rackY0(0) - 50), z: Z0, color: ZONE, sw: 14, dash: "90 50" });
const rackZone = K.zone({ id: "s12-rackzone", x: -520, y: rackY0(HERO_J) - 20, w: 740, d: RW + 40, z: Z0, color: ZONE, sw: 12, dash: "70 40" });
int1 += rowZone + rackZone;
// cool air streaks on the floor of the aisles (animated in 12.live.js)
const aisles = [-1960, -760, 440];
aisles.forEach((ax, a) => [0, 1, 2].forEach((b) => {
  const id = `s12-air${a}${b}`;
  const y = -900 + b * 760 + a * 120;
  air.push({ id, dy: 1000 });
  int1 += `<g class="amb"><path id="${id}" d="${[iso(ax + 60 * b, y, Z0 + 6), iso(ax + 60 * b, y + 300, Z0 + 6)].map((p, i) => (i ? "L" : "M") + p.join(" ")).join(" ")}" fill="none" stroke="#8fe3ff" stroke-width="14" stroke-linecap="round" opacity="0.85"/></g>`;
}));
const heroRack = [];
ROW_SHIFTS.forEach((rx, r) => {
  const hr = r === ROW_SHIFTS.length - 1;
  for (let j = 0; j < NR; j++) {
    const isHero = hr && j === HERO_J;
    part = hr && j > HERO_J ? 1 : 0;
    const rk = rack(rx, j, isHero);
    if (isHero) { part = 0; int1 += rk.low; heroRack.push(rk.up); }
    else if (hr && j > HERO_J) int2 += rk.low;
    else int1 += rk.low;
  }
});
part = 1;
int2 = heroRack[0] + int2;
// hero rack upper part must be drawn after the hero but before the racks in front of it: put it first in int2
// ---- Hero server: 13's shell, internals and front, plus a closed cover ----
const src = fs.readFileSync(path.join(dir, "13.html"), "utf8");
const grab = (id) => {
  const m = src.match(new RegExp(`<g id="s13-${id}">([\\s\\S]*?)\\n</g>`));
  if (!m) throw new Error("13.html: group s13-" + id + " not found");
  return m[1].replace(/<polyline id="s13-pulse"[^>]*\/>/, "").replace(/s13-/g, "s12-h-");
};
const heroBody = `<g id="s12-h-chassis">${grab("chassis")}</g><g id="s12-h-board">${grab("board")}</g><g id="s12-h-cards">${grab("cards-other")}</g><g id="s12-h-vpc">${grab("card-vpc")}</g>`;
const heroFront = `<g id="s12-h-front">${grab("front")}</g>`;
const cover = `<g id="s12-cover">${K.prism([[0, 0], [SW, 0], [SW, SD], [0, SD]], { z: 14, h: SH - 14, top: "#3a3f95", sideL: "#262b70", sideR: "#1c2060", edge: EDGE, sw: 1.5, topOpacity: 1 })}</g>`;
const SEAT = { x: r1(iso(-420, 0, 0)[0] - iso(0, 0, 0)[0]), y: r1(iso(-420, 0, 0)[1] - iso(0, 0, 0)[1]) };
const hero = `<g id="s12-hero"><g id="s12-heroin">${heroBody}${cover}${heroFront}</g></g>`;

// ---- Campus ----
const campus = K.slab({ id: "s12-campus", x: GROUND.x0, y: GROUND.y0, w: GROUND.x1 - GROUND.x0, d: GROUND.y1 - GROUND.y0, z: -380, h: 20, edge: "#4a50a8", top: C.ground, side: "#0f1340", sw: 10, topOpacity: 1 });
const road = poly([[HALL.x0 - 500, GROUND.y1 - 330, -360], [HALL.x1 + 700, GROUND.y1 - 330, -360], [HALL.x1 + 700, GROUND.y1 - 150, -360], [HALL.x0 - 500, GROUND.y1 - 150, -360]], "#1a1f5c")
  + poly([[HALL.x1 + 520, HALL.y0 - 400, -360], [HALL.x1 + 700, HALL.y0 - 400, -360], [HALL.x1 + 700, GROUND.y1 - 150, -360], [HALL.x1 + 520, GROUND.y1 - 150, -360]], "#1a1f5c");
const block = (id, x, y, w, d, h) => K.slab({ id, x, y, w, d, z: -360, h, edge: "#7aa6ff", top: "#3a3f95", side: "#262b70", sw: 8, topOpacity: 1 }) +
  [0, 1, 2].map((i) => K.slab({ x: x + 120 + i * ((w - 360) / 2), y: y + 120, w: 120, d: d - 240, z: -360 + h, h: 70, edge: "#9aa3e8", top: "#6a71c8", side: "#4a50a8", sw: 6, topOpacity: 1 })).join("");
const blockB = block("s12-blkB", -1900, -2000, 1500, 520, 300);
const blockA = block("s12-blkA", -3100, 2060, 1500, 520, 300);
const ground = `<g id="s12-ground">${campus}${road}${blockB}</g>`;
const ground2 = `<g id="s12-ground2">${blockA}</g>`;

// ---- Building shell (front walls and roof lift away in beat 2) ----
const FW = HALL.x1, FY = HALL.y1;
const walls = `<g id="s12-walls">` +
  yface(FY, HALL.x0, HALL.x1, Z0, WALL_TOP, "#2a2f78", ` stroke="#9aa3e8" stroke-width="8" stroke-linejoin="round"`) +
  xface(FW, HALL.y0, FY, Z0, WALL_TOP, "#1c2060", ` stroke="#9aa3e8" stroke-width="8" stroke-linejoin="round"`) +
  yface(FY, HALL.x0 + 200, HALL.x1 - 200, WALL_TOP - 110, WALL_TOP - 50, "#ff9900") +
  xface(FW, HALL.y0 + 200, FY - 200, WALL_TOP - 110, WALL_TOP - 50, "#c77700") +
  yface(FY, HALL.x1 - 1300, HALL.x1 - 900, Z0, Z0 + 330, "#0a0d2b") +
  [0, 1, 2, 3, 4, 5].map((i) => yface(FY, HALL.x0 + 300 + i * 600, HALL.x0 + 700 + i * 600, 20, 140, "#4a50a8")).join("") +
  `</g>`;
const roofUnits = [[-2800, -1000], [-1500, -1000], [-2800, 700], [-1500, 700], [-200, -600], [-200, 900]].map(([x, y]) => K.slab({ x, y, w: 600, d: 500, z: WALL_TOP + 20, h: 120, edge: "#9aa3e8", top: "#6a71c8", side: "#4a50a8", sw: 6, topOpacity: 1 })).join("");
const roof = `<g id="s12-roof">${K.slab({ x: HALL.x0 - 60, y: HALL.y0 - 60, w: HALL.x1 - HALL.x0 + 120, d: HALL.y1 - HALL.y0 + 120, z: WALL_TOP, h: 20, edge: "#9aa3e8", top: "#4a50a8", side: "#2a2f78", sw: 8, topOpacity: 1 })}${roofUnits}</g>`;

// ---- LED overlays (class amb: hidden in stills, blink in the presented deck) ----
const ledGroups = [];
const leds = [];
[["A", ledA], ["B", ledB], ["C", ledC]].forEach(([n, arr]) => arr.forEach((list, i) => {
  if (!list.length) return;
  const id = `s12-led${n}${i + 1}`;
  ledGroups.push(id);
  leds[i] = (leds[i] ?? "") + `<g class="amb"><g id="${id}">${list.join("")}</g></g>`;
}));
int1 += leds[0] ?? "";
int2 += leds[1] ?? "";

// ---- Overlay: the chain of levels on the right, flat and upright ----
const LEVELS = ["AWS data center", "hall", "row of racks", "rack", "server"];
const CH = { x: 1316, w: 392, h: 64, y0: 104, step: 100 };
let ov = "";
LEVELS.forEach((t, i) => {
  const y = CH.y0 + i * CH.step;
  if (i) ov += `<path id="s12-ar${i}" d="M${CH.x + CH.w / 2 - 14} ${y - 26} L${CH.x + CH.w / 2 + 14} ${y - 26} L${CH.x + CH.w / 2} ${y - 8} Z" fill="#cbd5f5" opacity="0"/>`;
  ov += `<g id="s12-ch${i}" opacity="0"><rect x="${CH.x}" y="${y}" width="${CH.w}" height="${CH.h}" rx="18" fill="#1a1e56" stroke="rgba(214,222,255,0.45)" stroke-width="3"/>` +
    `<rect id="s12-hi${i}" x="${CH.x}" y="${y}" width="${CH.w}" height="${CH.h}" rx="18" fill="#3a2508" stroke="#ff9900" stroke-width="6" opacity="0"/>` +
    `<text x="${CH.x + CH.w / 2}" y="${y + 46}" text-anchor="middle" font-family="Arimo, Arial, sans-serif" font-size="40" font-weight="700" fill="#fff">${t}</text></g>`;
});

// ---- Cameras ----
const BOX = [40, 80, 1280, 590];
const BC = [(BOX[0] + BOX[2]) / 2, (BOX[1] + BOX[3]) / 2];
const fit = (pts, max = 1) => {
  const q = pts.map(([x, y, z]) => iso(x, y, z));
  const xs = q.map((p) => p[0]), ys = q.map((p) => p[1]);
  const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  const sc = Math.min(max, (BOX[2] - BOX[0]) / (x1 - x0), (BOX[3] - BOX[1]) / (y1 - y0));
  return { x: r1(BC[0] - sc * (x0 + x1) / 2), y: r1(BC[1] - sc * (y0 + y1) / 2), scale: Math.round(sc * 1e4) / 1e4 };
};
const box3 = (x0, x1, y0, y1, z0, z1) => [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0], [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]];
const C1 = fit(box3(GROUND.x0, GROUND.x1, GROUND.y0, GROUND.y1, -380, 560));
const C2 = fit(box3(HALL.x0, HALL.x1, HALL.y0, HALL.y1, Z0, WALL_TOP));
const C3 = K.camTo([-160, rackY0(NR - 1) + RW / 2 - 200, -10], [BC[0] - 40, BC[1]], 0.4);
const C4 = fit(box3(-480, 160, rackY0(HERO_J), rackY0(HERO_J) + RW, Z0, RACK_TOP + 10), 0.6);
const C5 = { x: 0, y: 0, scale: 1 };

// ---- Output ----
const defsX = `<defs><linearGradient id="s12-mg" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="1290" y2="0"><stop offset="0" stop-color="#000"/><stop offset="0.012" stop-color="#fff"/><stop offset="0.9" stop-color="#fff"/><stop offset="1" stop-color="#000"/></linearGradient><mask id="s12-mk" maskUnits="userSpaceOnUse" x="0" y="0" width="1290" height="${H}"><rect x="0" y="0" width="1290" height="${H}" fill="url(#s12-mg)"/></mask></defs>`;
const scn = `<g mask="url(#s12-mk)"><g id="s12-cam">${ground}<g id="s12-int1">${int1}</g>${hero}<g id="s12-int2">${int2}</g>${walls}${roof}${ground2}</g></g><g id="s12-ov">${ov}</g>`;
fs.writeFileSync(path.join(dir, "12.html"), K.svg("s12", W, H, defsX + scn, "position:absolute;left:0;top:30px;overflow:hidden"));

const o = "immediateRender: false";
const cam = (a, b, dur, at, ease = "power2.inOut", first = false) =>
  `tl.fromTo(q("cam"), { x: ${a.x}, y: ${a.y}, scale: ${a.scale} }, { x: ${b.x}, y: ${b.y}, scale: ${b.scale}, duration: ${dur}, ease: "${ease}"${first ? "" : ", " + o} }, ${at});`;
const hi = (from, to, at) => `tl.fromTo(q("hi${from}"), { opacity: 1 }, { opacity: 0, duration: 0.3, ${o} }, ${at});\ntl.fromTo(q("hi${to}"), { opacity: 0 }, { opacity: 1, duration: 0.3, ${o} }, ${at});`;
const chip = (i, at) => `tl.fromTo(q("ch${i}"), { opacity: 0 }, { opacity: 1, duration: 0.35, ${o} }, ${at});${i ? `\ntl.fromTo(q("ar${i}"), { opacity: 0 }, { opacity: 1, duration: 0.3, ${o} }, ${at});` : ""}`;
const js = `// Generated by 12.gen.mjs; edit the generator, not this file.
const q = (id) => S + "-" + id;
tl.set(q("cam"), { x: ${C1.x}, y: ${C1.y}, scale: ${C1.scale}, svgOrigin: "0 0" }, 0);
tl.set([q("int1"), q("int2"), q("rowzone"), q("rackzone")], { opacity: 0 }, 0);
tl.set(q("heroin"), { x: ${SEAT.x}, y: ${SEAT.y} }, 0);
// Beat 1 (F1 1.4): the data center on its campus
tl.fromTo(q("ground"), { opacity: 0, y: 300 }, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }, 0.3);
tl.fromTo(q("ground2"), { opacity: 0, y: 300 }, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }, 0.4);
tl.fromTo(q("walls"), { opacity: 0, y: 500 }, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }, 0.6);
tl.fromTo(q("roof"), { opacity: 0, y: -700 }, { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" }, 0.9);
tl.fromTo(q("ch0"), { opacity: 0 }, { opacity: 1, duration: 0.35 }, 1.0);
tl.fromTo(q("hi0"), { opacity: 0 }, { opacity: 1, duration: 0.35 }, 1.0);
beat(2);
// Beat 2 (F2): the roof lifts away, the hall of rack rows is revealed
tl.fromTo(q("roof"), { y: 0, opacity: 1 }, { y: -900, opacity: 0, duration: 0.9, ease: "power2.in", ${o} }, 2.0);
tl.fromTo(q("walls"), { opacity: 1 }, { opacity: 0, duration: 0.7, ${o} }, 2.3);
tl.fromTo([q("int1"), q("int2")], { opacity: 0 }, { opacity: 1, duration: 0.8, ${o} }, 2.1);
${cam(C1, C2, 1.1, 2.1)}
${chip(1, 2.4)}
${hi(0, 1, 2.4)}
beat(3);
// Beat 3 (F3): the camera drops to the end of one row
${cam(C2, C3, 1.1, 4.0)}
tl.fromTo(q("rowzone"), { opacity: 0 }, { opacity: 1, duration: 0.5, ${o} }, 4.5);
${chip(2, 4.4)}
${hi(1, 2, 4.4)}
beat(4);
// Beat 4 (F4): it flies down the row and stops at one rack
${cam(C3, C4, 1.2, 6.0)}
tl.fromTo(q("rowzone"), { opacity: 1 }, { opacity: 0, duration: 0.4, ${o} }, 6.0);
tl.fromTo(q("rackzone"), { opacity: 0 }, { opacity: 1, duration: 0.5, ${o} }, 6.7);
${chip(3, 6.5)}
${hi(2, 3, 6.5)}
beat(5);
// Beat 5 (F5): one server slides out; the lid lifts and the frame equals slide 13
${cam(C4, C5, 1.3, 8.0)}
tl.fromTo(q("heroin"), { x: ${SEAT.x}, y: ${SEAT.y} }, { x: 0, y: 0, duration: 1.0, ease: "power2.inOut", ${o} }, 8.2);
tl.fromTo(q("cover"), { y: 0, opacity: 1 }, { y: -120, opacity: 0, duration: 0.5, ease: "power2.in", ${o} }, 9.2);
tl.fromTo([q("ground"), q("ground2"), q("int1"), q("int2")], { opacity: 1 }, { opacity: 0, duration: 0.6, ${o} }, 9.0);
tl.fromTo(q("rackzone"), { opacity: 1 }, { opacity: 0, duration: 0.3, ${o} }, 8.0);
${chip(4, 8.4)}
${hi(3, 4, 8.4)}
`;
fs.writeFileSync(path.join(dir, "12.js"), js);

const blink = (id, to, dur, delay) => `gsap.fromTo(S + "-${id}", { opacity: 1 }, { opacity: ${to}, duration: ${dur}, ease: "steps(1)", repeat: forever, yoyo: true, repeatDelay: ${dur}, delay: ${delay} });`;
const liveLines = ["// Generated by 12.gen.mjs; edit the generator, not this file. Rack LEDs blink and cool air streaks drift along the aisles."];
ledGroups.forEach((id, i) => liveLines.push(blink(id.slice(4), 0.05, [0.35, 0.55, 0.8][i % 3], [0, 0.2, 0.45, 0.1, 0.3, 0.6][i % 6])));
air.forEach((a, i) => {
  const [sx, sy] = [r1(iso(0, a.dy, 0)[0] - iso(0, 0, 0)[0]), r1(iso(0, a.dy, 0)[1] - iso(0, 0, 0)[1])];
  liveLines.push(`gsap.fromTo(S + "-${a.id.slice(4)}", { x: 0, y: 0, opacity: 0 }, { keyframes: [{ opacity: 0.85, duration: 0.5, ease: "none" }, { x: ${sx}, y: ${sy}, duration: 2.6, ease: "none" }, { opacity: 0, duration: 0.5, ease: "none" }], repeat: forever, repeatDelay: 0.2, delay: ${(i % 4) * 0.6} });`);
});
fs.writeFileSync(path.join(dir, "12.live.js"), liveLines.join("\n") + "\n");
console.log("12 written", { C1, C2, C3, C4, SEAT, bytes: fs.statSync(path.join(dir, "12.html")).size });
