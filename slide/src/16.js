const q = (id) => S + "-" + id;
// Beat 1: quote card
tl.fromTo(q("card"), { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, 0.2);
beat(2);
// Beat 2: quota chips
tl.fromTo(q("chip1"), { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.4, ease: "power3.out" }, 1.4);
tl.fromTo(q("chip2"), { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.4, ease: "power3.out" }, 1.8);
