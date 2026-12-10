// Beat 1: the lab laptop, the account box and the VPC inside it
tl.fromTo(S + "-kicker", { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "none" }, 0.2);
tl.fromTo(S + "-claim", { opacity: 0, x: -50 }, { opacity: 1, x: 0, duration: 0.8, ease: "power3.out" }, 0.3);
tl.fromTo(S + "-lab", { opacity: 0, y: -30 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, 0.4);
tl.fromTo(S + "-acc", { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, 0.6);
tl.fromTo(S + "-vpc", { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, 0.9);
beat(2); // the app and its database enter side by side in the same VPC
tl.fromTo(S + "-app", { opacity: 0, y: -60 }, { opacity: 1, y: 0, duration: 0.6, ease: "back.out(1.5)" }, 2.0);
tl.fromTo(S + "-db", { opacity: 0, y: -60 }, { opacity: 1, y: 0, duration: 0.6, ease: "back.out(1.5)" }, 2.3);
tl.fromTo(S + "-link", { opacity: 0 }, { opacity: 1, duration: 0.5 }, 2.7);
beat(3); // normal while learning
tl.fromTo(S + "-normal", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, 4.0);
