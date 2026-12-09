// Beat 1 (F1 1.5): claim and the two offices
tl.fromTo(S + "-claim", { opacity: 0, x: -50 }, { opacity: 1, x: 0, duration: 0.8, ease: "power3.out" }, 0.3);
tl.fromTo(S + "-bA", { opacity: 0, y: 70 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, 0.4);
tl.fromTo(S + "-bB", { opacity: 0, y: 70 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, 0.6);
// Beat 2 (F2 3.5): the missing line is drawn, then crossed out
tl.fromTo(S + "-rev", { attr: { width: 0 } }, { attr: { width: 280 }, duration: 0.8, ease: "power1.inOut" }, 1.8);
tl.fromTo(S + "-cross", { opacity: 0, scale: 0, transformOrigin: "50% 50%" }, { opacity: 1, scale: 1, duration: 0.4, ease: "back.out(2)", transformOrigin: "50% 50%" }, 2.7);
// Beat 3 (F3 5.5): today's promise
tl.fromTo(S + "-today", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, 4.2);
