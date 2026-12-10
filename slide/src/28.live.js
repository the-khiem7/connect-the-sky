// A slow ping ring on each pick's icon, the answer the row gives. Rows reveal first, so a ring never shows before its row.
gsap.fromTo(S + " .s28-ping", { scale: 1, opacity: 0.8 }, { scale: 1.35, opacity: 0, duration: 2.4, ease: "power1.out", repeat: forever });
