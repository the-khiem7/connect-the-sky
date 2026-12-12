const q = (id) => S + "-" + id;
let o = 0; // beat base: each beat is written after the previous one, the runtime closes the gaps
const slide = (id, at, dx, dur = 0.4) => tl.fromTo(q(id), { opacity: 0, x: dx }, { opacity: 1, x: 0, duration: dur, ease: "power2.out" }, o + at);
const rise = (id, at, dy = 20, dur = 0.35) => tl.fromTo(q(id), { opacity: 0, y: dy }, { opacity: 1, y: 0, duration: dur, ease: "power2.out" }, o + at);
const fade = (id, at, dur = 0.3) => tl.fromTo(q(id), { opacity: 0 }, { opacity: 1, duration: dur, ease: "power1.out" }, o + at);
const out = (ids, at, dur = 0.2) => tl.fromTo(ids.map(q), { opacity: 1 }, { opacity: 0, duration: dur, ease: "none", immediateRender: false }, o + at);
const move = (id, pts, ds, at) => { let t = o + at; tl.fromTo(q(id), { x: pts[0][0], y: pts[0][1], opacity: 0 }, { opacity: 1, duration: 0.1, ease: "none", immediateRender: false }, t); for (let k = 0; k < ds.length; k++) { tl.fromTo(q(id), { x: pts[k][0], y: pts[k][1] }, { x: pts[k + 1][0], y: pts[k + 1][1], duration: ds[k], ease: "none", immediateRender: false }, t); t += ds[k]; } return t - o; };
tl.set(["sa2", "ok", "c", "rp", "ambg"].map(q), { opacity: 0 }, 0);
// Beat 1: the same figure; firewall A remembers the request; appliance mode is off
slide("pay", 0.2, -40); slide("tp", 0.3, -40);
fade("hub", 0.4); fade("lines", 0.5, 0.4);
slide("ins", 0.6, 40, 0.5);
fade("sa", 1.0); fade("tg", 1.0);
beat(2); o = 3; // appliance mode on: the hub picks one AZ of the inspection VPC for the whole flow
tl.fromTo(q("kn"), { attr: { cx: 605 }, fill: "#cbd5f5" }, { attr: { cx: 655 }, fill: "#ff9900", duration: 0.35, ease: "power2.inOut" }, o + 0.1);
tl.fromTo(q("tk"), { fill: "rgba(255,255,255,0.1)" }, { fill: "rgba(255,153,0,0.45)", duration: 0.35, ease: "none" }, o + 0.1);
tl.fromTo([q("l2"), q("l3")], { stroke: "#8c4fff" }, { stroke: "#ff9900", duration: 0.3, ease: "none" }, o + 0.3);
beat(3); o = 6; // the reply from AZ b now goes to firewall A, which knows the flow, and on to Payments
let e = move("rp", [[220, 505], [440, 505], [620, 325], [902, 210]], [0.25, 0.35, 0.45], 0.1);
tl.fromTo(q("ok"), { opacity: 0, scale: 0.3, svgOrigin: "902 210" }, { opacity: 1, scale: 1, svgOrigin: "902 210", duration: 0.3, ease: "back.out(2)" }, o + e);
fade("sa2", e, 0.25);
e = move("rp", [[902, 210], [620, 325], [440, 145], [220, 145]], [0.4, 0.35, 0.25], e + 0.4);
out(["rp"], e, 0.1);
fade("ambg", e + 0.1, 0.1);
beat(4); o = 9; // where the setting lives
rise("c", 0.1);
