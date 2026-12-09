// Beat 1: the two buildings, windows and the faint street
tl.fromTo(S + "-kicker", { opacity: 0, x: -30 }, { opacity: 1, x: 0, duration: 0.6, ease: "power3.out" }, 0.4);
tl.fromTo(S + "-bldL", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.9, ease: "power2.out" }, 0.3);
tl.fromTo(S + "-bldR", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.9, ease: "power2.out" }, 0.5);
tl.fromTo(S + "-wins", { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "none" }, 0.95);
tl.fromTo(S + "-street", { opacity: 0 }, { opacity: 0.35, duration: 0.6, ease: "none" }, 0.8);
beat(2); // the skybridge draws across and the person steps onto it
tl.fromTo(S + "-tube", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.9, ease: "power2.inOut" }, 1.9);
tl.fromTo(S + "-tubefill", { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, 2.6);
tl.fromTo(S + "-mull", { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, 2.7);
tl.fromTo(S + "-walker", { opacity: 0, x: 300, y: 376 }, { opacity: 1, x: 300, y: 376, duration: 0.3, ease: "none" }, 2.8);
beat(3); // the claim line, while the person walks across the bridge once, with a small bob
tl.fromTo(S + "-claim", { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, 4.2);
tl.fromTo(S + "-walker", { x: 300 }, { x: 540, duration: 3, ease: "none", immediateRender: false }, 4.2);
tl.fromTo(S + "-walkerbody", { y: 0 }, { y: -4, duration: 0.25, ease: "sine.inOut", repeat: 11, yoyo: true }, 4.2);
