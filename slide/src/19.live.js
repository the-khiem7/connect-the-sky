// One packet crosses the bridge, one pulse runs the Nitro card trace, the shield, the overlap ring and the DNS dot pulse. No text moves.
gsap.fromTo(S + "-pk", { x: 0, opacity: 0 }, { keyframes: [{ opacity: 1, duration: 0.3, ease: "none" }, { x: 92, duration: 1.4, ease: "none" }, { opacity: 0, duration: 0.3, ease: "none" }], repeat: forever, repeatDelay: 0.8 });
gsap.fromTo(S + "-nv", { x: 0, opacity: 0 }, { keyframes: [{ opacity: 1, duration: 0.3, ease: "none" }, { x: 80, duration: 1.2, ease: "sine.inOut" }, { opacity: 0, duration: 0.3, ease: "none" }], repeat: forever, repeatDelay: 0.9 });
gsap.fromTo(S + "-sh", { opacity: 0.9 }, { opacity: 0, duration: 1.6, ease: "power1.out", repeat: forever, repeatDelay: 0.5 });
gsap.fromTo(S + "-ov", { attr: { r: 8 }, opacity: 1 }, { attr: { r: 44 }, opacity: 0, duration: 1.5, ease: "power1.out", repeat: forever, repeatDelay: 0.6 });
gsap.fromTo(S + "-dn", { x: 0, opacity: 0 }, { keyframes: [{ opacity: 1, duration: 0.3, ease: "none" }, { x: 20, duration: 0.8, ease: "none" }, { opacity: 0, duration: 0.3, ease: "none" }], repeat: forever, repeatDelay: 0.9 });
