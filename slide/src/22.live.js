// A ping ring leaves the Transit Gateway hub: one hub, every spoke
gsap.fromTo(S + "-ping", { attr: { r: 62 }, opacity: 0.7 }, { attr: { r: 112 }, opacity: 0, duration: 1.8, ease: "power1.out", repeat: forever });
