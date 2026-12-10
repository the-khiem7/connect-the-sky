const rise = (sel, at, dy = 30, dur = 0.5) => tl.fromTo(sel, { opacity: 0, y: dy }, { opacity: 1, y: 0, duration: dur, ease: "power2.out" }, at);
// Beat 1: the internet path, each VPC with a gateway, a public IP and a security group open to the world
rise(S + "-hdL", 0.2, 20, 0.5);
rise(S + "-vA", 0.35, 30, 0.6); rise(S + "-vB", 0.5, 30, 0.6);
rise(S + " .pub", 0.9, 12, 0.4);
rise(S + "-igwA", 0.9, 20, 0.4); rise(S + "-cloud", 1.0, 20, 0.4); rise(S + "-igwB", 1.1, 20, 0.4);
tl.fromTo(S + "-ipath", { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "none" }, 1.1);
tl.fromTo(S + "-igpk", { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, 1.4);
beat(2); // warning chips, and a stranger's packet knocks at Payments' public door
["c1", "c2", "c3", "c4"].forEach((k, i) => rise(S + "-" + k, 1.8 + i * 0.2, 16, 0.4));
tl.fromTo(S + "-strg", { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none" }, 1.8);
tl.fromTo(S + "-st", { opacity: 0, x: 0 }, { opacity: 1, x: 0, duration: 0.2, ease: "none" }, 1.9);
tl.fromTo(S + "-st", { x: 0 }, { x: 289, duration: 0.9, ease: "power1.in", immediateRender: false }, 2.0);
tl.fromTo(S + "-st", { opacity: 1 }, { opacity: 0, duration: 0.2, ease: "none", immediateRender: false }, 2.85);
beat(3); // the peering path: private IPs, no gateway, a short line
rise(S + "-hdR", 3.7, 20, 0.5);
rise(S + "-vC", 3.8, 30, 0.6); rise(S + "-vD", 3.9, 30, 0.6);
tl.fromTo(S + "-pl", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.5, ease: "power2.inOut" }, 4.3);
tl.fromTo(S + "-pcx", { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 0.4, ease: "back.out(1.7)" }, 4.4);
rise(S + "-note", 4.7, 20, 0.5);
tl.fromTo(S + "-ppk", { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, 4.9);
