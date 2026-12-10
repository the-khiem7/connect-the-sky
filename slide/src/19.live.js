// One slow packet crosses the peering bridge in the hero tile, dev to prod.
gsap.fromTo(S + "-amb", { x: 0, opacity: 0 }, { keyframes: [{ opacity: 1, duration: 0.3, ease: "none" }, { x: 118, duration: 2.4, ease: "none" }, { opacity: 0, duration: 0.3, ease: "none" }], repeat: forever, repeatDelay: 1.2 });
