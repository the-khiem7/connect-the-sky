// Ping ring on the new route row, in the routes panel (it appears with that panel).
gsap.fromTo(S + "-ping", { scaleX: 1, scaleY: 1, opacity: 0.8 }, { scaleX: 1.035, scaleY: 1.2, opacity: 0, duration: 1.6, ease: "power1.out", repeat: forever, repeatDelay: 0.4 });
// The cursor wanders the route table while the routes panel is held, then rests on Save changes again. The wrapper -curw moves; the timeline owns -cur.
var wander = gsap.timeline({ paused: true, repeat: forever, repeatDelay: 2.2 });
wander.to({}, { duration: 1 });
wander.fromTo(S + "-curw", { x: 0, y: 0 }, { x: -1300, y: -180, duration: 1.2, ease: "power2.inOut", immediateRender: false });
wander.to(S + "-curw", { x: -740, y: -180, duration: 1.0, ease: "power2.inOut" });
wander.to(S + "-curw", { x: 0, y: 0, duration: 1.0, ease: "power2.inOut" });
var routes = document.querySelector(S + "-p3");
gsap.ticker.add(function () {
  var shown = +getComputedStyle(routes).opacity > 0.99;
  if (shown && wander.paused()) wander.play();
  else if (!shown && !wander.paused()) { wander.pause(0); gsap.set(S + "-curw", { x: 0, y: 0 }); }
});
