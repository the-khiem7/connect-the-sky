// A ping ring around the Transit Gateway icon of the Network account.
gsap.fromTo(S + "-ping", { attr: { rx: 36, ry: 36 }, opacity: 0.7 }, { attr: { rx: 80, ry: 80 }, opacity: 0, duration: 1.8, ease: "power1.out", repeat: forever });
