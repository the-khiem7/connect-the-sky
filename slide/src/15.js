const q = (id) => S + "-" + id;
const draw = (n, at, each, dur) =>
  tl.fromTo(S + " .s15-l" + n, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: dur, ease: "none", stagger: each }, at);
const nodesIn = (n, at) =>
  tl.fromTo(S + " .s15-n" + n, { opacity: 0 }, { opacity: 1, duration: 0.3, stagger: 0.03 }, at);
const swap = (outId, inId, at) => {
  tl.fromTo(q(outId), { opacity: 1 }, { opacity: 0, duration: 0.25, immediateRender: false }, at);
  tl.fromTo(q(inId), { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.35, ease: "power3.out" }, at + 0.2);
};
// Everything of the later beats starts hidden.
tl.fromTo(q("f"), { opacity: 0 }, { opacity: 0, duration: 0.01 }, 0);

// Beat 1: 4 VPCs, 6 lines, counter 6
tl.fromTo(q("c4"), { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.4, ease: "power3.out" }, 0.9);
tl.fromTo(q("t4"), { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.4, ease: "power3.out" }, 0.5);
nodesIn(4, 0.5);
draw(4, 0.7, 0.08, 0.4);

// Beat 2: 10 VPCs, 45 lines, counter 45
tl.fromTo(q("r4"), { opacity: 1 }, { opacity: 0, duration: 0.3, immediateRender: false }, 1.8);
tl.fromTo(q("r10"), { opacity: 0 }, { opacity: 1, duration: 0.01 }, 2.1);
swap("c4", "c10", 1.9);
swap("t4", "t10", 1.9);
nodesIn(10, 2.1);
draw(10, 2.3, 0.015, 0.4);

// Beat 3: 20 VPCs, 190 lines, counter 190, formula
tl.fromTo(q("r10"), { opacity: 1 }, { opacity: 0, duration: 0.3, immediateRender: false }, 3.8);
tl.fromTo(q("r20"), { opacity: 0 }, { opacity: 1, duration: 0.01 }, 4.1);
swap("c10", "c20", 3.9);
swap("t10", "t20", 3.9);
nodesIn(20, 4.1);
draw(20, 4.3, 0.0045, 0.3);
tl.fromTo(q("f"), { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.4, ease: "power3.out" }, 5.0);
