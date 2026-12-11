// Dashes flow along the attachments of the hub (tile 1) and out to the NAT gateway and the data center (tile 3); one packet crosses the hub in tile 2.
gsap.to(S + " .s35-fl", { strokeDashoffset: -30, duration: 1.4, ease: "none", repeat: forever });
gsap.fromTo(S + "-pk", { x: 0, opacity: 0 }, { keyframes: [{ opacity: 1, duration: 0.15, ease: "none" }, { x: 104, duration: 0.5, ease: "none" }, { x: 224, duration: 0.6, ease: "none" }, { x: 329, duration: 0.5, ease: "none" }, { opacity: 0, duration: 0.15, ease: "none" }], repeat: forever, repeatDelay: 0.8 });
