tl.fromTo(S + "-kicker", { opacity: 0, x: -30 }, { opacity: 1, x: 0, duration: 0.6, ease: "power3.out" }, 0.4);
tl.fromTo(S + "-bldL", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.9, ease: "power2.out" }, 0.3);
tl.fromTo(S + "-bldR", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.9, ease: "power2.out" }, 0.5);
tl.fromTo(S + "-wins", { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "none" }, 0.95);
tl.fromTo(S + "-street", { opacity: 0 }, { opacity: 0.35, duration: 0.6, ease: "none" }, 0.8);
tl.fromTo(S + "-tube", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.4, ease: "power2.inOut" }, 1.9);
tl.fromTo(S + "-tubefill", { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "none" }, 3.1);
tl.fromTo(S + "-mull", { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "none" }, 3.2);
tl.fromTo(S + "-walker", { opacity: 0, x: 300, y: 376 }, { opacity: 1, x: 300, y: 376, duration: 0.4, ease: "none" }, 3.3);
tl.fromTo(S + "-claim", { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.9, ease: "power3.out" }, 4.2);
// after the last fragment: the person walks across the skybridge, with a small bob
tl.fromTo(S + "-walker", { x: 300 }, { x: 540, duration: 3, ease: "none", immediateRender: false }, 5.7);
tl.fromTo(S + "-walkerbody", { y: 0 }, { y: -4, duration: 0.25, ease: "sine.inOut", repeat: 11, yoyo: true }, 5.7);
