tl.fromTo(S+" #s34-c3", {opacity:0,y:24}, {opacity:1,y:0,duration:0.5}, 0.2);
tl.fromTo(S+" #s34-c3 .s34-bar", {scaleX:0}, {scaleX:1,duration:0.5,stagger:0.1}, 0.5);
beat(2); // each beat is written after the previous one, the runtime closes the gaps
tl.fromTo(S+" #s34-c10", {opacity:0,y:24}, {opacity:1,y:0,duration:0.5}, 3);
tl.fromTo(S+" #s34-c10 .s34-bar", {scaleX:0}, {scaleX:1,duration:0.5,stagger:0.1}, 3.3);
beat(3);
tl.fromTo(S+" #s34-take", {opacity:0,y:20}, {opacity:1,y:0,duration:0.6}, 6);
