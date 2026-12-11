// Shared figure of slides 60 and 61: three Transit Gateway attachments on the left, three Transit Gateway route tables on the right,
// one association line per attachment (an attachment is associated with exactly one table) and the propagated routes in each table.
export const IC = (f, x, y, s) => `<image href="assets/aws-icons/${f}.svg" x="${x}" y="${y}" width="${s}" height="${s}"/>`;
export const T = (x, y, text, o = {}) => `<text x="${x}" y="${y}" text-anchor="${o.a ?? "start"}" font-size="${o.size ?? 40}" font-weight="${o.w ?? 700}" fill="${o.fill ?? "#fff"}"${o.mono ? ' font-family="Consolas, Courier New, monospace"' : ""}>${text}</text>`;
export const ICE = "#cbd5f5", ORANGE = "#ff9900", RED = "#ff5c5c", OK = "#3ddc84";
export const ROWY = [0, 255, 510], CY = (i) => ROWY[i] + 100, AX = 526, CX = 1090;
// Row k of a table card sits at this y (text baseline); the arrow and the packet aim 12 px above it.
export const RY = (i, k) => ROWY[i] + 124 + k * 56;
export const att = [
  { n: "Dev VPC", cidr: "10.10.0.0/16", col: "#4cc3ff", short: "dev" },
  { n: "Prod VPC", cidr: "10.20.0.0/16", col: "#ff8fd0", short: "prod" },
  { n: "Shared services", cidr: "10.30.0.0/16", col: OK, short: "shared" },
];
// Each table: the attachment associated with it and its propagated routes [target attachment index].
export const tables = [
  { n: "dev route table", rows: [0, 2] },
  { n: "prod route table", rows: [1, 2] },
  { n: "shared route table", rows: [0, 1] },
];
export function figure(P, o = {}) {
  let s = "";
  // Association lines first, so the boxes sit on their ends
  att.forEach((a, i) => {
    s += `<g id="${P}-as${i}"><path id="${P}-asl${i}" pathLength="1" d="M${AX} ${CY(i)} H${CX}" fill="none" stroke="${ICE}" stroke-width="8" stroke-linecap="round"/>`;
    if (o.asLabel && i === 0) s += T(o.asLabelX ?? 808, CY(i) - 20, "associated", { a: "middle", fill: ICE, w: 400 });
    s += `</g>`;
  });
  att.forEach((a, i) => {
    const y = ROWY[i];
    s += `<g id="${P}-a${i}"><rect x="2" y="${y + 2}" width="468" height="196" fill="rgba(14,19,60,0.92)" stroke="${a.col}" stroke-width="4"/>${IC("group-vpc", 18, y + 22, 48)}${T(78, y + 62, a.n)}${T(24, y + 150, a.cidr, { mono: true, fill: ICE, w: 400 })}${IC("res-transit-gateway-attachment", 478, CY(i) - 24, 48)}</g>`;
  });
  tables.forEach((t, i) => {
    const y = ROWY[i];
    s += `<g id="${P}-t${i}"><rect x="${CX}" y="${y + 2}" width="636" height="196" rx="10" fill="rgba(14,19,60,0.95)" stroke="${ICE}" stroke-width="3"/>${IC("service-transit-gateway", CX + 18, y + 18, 48)}${T(CX + 78, y + 58, t.n)}</g>`;
    t.rows.forEach((r, k) => {
      if (o.hl) s += `<rect id="${P}-hl${i}${k}" x="${CX + 12}" y="${RY(i, k) - 40}" width="612" height="52" rx="8" fill="${OK}" fill-opacity="0.22" stroke="${OK}" stroke-width="3"/>`;
      s += `<g id="${P}-r${i}${k}">${T(CX + 26, RY(i, k), `${att[r].cidr} -&gt; ${att[r].short}`, { mono: true, fill: att[r].col, w: 400 })}</g>`;
    });
  });
  return s;
}
