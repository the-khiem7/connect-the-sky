const q = (id) => S + "-" + id;
let o = 0; // beat base: each beat is written after the previous one, the runtime closes the gaps
const rise = (id, at, dy = 30, dur = 0.45) => tl.fromTo(q(id), { opacity: 0, y: dy }, { opacity: 1, y: 0, duration: dur, ease: "power2.out" }, o + at);
const slide = (id, at, dx, dur = 0.4) => tl.fromTo(q(id), { opacity: 0, x: dx }, { opacity: 1, x: 0, duration: dur, ease: "power2.out" }, o + at);
tl.set(["q0", "q1", "c0", "c1", "c2"].map(q), { opacity: 0 }, 0);
// Beat 1: the Network account and the Security account, each with the team that owns it
slide("net", 0.2, -40, 0.45); slide("sec", 0.35, 40, 0.45);
rise("netb", 0.7, 20, 0.35); rise("secb", 0.85, 20, 0.35);
beat(2); o = 3; // two change requests: a route goes to the Network account, a firewall rule to the Security account
rise("q0", 0.1, -60, 0.45); rise("q1", 0.6, -60, 0.45);
beat(3); o = 6; // why two accounts
["c0", "c1", "c2"].forEach((k, i) => rise(k, 0.1 + i * 0.15, 20, 0.35));
