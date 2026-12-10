// A warning dot on the quote card keeps pulsing: the anti-pattern flag. It sits inside the card the timeline reveals.
gsap.fromTo(S + "-dot", { scale: 0.7, opacity: 0.5 }, { scale: 1.25, opacity: 1, duration: 0.9, ease: "sine.inOut", yoyo: true, repeat: forever });
