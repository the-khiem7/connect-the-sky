// Pings on both antennas; call signals leave office A along the line and die before the crossed-out node.
["A", "B"].forEach(function (k, i) {
  gsap.fromTo(S + "-ping" + k, { scale: 1, opacity: 0.9, transformOrigin: "50% 50%" }, { scale: 3.6, opacity: 0, transformOrigin: "50% 50%", duration: 1.6, ease: "power1.out", repeat: forever, repeatDelay: 0.5, delay: i * 0.8 });
});
["A", "B"].forEach(function (k, i) {
  var t = gsap.timeline({ repeat: forever, repeatDelay: 0.4, delay: i * 0.9 });
  t.set(S + "-sig" + k, { x: 0, opacity: 0 });
  t.to(S + "-sig" + k, { opacity: 1, duration: 0.15, ease: "none" });
  t.to(S + "-sig" + k, { x: 96, duration: 1.1, ease: "power1.in" }, "<");
  t.to(S + "-sig" + k, { opacity: 0, duration: 0.2, ease: "none" }, "-=0.2");
});
