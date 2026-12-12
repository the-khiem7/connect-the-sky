// Flows keep arriving, each on its own firewall.
[0, 1, 2, 3].forEach((i) => {
  const fy = [120, 225, 330, 435][i];
  gsap.fromTo(S + "-a" + i, { x: 90, y: 290, opacity: 0 }, { keyframes: [{ opacity: 1, duration: 0.15, ease: "none" }, { x: 860, y: 290, duration: 1.0, ease: "none" }, { x: 1100, y: fy, duration: 0.4, ease: "none" }, { opacity: 0, duration: 0.15, ease: "none" }], repeat: forever, repeatDelay: 1.0, delay: i * 0.45 });
});
