const q = (id) => S + "-" + id;
let o = 0; // beat base: each beat is written after the previous one, the runtime closes the gaps
const rise = (id, at, dy = 30, dur = 0.5) => tl.fromTo(q(id), { opacity: 0, y: dy }, { opacity: 1, y: 0, duration: dur, ease: "power2.out" }, o + at);
const fade = (id, at, dur = 0.4) => tl.fromTo(q(id), { opacity: 0 }, { opacity: 1, duration: dur, ease: "power1.out" }, o + at);
const gone = (id, at, dur = 0.3) => tl.fromTo(q(id), { opacity: 1 }, { opacity: 0, duration: dur, ease: "none", immediateRender: false }, o + at);
const dim = (ids, at, to, from) => ids.forEach((id) => tl.fromTo(q(id), { opacity: from }, { opacity: to, duration: 0.3, ease: "none", immediateRender: false }, o + at));
const idx = [0, 1, 2, 3, 4];
const SP = idx.map((i) => "sp" + i), LK = idx.map((i) => "lk" + i);
tl.set([q("lkx"), q("lklbl"), q("att"), q("attico"), q("attlbl"), q("rt"), q("pk"), q("ambg"), q("ambf")].concat(LK.map(q)), { opacity: 0 }, 0);
// Beat 1: the bank's data center with core banking, the hub and the five team VPCs
rise("dc", 0.2, 0, 0.5); tl.fromTo(q("dc"), { x: -40 }, { x: 0, duration: 0.5, ease: "power2.out" }, 0.2);
tl.fromTo(q("hub"), { opacity: 0, scale: 0.5, svgOrigin: "800 380" }, { opacity: 1, scale: 1, svgOrigin: "800 380", duration: 0.4, ease: "back.out(1.6)" }, 0.5);
fade("hublbl", 0.7, 0.3);
idx.forEach((i) => { rise("v" + i, 0.5 + i * 0.08, 0, 0.4); tl.fromTo(q("v" + i), { x: 40 }, { x: 0, duration: 0.4, ease: "power2.out" }, 0.5 + i * 0.08); tl.fromTo(q("sp" + i), { opacity: 1, strokeDasharray: 1, strokeDashoffset: 1 }, { opacity: 1, strokeDashoffset: 0, duration: 0.4, ease: "power1.inOut" }, 0.7 + i * 0.06); });
beat(2); o = 3; // the peering way: one link home per team VPC, crossed out
dim(["hub", "hublbl"].concat(SP), 0, 0.2, 1);
LK.forEach((k, i) => tl.fromTo(q(k), { opacity: 1, strokeDasharray: 1, strokeDashoffset: 1 }, { opacity: 1, strokeDashoffset: 0, duration: 0.4, ease: "power1.inOut" }, o + 0.1 + i * 0.07));
tl.fromTo(q("lkx"), { opacity: 0, scale: 0.3, svgOrigin: "545 380" }, { opacity: 1, scale: 1, svgOrigin: "545 380", duration: 0.35, ease: "back.out(2)" }, o + 0.5);
rise("lklbl", 0.6, -16, 0.35);
beat(3); o = 6; // one attachment on the hub
gone("lklbl", 0, 0.25); gone("lkx", 0, 0.25); LK.forEach((k) => gone(k, 0, 0.3));
dim(["hub", "hublbl"].concat(SP), 0.1, 1, 0.2);
tl.fromTo(q("att"), { opacity: 1, strokeDasharray: 1, strokeDashoffset: 1 }, { opacity: 1, strokeDashoffset: 0, duration: 0.4, ease: "power1.inOut" }, o + 0.4);
rise("attico", 0.6, 16, 0.35); fade("attlbl", 0.7, 0.3);
fade("ambf", 0.9, 0.2);
beat(4); o = 9; // Payments reaches core banking through the hub; the route row zooms in
const P = [[1350, 260], [800, 380], [340, 380], [240, 330]], D = [0.35, 0.35, 0.12];
tl.fromTo(q("pk"), { x: 1350, y: 260, opacity: 0 }, { opacity: 1, duration: 0.1, ease: "none", immediateRender: false }, o);
let tp = o + 0.05;
for (let k = 0; k < 3; k++) { tl.fromTo(q("pk"), { x: P[k][0], y: P[k][1] }, { x: P[k + 1][0], y: P[k + 1][1], duration: D[k], ease: "none", immediateRender: false }, tp); tp += D[k]; }
tl.fromTo(q("pk"), { opacity: 1 }, { opacity: 0, duration: 0.1, ease: "none", immediateRender: false }, tp);
tl.fromTo(q("rt"), { opacity: 0, scale: 0.4, svgOrigin: "760 216" }, { opacity: 1, scale: 1, svgOrigin: "760 216", duration: 0.5, ease: "power3.out" }, o + 0.5);
[["att", "#fff"], ["sp1", "#8c4fff"]].forEach(([k, c]) => tl.fromTo(q(k), { stroke: c }, { stroke: "#ff9900", duration: 0.3, ease: "none", immediateRender: false }, o + 0.3));
fade("ambg", 0.95, 0.15);
