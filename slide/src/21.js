var claim = S + "-claim", sub = S + "-sub";
tl.fromTo(claim, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: "power3.out" }, 0.3);
tl.fromTo(S + " #s21-city", { opacity: 0 }, { opacity: 1, duration: 0.6 }, 0.4);
tl.fromTo(S + " .s21-br", { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.5, stagger: 0.06, ease: "power1.inOut" }, 0.5);
// F2: bridges give way to the station and straight lines
tl.fromTo(S + " #s21-bridges", { opacity: 1 }, { opacity: 0, duration: 0.6 }, 1.7);
tl.fromTo(S + " #s21-station", { scale: 0, opacity: 0, svgOrigin: "1390 540" }, { scale: 1, opacity: 1, svgOrigin: "1390 540", duration: 0.6, ease: "back.out(1.6)" }, 2.0);
tl.fromTo(S + " .s21-sp", { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.6, stagger: 0.1, ease: "power1.inOut" }, 2.4);
// F3: claim line
tl.fromTo(sub, { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: "power3.out" }, 3.8);
// ambient: trains run station to building
var tx = [1390, 1676, 1676, 1390, 1104, 1104], ty = [290, 415, 665, 790, 665, 415];
document.querySelectorAll(S + " .s21-tr").forEach(function (el, i) {
  tl.fromTo(el, { opacity: 0, x: 1390, y: 540 }, { opacity: 1, duration: 0.2 }, 5.6 + i * 0.15);
  tl.fromTo(el, { x: 1390, y: 540 }, { x: tx[i], y: ty[i], duration: 1.6, ease: "power1.inOut", repeat: 1, immediateRender: false }, 5.6 + i * 0.15);
  tl.fromTo(el, { opacity: 1 }, { opacity: 0, duration: 0.2, immediateRender: false }, 9.1);
});
