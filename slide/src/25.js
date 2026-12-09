tl.fromTo(S + "-pk1, " + S + "-pk2", { opacity: 0 }, { opacity: 0, duration: 0.01 }, 0);
tl.fromTo(S + "-left", { opacity: 0, x: -30 }, { opacity: 1, x: 0, duration: 0.5 }, 0.2);
tl.fromTo(S + "-l1, " + S + "-l2a, " + S + "-l2b", { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.5, stagger: 0.1 }, 0.5);
tl.fromTo(S + "-hop", { opacity: 0, scale: 0.4, transformOrigin: "50% 50%" }, { opacity: 1, scale: 1, duration: 0.4, ease: "back.out(2)" }, 0.9);
// One packet pass per path, played once inside beat 1 (no repeat after the last beat)
tl.fromTo(S + "-pk1", { x: 118, y: 120, opacity: 1 }, { x: 686, y: 120, duration: 1.0, ease: "none", immediateRender: false }, 1.3);
tl.fromTo(S + "-pk2", { x: 118, y: 390, opacity: 1 }, { x: 686, y: 390, duration: 1.0, ease: "none", immediateRender: false }, 1.3);
beat(2); // price card
tl.fromTo(S + "-card", { opacity: 0, x: 40 }, { opacity: 1, x: 0, duration: 0.6, ease: "power3.out" }, 0);
beat(3); // note
tl.fromTo(S + "-note", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, 0);
