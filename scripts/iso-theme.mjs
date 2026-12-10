// FCAJ values for the isometric kit (scripts/iso-kit.mjs). The kit is theme-neutral and kept byte-identical to the
// slide-motions skill's copy, so the deck's palette, label font and icon folder live here and nowhere else.
// Importing this module applies them: every generator and world module imports it first, before iso-kit is used,
// because ES modules run their imports in order and a world module may draw at load time.
import { theme } from "./iso-kit.mjs";

export const FCAJ_ISO = {
  face: "#101646", shadow: "#0a0f3a", edge: "#cbd5f5", text: "#fff",
  font: "Arimo, Arial, sans-serif", mono: "Consolas, 'Courier New', monospace",
  iconDir: "assets/aws-icons/", base: "#050824", baseEdge: "rgba(214,222,255,0.45)", leader: "rgba(214,222,255,0.6)",
  flow: "#ff9900", flowTop: "#2a1d0a", sphere: ["#fff2cc", "#ffb43a", "#e07800"],
  blocked: "#ff5c5c", blockedSphere: ["#ffd0d0", "#ff7a7a", "#c22a2a"], blockEdge: "#141b4d",
};

theme(FCAJ_ISO);
