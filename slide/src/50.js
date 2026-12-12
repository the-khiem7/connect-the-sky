tl.fromTo(S + "-vpcA", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }, 0.4);
tl.fromTo(S + "-vpcB", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }, 0.55);
tl.fromTo(S + "-peer", { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.4, ease: "power2.out" }, 0.8);
tl.fromTo(S + "-inet", { opacity: 0, scale: 0.6 }, { opacity: 0.5, scale: 1, duration: 0.4, ease: "power2.out" }, 0.9);
tl.fromTo(S + "-card", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" }, 1.0);
beat(2);
// beat 2: the name resolves to the public IP and the call goes out over the internet
tl.fromTo(S + "-q", { opacity: 1 }, { opacity: 0, duration: 0.2, ease: "none", immediateRender: false }, 2.0);
tl.fromTo(S + "-pub", { opacity: 0, x: -12 }, { opacity: 1, x: 0, duration: 0.3, ease: "power2.out" }, 2.1);
tl.fromTo(S + "-inet", { opacity: 0.5 }, { opacity: 1, duration: 0.3, ease: "none", immediateRender: false }, 2.3);
tl.fromTo(S + "-net", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.9, ease: "power1.inOut" }, 2.3);
beat(3);
// beat 3: DNS resolution on, the same name resolves privately and the call takes the peering
tl.fromTo(S + "-knob", { x: 0 }, { x: 52, duration: 0.3, ease: "power2.out" }, 3.6);
tl.fromTo(S + "-tog", { backgroundColor: "#5a6178" }, { backgroundColor: "#3ddc84", duration: 0.3, ease: "none" }, 3.6);
tl.fromTo(S + "-off", { opacity: 1 }, { opacity: 0, duration: 0.2, ease: "none", immediateRender: false }, 3.6);
tl.fromTo(S + "-on", { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none" }, 3.7);
tl.fromTo(S + "-net", { opacity: 1 }, { opacity: 0.15, duration: 0.3, ease: "none", immediateRender: false }, 3.9);
tl.fromTo(S + "-inet", { opacity: 1 }, { opacity: 0.35, duration: 0.3, ease: "none", immediateRender: false }, 3.9);
tl.fromTo(S + "-pub", { opacity: 1 }, { opacity: 0, duration: 0.2, ease: "none", immediateRender: false }, 3.9);
tl.fromTo(S + "-priv", { opacity: 0, x: -12 }, { opacity: 1, x: 0, duration: 0.3, ease: "power2.out" }, 4.0);
tl.fromTo(S + "-line", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.6, ease: "power2.inOut" }, 4.1);
tl.fromTo(S + "-rule", { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" }, 4.5);
