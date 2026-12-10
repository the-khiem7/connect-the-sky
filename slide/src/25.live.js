// Trains keep running between the central station and the buildings, out and back along the straight lines. The group follows the station's opacity, so no train runs before the station is built.
var tx = [1390, 1676, 1676, 1390, 1104, 1104], ty = [290, 415, 665, 790, 665, 415];
for (var i = 0; i < 6; i++) {
  gsap.fromTo(S + "-amb" + i, { x: 1390, y: 540 }, { x: tx[i], y: ty[i], duration: 1.4, ease: "power1.inOut", yoyo: true, repeat: forever, repeatDelay: 0.5, delay: i * 0.35 });
}
var st = document.querySelector(S + " #s25-station"), grp = document.querySelector(S + "-ambtr");
gsap.ticker.add(function () { grp.setAttribute("opacity", getComputedStyle(st).opacity); });
