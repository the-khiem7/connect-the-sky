// A slow pulse ring around the Nitro card in the hero tile; the label text stays still.
gsap.fromTo(S + "-amb", { scaleX: 1, scaleY: 1, opacity: 0.9, svgOrigin: "378 166" }, { scaleX: 1.07, scaleY: 1.14, opacity: 0, svgOrigin: "378 166", duration: 2.2, ease: "power1.out", repeat: forever, repeatDelay: 0.6 });
