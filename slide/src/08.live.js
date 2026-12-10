// Recap: one slow packet in the hero VPC, from the public subnet across to the private one. No text moves.
var t = gsap.timeline({ repeat: forever, repeatDelay: 1.2 });
t.set(S + "-pk", { x: 0, opacity: 0 });
t.to(S + "-pk", { opacity: 0.85, duration: 0.4, ease: "none" });
t.to(S + "-pk", { x: 244, duration: 3, ease: "sine.inOut" }, "<");
t.to(S + "-pk", { opacity: 0, duration: 0.4, ease: "none" }, "-=0.4");
