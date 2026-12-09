// Beat 1: three tiles rise in one by one
["t1", "t2", "t3"].forEach((id, i) => {
  tl.fromTo(S + "-" + id, { opacity: 0, y: 60 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, 0.5 + i * 0.3);
});
