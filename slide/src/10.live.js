// Once the ranges are fixed and the line is solid, packets flow both ways over the peering line, in two lanes.
var ambg = document.querySelector(S + "-ambg"), tile = document.querySelector(S + "-tile");
gsap.ticker.add(function () { ambg.style.opacity = Math.max(0, (gsap.getProperty(tile, "opacity") - 0.35) / 0.65); }); // tile goes 0.35 -> 1 when the line connects
var lane = function (id, x0, x1, delay) {
  var t = gsap.timeline({ repeat: forever, repeatDelay: 0.5, delay: delay });
  t.set(S + id, { x: x0, opacity: 0 });
  t.to(S + id, { opacity: 1, duration: 0.2, ease: "none" });
  t.to(S + id, { x: x1, duration: 1.6, ease: "none" }, "<");
  t.to(S + id, { opacity: 0, duration: 0.2, ease: "none" }, "-=0.2");
};
lane("-pkAB", 582, 1110, 0);
lane("-pkBA", 1110, 582, 0.9);
