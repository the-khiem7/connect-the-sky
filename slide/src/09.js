tl.fromTo(S + "-vpcA", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.7, ease: "power2.out" }, 0.5);
tl.fromTo(S + "-vpcB", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.7, ease: "power2.out" }, 0.6);
tl.fromTo(S + "-pend", { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "none" }, 0.9);
tl.fromTo(S + "-tile", { opacity: 0, scale: 0 }, { opacity: 1, scale: 1, duration: 0.4, ease: "back.out(1.7)" }, 0.9);
tl.fromTo(S + "-rtA", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" }, 0.9);
tl.fromTo(S + "-rtB", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" }, 1.0);
tl.fromTo(S + "-pk", { opacity: 0, x: 582 }, { opacity: 1, x: 582, duration: 0.2, ease: "none" }, 1.1);
tl.fromTo(S + "-x1", { opacity: 0, scale: 0 }, { opacity: 1, scale: 1, duration: 0.3, ease: "back.out(2)" }, 1.2);
// beat 2: request, accept, the line turns solid
tl.fromTo(S + "-b1", { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" }, 1.8);
tl.fromTo(S + "-b2", { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" }, 2.6);
tl.fromTo(S + "-line", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.5, ease: "power2.inOut" }, 3.0);
tl.fromTo(S + "-pend", { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, 3.1);
// beat 3: route added in A, the packet crosses but cannot return
tl.fromTo(S + "-rowA", { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "power2.out" }, 3.7);
tl.fromTo(S + "-x1", { opacity: 1 }, { opacity: 0, duration: 0.2, ease: "none", immediateRender: false }, 4.2);
tl.fromTo(S + "-pk", { x: 582 }, { x: 1110, duration: 0.7, ease: "none", immediateRender: false }, 4.3);
tl.fromTo(S + "-x2", { opacity: 0, scale: 0 }, { opacity: 1, scale: 1, duration: 0.3, ease: "back.out(2)" }, 5.0);
// beat 4: route added in B, the round trip works
tl.fromTo(S + "-rowB", { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "power2.out" }, 5.7);
tl.fromTo(S + "-x2", { opacity: 1 }, { opacity: 0, duration: 0.2, ease: "none", immediateRender: false }, 6.2);
tl.fromTo(S + "-pk", { x: 1110 }, { x: 582, duration: 0.8, ease: "none", immediateRender: false }, 6.3);
tl.fromTo(S + "-b3", { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" }, 7.0);
// beat 5: security groups note
tl.fromTo(S + "-note", { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" }, 8.6);
// ambient: round trip loop
tl.fromTo(S + "-pk", { x: 582 }, { x: 1110, duration: 1.2, ease: "none", immediateRender: false }, 9.6);
tl.fromTo(S + "-pk", { x: 1110 }, { x: 582, duration: 1.2, ease: "none", immediateRender: false }, 10.8);
