const q = (id) => S + "-" + id;
// Beat 1: A with NAT and IGW, B peered
tl.fromTo(q("b"), { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.4, ease: "power3.out" }, 0.4);
tl.fromTo(q("a"), { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.4, ease: "power3.out" }, 0.5);
tl.fromTo(q("nat"), { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.3, ease: "back.out(2)" }, 0.8);
tl.fromTo(q("igw"), { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.3, ease: "back.out(2)" }, 0.9);
tl.fromTo(q("lout"), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.25, ease: "none" }, 1.0);
tl.fromTo(q("lnet"), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.25, ease: "none" }, 1.1);
tl.fromTo(q("net"), { opacity: 0 }, { opacity: 1, duration: 0.3 }, 1.2);
tl.fromTo(q("lpeer"), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.3, ease: "none" }, 1.0);
tl.fromTo(q("peer"), { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: 0.3, ease: "back.out(2)" }, 1.1);
// Beat 2: B's packet runs towards the internet gateway and is blocked at A's edge
tl.fromTo(q("trail"), { opacity: 0 }, { opacity: 0, duration: 0.01 }, 0);
tl.fromTo(q("pkt"), { opacity: 0, x: 0 }, { opacity: 1, x: 0, duration: 0.2 }, 1.7);
tl.fromTo(q("pkt"), { x: 0 }, { x: 1010, duration: 1.4, ease: "power1.inOut" }, 1.9);
tl.fromTo(q("trail"), { opacity: 0 }, { opacity: 0.7, duration: 0.3 }, 1.9);
tl.fromTo(q("x"), { opacity: 0, scale: 0.4, transformOrigin: "50% 50%" }, { opacity: 1, scale: 1, duration: 0.3, ease: "back.out(2)" }, 3.3);
tl.fromTo(q("blk"), { opacity: 0 }, { opacity: 1, duration: 0.4 }, 3.3);
// Beat 3: the rule
tl.fromTo(q("rule"), { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, 4.8);
