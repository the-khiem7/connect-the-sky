const rise = (sel, at, dy = 24, dur = 0.5) => tl.fromTo(sel, { opacity: 0, y: dy }, { opacity: 1, y: 0, duration: dur, ease: "power2.out" }, at);
// Beat 1: Mobile App and Payments, the security group drawn around the Payments API and its database
rise(S + "-vM", 0.2, 30, 0.6); rise(S + "-vP", 0.35, 30, 0.6);
rise(S + "-srcs", 0.6, 20, 0.5); rise(S + "-pay", 0.7, 20, 0.5); rise(S + "-pcx", 0.7, 20, 0.5);
tl.fromTo(S + "-lanes", { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "none" }, 0.9);
tl.fromTo(S + "-sg", { opacity: 0, scale: 0.9, transformOrigin: "50% 50%" }, { opacity: 1, scale: 1, transformOrigin: "50% 50%", duration: 0.5, ease: "back.out(1.4)" }, 1.0);
beat(2); // the rule card: allow rules only, nothing in by default
rise(S + "-card", 1.8, 20, 0.5);
rise(S + "-allow", 2.2, 16, 0.4);
beat(3); // the API call on 443 passes
tl.fromTo(S + "-p443", { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, 3.7);
tl.fromTo(S + "-pk1", { opacity: 0, x: 0 }, { opacity: 1, x: 0, duration: 0.2, ease: "none" }, 3.8);
tl.fromTo(S + "-pk1", { x: 0 }, { x: 702, duration: 1.0, ease: "power1.inOut", immediateRender: false }, 3.9);
tl.fromTo(S + "-pk1", { opacity: 1 }, { opacity: 0, duration: 0.15, ease: "none", immediateRender: false }, 4.85);
tl.fromTo(S + "-tick", { opacity: 0, scale: 0.4, transformOrigin: "50% 50%" }, { opacity: 1, scale: 1, transformOrigin: "50% 50%", duration: 0.3, ease: "back.out(2)" }, 4.8);
tl.fromTo(S + "-lp1", { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, 5.0);
beat(4); // the reporting job on 5432 is refused at the security group line
tl.fromTo(S + "-p5432", { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, 5.7);
tl.fromTo(S + "-pk2", { opacity: 0, x: 0, y: 0 }, { opacity: 1, x: 0, y: 0, duration: 0.2, ease: "none" }, 5.8);
tl.fromTo(S + "-pk2", { x: 0, y: 0 }, { x: 322, y: 0, duration: 0.5, ease: "power1.in", immediateRender: false }, 5.9);
tl.fromTo(S + "-pk2", { x: 322, y: 0 }, { x: 506, y: -118, duration: 0.4, ease: "none", immediateRender: false }, 6.4);
tl.fromTo(S + "-x", { opacity: 0, scale: 0.4, transformOrigin: "50% 50%" }, { opacity: 1, scale: 1, transformOrigin: "50% 50%", duration: 0.3, ease: "back.out(2)" }, 6.8);
tl.fromTo(S + "-pk2", { opacity: 1 }, { opacity: 0, duration: 0.15, ease: "none", immediateRender: false }, 6.85);
rise(S + "-banner", 7.0, 16, 0.5);
tl.fromTo(S + "-lp2", { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, 7.2);
