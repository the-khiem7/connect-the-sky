const q = (id) => S + " #s18-" + id;
// Beat 1: the server enters part by part (rest at 1.5)
tl.fromTo(q("chassis"), { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" }, 0.3);
tl.fromTo(q("front"), { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" }, 0.4);
tl.fromTo(q("board"), { opacity: 0, y: -30 }, { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" }, 0.7);
tl.fromTo(q("cards-other"), { opacity: 0, y: -50 }, { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" }, 0.95);
tl.fromTo(q("card-vpc"), { opacity: 0, y: -50 }, { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" }, 1.0);
// Beat 2: parts labelled (rest at 3.5)
[["cpu", 1.8], ["chip", 2.3], ["other", 2.8], ["vpc", 3.0]].forEach(([k, t]) => {
  tl.fromTo(q("ld-" + k), { strokeDashoffset: 100 }, { strokeDashoffset: 0, duration: 0.4, ease: "power1.inOut" }, t);
  tl.fromTo(q("ld-" + k + "-dot"), { opacity: 0 }, { opacity: 1, duration: 0.2 }, t + 0.35);
  tl.fromTo(q("t-" + k), { opacity: 0 }, { opacity: 1, duration: 0.3 }, t + 0.3);
});
tl.fromTo(q("zone"), { opacity: 0 }, { opacity: 1, duration: 0.4 }, 1.8);
// Beat 3: camera zooms into the Nitro Card for VPC (rest at 5.5)
tl.fromTo(q("labels"), { opacity: 1 }, { opacity: 0, duration: 0.4 }, 3.7);
tl.fromTo(q("zone"), { opacity: 1 }, { opacity: 0, duration: 0.4, immediateRender: false }, 3.7);
tl.fromTo(q("cam"), { x: 0, y: 0, scale: 1, svgOrigin: "0 0" }, { x: -790.2, y: -624.3, scale: 2.2, svgOrigin: "0 0", duration: 1.1, ease: "power2.inOut" }, 4.0);
["chassis", "board", "front", "cards-other"].forEach((k) => {
  tl.fromTo(q(k), { opacity: 1 }, { opacity: 0.22, duration: 0.8, immediateRender: false }, 4.1);
});
tl.fromTo(q("ov-title"), { opacity: 0 }, { opacity: 1, duration: 0.4 }, 4.9);
tl.fromTo(q("ov-claim"), { opacity: 0 }, { opacity: 1, duration: 0.4 }, 5.05);
// Beat 4: ENA arrow to the instance (rest at 7.5)
tl.fromTo(q("ena-arrow"), { strokeDashoffset: 100 }, { strokeDashoffset: 0, duration: 0.9, ease: "power1.inOut" }, 5.8);
tl.fromTo(q("ena-head"), { opacity: 0 }, { opacity: 1, duration: 0.2 }, 6.65);
tl.fromTo(q("ena-box"), { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }, 6.7);
// Ambient: light pulse along the card traces after the last fragment
tl.fromTo(q("pulse"), { opacity: 0, strokeDashoffset: 1000 }, { opacity: 1, strokeDashoffset: 0, duration: 1.0, ease: "none", repeat: 1 }, 7.5);
