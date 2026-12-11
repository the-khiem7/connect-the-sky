const q = (id) => S + "-" + id;
let o = 0; // beat base: each beat is written after the previous one, the runtime closes the gaps
const slide = (id, at, dx, dur = 0.4) => tl.fromTo(q(id), { opacity: 0, x: dx }, { opacity: 1, x: 0, duration: dur, ease: "power2.out" }, o + at);
const fade = (id, at, dur = 0.3) => tl.fromTo(q(id), { opacity: 0 }, { opacity: 1, duration: dur, ease: "power1.out" }, o + at);
const out = (ids, at, dur = 0.25) => tl.fromTo(ids.map(q), { opacity: 1 }, { opacity: 0, duration: dur, ease: "none", immediateRender: false }, o + at);
const draw = (id, at, dur = 0.4) => tl.fromTo(q(id), { opacity: 1, strokeDasharray: 1, strokeDashoffset: 1 }, { opacity: 1, strokeDashoffset: 0, duration: dur, ease: "power1.inOut" }, o + at);
const move = (id, pts, ds, at) => { let t = o + at; tl.fromTo(q(id), { x: pts[0][0], y: pts[0][1], opacity: 0 }, { opacity: 1, duration: 0.1, ease: "none", immediateRender: false }, t); for (let k = 0; k < ds.length; k++) { tl.fromTo(q(id), { x: pts[k][0], y: pts[k][1] }, { x: pts[k + 1][0], y: pts[k + 1][1], duration: ds[k], ease: "none", immediateRender: false }, t); t += ds[k]; } return t; };
const I3 = [0, 1, 2], R = ["00", "01", "10", "11", "20", "21"];
tl.set(["l1", "l2", "l3", "x", "pk1", "pk2", "pk3", "ambg"].concat(R.map((k) => "hl" + k)).map(q), { opacity: 0 }, 0);
// Beat 1: the same attachments, associations and filled tables as before
I3.forEach((i) => { slide("a" + i, 0.2 + i * 0.1, -40); slide("t" + i, 0.3 + i * 0.1, 40); draw("asl" + i, 0.6 + i * 0.1, 0.4); });
beat(2); o = 3; // dev sends to prod: the hub reads the dev table, finds no route, drops it
fade("l1", 0.05);
let e = move("pk1", [[300, 100], [526, 100], [1060, 100]], [0.3, 0.6], 0.1) - o;
out(["pk1"], e, 0.1);
tl.fromTo(q("x"), { opacity: 0, scale: 0.3, svgOrigin: "1060 100" }, { opacity: 1, scale: 1, svgOrigin: "1060 100", duration: 0.3, ease: "back.out(2)" }, o + e);
beat(3); o = 6; // dev sends to shared services: the dev table has 10.30, the packet is delivered
out(["l1", "x"], 0);
fade("l2", 0.2);
e = move("pk2", [[300, 100], [526, 100], [1090, 100]], [0.3, 0.6], 0.25) - o;
fade("hl01", e, 0.2);
e = move("pk2", [[1090, 100], [526, 610], [300, 610]], [0.7, 0.3], e + 0.25) - o;
out(["pk2"], e, 0.1);
beat(4); o = 9; // the reply from shared services reads the shared table, which knows dev
out(["l2", "hl01"], 0);
fade("l3", 0.2);
e = move("pk3", [[300, 610], [526, 610], [1090, 610]], [0.3, 0.6], 0.25) - o;
fade("hl20", e, 0.2);
e = move("pk3", [[1090, 610], [526, 100], [300, 100]], [0.7, 0.3], e + 0.25) - o;
out(["pk3"], e, 0.1);
fade("ambg", e + 0.1, 0.1);
