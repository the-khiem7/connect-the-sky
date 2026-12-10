// Packets cross the private bridge, one each way; they sit in the bridge's mullion group, so they appear with the bridge.
var lane = function (id, dx, delay) {
  var t = gsap.timeline({ repeat: forever, repeatDelay: 0.5, delay: delay });
  t.set(S + id, { x: 0, opacity: 0 });
  t.to(S + id, { opacity: 1, duration: 0.2, ease: "none" });
  t.to(S + id, { x: dx, duration: 2, ease: "none" }, "<");
  t.to(S + id, { opacity: 0, duration: 0.2, ease: "none" }, "-=0.2");
};
lane("-pkR", 248, 0);
lane("-pkL", -248, 1.2);
