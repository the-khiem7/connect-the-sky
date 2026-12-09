var P = [S + "-p1", S + "-p2", S + "-p3"];
var ST = [S + "-st1", S + "-st2", S + "-st3"];
var ON = { backgroundColor: "#ff9900", color: "#141b4d", borderColor: "#ff9900" };
var OFF = { backgroundColor: "rgba(255,153,0,0)", color: "#cbd5f5", borderColor: "#cbd5f5" };
// cursor tip positions in the stage box (button centres)
function pill(i, on, t, first) { tl.fromTo(ST[i], on ? OFF : ON, Object.assign({ duration: 0.3, ease: "none", immediateRender: !!first }, on ? ON : OFF), t); }
var C1 = { x: 1580, y: 500 }, C2 = { x: 1390, y: 450 }, C3 = { x: 1600, y: 520 };
tl.fromTo(S + "-steps", { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "none" }, 0.4);
tl.fromTo(P[0], { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }, 0.5);
tl.fromTo(S + "-cur", { opacity: 0, x: 1000, y: 380 }, { opacity: 1, x: C1.x, y: C1.y, duration: 0.5, ease: "power2.inOut" }, 0.9);
pill(0, true, 0.9, true);
// beat 2: click Create, the Accept dialog opens
tl.fromTo(S + "-cur", { scale: 1 }, { scale: 0.8, duration: 0.15, yoyo: true, repeat: 1, ease: "sine.inOut", immediateRender: false }, 1.7);
tl.fromTo(P[0], { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, 1.9);
tl.fromTo(P[1], { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" }, 2.0);
pill(0, false, 2.0);
pill(1, true, 2.1, true);
tl.fromTo(S + "-cur", { x: C1.x, y: C1.y }, { x: C2.x, y: C2.y, duration: 0.5, ease: "power2.inOut", immediateRender: false }, 2.3);
// beat 3: click Accept, the routes panel opens
tl.fromTo(S + "-cur", { scale: 1 }, { scale: 0.8, duration: 0.15, yoyo: true, repeat: 1, ease: "sine.inOut", immediateRender: false }, 3.7);
tl.fromTo(P[1], { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, 3.9);
tl.fromTo(P[2], { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" }, 4.0);
pill(1, false, 4.0);
pill(2, true, 4.1, true);
tl.fromTo(S + "-cur", { x: C2.x, y: C2.y }, { x: C3.x, y: C3.y, duration: 0.5, ease: "power2.inOut", immediateRender: false }, 4.3);
// ambient: the cursor visits the new route row and comes back
tl.fromTo(S + "-cur", { x: C3.x, y: C3.y }, { x: 300, y: 340, duration: 1.2, ease: "power2.inOut", immediateRender: false }, 5.8);
tl.fromTo(S + "-cur", { x: 300, y: 340 }, { x: 860, y: 340, duration: 1.0, ease: "power2.inOut", immediateRender: false }, 7.2);
tl.fromTo(S + "-cur", { x: 860, y: 340 }, { x: C3.x, y: C3.y, duration: 1.0, ease: "power2.inOut", immediateRender: false }, 8.3);
