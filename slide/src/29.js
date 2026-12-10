const q = (id) => S + "-" + id;
let o = 0; // beat base: each beat is written after the previous one, the runtime closes the gaps
const rise = (id, at, dy = 30, dur = 0.5) => tl.fromTo(q(id), { opacity: 0, y: dy }, { opacity: 1, y: 0, duration: dur, ease: "power2.out" }, o + at);
const fade = (id, at, dur = 0.4) => tl.fromTo(q(id), { opacity: 0 }, { opacity: 1, duration: dur, ease: "power1.out" }, o + at);
const gone = (id, at, dur = 0.3) => tl.fromTo(q(id), { opacity: 1 }, { opacity: 0, duration: dur, ease: "none", immediateRender: false }, o + at);
const draw = (sel, at, stag = 0.05, dur = 0.4) => tl.fromTo(sel, { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: dur, stagger: stag, ease: "power1.inOut" }, o + at);
const ALL = ["hub", "hublbl", "egress", "aza", "azb", "nta", "ntb", "fw", "igw", "net", "c2", "route", "trade", "ambg", "ambn"];
tl.set(ALL.map(q).concat([q("lhf"), q("lfa"), q("lfb"), q("lai"), q("lbi"), q("lin"), q("pk"), q("sp0"), q("sp1"), q("sp2"), q("sp3"), q("sp4")]), { opacity: 0 }, o + 0);
// Beat 1: every team has its own NAT gateway, and a counter
for (let i = 0; i < 5; i++) { rise("t" + i, 0.2 + i * 0.1, 0, 0.4); tl.fromTo(q("t" + i), { x: -40 }, { x: 0, duration: 0.4, ease: "power2.out" }, o + 0.2 + i * 0.1); fade("nat" + i, 0.7 + i * 0.08, 0.3); }
tl.fromTo(q("ambn"), { opacity: 0 }, { opacity: 1, duration: 0.3 }, o + 1.2);
tl.fromTo(q("c5"), { opacity: 0 }, { opacity: 1, duration: 0.4 }, o + 1.0);
beat(2); o = 3; // NATs go, the hub and the egress VPC appear, every team routes 0.0.0.0/0 to the hub
for (let i = 0; i < 5; i++) gone("nat" + i, 0, 0.3);
gone("ambn", 0, 0.2); gone("c5", 0, 0.3);
fade("c2", 0.3, 0.3);
tl.fromTo(q("hub"), { opacity: 0, scale: 0.5, svgOrigin: "560 290" }, { opacity: 1, scale: 1, svgOrigin: "560 290", duration: 0.4, ease: "back.out(1.6)" }, o + 0.1);
fade("hublbl", 0.3, 0.3);
for (let i = 0; i < 5; i++) tl.fromTo(q("sp" + i), { opacity: 1, strokeDasharray: 1, strokeDashoffset: 1 }, { opacity: 1, strokeDashoffset: 0, duration: 0.4, ease: "power1.inOut" }, o + 0.2 + i * 0.05);
fade("egress", 0.3, 0.35);
["aza", "azb", "fw", "nta", "ntb", "igw", "net"].forEach((k, i) => fade(k, 0.5 + i * 0.05, 0.35));
tl.fromTo([q("lhf"), q("lfa"), q("lfb"), q("lai"), q("lbi"), q("lin")], { opacity: 1, strokeDasharray: 1, strokeDashoffset: 1 }, { opacity: 1, strokeDashoffset: 0, duration: 0.4, stagger: 0.05, ease: "power1.inOut" }, o + 0.6);
fade("route", 0.8, 0.3);
beat(3); o = 6; // a packet from Fraud: hub, firewall, NAT, internet
const P = [[400, 290], [560, 290], [830, 290], [1150, 160], [1400, 290], [1630, 290]], D = [0.18, 0.2, 0.25, 0.25, 0.2];
tl.fromTo(q("pk"), { x: 400, y: 290, opacity: 0 }, { opacity: 1, duration: 0.1, ease: "none", immediateRender: false }, o);
let tp = o + 0.05;
for (let k = 0; k < 5; k++) { tl.fromTo(q("pk"), { x: P[k][0], y: P[k][1] }, { x: P[k + 1][0], y: P[k + 1][1], duration: D[k], ease: "none", immediateRender: false }, tp); tp += D[k]; }
[["lhf", 0.1], ["lfa", 0.4], ["lai", 0.65], ["lin", 0.9]].forEach(([k, t]) => tl.fromTo(q(k), { stroke: "#cbd5f5" }, { stroke: "#ff9900", duration: 0.25, ease: "none", immediateRender: false }, o + t));
tl.fromTo(q("pk"), { opacity: 1 }, { opacity: 0, duration: 0.12, ease: "none", immediateRender: false }, tp);
fade("ambg", 1.1, 0.2);
beat(4); o = 9; // the price of the trade
gone("route", 0, 0.25);
rise("trade", 0.1, 20, 0.45);
