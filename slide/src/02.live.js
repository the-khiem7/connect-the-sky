// A packet keeps shuttling between the app and its database inside the one VPC.
const t = gsap.timeline({ repeat: forever, repeatDelay: 0.3 });
t.set([S + "-pk1", S + "-pk2"], { x: 0, opacity: 0 });
t.to(S + "-pk1", { opacity: 1, duration: 0.15, ease: "none" });
t.to(S + "-pk1", { x: 244, duration: 0.9, ease: "power1.inOut" }, "<");
t.to(S + "-pk1", { opacity: 0, duration: 0.15, ease: "none" }, "-=0.15");
t.set(S + "-pk2", { x: 0 });
t.to(S + "-pk2", { opacity: 1, duration: 0.15, ease: "none" });
t.to(S + "-pk2", { x: -244, duration: 0.9, ease: "power1.inOut" }, "<");
t.to(S + "-pk2", { opacity: 0, duration: 0.15, ease: "none" }, "-=0.15");
