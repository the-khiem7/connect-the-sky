const q = (id) => S + "-" + id;
let o = 0; // beat base: each beat is written after the previous one, the runtime closes the gaps
const rise = (id, at, dy = 30, dur = 0.45) => tl.fromTo(q(id), { opacity: 0, y: dy }, { opacity: 1, y: 0, duration: dur, ease: "power2.out" }, o + at);
const slide = (id, at, dx, dur = 0.4) => tl.fromTo(q(id), { opacity: 0, x: dx }, { opacity: 1, x: 0, duration: dur, ease: "power2.out" }, o + at);
const fade = (id, at, dur = 0.3) => tl.fromTo(q(id), { opacity: 0 }, { opacity: 1, duration: dur, ease: "power1.out" }, o + at);
const out = (ids, at, dur = 0.25) => tl.fromTo(ids.map(q), { opacity: 1 }, { opacity: 0, duration: dur, ease: "none", immediateRender: false }, o + at);
const draw = (id, at, dur = 0.4) => tl.fromTo(q(id), { opacity: 1, strokeDasharray: 1, strokeDashoffset: 1 }, { opacity: 1, strokeDashoffset: 0, duration: dur, ease: "power1.inOut" }, o + at);
const Y = 290, FW = [120, 225, 330, 435], FX = 1150;
// Each flow: hub, attachment, endpoint, GWLB, one firewall; the packet waits at its firewall
const flow = (i, at) => {
  const pts = [[90, Y], [320, Y], [560, Y], [860, Y], [FX - 50, FW[i]]], ds = [0.25, 0.25, 0.3, 0.3];
  let t = o + at;
  tl.fromTo(q("p" + i), { x: 90, y: Y, opacity: 0 }, { opacity: 1, duration: 0.1, ease: "none", immediateRender: false }, t);
  for (let k = 0; k < ds.length; k++) { tl.fromTo(q("p" + i), { x: pts[k][0], y: pts[k][1] }, { x: pts[k + 1][0], y: pts[k + 1][1], duration: ds[k], ease: "none", immediateRender: false }, t); t += ds[k]; }
};
tl.set(["w3", "f3", "c1", "env", "c3", "p0", "p1", "p2", "p3", "ambg"].map(q), { opacity: 0 }, 0);
// Beat 1: the hub, and inside the inspection VPC: the attachment, the GWLB endpoint, the Gateway Load Balancer, three firewall VMs
fade("hub", 0.2, 0.35);
rise("vpc", 0.3, -30, 0.5);
[0, 1, 2].forEach((i) => slide("w" + i, 0.8 + i * 0.1, 40, 0.35));
beat(2); o = 3; // three flows, each kept on its own firewall
[0, 1, 2].forEach((i) => flow(i, 0.1 + i * 0.3));
rise("c1", 1.8, 20, 0.35);
beat(3); o = 6; // the load balancer wraps each packet in GENEVE; the original packet inside is unchanged
out(["c1"], 0);
rise("env", 0.25, 30, 0.45);
beat(4); o = 9; // traffic grows: a fourth firewall joins the target group and takes new flows
out(["env"], 0);
slide("w3", 0.25, 40, 0.4); draw("f3", 0.45, 0.35);
flow(3, 0.8);
rise("c3", 1.9, 20, 0.35);
fade("ambg", 2.3, 0.15);
