const o = { immediateRender: false };
tl.set(S + "-dot", { x: 0, opacity: 0 }, 0);
// Beat 1 (F1 1.5): both VPCs, the account chip, the intended path
tl.fromTo(S + "-vpcA", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }, 0.4);
tl.fromTo(S + "-vpcB", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }, 0.65);
tl.fromTo(S + "-chip", { opacity: 0 }, { opacity: 1, duration: 0.5 }, 0.9);
tl.fromTo(S + "-guide", { opacity: 0 }, { opacity: 1, duration: 0.5 }, 1.0);
tl.fromTo(S + "-dot", { opacity: 0 }, { opacity: 1, duration: 0.2 }, 1.2);
// Beat 2 (F2 3.5): the packet leaves A and bounces at A's border
tl.fromTo(S + "-block", { opacity: 0, scale: 0 }, { opacity: 1, scale: 1, duration: 0.35, ease: "back.out(2)", transformOrigin: "50% 50%" }, 2.6);
tl.fromTo(S + "-dot", { x: 0 }, { x: 138, duration: 0.8, ease: "power1.in", ...o }, 1.8);
tl.fromTo(S + "-dot", { x: 138 }, { x: 0, duration: 0.5, ease: "power2.out", ...o }, 2.9);
// Beat 3 (F3 5.5): no route, both route tables hold only local
tl.fromTo(S + "-rtA", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }, 3.7);
tl.fromTo(S + "-rtB", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }, 4.1);
tl.fromTo(S + "-nort", { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }, 4.8);
// Ambient: the packet keeps trying and bouncing (two more tries)
for (const at of [5.8, 7.1]) {
  tl.fromTo(S + "-dot", { x: 0 }, { x: 138, duration: 0.8, ease: "power1.in", ...o }, at);
  tl.fromTo(S + "-dot", { x: 138 }, { x: 0, duration: 0.45, ease: "power2.out", ...o }, at + 0.8);
}
