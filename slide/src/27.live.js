// A ping ring on the ground around the Transit Gateway platform while the route is held (ry = 0.58 rx, the iso ground plane).
gsap.fromTo(S + "-ping", { attr: { rx: 134, ry: 78 }, opacity: 0.7 }, { attr: { rx: 270, ry: 156 }, opacity: 0, duration: 1.8, ease: "power1.out", repeat: forever });
