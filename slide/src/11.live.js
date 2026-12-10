// Legit packets cross the internet path, stranger packets keep knocking at Payments' public door (both sit in groups the timeline reveals); private packets cross the short peering line.
var lane = function (id, dx, delay, dur, rd) {
  var t = gsap.timeline({ repeat: forever, repeatDelay: rd, delay: delay });
  t.set(S + id, { x: 0, opacity: 0 });
  t.to(S + id, { opacity: 1, duration: 0.2, ease: "none" });
  t.to(S + id, { x: dx, duration: dur, ease: "none" }, "<");
  t.to(S + id, { opacity: 0, duration: 0.2, ease: "none" }, "-=0.2");
};
lane("-pkA", 572, 0, 2.6, 0.8);
lane("-stA", 289, 0.6, 1.4, 1.0);
lane("-pkP", 332, 0, 1.4, 0.5);
lane("-pkQ", 332, 0.9, 1.4, 0.5);
