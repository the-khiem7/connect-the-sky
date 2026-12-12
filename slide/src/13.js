const q = (id) => S + " #s13-" + id;
// Beat 1: the server arrives exactly as slide 12 left it (board and cards in place, lid off), so nothing fades out
// and back in on the slide change; the parts are labelled on entry, with no extra click
[["cpu", 0.6], ["chip", 0.8], ["other", 1.0], ["vpc", 1.2]].forEach(([k, t]) => {
  tl.fromTo(q("ld-" + k), { strokeDashoffset: 100 }, { strokeDashoffset: 0, duration: 0.4, ease: "power1.inOut" }, t);
  tl.fromTo(q("ld-" + k + "-dot"), { opacity: 0 }, { opacity: 1, duration: 0.2 }, t + 0.35);
  tl.fromTo(q("t-" + k), { opacity: 0 }, { opacity: 1, duration: 0.3 }, t + 0.3);
});
tl.fromTo(q("zone"), { opacity: 0 }, { opacity: 1, duration: 0.4 }, 0.6);
beat(2);
// Beat 2: camera zooms into the Nitro Card for VPC (rest at 5.5)
tl.fromTo(q("labels"), { opacity: 1 }, { opacity: 0, duration: 0.3 }, 3.7);
tl.fromTo(q("zone"), { opacity: 1 }, { opacity: 0, duration: 0.3, immediateRender: false }, 3.7);
tl.fromTo(q("cam"), { x: 0, y: 0, scale: 1, svgOrigin: "0 0" }, { x: -790.2, y: -624.3, scale: 2.2, svgOrigin: "0 0", duration: 0.9, ease: "power2.inOut" }, 3.8);
["chassis", "board", "front", "cards-other"].forEach((k) => {
  tl.fromTo(q(k), { opacity: 1 }, { opacity: 0.22, duration: 0.6, immediateRender: false }, 3.9);
});
tl.fromTo(q("ov-title"), { opacity: 0 }, { opacity: 1, duration: 0.4 }, 4.4);
tl.fromTo(q("ov-claim"), { opacity: 0 }, { opacity: 1, duration: 0.4 }, 4.55);
beat(3);
// Beat 3: ENA arrow to the instance (rest at 7.5)
tl.fromTo(q("ena-arrow"), { strokeDashoffset: 100 }, { strokeDashoffset: 0, duration: 0.7, ease: "power1.inOut" }, 5.8);
tl.fromTo(q("ena-head"), { opacity: 0 }, { opacity: 1, duration: 0.2 }, 6.45);
tl.fromTo(q("ena-box"), { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" }, 6.5);
