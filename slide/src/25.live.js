// The share arrow keeps flowing to the organization; a packet runs out and back on each attachment line. The packets sit in the attach group the timeline reveals in beat 3.
gsap.to(S + "-share", { strokeDashoffset: -20, duration: 0.8, ease: "none", repeat: forever });
var dx = [343, -67, -477, -887], dy = [-194, -194, -194, -194];
for (var i = 0; i < 4; i++) {
  gsap.fromTo(S + "-amb" + i, { x: 0, y: 0 }, { x: dx[i], y: dy[i], duration: 1.3, ease: "power1.inOut", yoyo: true, repeat: forever, repeatDelay: 0.4, delay: i * 0.3 });
}
