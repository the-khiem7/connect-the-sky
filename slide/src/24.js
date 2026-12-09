tl.fromTo(S + " .s24-grp", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.15 }, 0.3);
tl.fromTo(S + "-hub", { opacity: 0, scale: 0.8, transformOrigin: "50% 50%" }, { opacity: 1, scale: 1, duration: 0.5 }, 0.5);
tl.fromTo(S + "-chipdev, " + S + "-chipprod", { opacity: 0 }, { opacity: 1, duration: 0.5 }, 0.8);
tl.fromTo(S + " .s24-ln", { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.5, stagger: 0.1 }, 0.8);
tl.fromTo(S + "-rtdev, " + S + "-rtprod", { opacity: 0, scale: 0.3, transformOrigin: "50% 50%" }, { opacity: 0, scale: 0.3, duration: 0.01 }, 0);
tl.fromTo(S + "-x, " + S + "-blk, " + S + "-pk1, " + S + "-pk2, " + S + "-pk3", { opacity: 0 }, { opacity: 0, duration: 0.01 }, 0);
// F2: dev table zooms in
tl.fromTo(S + "-dia", { opacity: 1 }, { opacity: 0.2, duration: 0.4, immediateRender: false }, 1.7);
tl.fromTo(S + "-rtdev", { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.7, ease: "power3.out", immediateRender: false }, 1.9);
// F3: prod table
tl.fromTo(S + "-rtdev", { opacity: 1, scale: 1 }, { opacity: 0, scale: 0.3, duration: 0.4, immediateRender: false }, 3.6);
tl.fromTo(S + "-rtprod", { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.7, ease: "power3.out", immediateRender: false }, 3.9);
// F4: dev to prod blocked, both reach shared
tl.fromTo(S + "-rtprod", { opacity: 1, scale: 1 }, { opacity: 0, scale: 0.3, duration: 0.4, immediateRender: false }, 5.6);
tl.fromTo(S + "-dia", { opacity: 0.2 }, { opacity: 1, duration: 0.4, immediateRender: false }, 5.6);
tl.fromTo(S + "-pk1", { opacity: 0, x: 192, y: 192 }, { opacity: 1, duration: 0.15, immediateRender: false }, 6.0);
tl.fromTo(S + "-pk1", { x: 192, y: 192 }, { x: 800, y: 192, duration: 0.6, ease: "power1.in", immediateRender: false }, 6.0);
tl.fromTo(S + "-x", { opacity: 0, scale: 0.3, transformOrigin: "50% 50%" }, { opacity: 1, scale: 1, duration: 0.3, ease: "back.out(2)", immediateRender: false }, 6.6);
tl.fromTo(S + "-blk", { opacity: 0 }, { opacity: 1, duration: 0.3, immediateRender: false }, 6.7);
tl.fromTo(S + "-pk1", { opacity: 1 }, { opacity: 0, duration: 0.2, immediateRender: false }, 6.7);
tl.fromTo(S + "-pk2", { opacity: 0, x: 192, y: 192 }, { opacity: 1, duration: 0.1, immediateRender: false }, 6.2);
tl.fromTo(S + "-pk2", { x: 192, y: 192 }, { x: 682, y: 242, duration: 0.45, ease: "none", immediateRender: false }, 6.2);
tl.fromTo(S + "-pk2", { x: 682, y: 242 }, { x: 694, y: 482, duration: 0.5, ease: "power1.out", immediateRender: false }, 6.65);
tl.fromTo(S + "-pk3", { opacity: 0, x: 1520, y: 192 }, { opacity: 1, duration: 0.1, immediateRender: false }, 6.2);
tl.fromTo(S + "-pk3", { x: 1520, y: 192 }, { x: 1030, y: 242, duration: 0.45, ease: "none", immediateRender: false }, 6.2);
tl.fromTo(S + "-pk3", { x: 1030, y: 242 }, { x: 1010, y: 482, duration: 0.5, ease: "power1.out", immediateRender: false }, 6.65);
tl.fromTo(S + "-shared", { boxShadow: "0 0 0 0 rgba(61,220,132,0)" }, { boxShadow: "0 0 30px 6px rgba(61,220,132,0.8)", duration: 0.4, immediateRender: false }, 7.1);
