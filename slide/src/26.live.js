// A ping ring on the ground around the Transit Gateway platform: one hub, every spoke. The ring lies in the iso ground plane (ry = 0.58 rx).
gsap.fromTo(S + "-ping", { attr: { rx: 114, ry: 66 }, opacity: 0.7 }, { attr: { rx: 250, ry: 144 }, opacity: 0, duration: 1.8, ease: "power1.out", repeat: forever });
