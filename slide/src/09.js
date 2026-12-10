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
beat(3); // the two candidate paths: over the internet, or straight and private
tl.fromTo(S + "-net", { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" }, 3.7);
tl.fromTo(S + "-netL", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.5, ease: "power1.in" }, 3.8);
tl.fromTo(S + "-cloud", { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: 0.4, ease: "back.out(1.7)" }, 4.2);
tl.fromTo(S + "-netR", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.5, ease: "power1.out" }, 4.5);
tl.fromTo(S + "-priv", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.8, ease: "power2.inOut" }, 4.6);
tl.fromTo(S + "-privlbl", { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" }, 5.0);
