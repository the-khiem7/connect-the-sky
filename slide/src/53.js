tl.fromTo(S + "-chips .chip", { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.4, stagger: 0.1, ease: "power2.out" }, 0.4);
tl.fromTo(S + "-anote", { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "none" }, 0.9);
tl.fromTo(S + "-fig .hop", { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.4, stagger: 0.08, ease: "power2.out" }, 1.0);
beat(2);
// beat 2: the analyzer walks the path and stops at the Payments network ACL
tl.fromTo(S + "-red", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.0, ease: "power1.inOut" }, 2.4);
tl.fromTo(S + "-dacl", { borderColor: "#cbd5f5", backgroundColor: "#2a3150" }, { borderColor: "#ff5c5c", backgroundColor: "#ff5c5c", duration: 0.3, ease: "none" }, 3.4);
tl.fromTo(S + "-bad", { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" }, 3.6);
beat(3);
// beat 3: rule added, the path clears
tl.fromTo(S + "-bad", { opacity: 1 }, { opacity: 0, duration: 0.2, ease: "none", immediateRender: false }, 4.8);
tl.fromTo(S + "-dacl", { borderColor: "#ff5c5c", backgroundColor: "#ff5c5c" }, { borderColor: "#3ddc84", backgroundColor: "#3ddc84", duration: 0.3, ease: "none", immediateRender: false }, 4.8);
tl.fromTo(S + "-green", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.9, ease: "power1.inOut" }, 4.9);
tl.fromTo(S + "-ok", { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" }, 5.6);
tl.fromTo(S + "-foot", { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "none" }, 5.8);
