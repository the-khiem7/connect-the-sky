// Tiles rise in grid order, 0.1 s apart, at rest by the first fragment.
for (let i = 1; i <= 3; i++) {
  tl.fromTo(S + "-t" + i, { opacity: 0, y: 50, scale: 0.92 }, { opacity: 1, y: 0, scale: 1, duration: 0.6, ease: "power3.out" }, 0.4 + (i - 1) * 0.12);
}
