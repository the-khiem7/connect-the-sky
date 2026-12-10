// Packets keep crossing the peering line. A to B starts once A has its route; B to A only once B has its route too.
var gAB = document.querySelector(S + "-ambAB"), gBA = document.querySelector(S + "-ambBA");
var rowA = document.querySelector(S + "-rowA"), rowB = document.querySelector(S + "-rowB");
gsap.ticker.add(function () { gAB.style.opacity = gsap.getProperty(rowA, "opacity"); gBA.style.opacity = gsap.getProperty(rowB, "opacity"); });
var lane = function (id, x0, x1, delay) {
  var t = gsap.timeline({ repeat: forever, repeatDelay: 0.5, delay: delay });
  t.set(S + id, { x: x0, opacity: 0 });
  t.to(S + id, { opacity: 1, duration: 0.2, ease: "none" });
  t.to(S + id, { x: x1, duration: 1.6, ease: "none" }, "<");
  t.to(S + id, { opacity: 0, duration: 0.2, ease: "none" }, "-=0.2");
};
lane("-pkAB", 582, 1110, 0);
lane("-pkBA", 1110, 582, 1.1);
