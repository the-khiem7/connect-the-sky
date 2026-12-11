const q = (id) => S + "-" + id;
let o = 0; // beat base: each beat is written after the previous one, the runtime closes the gaps
const rise = (id, at, dy = 30, dur = 0.45) => tl.fromTo(q(id), { opacity: 0, y: dy }, { opacity: 1, y: 0, duration: dur, ease: "power2.out" }, o + at);
const slide = (id, at, dx, dur = 0.4) => tl.fromTo(q(id), { opacity: 0, x: dx }, { opacity: 1, x: 0, duration: dur, ease: "power2.out" }, o + at);
const fade = (id, at, dur = 0.35) => tl.fromTo(q(id), { opacity: 0 }, { opacity: 1, duration: dur, ease: "power1.out" }, o + at);
const draw = (id, at, dur = 0.4) => tl.fromTo(q(id), { opacity: 1, strokeDasharray: 1, strokeDashoffset: 1 }, { opacity: 1, strokeDashoffset: 0, duration: dur, ease: "power1.inOut" }, o + at);
const move = (id, pts, ds, at) => { let t = o + at; for (let k = 0; k < ds.length; k++) { tl.fromTo(q(id), { x: pts[k][0], y: pts[k][1] }, { x: pts[k + 1][0], y: pts[k + 1][1], duration: ds[k], ease: "none", immediateRender: false }, t); t += ds[k]; } return t; };
const E4 = [0, 1, 2, 3], T3 = [0, 1, 2];
tl.set([q("gen"), q("chip"), q("pk"), q("ambg")], { opacity: 0 }, 0);
// Beat 1: the four edges, the hub, the team VPCs and the inspection VPC
E4.forEach((i) => { slide("e" + i, 0.2 + i * 0.1, -40, 0.4); draw("el" + i, 0.45 + i * 0.08, 0.4); });
tl.fromTo(q("hub"), { opacity: 0, scale: 0.5, svgOrigin: "740 490" }, { opacity: 1, scale: 1, svgOrigin: "740 490", duration: 0.4, ease: "back.out(1.6)" }, 0.5);
fade("hublbl", 0.7, 0.3);
T3.forEach((i) => { slide("t" + i, 0.6 + i * 0.1, 40, 0.4); draw("tl" + i, 0.8 + i * 0.08, 0.4); });
rise("vpc", 1.0, -30, 0.5);
draw("vl", 1.4, 0.4);
beat(2); o = 3; // a Third-party packet enters the hub, the hub sends it into the inspection VPC: subnet, endpoint, GWLB, one firewall VM
const P2 = [[502, 436], [740, 490], [740, 264], [740, 114], [975, 114], [1240, 114], [1593, 114]];
tl.fromTo(q("pk"), { x: 502, y: 436, opacity: 0 }, { opacity: 1, duration: 0.1, ease: "none", immediateRender: false }, o);
const e2 = move("pk", P2, [0.3, 0.3, 0.15, 0.2, 0.25, 0.3], 0.05);
fade("gen", e2 - o - 0.35, 0.3);
beat(3); o = 6; // the inspected packet goes back through the hub to Payments
const e3 = move("pk", [[1593, 114], [740, 114], [740, 490], [1350, 436]], [0.6, 0.45, 0.5], 0.05);
tl.fromTo(q("pk"), { opacity: 1 }, { opacity: 0, duration: 0.1, ease: "none", immediateRender: false }, e3);
fade("ambg", e3 - o + 0.05, 0.15);
beat(4); o = 9; // appliance mode on the attachment: both directions through the same firewall
tl.fromTo(q("vl"), { stroke: "#8c4fff" }, { stroke: "#ff9900", duration: 0.3, ease: "none", immediateRender: false }, o);
rise("chip", 0.2, 20, 0.4);
