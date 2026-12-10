const q = (id) => S + "-" + id;
let o = 0; // beat base: each beat is written after the previous one, the runtime closes the gaps
const rise = (id, at, dy = 24, dur = 0.45) => tl.fromTo(q(id), { opacity: 0, y: dy }, { opacity: 1, y: 0, duration: dur, ease: "power2.out" }, o + at);
const fade = (id, at, dur = 0.4) => tl.fromTo(q(id), { opacity: 0 }, { opacity: 1, duration: dur, ease: "power1.out" }, o + at);
const draw = (ids, at, dur = 0.45) => tl.fromTo(ids.map(q), { opacity: 1, strokeDasharray: 1, strokeDashoffset: 1 }, { opacity: 1, strokeDashoffset: 0, duration: dur, ease: "power1.inOut", stagger: 0.12 }, o + at);
tl.set([q("hyb"), q("tagb"), q("tagp"), q("lb1"), q("lb2"), q("lbico"), q("lbc1"), q("lbc2"), q("la1"), q("la2"), q("lalock"), q("laico"), q("lac1"), q("lac2"), q("dc"), q("hub"), q("hublbl"), q("ambA"), q("ambB")], { opacity: 0 }, 0);
// Beat 1: the data center and the hub, then the VPN lane
rise("dc", 0.2, 0, 0.4); fade("hub", 0.3, 0.4); fade("hublbl", 0.4, 0.3);
draw(["la1", "la2"], 0.5, 0.5);
fade("laico", 0.7, 0.3); fade("lalock", 0.85, 0.3);
rise("lac1", 1.0, 16, 0.35); rise("lac2", 1.1, 16, 0.35);
fade("ambA", 1.3, 0.1);
beat(2); o = 3; // the Direct Connect lane
draw(["lb1", "lb2"], 0, 0.5);
fade("lbico", 0.2, 0.3);
rise("lbc1", 0.45, 16, 0.35); rise("lbc2", 0.55, 16, 0.35);
fade("ambB", 0.75, 0.1);
beat(3); o = 6; // Direct Connect first, VPN as backup: hybrid cloud
tl.fromTo([q("la1"), q("la2")], { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, o);
tl.fromTo([q("la1d"), q("la2d")], { opacity: 0 }, { opacity: 0.55, duration: 0.3, ease: "none" }, o);
["laico", "lalock", "lac1", "lac2", "ambA"].forEach((k) => tl.fromTo(q(k), { opacity: 1 }, { opacity: 0.5, duration: 0.3, ease: "none", immediateRender: false }, o));
rise("tagb", 0.3, 12, 0.35); rise("tagp", 0.4, 12, 0.35);
tl.fromTo(q("hyb"), { opacity: 0, scale: 0.8, svgOrigin: "820 345" }, { opacity: 1, scale: 1, svgOrigin: "820 345", duration: 0.5, ease: "back.out(1.6)" }, o + 0.5);
