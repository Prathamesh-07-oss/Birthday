/* =====================================================================
   music.js — background music: soft piano synth, "Happy Birthday" song, mute toggle
   ===================================================================== */

let master,loopT,muted=false;
function note(f,t,d,v){const o=ctx.createOscillator(),o2=ctx.createOscillator(),g=ctx.createGain(),g2=ctx.createGain();
  o.type="triangle";o2.type="sine";o.frequency.value=f;o2.frequency.value=f*2;g2.gain.value=.25;o.connect(g);o2.connect(g2);g2.connect(g);
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.015);g.gain.exponentialRampToValueAtTime(.001,t+d+.9);
  g.connect(master);o.start(t);o2.start(t);o.stop(t+d+1);o2.stop(t+d+1)}
function pianoSetup(){master=ctx.createGain();master.gain.value=.55;const lp=ctx.createBiquadFilter();lp.type="lowpass";lp.frequency.value=2400;
  const dl=ctx.createDelay();dl.delayTime.value=.3;const fb=ctx.createGain();fb.gain.value=.38;const wet=ctx.createGain();wet.gain.value=.35;
  master.connect(lp);lp.connect(ctx.destination);lp.connect(dl);dl.connect(fb);fb.connect(dl);dl.connect(wet);wet.connect(ctx.destination)}
const N={C3:130.81,E3:164.81,G3:196,G2:98,B2:123.47,D3:146.83,F3:174.61,A3:220,C4:261.63,D4:293.66,E4:329.63,F4:349.23,G4:392,A4:440,Bb4:466.16,C5:523.25};
const SONG=[ // soft chord + melody per line of "Happy Birthday"
 {c:["C3","E3","G3"],m:[["C4",.75],["C4",.25],["D4",1],["C4",1],["F4",1],["E4",2]]},
 {c:["G2","B2","D3"],m:[["C4",.75],["C4",.25],["D4",1],["C4",1],["G4",1],["F4",2]]},
 {c:["F3","A3","C4"],m:[["C4",.75],["C4",.25],["C5",1],["A4",1],["F4",1],["E4",1],["D4",2]]},
 {c:["C3","E3","G3"],m:[["Bb4",.75],["Bb4",.25],["A4",1],["F4",1],["G4",1],["F4",3]]}];
function playSong(){const B=.7;let t=ctx.currentTime+.3;
  SONG.forEach(l=>{l.c.forEach((n,i)=>note(N[n],t+i*.3,1.6,.1));let x=t;l.m.forEach(([n,b])=>{note(N[n],x,b*B,.26);x+=b*B});t=x+.2});
  loopT=setTimeout(playSong,(t-ctx.currentTime+3)*1000)}
$("mute").onclick=()=>{muted=!muted;$("mute").textContent=muted?"🔇":"🔊";if(master)master.gain.value=muted?0:.55;$("music").muted=muted};
