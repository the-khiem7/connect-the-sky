tl.fromTo(S + "-vpcA", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.7, ease: "power2.out" }, 0.5);
tl.fromTo(S + "-vpcB", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.7, ease: "power2.out" }, 0.7);
// beat 2: the peering line draws and its icon lands
tl.fromTo(S + "-line", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.1, ease: "power2.inOut" }, 1.8);
tl.fromTo(S + "-tile", { opacity: 0, scale: 0 }, { opacity: 1, scale: 1, duration: 0.4, ease: "back.out(1.7)" }, 2.9);
// beat 3: the four properties
tl.fromTo(S + " .chip", { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.4, ease: "power2.out", stagger: 0.35 }, 3.8);
// ambient: packets cross both ways
tl.fromTo([S + "-pab", S + "-pba"], { opacity: 0 }, { opacity: 1, duration: 0.15, ease: "none" }, 5.5);
tl.fromTo(S + "-pab", { x: 582 }, { x: 1110, duration: 1.4, ease: "none", repeat: 1 }, 5.6);
tl.fromTo(S + "-pba", { x: 1110 }, { x: 582, duration: 1.4, ease: "none", repeat: 1 }, 5.6);
