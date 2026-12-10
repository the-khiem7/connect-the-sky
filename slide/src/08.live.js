// Recap: one packet per tile, none of the text moves. 1: around the VPC border. 2: from the router to local and to igw in turn. 3: towards the other VPC, stopped at the lock.
const loop = (id, legs, gap, delay) => {
  const t = gsap.timeline({ repeat: forever, repeatDelay: gap, delay });
  t.set(S + id, { x: 0, y: 0, opacity: 0 });
  t.to(S + id, { opacity: 1, duration: 0.15, ease: "none" });
  legs.forEach((l, i) => t.to(S + id, { x: l[0], y: l[1], duration: l[2], ease: "none" }, i ? ">" : "<"));
  t.to(S + id, { opacity: 0, duration: 0.15, ease: "none" }, "-=0.15");
};
loop("-pk1", [[260, 0, 1.1], [260, 180, 0.9], [0, 180, 1.1], [0, 0, 0.9]], 0.4, 0);
loop("-pk2", [[-70, 44, 0.8]], 1.3, 0.4);
loop("-pk2b", [[70, 44, 0.8]], 1.3, 1.45);
const b = gsap.timeline({ repeat: forever, repeatDelay: 0.5, delay: 0.8 });
b.set(S + "-pk3", { x: 0, y: 0, opacity: 0 });
b.to(S + "-pk3", { opacity: 1, duration: 0.15, ease: "none" });
b.to(S + "-pk3", { x: 16, duration: 0.6, ease: "power1.in" }, "<");
b.to(S + "-pk3", { x: -30, duration: 0.5, ease: "power2.out" }, ">+0.1");
b.to(S + "-pk3", { opacity: 0, duration: 0.15, ease: "none" }, "-=0.15");
