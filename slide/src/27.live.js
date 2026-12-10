// A slow glint sweeps along each hub bar, the cost that grows with the VPC count. It travels only over the bar.
document.querySelectorAll(S + " .s27-glint").forEach(function (el) {
  gsap.fromTo(el, { x: 0 }, { x: +el.getAttribute("data-run"), duration: 2.6, ease: "sine.inOut", repeat: forever, repeatDelay: 1 });
});
