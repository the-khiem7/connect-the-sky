tl.fromTo(S + " .s23-vpc", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.15 }, 0.3);
tl.fromTo(S + "-hub", { opacity: 0, scale: 0.4, transformOrigin: "50% 50%" }, { opacity: 1, scale: 1, duration: 0.5, ease: "back.out(1.6)" }, 0.5);
tl.fromTo(S + "-hublabel", { opacity: 0 }, { opacity: 1, duration: 0.4 }, 0.8);
tl.fromTo(S + " .s23-ln", { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.5, stagger: 0.15 }, 0.8);
// F2: packet A -> hub -> C
tl.fromTo(S + "-pk", { opacity: 0, x: 212, y: 262 }, { opacity: 1, duration: 0.2 }, 1.7);
tl.fromTo(S + "-pk", { x: 212, y: 262 }, { x: 846, y: 262, duration: 0.8, ease: "power1.inOut", immediateRender: false }, 1.8);
tl.fromTo(S + "-pk", { x: 846, y: 262 }, { x: 1480, y: 262, duration: 0.8, ease: "power1.inOut", immediateRender: false }, 2.6);
tl.fromTo(S + "-trans", { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.5 }, 2.6);
// F3: hub route table zooms in
tl.fromTo(S + "-dia", { opacity: 1 }, { opacity: 0.18, duration: 0.5 }, 3.7);
tl.fromTo(S + "-rt", { opacity: 0, scale: 0.2, transformOrigin: "50% 40%" }, { opacity: 1, scale: 1, duration: 0.8, ease: "power3.out" }, 3.9);
