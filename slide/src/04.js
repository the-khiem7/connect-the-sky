// Slide 3 diagram glides left to its slide-4 place
tl.fromTo(S + "-fig", { x: 364, y: -58 }, { x: 0, y: 0, duration: 1.0, ease: "power2.inOut" }, 0.2);
// Beat 2 (F2 3.5): route table card with the local route
tl.fromTo(S + "-rt", { opacity: 0, x: 80 }, { opacity: 1, x: 0, duration: 0.7, ease: "power3.out" }, 1.7);
tl.fromTo(S + "-row1 td", { backgroundColor: "rgba(255,153,0,0)" }, { backgroundColor: "rgba(255,153,0,0.25)", duration: 0.5 }, 2.6);
// Beat 3 (F3 5.5): 0.0.0.0/0 -> igw, gateway enters, packet goes out
tl.fromTo(S + "-row1 td", { backgroundColor: "rgba(255,153,0,0.25)" }, { backgroundColor: "rgba(255,153,0,0)", duration: 0.4, immediateRender: false }, 3.7);
tl.fromTo(S + "-row2", { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "power1.out" }, 3.7);
tl.fromTo(S + "-row2 td", { backgroundColor: "rgba(255,153,0,0)" }, { backgroundColor: "rgba(255,153,0,0.35)", duration: 0.5 }, 4.1);
tl.fromTo(S + "-igwnote", { opacity: 0 }, { opacity: 1, duration: 0.5 }, 4.3);
tl.fromTo(S + "-igw", { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 0.6, ease: "back.out(1.7)" }, 3.8);
tl.fromTo(S + "-igwcap", { opacity: 0 }, { opacity: 1, duration: 0.4 }, 4.2);
tl.fromTo(S + "-net", { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" }, 4.0);
tl.fromTo(S + "-path", { opacity: 0 }, { opacity: 1, duration: 0.5 }, 4.0);
// Beat 4 (F4 7.5): one route table per subnet
tl.fromTo(S + "-note", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, 5.7);
tl.fromTo(S + "-badgeA", { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.5, ease: "back.out(1.7)" }, 6.4);
tl.fromTo(S + "-badgeB", { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.5, ease: "back.out(1.7)" }, 6.7);
// Packet runs: instance -> gap between AZs -> up -> across -> igw -> Internet. Dot centre starts at (318,378).
tl.set(S + "-dot", { x: 0, y: 0, opacity: 0 }, 0);
const run = (at) => {
  const o = { immediateRender: false };
  tl.fromTo(S + "-dot", { opacity: 0 }, { opacity: 1, duration: 0.08, ...o }, at);
  tl.fromTo(S + "-dot", { x: 0, y: 0 }, { x: 182, duration: 0.26, ease: "none", ...o }, at);
  tl.fromTo(S + "-dot", { x: 182, y: 0 }, { x: 182, y: -228, duration: 0.32, ease: "none", ...o }, at + 0.26);
  tl.fromTo(S + "-dot", { x: 182, y: -228 }, { x: 322, y: -228, duration: 0.2, ease: "none", ...o }, at + 0.58);
  tl.fromTo(S + "-dot", { x: 322, y: -228 }, { x: 322, y: -392, duration: 0.24, ease: "none", ...o }, at + 0.78);
  tl.fromTo(S + "-dot", { opacity: 1 }, { opacity: 0, duration: 0.08, ...o }, at + 0.98);
};
run(4.4);
run(7.7);
run(9.0);
run(10.3);
