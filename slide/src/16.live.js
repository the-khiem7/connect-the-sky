// The API call keeps passing through the open rule; the reporting job keeps hitting the security group line and is turned back. Both sit in groups the timeline reveals.
var lane = function (id, dx, dy, delay) {
  var t = gsap.timeline({ repeat: forever, repeatDelay: 0.6, delay: delay });
  t.set(S + id, { x: 0, y: 0, opacity: 0 });
  t.to(S + id, { opacity: 1, duration: 0.2, ease: "none" });
  t.to(S + id, { x: dx, y: dy, duration: 1.4, ease: "none" }, "<");
  t.to(S + id, { opacity: 0, duration: 0.2, ease: "none" }, "-=0.2");
};
lane("-ambA", 702, 0, 0);
var back = gsap.timeline({ repeat: forever, repeatDelay: 0.6, delay: 0.5 });
back.set(S + "-ambB", { x: 0, y: 0, opacity: 0 });
back.to(S + "-ambB", { opacity: 1, duration: 0.2, ease: "none" });
back.to(S + "-ambB", { keyframes: [{ x: 322, y: 0, duration: 0.7, ease: "none" }, { x: 506, y: -118, duration: 0.5, ease: "none" }], ease: "none" }, "<");
back.to(S + "-ambB", { x: 330, y: 0, opacity: 0, duration: 0.5, ease: "power2.out" });
