// Packets keep running on the lane in use: the VPN lane first, the Direct Connect lane once it exists (the lane groups carry the timeline's reveal).
const lane = (id, y, hy, delay, dur) => gsap.fromTo(S + "-" + id, { x: 350, y: y, opacity: 0 }, { keyframes: [{ opacity: 1, duration: 0.15, ease: "none" }, { x: 1400, y: y, duration: dur, ease: "none" }, { x: 1527, y: hy, duration: 0.25, ease: "none" }, { opacity: 0, duration: 0.15, ease: "none" }], repeat: forever, repeatDelay: 0.6, delay });
lane("pa", 140, 330, 0, 2.6);
lane("pb", 520, 360, 0.5, 1.6);
