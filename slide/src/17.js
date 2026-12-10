tl.fromTo(S + "-vpcA", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.7, ease: "power2.out" }, 0.4);
tl.fromTo(S + "-vpcB", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.7, ease: "power2.out" }, 0.6);
tl.fromTo(S + "-tile", { opacity: 0, scale: 0.6 }, { opacity: 0.35, scale: 1, duration: 0.4, ease: "power2.out" }, 0.9);
tl.fromTo(S + "-eq", { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: 0.4, ease: "back.out(1.7)" }, 1.0);
beat(2);
// beat 2: the line tries to connect and snaps back
tl.fromTo(S + "-try", { strokeDashoffset: 1 }, { strokeDashoffset: 0.6, duration: 0.4, ease: "power1.in" }, 1.8);
tl.fromTo(S + "-x", { opacity: 0, scale: 0 }, { opacity: 1, scale: 1, duration: 0.3, ease: "back.out(2)" }, 2.2);
tl.fromTo(S + "-try", { strokeDashoffset: 0.6 }, { strokeDashoffset: 1, duration: 0.3, ease: "power2.out", immediateRender: false }, 2.3);
tl.fromTo([S + "-ca", S + "-cb"], { color: "#ffffff" }, { color: "#ff5c5c", duration: 0.3, ease: "none" }, 2.2);
tl.fromTo(S + "-eq", { color: "#ff9900" }, { color: "#ff5c5c", duration: 0.3, ease: "none", immediateRender: false }, 2.2);
tl.fromTo(S + "-rej", { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" }, 2.5);
beat(3);
// beat 3: re-label B, the line connects, the rule
tl.fromTo(S + "-rej", { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, 3.7);
tl.fromTo(S + "-x", { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, 3.7);
tl.fromTo(S + "-eq", { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, 3.8);
tl.fromTo(S + "-ca", { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none" }, 3.8);
tl.fromTo(S + "-ca-new", { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, 3.8);
tl.fromTo(S + "-cb", { color: "#ff5c5c" }, { color: "#ffffff", duration: 0.3, ease: "none", immediateRender: false }, 3.8);
tl.fromTo(S + "-line", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.5, ease: "power2.inOut" }, 4.0);
tl.fromTo(S + "-tile", { opacity: 0.35 }, { opacity: 1, duration: 0.3, ease: "none", immediateRender: false }, 4.4);
tl.fromTo(S + "-con", { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" }, 4.5);
tl.fromTo(S + "-plan", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" }, 4.5);
tl.fromTo(S + "-rule", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" }, 4.7);
