// Shared figure of slides 64 and 65: Payments in Availability Zone a, a third-party VPC in Availability Zone b, the hub,
// and the inspection VPC with one stateful firewall per Availability Zone, each with its state table.
export const IC = (f, x, y, s) => `<image href="assets/aws-icons/${f}.svg" x="${x}" y="${y}" width="${s}" height="${s}"/>`;
export const TILE = (f, x, y, s) => `<rect x="${x}" y="${y}" width="${s}" height="${s}" rx="12" fill="#dfe6f5"/>${IC(f, x + 7, y + 7, s - 14)}`;
export const T = (x, y, text, o = {}) => `<text x="${x}" y="${y}" text-anchor="${o.a ?? "start"}" font-size="${o.size ?? 40}" font-weight="${o.w ?? 700}" fill="${o.fill ?? "#fff"}"${o.mono ? ' font-family="Consolas, Courier New, monospace"' : ""}>${text}</text>`;
export const GREEN = "#7aa116", PURPLE = "#8c4fff", ICE = "#cbd5f5", ORANGE = "#ff9900", OK = "#3ddc84", RED = "#ff5c5c";
export const HUB = [620, 325], PAY = [220, 145], TP = [220, 505], FWA = [902, 210], FWB = [902, 530];
export function figure(P) {
  const ln = (id, d) => `<path id="${P}-${id}" pathLength="1" d="${d}" fill="none" stroke="${PURPLE}" stroke-width="7" stroke-linecap="round"/>`;
  let s = `<defs><radialGradient id="${P}-sphere" cx="35%" cy="30%" r="75%"><stop offset="0" stop-color="#fff2cc"/><stop offset="0.35" stop-color="#ffb43a"/><stop offset="1" stop-color="#e07800"/></radialGradient><radialGradient id="${P}-glow"><stop offset="0" stop-color="#ff9900" stop-opacity="0.75"/><stop offset="1" stop-color="#ff9900" stop-opacity="0"/></radialGradient></defs>`;
  s += `<g id="${P}-lines">` + ln("l0", `M440 145 L564 325`) + ln("l1", `M440 505 L564 325`) + ln("l2", `M676 325 L866 210`) + ln("l3", `M676 325 L866 530`) + `</g>`;
  const vpc = (id, y, n) => `<g id="${P}-${id}"><rect x="2" y="${y}" width="438" height="210" fill="rgba(122,161,22,0.08)" stroke="${GREEN}" stroke-width="3"/>${IC("group-vpc", 6, y + 4, 48)}${T(66, y + 44, n)}${IC("res-ec2-instance", 186, y + 74, 72)}${T(30, y + 186, id === "pay" ? "AZ a" : "AZ b", { fill: ICE, w: 400 })}</g>`;
  s += vpc("pay", 40, "Payments") + vpc("tp", 400, "Third-party");
  s += `<g id="${P}-hub">${IC("service-transit-gateway", HUB[0] - 56, HUB[1] - 56, 112)}</g>`;
  s += `<g id="${P}-ins"><rect x="804" y="2" width="922" height="694" fill="rgba(122,161,22,0.06)" stroke="${GREEN}" stroke-width="3"/>${IC("group-vpc", 808, 6, 48)}${T(868, 44, "Inspection VPC")}`;
  [["a", 64], ["b", 384]].forEach(([z, y]) => {
    s += `<rect x="830" y="${y}" width="872" height="290" rx="6" fill="none" stroke="${ICE}" stroke-width="3" stroke-dasharray="12 8"/>${T(850, y + 274, "AZ " + z, { fill: ICE, w: 400 })}`;
    s += TILE("res-firewall", 870, y + 114, 64);
    s += `<rect x="990" y="${y + 26}" width="690" height="200" rx="10" fill="rgba(14,19,60,0.95)" stroke="${ICE}" stroke-width="3"/>${T(1014, y + 82, "firewall " + z.toUpperCase() + " state table", { fill: ICE })}`;
  });
  s += `</g>`;
  // State rows: A remembers the request; B stays empty, or reports no match
  s += `<g id="${P}-sa">${T(1014, 210, "Payments &lt;-&gt; partner", { mono: true, fill: OK })}</g>`;
  s += `<g id="${P}-sb0">${T(1014, 530, "(empty)", { mono: true, fill: ICE, w: 400 })}</g>`;
  return s;
}
export const pk = (P, id) => `<g id="${P}-${id}" opacity="0"><circle r="30" fill="url(#${P}-glow)"/><circle r="13" fill="url(#${P}-sphere)"/></g>`;
