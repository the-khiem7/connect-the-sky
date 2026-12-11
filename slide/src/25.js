var q = function (id) { return S + "-" + id; };
tl.set([q("ram"), q("share"), q("acc"), q("attach"), S + " .s25-tk", S + " .s25-ai", q("atl")], { opacity: 0 }, 0);
// Beat 1: the claim, the Network account with its hub, and the four team accounts that will use it
tl.fromTo(q("claim"), { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, 0.2);
tl.fromTo(q("net"), { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, 0.4);
tl.fromTo(q("tgw"), { opacity: 0, scale: 0.4, transformOrigin: "50% 50%" }, { opacity: 1, scale: 1, transformOrigin: "50% 50%", duration: 0.5, ease: "back.out(1.6)" }, 0.8);
tl.fromTo(q("tgwl"), { opacity: 0 }, { opacity: 1, duration: 0.4 }, 1.0);
["t1", "t2", "t3", "t4"].forEach(function (k, i) { tl.fromTo(q(k), { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.4, ease: "power3.out" }, 1.0 + i * 0.1); });
beat(2);
// Beat 2: the RAM share card, shared with the organization
tl.fromTo(q("ram"), { opacity: 0, x: 40 }, { opacity: 1, x: 0, duration: 0.5, ease: "power3.out" }, 1.8);
tl.fromTo(q("share"), { opacity: 0 }, { opacity: 1, duration: 0.3 }, 2.0);
beat(3);
// Beat 3: each team creates a Transit Gateway attachment for its VPC in its own account; the attachment icon sits on each line
tl.fromTo(q("attach"), { opacity: 0 }, { opacity: 1, duration: 0.1 }, 3.8);
tl.fromTo(S + " .s25-ln", { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.5, stagger: 0.15, ease: "power1.inOut" }, 3.8);
tl.fromTo(S + " .s25-ai", { opacity: 0, scale: 0.4, transformOrigin: "50% 50%" }, { opacity: 1, scale: 1, transformOrigin: "50% 50%", duration: 0.35, stagger: 0.15, ease: "back.out(1.8)" }, 4.3);
tl.fromTo(q("atl"), { opacity: 0, x: -20 }, { opacity: 1, x: 0, duration: 0.3, ease: "power2.out" }, 5.0);
beat(4);
// Beat 4: the Network team accepts
tl.fromTo(q("acc"), { opacity: 0, x: -40 }, { opacity: 1, x: 0, duration: 0.5, ease: "power3.out" }, 5.8);
tl.fromTo(S + " .s25-tk", { opacity: 0 }, { opacity: 1, duration: 0.3, stagger: 0.1 }, 6.0);
