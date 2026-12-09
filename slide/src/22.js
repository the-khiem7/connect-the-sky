var mesh = S + " .s22-mesh", spokes = S + " .s22-spoke";
tl.fromTo(S + " .s22-node", { opacity: 0, scale: 0.6, transformOrigin: "50% 50%" }, { opacity: 1, scale: 1, duration: 0.4, stagger: 0.04 }, 0.3);
tl.fromTo(mesh, { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.3, stagger: 0.012, ease: "power1.inOut" }, 0.55);
tl.fromTo(S + "-c45", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5 }, 0.9);
tl.fromTo(S + "-hub", { opacity: 1 }, { opacity: 0, duration: 0.01 }, 0); // hub hidden until F2
tl.fromTo(spokes, { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 1, duration: 0.01 }, 0);
// F2: mesh retracts, hub appears, spokes grow
tl.fromTo(mesh, { strokeDashoffset: 0 }, { strokeDashoffset: 1, duration: 0.5, stagger: 0.008, ease: "power1.in", immediateRender: false }, 1.65);
tl.fromTo(S + "-hub", { opacity: 0, scale: 0.2, svgOrigin: "864 330" }, { opacity: 1, scale: 1, svgOrigin: "864 330", duration: 0.5, ease: "back.out(1.6)", immediateRender: false }, 2.0);
tl.fromTo(spokes, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.6, stagger: 0.05, ease: "power1.out", immediateRender: false }, 2.3);
tl.fromTo(S + "-c45", { opacity: 1, y: 0 }, { opacity: 0, y: -20, duration: 0.4, immediateRender: false }, 2.2);
tl.fromTo(S + "-c10", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5 }, 2.7);
// F3: capacity chip
tl.fromTo(S + "-chip", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, 3.7);
