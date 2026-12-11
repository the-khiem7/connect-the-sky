// The icons turn on two slow elliptical orbits (inner clockwise, outer the other way) and small question bubbles rise and fade between them. The word never moves.
const ORB = [
  { rx: 560, ry: 235, dir: 1, secs: 80, items: [[0, 45], [1, 135], [2, 225], [3, 315]] },
  { rx: 790, ry: 345, dir: -1, secs: 120, items: [[4, 0], [5, 90], [6, 180], [7, 270]] },
];
ORB.forEach((o) => {
  const st = { a: 0 };
  gsap.to(st, {
    a: 360, duration: o.secs, ease: "none", repeat: forever,
    onUpdate: () => o.items.forEach(([i, a0]) => {
      const r0 = (a0 * Math.PI) / 180, r1 = ((a0 + o.dir * st.a) * Math.PI) / 180;
      gsap.set(S + "-ic" + i, { x: o.rx * (Math.cos(r1) - Math.cos(r0)), y: o.ry * (Math.sin(r1) - Math.sin(r0)) });
    }),
  });
});
for (let i = 0; i < 6; i++) {
  gsap.fromTo(S + "-bb" + i, { y: 30, opacity: 0 }, { keyframes: [{ opacity: 1, y: 0, duration: 0.8, ease: "power1.out" }, { y: -90, duration: 2.2, ease: "none" }, { opacity: 0, y: -130, duration: 0.8, ease: "power1.in" }], repeat: forever, repeatDelay: 1.2, delay: i * 0.9 });
}
