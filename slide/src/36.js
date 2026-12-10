// No beats: the slide arrives at rest. The word, the two orbits, then the icons.
tl.fromTo(S + "-q", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, 0.3);
tl.fromTo(S + "-ring0, " + S + "-ring1", { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.9, stagger: 0.15, ease: "power1.inOut" }, 0.5);
for (let i = 0; i < 8; i++) {
  tl.fromTo(S + "-ic" + i, { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 0.45, ease: "back.out(1.6)" }, 0.9 + i * 0.08);
}
