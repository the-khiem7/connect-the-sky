// Generates 11.html (slide 11: the internet path against the peering path). Run: node slide/src/11.gen.mjs
// Geometry (px in the 1728 x 710 figure): left panel 0-940 (internet path), divider 970, right panel 1000-1728 (peering path).
// A VPC box has a 3 px border, so a child at left L sits at L + 3 in the figure; the box top is 83 so the EC2 icon centres at y 218.
import fs from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";
const dir = path.dirname(fileURLToPath(import.meta.url));
const ic = (n) => `assets/aws-icons/${n}.svg`;
// Security group: red dashed box as AWS draws it (#dd344c, dash 8 6), no icon.
const sg = (id, l, t, w, h) => `<svg id="${id}" class="sg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="left:${l}px;top:${t}px"><rect x="2" y="2" width="${w - 4}" height="${h - 4}" fill="none" stroke="#dd344c" stroke-width="3" stroke-dasharray="8 6"/></svg>`;
const vpc = (id, l, w, name, sgl, ipText, ipCls) => `<div class="sm-group vp" id="${id}" style="left:${l}px;top:83px;width:${w}px;height:340px">
  <div class="sm-group-label"><img src="${ic("group-vpc")}" alt=""><span>${name}</span></div>
  ${sg(id + "-sg", sgl, 70, 240, 170)}
  <img class="ec2" src="${ic("res-ec2-instance")}" alt="" style="left:${sgl + 72}px;top:84px">
  <div class="ipt ${ipCls}" style="left:${sgl}px;top:186px;width:240px">${ipText}</div>
</div>`;
const html = `<div id="s11-fig" style="position:absolute;left:0;top:0;width:1728px;height:710px">
<div class="hd bad" id="s11-hdL" style="left:0;width:940px">Over the internet</div>
<div class="hd good" id="s11-hdR" style="left:1000px;width:728px">Peering</div>
<div id="s11-divider"></div>
<svg id="s11-ipath" width="940" height="40" viewBox="0 0 940 40" style="position:absolute;left:0;top:198px"><path d="M187 20 H759" stroke="#cbd5f5" stroke-width="5" stroke-dasharray="14 12" fill="none" opacity="0.7"/></svg>
<div id="s11-left">
${vpc("s11-vA", 0, 320, "Mobile App", 16, "0.0.0.0/0", "bad")}
${vpc("s11-vB", 620, 320, "Payments", 64, "0.0.0.0/0", "bad")}
<div class="pub" style="left:19px;top:350px;width:240px">Public IP</div>
<div class="pub" style="left:687px;top:350px;width:240px">Public IP</div>
<div class="gw" id="s11-igwA" style="left:272px"><img src="${ic("res-internet-gateway")}" alt=""></div>
<div class="gw" id="s11-cloud" style="left:422px"><div class="tile"><img src="${ic("res-internet")}" alt=""></div><span>Internet</span></div>
<div class="gw" id="s11-igwB" style="left:572px"><img src="${ic("res-internet-gateway")}" alt=""></div>
<div id="s11-igpk"><div class="sm-packet pkt amb" id="s11-pkA" style="left:169px;top:200px"></div></div>
<div id="s11-strg"><div class="sm-packet pkt bad-pk" id="s11-st" style="left:452px;top:200px"></div><div class="sm-packet pkt bad-pk amb" id="s11-stA" style="left:452px;top:200px"></div></div>
<div class="chip bad" id="s11-c1" style="left:0;top:450px">Door open to the world</div>
<div class="chip warn" id="s11-c2" style="left:0;top:520px">0.005 USD per public IPv4 per hour</div>
<div class="chip warn" id="s11-c3" style="left:0;top:590px">0.01 USD per GB each way</div>
<div class="chip tag" id="s11-c4" style="left:590px;top:590px">Singapore</div>
</div>
<div id="s11-right">
${vpc("s11-vC", 1000, 300, "Mobile App", 30, "10.0.0.4", "mono")}
${vpc("s11-vD", 1428, 300, "Payments", 30, "10.1.0.4", "mono")}
<svg id="s11-pline" width="138" height="20" viewBox="0 0 138 20" style="position:absolute;left:1295px;top:208px"><path id="s11-pl" d="M5 10 H133" stroke="#fff" stroke-width="6" stroke-linecap="butt" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1" fill="none"/></svg>
<div class="gw1" id="s11-pcx" style="left:1316px"><img src="${ic("res-vpc-peering")}" alt=""></div>
<div id="s11-ppk"><div class="sm-packet pkt amb" id="s11-pkP" style="left:1183px;top:200px"></div><div class="sm-packet pkt amb" id="s11-pkQ" style="left:1183px;top:200px"></div></div>
<div class="box good" id="s11-note">Private IPs, no gateway,<br>never on the internet</div>
</div>
</div>
`;
fs.writeFileSync(path.join(dir, "11.html"), html);
