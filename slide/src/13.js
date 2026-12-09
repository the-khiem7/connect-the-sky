const q = (id) => S + "-" + id;
// Beat 1: three VPCs, two peerings, question
tl.fromTo(q("a"), { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.4, ease: "power3.out" }, 0.4);
tl.fromTo(q("b"), { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.4, ease: "power3.out" }, 0.5);
tl.fromTo(q("c"), { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.4, ease: "power3.out" }, 0.6);
tl.fromTo(q("lab"), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.3, ease: "none" }, 0.8);
tl.fromTo(q("lbc"), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.3, ease: "none" }, 0.9);
tl.fromTo(q("p1"), { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: 0.3, ease: "back.out(2)" }, 1.0);
tl.fromTo(q("p2"), { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: 0.3, ease: "back.out(2)" }, 1.05);
tl.fromTo(q("q"), { opacity: 0, y: -20 }, { opacity: 1, y: 0, duration: 0.4, ease: "power3.out" }, 1.0);
// Beat 2: packet A to B, stops at B
tl.fromTo(q("pkt"), { opacity: 0, x: 0 }, { opacity: 1, x: 0, duration: 0.2 }, 1.7);
tl.fromTo(q("pkt"), { x: 0 }, { x: 440, duration: 1.2, ease: "power1.inOut" }, 1.9);
tl.fromTo(q("x"), { opacity: 0, scale: 0.4, transformOrigin: "50% 50%" }, { opacity: 1, scale: 1, duration: 0.3, ease: "back.out(2)" }, 3.1);
tl.fromTo(q("nt"), { opacity: 0, y: -10 }, { opacity: 1, y: 0, duration: 0.4, ease: "power3.out" }, 3.1);
// Beat 3: dashed A-C peering
tl.fromTo(q("maskpath"), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.2, ease: "power1.inOut" }, 3.8);
tl.fromTo(q("p3"), { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: 0.3, ease: "back.out(2)" }, 4.8);
tl.fromTo(q("own"), { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.4, ease: "power3.out" }, 5.0);
