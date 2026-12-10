// Two faint orbits behind the title: one slow dot on each ring, in opposite directions. No text moves.
gsap.to(S + "-ringA", { rotation: 360, svgOrigin: "960 540", duration: 60, ease: "none", repeat: forever });
gsap.to(S + "-ringB", { rotation: -360, svgOrigin: "960 540", duration: 90, ease: "none", repeat: forever });
