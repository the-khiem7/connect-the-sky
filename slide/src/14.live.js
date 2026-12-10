// Packets keep crossing the three paths. Through the same VPC and the peered VPC they carry a lock (encrypted by the card); through the transit gateway the packet is bare.
var run = function (id, from, to, delay) { gsap.fromTo(id, { x: from, opacity: 0 }, { keyframes: [{ opacity: 1, duration: 0.2, ease: "none" }, { x: to, duration: 2.2, ease: "none" }, { opacity: 0, duration: 0.2, ease: "none" }], repeat: forever, repeatDelay: 0.6, delay: delay }); };
run(S + "-amb1", -410, 470, 0);
run(S + "-amb2", -410, 470, 0.9);
run(S + "-amb3", 0, 900, 1.6);
