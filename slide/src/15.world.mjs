// Shared helpers for the isometric slides 15, 22, 23 and 24 (ring of VPC slabs, hub platform, bridges at any angle).
// Built on scripts/iso-kit.mjs. The kit's bridge() only draws axis-aligned runs; a mesh needs chords at any angle, so
// ribbon() builds the same kind of deck from K.prism() over an oriented rectangle.
import "../../scripts/iso-theme.mjs";
import * as K from "../../scripts/iso-kit.mjs";

export const W = 1728;
export const H = 760;
export const GREEN = "#7aa116";
export const TEAL = "#00a4a6";
export const PURPLE = "#8c4fff";
export const ORANGE = "#ff9900";
const COS = Math.cos(Math.PI / 6);

/** World point of a screen offset (sx, sy) from the world origin on the ground plane, for view scale s. */
export function ground(sx, sy, s) {
  const a = sx / (COS * s), b = (2 * sy) / s; // a = x - y, b = x + y
  return [Math.round(((a + b) / 2) * 10) / 10, Math.round(((b - a) / 2) * 10) / 10];
}

/** n points on a world circle, starting at angle `start` (radians) and increasing. */
export function ring(n, R, start = 0, cx = 0, cy = 0) {
  return Array.from({ length: n }, (_, i) => {
    const t = start + (i * 2 * Math.PI) / n;
    return [cx + R * Math.cos(t), cy + R * Math.sin(t)];
  });
}

/** Round platform (a 32-sided prism). */
export function disc({ id, cx, cy, r, z = 0, h = 14, edge = "#cbd5f5", top = "#161c58", sw = 2.5, sides = 32 }) {
  const poly = Array.from({ length: sides }, (_, i) => {
    const t = (i * 2 * Math.PI) / sides;
    return [cx + r * Math.cos(t), cy + r * Math.sin(t)];
  });
  return K.prism(poly, { id, z, h, edge, top, sw });
}

/** Square VPC slab centred on (cx, cy). */
export function vpcSlab({ id, cx, cy, size, z = 20, h = 12, edge = GREEN, top = "#16345a", sw = 2.5 }) {
  return K.slab({ id, x: cx - size / 2, y: cy - size / 2, w: size, d: size, z, h, edge, top, sw });
}

/** Shortens the segment a-b by ra at a and rb at b (world units). */
export function trim(a, b, ra, rb) {
  const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy);
  const ux = dx / l, uy = dy / l;
  return [[a[0] + ux * ra, a[1] + uy * ra], [b[0] - ux * rb, b[1] - uy * rb]];
}

/** Deck of `width` world units from a to b at any angle: same look as the kit's bridge() (prism, dark top, coloured edge). */
export function ribbon({ id, a, b, z = 32, h = 6, width = 14, color = ORANGE, top = "#2a1d0a", sw = 2 }) {
  const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy);
  const ux = dx / l, uy = dy / l, nx = -uy * (width / 2), ny = ux * (width / 2);
  const poly = [[a[0] - nx, a[1] - ny], [b[0] - nx, b[1] - ny], [b[0] + nx, b[1] + ny], [a[0] + nx, a[1] + ny]];
  return K.prism(poly, { id, z, h, edge: color, top, sw, topOpacity: 1 });
}

/** Screen offset [dx, dy] between two world points (for moving a packet with GSAP x / y). */
export function off(a, b) {
  const s = K.iso(...a), t = K.iso(...b);
  return [Math.round(t[0] - s[0]), Math.round(t[1] - s[1])];
}

export const r0 = (n) => Math.round(n);
