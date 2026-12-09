const q = (id) => S + " #s19-" + id;
// Beat 1: same VPC, encrypted (rest at 1.5)
tl.fromTo(q("card"), { opacity: 0, x: -40 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, 0.3);
tl.fromTo(q("path1"), { strokeDashoffset: 100 }, { strokeDashoffset: 0, duration: 0.6, ease: "power1.inOut" }, 0.7);
tl.fromTo(q("label1"), { opacity: 0 }, { opacity: 1, duration: 0.3 }, 0.8);
tl.fromTo(q("lockg1"), { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.3, ease: "back.out(2)" }, 1.1);
tl.fromTo(q("vpc1"), { opacity: 0 }, { opacity: 1, duration: 0.3 }, 1.1);
tl.fromTo(q("verdict1"), { opacity: 0 }, { opacity: 1, duration: 0.3 }, 1.2);
// Beat 2: peered VPC, encrypted (rest at 3.5)
tl.fromTo(q("path2"), { strokeDashoffset: 100 }, { strokeDashoffset: 0, duration: 0.6, ease: "power1.inOut" }, 1.9);
tl.fromTo(q("label2"), { opacity: 0 }, { opacity: 1, duration: 0.3 }, 2.0);
tl.fromTo(q("lockg2"), { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.3, ease: "back.out(2)" }, 2.3);
tl.fromTo(q("vpc2"), { opacity: 0 }, { opacity: 1, duration: 0.3 }, 2.3);
tl.fromTo(q("verdict2"), { opacity: 0 }, { opacity: 1, duration: 0.3 }, 2.4);
tl.fromTo(q("caption"), { opacity: 0 }, { opacity: 1, duration: 0.4 }, 3.0);
// Beat 3: through a transit gateway, not encrypted by the card (rest at 5.5)
tl.fromTo(q("path3"), { strokeDashoffset: 100 }, { strokeDashoffset: 0, duration: 0.6, ease: "power1.inOut" }, 3.9);
tl.fromTo(q("label3"), { opacity: 0 }, { opacity: 1, duration: 0.3 }, 4.0);
tl.fromTo(q("tgw"), { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.4, ease: "back.out(1.7)" }, 4.4);
tl.fromTo(q("vpc3"), { opacity: 0 }, { opacity: 1, duration: 0.3 }, 4.6);
tl.fromTo(q("verdict3"), { opacity: 0 }, { opacity: 1, duration: 0.4 }, 4.9);
// Ambient: lock-carrying packets on the two green paths after the last fragment
[1, 2].forEach((k) => {
  tl.fromTo(q("pk" + k), { opacity: 0, x: 0 }, { opacity: 1, x: 850, duration: 2.0, ease: "none", repeat: 1 }, 5.5);
});
