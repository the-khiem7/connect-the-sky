// Light pulse along the card traces, after the last click.
gsap.fromTo("#s18-pulse", { opacity: 1, strokeDashoffset: 1000 }, { opacity: 1, strokeDashoffset: 0, duration: 2.4, ease: "none", repeat: forever, repeatDelay: 1.6 });
