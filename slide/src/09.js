// Beat 1: the phone and the two accounts
tl.fromTo(S + "-kicker", { opacity: 0, x: -30 }, { opacity: 1, x: 0, duration: 0.6, ease: "power3.out" }, 0.3);
tl.fromTo(S + "-claim", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, 0.4);
tl.fromTo(S + "-phone", { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }, 0.6);
tl.fromTo(S + "-acctM", { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }, 0.8);
tl.fromTo(S + "-acctP", { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }, 1.0);
beat(2); // Transfer is pressed, the call leaves the Mobile App account for Payments: how?
tl.fromTo(S + "-btn", { scale: 1 }, { scale: 0.88, duration: 0.15, ease: "sine.inOut", immediateRender: false, transformOrigin: "50% 50%" }, 1.7);
tl.fromTo(S + "-btn", { scale: 0.88 }, { scale: 1, duration: 0.2, ease: "sine.inOut", immediateRender: false, transformOrigin: "50% 50%" }, 1.85);
tl.fromTo([S + "-tap", S + "-callg"], { opacity: 0 }, { opacity: 1, duration: 0.05, ease: "none" }, 2.0);
tl.fromTo(S + "-tap", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.4, ease: "power2.out" }, 2.0);
tl.fromTo(S + "-call", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.7, ease: "power2.inOut" }, 2.3);
tl.fromTo(S + "-q", { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.4, ease: "back.out(2)" }, 2.9);
