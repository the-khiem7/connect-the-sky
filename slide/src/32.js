const q = (id) => S + "-" + id;
let o = 0; // beat base: each beat is written after the previous one, the runtime closes the gaps
const rise = (id, at, dy = 30, dur = 0.45) => tl.fromTo(q(id), { opacity: 0, y: dy }, { opacity: 1, y: 0, duration: dur, ease: "power2.out" }, o + at);
const slide = (id, at, dx, dur = 0.4) => tl.fromTo(q(id), { opacity: 0, x: dx }, { opacity: 1, x: 0, duration: dur, ease: "power2.out" }, o + at);
const fade = (id, at, dur = 0.35) => tl.fromTo(q(id), { opacity: 0 }, { opacity: 1, duration: dur, ease: "power1.out" }, o + at);
const draw = (id, at, dur = 0.4) => tl.fromTo(q(id), { opacity: 1, strokeDasharray: 1, strokeDashoffset: 1 }, { opacity: 1, strokeDashoffset: 0, duration: dur, ease: "power1.inOut" }, o + at);
const T5 = [0, 1, 2, 3, 4], E4 = [0, 1, 2, 3];
tl.set([q("sec"), q("sl"), q("sa"), q("flow"), q("c0"), q("c1"), q("c2"), q("ambg")].concat(E4.flatMap((i) => [q("e" + i), q("el" + i), q("ea" + i)])), { opacity: 0 }, 0);
// Beat 1: the Network account with the hub, and the team accounts attached to it
rise("net", 0.2, 40, 0.5);
tl.fromTo(q("hub"), { opacity: 0, scale: 0.5, svgOrigin: "864 440" }, { opacity: 1, scale: 1, svgOrigin: "864 440", duration: 0.4, ease: "back.out(1.6)" }, 0.5);
fade("hublbl", 0.7, 0.3);
T5.forEach((i) => { slide("t" + i, 0.6 + i * 0.1, 40, 0.4); draw("tl" + i, 0.8 + i * 0.08, 0.4); fade("ta" + i, 1.0 + i * 0.08, 0.3); });
beat(2); o = 3; // the four edge accounts enter one by one, each draws its attachment
E4.forEach((i) => { slide("e" + i, 0.1 + i * 0.4, -40, 0.35); draw("el" + i, 0.35 + i * 0.4, 0.35); fade("ea" + i, 0.55 + i * 0.4, 0.25); });
beat(3); o = 6; // the Security account with the inspection VPC attaches too
rise("sec", 0.1, -30, 0.4);
draw("sl", 0.45, 0.35);
fade("sa", 0.65, 0.25);
fade("flow", 0.8, 0.35);
fade("ambg", 1.1, 0.15);
beat(4); o = 9; // why one account each
["c0", "c1", "c2"].forEach((k, i) => rise(k, 0.1 + i * 0.15, 20, 0.35));
