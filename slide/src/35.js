// The table arrives with its four situations; each beat then answers one row with its pick.
tl.fromTo(S+" .s35-line:not(.s35-h)", {opacity:0,y:20}, {opacity:1,y:0,duration:0.4,stagger:0.08}, 0.4);
tl.fromTo(S+" #s35-hdr", {opacity:0,y:20}, {opacity:1,y:0,duration:0.5}, 0.2);
beat(2);
tl.fromTo(S+" #s35-r1 > .s35-a", {opacity:0,x:-40}, {opacity:1,x:0,duration:0.6}, 3);
beat(3);
tl.fromTo(S+" #s35-r2 > .s35-a", {opacity:0,x:-40}, {opacity:1,x:0,duration:0.6}, 6);
beat(4);
tl.fromTo(S+" #s35-r3 > .s35-a", {opacity:0,x:-40}, {opacity:1,x:0,duration:0.6}, 9);
beat(5);
tl.fromTo(S+" #s35-r4 > .s35-a", {opacity:0,x:-40}, {opacity:1,x:0,duration:0.6}, 12);
