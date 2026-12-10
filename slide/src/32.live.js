// Packets keep crossing: one straight from A to B, one through the hub on the lower row, slower because of the extra hop.
gsap.fromTo(S + "-ambp", { x: 158, y: 120 }, { x: 650, y: 120, duration: 1.0, ease: "none", repeat: forever, repeatDelay: 0.5 });
gsap.fromTo(S + "-amba", { x: 158, y: 390 }, { keyframes: [{ x: 402, duration: 0.6, ease: "none" }, { x: 402, duration: 0.3 }, { x: 650, duration: 0.6, ease: "none" }], repeat: forever, repeatDelay: 0.5 });
