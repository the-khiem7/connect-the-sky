// The Transfer button pulses; two call packets keep leaving the Mobile App account for Payments (they sit in the call group, so they appear with the arrow).
gsap.fromTo(S + "-ring", { scale: 1, opacity: 0.9, transformOrigin: "50% 50%" }, { scale: 1.18, opacity: 0, duration: 1.4, ease: "power1.out", repeat: forever, repeatDelay: 0.3 });
var lane = function (id, delay) {
  var t = gsap.timeline({ repeat: forever, repeatDelay: 0.6, delay: delay });
  t.set(S + id, { x: 0, opacity: 0 });
  t.to(S + id, { opacity: 1, duration: 0.2, ease: "none" });
  t.to(S + id, { x: 440, duration: 1.6, ease: "none" }, "<");
  t.to(S + id, { opacity: 0, duration: 0.2, ease: "none" }, "-=0.2");
};
lane("-pk1", 0);
lane("-pk2", 1.1);
