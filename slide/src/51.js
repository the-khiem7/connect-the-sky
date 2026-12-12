tl.fromTo(S + "-vpcA", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }, 0.4);
tl.fromTo(S + "-vpcB", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }, 0.6);
beat(2);
// beat 2: same-AZ traffic, free
tl.fromTo(S + "-same", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.6, ease: "power2.inOut" }, 1.8);
tl.fromTo(S + "-tfree", { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" }, 2.3);
beat(3);
// beat 3: cross-AZ traffic, charged both ways
tl.fromTo(S + "-cross", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.8, ease: "power2.inOut" }, 3.2);
tl.fromTo(S + "-tcost", { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" }, 3.9);
tl.fromTo(S + "-ex", { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "none" }, 4.2);
beat(4);
// beat 4: same name, different zone: the AZ IDs appear
tl.fromTo([S + "-idA1", S + "-idA2", S + "-idB1", S + "-idB2"], { opacity: 0, y: -8 }, { opacity: 1, y: 0, duration: 0.4, stagger: 0.1, ease: "power2.out" }, 5.4);
tl.fromTo(S + "-rule", { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" }, 5.9);
