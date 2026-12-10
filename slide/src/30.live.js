// Payments' packets keep reaching core banking through the hub; dashes run along the one attachment, the line home.
gsap.fromTo(S + "-amb", { x: 1350, y: 260, opacity: 0 }, { keyframes: [{ opacity: 1, duration: 0.15, ease: "none" }, { x: 800, y: 380, duration: 0.6, ease: "none" }, { x: 340, y: 380, duration: 0.6, ease: "none" }, { x: 240, y: 330, duration: 0.2, ease: "none" }, { opacity: 0, duration: 0.15, ease: "none" }], repeat: forever, repeatDelay: 0.8 });
gsap.fromTo(S + "-fl", { strokeDashoffset: 0 }, { strokeDashoffset: -60, duration: 1.2, ease: "none", repeat: forever });
