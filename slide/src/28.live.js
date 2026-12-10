// A ping ring on the ground around the Transit Gateway platform: one hub for both tables (ry = 0.58 rx, the iso ground plane).
gsap.fromTo(S + "-ping", { attr: { rx: 177, ry: 102 }, opacity: 0.7 }, { attr: { rx: 330, ry: 190 }, opacity: 0, duration: 1.8, ease: "power1.out", repeat: forever });
