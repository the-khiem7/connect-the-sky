// Tiles pop in one by one, 0.12 s apart, at rest by the first fragment.
for (let i = 1; i <= 3; i++) {
  tl.fromTo(S + "-t" + i, { opacity: 0, scale: 0.92, y: 20 }, { opacity: 1, scale: 1, y: 0, duration: 0.5, ease: "power3.out" }, 0.4 + (i - 1) * 0.12);
}
