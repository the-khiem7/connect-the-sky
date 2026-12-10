// Helpers shared by the isometric generators of slides 10, 13 and 14 (kit workarounds live here, not in iso-kit.mjs).
import "../../scripts/iso-theme.mjs";
import * as K from "../../scripts/iso-kit.mjs";

export const W = 1728;
export const GREEN = "#7aa116", TEAL = "#00a4a6";
export const BRIDGE = { edge: "#d6defe", top: "#323f8c", post: "#8f9bd8" };

/** Fits the world points (and a scale cap) into box [x0, y0, x1, y1] of the slide svg and sets the kit view. */
export function fit(points, box, smax = 2) {
  K.view({ ox: 0, oy: 0, s: 1 });
  const sp = points.map((p) => K.iso(...p));
  const xs = sp.map((p) => p[0]), ys = sp.map((p) => p[1]);
  const minx = Math.min(...xs), maxx = Math.max(...xs), miny = Math.min(...ys), maxy = Math.max(...ys);
  const s = Math.min(smax, (box[2] - box[0]) / (maxx - minx), (box[3] - box[1]) / (maxy - miny));
  const ox = (box[0] + box[2]) / 2 - (s * (minx + maxx)) / 2;
  const oy = (box[1] + box[3]) / 2 - (s * (miny + maxy)) / 2;
  K.view({ ox, oy, s });
  return { ox, oy, s };
}

/** Screen offset [dx, dy] between two world points. */
export const off = (a, b) => { const s = K.iso(...a), t = K.iso(...b); return [Math.round(t[0] - s[0] + 0), Math.round(t[1] - s[1])]; };

/** Offset of a world point by a ground vector (shifts a packet lane). */
export const shift = (p, dx, dy, dz = 0) => [p[0] + dx, p[1] + dy, (p[2] ?? 0) + dz];

/**
 * Bridge between two ground points along any direction (the kit bridge() only draws axis-aligned runs).
 * Returns { posts, deck } as two groups so they can enter one after the other.
 */
export function bridge({ from, to, z = 30, h = 10, width = 44, id, post = 24 }) {
  const [x1, y1] = from, [x2, y2] = to;
  const L = Math.hypot(x2 - x1, y2 - y1);
  const ux = (x2 - x1) / L, uy = (y2 - y1) / L, vx = -uy, vy = ux, hw = width / 2;
  const poly = [[x1 - vx * hw, y1 - vy * hw], [x2 - vx * hw, y2 - vy * hw], [x2 + vx * hw, y2 + vy * hw], [x1 + vx * hw, y1 + vy * hw]];
  const sq = (px, py) => [[px - 7, py - 7], [px + 7, py - 7], [px + 7, py + 7], [px - 7, py + 7]];
  const posts = [from, to, [(x1 + x2) / 2, (y1 + y2) / 2]].map(([px, py]) => K.prism(sq(px, py), { z: z - post, h: post, edge: BRIDGE.post, top: K.shade(BRIDGE.post, 0.5), sw: 1.5, topOpacity: 1 })).join("");
  const deck = K.prism(poly, { z, h, edge: BRIDGE.edge, top: BRIDGE.top, sw: 2.5, topOpacity: 1 });
  return { posts: `<g id="${id}-posts">${posts}</g>`, deck: `<g id="${id}-deck">${deck}</g>` };
}

/** Green round tick (flat, upright) at a world point. */
export function ok({ x, y, z = 0, r = 26, id }) {
  const [sx, sy] = K.iso(x, y, z);
  return `<g id="${id}"><circle cx="${sx}" cy="${sy}" r="${r}" fill="#3ddc84" stroke="#141b4d" stroke-width="4"/><path d="M${sx - r * 0.45} ${sy + r * 0.02} L${sx - r * 0.1} ${sy + r * 0.38} L${sx + r * 0.5} ${sy - r * 0.34}" fill="none" stroke="#0a0f3a" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></g>`;
}

/** Shared tween helpers as source text for the generated slide scripts. */
export const HELPERS = `const rise = (id, at, dy = 40, dur = 0.7) => tl.fromTo(S + "-" + id, { opacity: 0, y: dy }, { opacity: 1, y: 0, duration: dur, ease: "power2.out" }, at);
const fade = (id, at, dur = 0.5) => tl.fromTo(S + "-" + id, { opacity: 0 }, { opacity: 1, duration: dur, ease: "power1.out" }, at);
const gone = (id, at, dur = 0.4) => tl.fromTo(S + "-" + id, { opacity: 1 }, { opacity: 0, duration: dur, immediateRender: false }, at);`;
