const q = (id) => S + "-" + id;
let o = 0; // beat base: each beat is written after the previous one, the runtime closes the gaps
const slide = (id, at, dx, dur = 0.4) => tl.fromTo(q(id), { opacity: 0, x: dx }, { opacity: 1, x: 0, duration: dur, ease: "power2.out" }, o + at);
const fade = (id, at, dur = 0.3) => tl.fromTo(q(id), { opacity: 0 }, { opacity: 1, duration: dur, ease: "power1.out" }, o + at);
const out = (ids, at, dur = 0.2) => tl.fromTo(ids.map(q), { opacity: 1 }, { opacity: 0, duration: dur, ease: "none", immediateRender: false }, o + at);
const move = (id, pts, ds, at) => { let t = o + at; tl.fromTo(q(id), { x: pts[0][0], y: pts[0][1], opacity: 0 }, { opacity: 1, duration: 0.1, ease: "none", immediateRender: false }, t); for (let k = 0; k < ds.length; k++) { tl.fromTo(q(id), { x: pts[k][0], y: pts[k][1] }, { x: pts[k + 1][0], y: pts[k + 1][1], duration: ds[k], ease: "none", immediateRender: false }, t); t += ds[k]; } return t - o; };
tl.set(["sa", "sb1", "x", "rq", "rp", "ambg"].map(q), { opacity: 0 }, 0);
// Beat 1: Payments in AZ a, a partner VPC in AZ b, the hub, a firewall in each AZ with an empty state table
slide("pay", 0.2, -40); slide("tp", 0.3, -40);
fade("hub", 0.4); fade("lines", 0.5, 0.4);
slide("ins", 0.6, 40, 0.5);
beat(2); o = 3; // the request: Payments (AZ a) -> hub -> firewall A, which records the flow -> partner
let e = move("rq", [[220, 145], [440, 145], [620, 325], [902, 210]], [0.25, 0.35, 0.4], 0.1);
fade("sa", e, 0.3);
e = move("rq", [[902, 210], [620, 325], [440, 505], [220, 505]], [0.4, 0.35, 0.25], e + 0.4);
out(["rq"], e, 0.1);
beat(3); o = 6; // the reply starts in AZ b, the hub keeps it in AZ b: firewall B never saw the request and drops it
e = move("rp", [[220, 505], [440, 505], [620, 325], [902, 530]], [0.25, 0.35, 0.45], 0.1);
out(["rp", "sb0"], e, 0.1);
fade("sb1", e, 0.25);
tl.fromTo(q("x"), { opacity: 0, scale: 0.3, svgOrigin: "902 530" }, { opacity: 1, scale: 1, svgOrigin: "902 530", duration: 0.3, ease: "back.out(2)" }, o + e);
fade("ambg", e + 0.35, 0.1);
