const q = (id) => S + "-" + id;
let o = 0; // beat base: each beat is written after the previous one, the runtime closes the gaps
const slide = (id, at, dx, dur = 0.4) => tl.fromTo(q(id), { opacity: 0, x: dx }, { opacity: 1, x: 0, duration: dur, ease: "power2.out" }, o + at);
const fade = (id, at, dur = 0.35) => tl.fromTo(q(id), { opacity: 0 }, { opacity: 1, duration: dur, ease: "power1.out" }, o + at);
const draw = (id, at, dur = 0.4) => tl.fromTo(q(id), { opacity: 1, strokeDasharray: 1, strokeDashoffset: 1 }, { opacity: 1, strokeDashoffset: 0, duration: dur, ease: "power1.inOut" }, o + at);
const I3 = [0, 1, 2], P = ["00", "01", "10", "11", "20", "21"];
tl.set([q("ambg")].concat(I3.map((i) => q("as" + i)), P.map((k) => q("p" + k)), P.map((k) => q("r" + k))), { opacity: 0 }, 0);
// Beat 1: three attachments on the left, three empty Transit Gateway route tables on the right
I3.forEach((i) => { slide("a" + i, 0.2 + i * 0.12, -40); slide("t" + i, 0.4 + i * 0.12, 40); });
beat(2); o = 3; // association: each attachment points at exactly one table, the one it reads
I3.forEach((i) => { tl.set(q("as" + i), { opacity: 1 }, o + 0.1 + i * 0.35); draw("asl" + i, 0.1 + i * 0.35, 0.4); });
beat(3); o = 6; // propagation: each attachment writes its range into one or more tables
P.forEach((k, n) => { draw("p" + k, 0.1 + n * 0.25, 0.45); fade("r" + k, 0.5 + n * 0.25, 0.3); });
fade("ambg", 2.0, 0.2);
