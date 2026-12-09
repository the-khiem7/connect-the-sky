const q = (id) => S + " #s19-" + id;
// Beat 1: same VPC, encrypted (rest at 1.5)
tl.fromTo(q("card"), { opacity: 0, x: -40 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, 0.3);
tl.fromTo(q("path1"), { strokeDashoffset: 100 }, { strokeDashoffset: 0, duration: 0.6, ease: "power1.inOut" }, 0.7);
tl.fromTo(q("label1"), { opacity: 0 }, { opacity: 1, duration: 0.3 }, 0.8);
tl.fromTo(q("lockg1"), { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.3, ease: "back.out(2)" }, 1.1);
tl.fromTo(q("vpc1"), { opacity: 0 }, { opacity: 1, duration: 0.3 }, 1.1);
tl.fromTo(q("verdict1"), { opacity: 0 }, { opacity: 1, duration: 0.3 }, 1.2);
tl.fromTo(q("pk1"), { opacity: 0, x: 0 }, { opacity: 1, duration: 0.2 }, 1.3);
tl.fromTo(q("pk1"), { x: 0 }, { x: 850, duration: 1.0, ease: "none", immediateRender: false }, 1.4000000000000001);
tl.fromTo(q("pk1"), { opacity: 1 }, { opacity: 0, duration: 0.2, immediateRender: false }, 2.3);
beat(2);
// Beat 2: peered VPC, encrypted (rest at 3.5)
tl.fromTo(q("path2"), { strokeDashoffset: 100 }, { strokeDashoffset: 0, duration: 0.6, ease: "power1.inOut" }, 1.8);
tl.fromTo(q("label2"), { opacity: 0 }, { opacity: 1, duration: 0.3 }, 1.9);
tl.fromTo(q("lockg2"), { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.3, ease: "back.out(2)" }, 2.2);
tl.fromTo(q("vpc2"), { opacity: 0 }, { opacity: 1, duration: 0.3 }, 2.2);
tl.fromTo(q("verdict2"), { opacity: 0 }, { opacity: 1, duration: 0.3 }, 2.3);
tl.fromTo(q("caption"), { opacity: 0 }, { opacity: 1, duration: 0.4 }, 2.6);
tl.fromTo(q("pk2"), { opacity: 0, x: 0 }, { opacity: 1, duration: 0.2 }, 2.4);
tl.fromTo(q("pk2"), { x: 0 }, { x: 850, duration: 1.0, ease: "none", immediateRender: false }, 2.5);
tl.fromTo(q("pk2"), { opacity: 1 }, { opacity: 0, duration: 0.2, immediateRender: false }, 3.4);
beat(3);
// Beat 3: through a transit gateway, not encrypted by the card (rest at 5.5)
tl.fromTo(q("path3"), { strokeDashoffset: 100 }, { strokeDashoffset: 0, duration: 0.6, ease: "power1.inOut" }, 3.8);
tl.fromTo(q("label3"), { opacity: 0 }, { opacity: 1, duration: 0.3 }, 3.9);
tl.fromTo(q("tgw"), { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.4, ease: "back.out(1.7)" }, 4.2);
tl.fromTo(q("vpc3"), { opacity: 0 }, { opacity: 1, duration: 0.3 }, 4.4);
tl.fromTo(q("verdict3"), { opacity: 0 }, { opacity: 1, duration: 0.4 }, 4.6);
