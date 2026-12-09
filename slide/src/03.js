// Beat 1 (rest at F1 1.5): AWS Cloud and Region
tl.fromTo(S + "-cloud", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }, 0.45);
tl.fromTo(S + "-region", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }, 0.8);
// Beat 2 (F2 3.5): VPC border draws, label and CIDR appear
tl.fromTo(S + "-vpcrect", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.3, ease: "power1.inOut" }, 1.7);
tl.fromTo(S + "-vpclabel", { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "power1.out" }, 2.4);
tl.fromTo(S + "-cidr", { opacity: 0, x: -20 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, 2.8);
// Beat 3 (F3 5.5): two AZs, one subnet each
tl.fromTo(S + "-azA", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }, 3.7);
tl.fromTo(S + "-azB", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }, 4.0);
tl.fromTo(S + "-subA", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }, 4.5);
tl.fromTo(S + "-subB", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }, 4.8);
// Beat 4 (F4 7.5): the app instance drops in
tl.fromTo(S + "-appicon", { opacity: 0, y: -50 }, { opacity: 1, y: 0, duration: 0.7, ease: "back.out(1.6)" }, 5.7);
tl.fromTo(S + "-appcap", { opacity: 0 }, { opacity: 1, duration: 0.6, ease: "power1.out" }, 6.5);
// Beat 5 (F5 9.5): camera zooms into the CIDR label, the rest dims
tl.fromTo(S + "-fig", { x: 0, y: 0, scale: 1 }, { x: -280, y: -143, scale: 2.4, duration: 1.5, ease: "power3.inOut" }, 7.7);
tl.fromTo(S + " .dim", { opacity: 1 }, { opacity: 0.12, duration: 0.9, ease: "power1.inOut", immediateRender: false }, 7.8);
tl.fromTo(S + "-zoomcap", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }, 8.8);
