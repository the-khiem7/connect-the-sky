// Shared isometric world for slides 04 and 06 (same camera space, so the hand-off between the slides reads as one camera).
// World units, z up, origin at the AWS Cloud back corner; see scripts/iso-kit.mjs for the projection.
import "../../scripts/iso-theme.mjs";
import * as K from "../../scripts/iso-kit.mjs";

export const W = 1728;
export const H = 760;
export const VIEW = { ox: 864, oy: 46, s: 1.18 };
K.view(VIEW);

// Platforms, bottom to top (z base, h thickness; each rests 6 above the one below).
export const CLOUD = { x: 0, y: 0, w: 560, d: 560, z: 0, h: 16 };
export const REGION = { x: 30, y: 30, w: 500, d: 500, z: 22, h: 12 };
export const VPC = { x: 58, y: 58, w: 444, d: 444, z: 40, h: 12 };
export const TOPZ = VPC.z + VPC.h; // 52: ground level of everything inside the VPC
export const AZ_A = { x: 74, y: 116, w: 200, d: 370 };
export const AZ_B = { x: 290, y: 116, w: 200, d: 370 };
export const SUB_A = { x: 86, y: 190, w: 176, d: 280, z: TOPZ, h: 8 };
export const SUB_B = { x: 302, y: 190, w: 176, d: 280, z: TOPZ, h: 8 };
export const SUBZ = TOPZ + 8; // 60: top of a subnet tile
export const APP = { x: 174, y: 330 };
export const IGW = { x: 174, y: 58 };
export const NET = { x: 174, y: -230 };
export const VPC_CENTRE = [VPC.x + VPC.w / 2, VPC.y + VPC.d / 2, TOPZ];

// Camera framings: CAM3 is where slide 04 ends and slide 06 begins; CAM4 shifts left and out to leave room for the route table card.
export const CAM3 = K.camTo(VPC_CENTRE, [864, 430], 1.2);
export const CAM4 = K.camTo(VPC_CENTRE, [520, 440], 1.0);

export const GREEN = "#7aa116";
export const TEAL = "#00a4a6";

/** Builds the scene markup for slide `p` ("s04" or "s06"): groups keyed by name, so each slide places them in its own order. */
export function scene(p) {
  const id = (n) => `${p}-${n}`;
  const g = {};
  g.cloud = K.slab({ id: id("cloud"), ...CLOUD, edge: "#cbd5f5", top: "#161c58" });
  g.region = K.slab({ id: id("region"), ...REGION, edge: TEAL, top: "#0f2f55" });
  g.vpc = K.slab({ id: id("vpc"), ...VPC, edge: GREEN, top: "#16345a" });
  g.cloudlbl = K.label({ id: id("cloudlbl"), x: 280, y: CLOUD.d, z: CLOUD.h, text: "AWS Cloud", anchor: "end", icon: "group-aws-cloud", dx: -10, dy: 70 });
  g.regionlbl = K.label({ id: id("regionlbl"), x: REGION.x + REGION.w, y: REGION.y, z: REGION.z + REGION.h, text: "Region", anchor: "start", icon: "group-region", dx: 26, dy: 30 });
  g.vpclbl = K.label({ id: id("vpclbl"), x: VPC.x, y: VPC.y + VPC.d / 2, z: TOPZ, text: "VPC", anchor: "end", icon: "group-vpc", dx: -40, dy: -42 });
  g.cidr = K.label({ id: id("cidr"), x: VPC.x, y: VPC.y + VPC.d / 2, z: TOPZ, text: "10.0.0.0/16", anchor: "end", mono: true, fill: "#ff9900", dx: -40, dy: 8 });
  g.azA = K.zone({ id: id("azA"), ...AZ_A, z: TOPZ, color: "#cbd5f5" });
  g.azB = K.zone({ id: id("azB"), ...AZ_B, z: TOPZ, color: "#cbd5f5" });
  g.azAlbl = K.label({ id: id("azAlbl"), x: 248, y: 153, z: TOPZ, text: "AZ A", anchor: "middle", fill: "#cbd5f5", dy: 14 });
  g.azBlbl = K.label({ id: id("azBlbl"), x: 464, y: 153, z: TOPZ, text: "AZ B", anchor: "middle", fill: "#cbd5f5", dy: 14 });
  g.subA = K.slab({ id: id("subA"), ...SUB_A, edge: GREEN, top: "#2c5a28" });
  g.subB = K.slab({ id: id("subB"), ...SUB_B, edge: TEAL, top: "#0f4f58" });
  g.subAlbl = K.label({ id: id("subAlbl"), x: SUB_A.x, y: SUB_A.y + SUB_A.d, z: SUBZ, text: "Public subnet", anchor: "end", icon: "group-public-subnet", dx: -24, dy: 14 });
  g.subBlbl = K.label({ id: id("subBlbl"), x: SUB_B.x + SUB_B.w, y: SUB_B.y + SUB_B.d, z: SUBZ, text: "Private subnet", anchor: "start", icon: "group-private-subnet", dx: 150, dy: 120 });
  g.subBld = K.leader({ id: id("subBld"), from: [SUB_B.x + SUB_B.w, SUB_B.y + SUB_B.d, SUBZ], to: [SUB_B.x + SUB_B.w, SUB_B.y + SUB_B.d, SUBZ], dx: 140, dy: 96 });
  g.app = K.billboard({ id: id("app"), ...APP, z: SUBZ, icon: "res-ec2-instance", size: 96 });
  g.applbl = K.label({ id: id("applbl"), ...APP, z: SUBZ, text: "your app", anchor: "middle", dy: 52 });
  return g;
}

/** Screen centre of the CIDR text label (11 monospace characters at 40 px, right-aligned 40 px left of the VPC edge; 0.55 em per character), for a camera that zooms into the label itself. */
export const CIDR_C = (() => {
  const [sx, sy] = K.iso(VPC.x, VPC.y + VPC.d / 2, TOPZ);
  return [Math.round((sx - 40 - 121) * 10) / 10, Math.round((sy + 8 - 14) * 10) / 10];
})();
