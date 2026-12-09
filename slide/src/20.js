// Tiles pop in grid order, 0.06 s apart, at rest by the first fragment (1.5 s).
for (let i = 1; i <= 10; i++) {
  tl.fromTo(S + "-t" + i, { opacity: 0, scale: 0.92 }, { opacity: 1, scale: 1, duration: 0.45, ease: "power3.out" }, 0.4 + (i - 1) * 0.06);
}
