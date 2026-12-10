// A decorative hub: two dotted orbits turn slowly in opposite directions. No text moves.
gsap.to(S + "-orb1", { rotation: 360, svgOrigin: "220 220", duration: 36, ease: "none", repeat: forever });
gsap.to(S + "-orb2", { rotation: -360, svgOrigin: "220 220", duration: 28, ease: "none", repeat: forever });
