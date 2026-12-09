// Tiles rise in one by one and are at rest at 1.5
["tile1", "tile2", "tile3"].forEach((id, i) => {
  tl.fromTo(S + " #s20-" + id, { opacity: 0, y: 60 }, { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" }, 0.4 + i * 0.3);
});
