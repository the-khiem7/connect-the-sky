// Generates 16.html (slide 16: the security group at Payments). Run: node slide/src/16.gen.mjs
import fs from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";
const dir = path.dirname(fileURLToPath(import.meta.url));
const ic = (n) => `assets/aws-icons/${n}.svg`;
const icon = (id, n, cx, top, cap, capCls = "") => `<div class="ic ${capCls}" id="${id}" style="left:${cx - 140}px;top:${top}px"><img src="${ic(n)}" alt=""><span>${cap}</span></div>`;
// Security group: red dashed box as AWS draws it (#dd344c, dash 8 6), no icon; a named corner label, since students do not know the dashed-box convention yet.
const SG = { l: 744, t: 60, w: 920, h: 250 };
const html = `<div id="s16-fig" style="position:absolute;left:0;top:0;width:1728px;height:700px">
<div class="sm-group vp" id="s16-vM" style="left:0;top:0;width:380px;height:600px"><div class="sm-group-label"><img src="${ic("group-vpc")}" alt=""><span>Mobile App</span></div></div>
<div class="sm-group vp" id="s16-vP" style="left:720px;top:0;width:1008px;height:600px"><div class="sm-group-label"><img src="${ic("group-vpc")}" alt=""><span>Payments</span></div></div>
<div id="s16-srcs">
${icon("s16-api", "res-ec2-instance", 190, 90, "Mobile API")}
${icon("s16-job", "res-ec2-instance", 190, 350, "Reporting job")}
</div>
<div class="ic" id="s16-pcx" style="left:452px;top:220px;width:96px"><img src="${ic("res-vpc-peering")}" alt=""></div>
<svg id="s16-lanes" width="1728" height="600" viewBox="0 0 1728 600" style="position:absolute;left:0;top:0;pointer-events:none" fill="none" stroke-linecap="round" stroke-linejoin="round">
  <path d="M238 138 H952" stroke="#cbd5f5" stroke-width="5" stroke-dasharray="14 12" opacity="0.6"/>
  <path d="M238 398 H560 L744 280" stroke="#cbd5f5" stroke-width="5" stroke-dasharray="14 12" opacity="0.6"/>
</svg>
<svg id="s16-sg" width="${SG.w}" height="${SG.h}" viewBox="0 0 ${SG.w} ${SG.h}" style="position:absolute;left:${SG.l}px;top:${SG.t}px"><rect x="2" y="2" width="${SG.w - 4}" height="${SG.h - 4}" fill="none" stroke="#dd344c" stroke-width="3" stroke-dasharray="8 6"/><text x="${SG.w - 22}" y="${SG.h - 20}" text-anchor="end" font-size="32" font-weight="700" fill="#ff6b7d">Security group</text></svg>
<div id="s16-pay">
${icon("s16-papi", "res-ec2-instance", 1000, 90, "Payments API")}
${icon("s16-db", "res-database", 1440, 90, "Database")}
</div>
<div class="card" id="s16-card"><div class="card-t">Inbound rule</div><div class="card-r">443 from 111122223333/sg-mobile-api</div></div>
<div class="chip allow" id="s16-allow">Allow rules only, nothing in by default</div>
<div class="chip port ok" id="s16-p443" style="left:487px;top:112px">443</div>
<div class="chip port no" id="s16-p5432" style="left:268px;top:372px">5432</div>
<div class="sm-packet pkt" id="s16-pk1" style="left:220px;top:120px"></div>
<div class="sm-packet pkt" id="s16-pk2" style="left:220px;top:380px"></div>
<div id="s16-lp1"><div class="sm-packet pkt amb" id="s16-ambA" style="left:220px;top:120px"></div></div>
<div id="s16-lp2"><div class="sm-packet pkt amb" id="s16-ambB" style="left:220px;top:380px"></div></div>
<svg id="s16-tick" width="64" height="64" viewBox="0 0 64 64" style="position:absolute;left:1064px;top:106px;opacity:0"><circle cx="32" cy="32" r="28" fill="#3ddc84" stroke="#141b4d" stroke-width="4"/><path d="M18 33 L28 43 L47 22" fill="none" stroke="#0a0f3a" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg>
<svg id="s16-x" width="64" height="64" viewBox="0 0 64 64" style="position:absolute;left:712px;top:248px;opacity:0"><circle cx="32" cy="32" r="28" fill="#ff5c5c" stroke="#141b4d" stroke-width="4"/><path d="M20 20 L44 44 M44 20 L20 44" stroke="#fff" stroke-width="7" stroke-linecap="round"/></svg>
<div class="banner" id="s16-banner">Peering and routes were not enough</div>
</div>
`;
fs.writeFileSync(path.join(dir, "16.html"), html);
