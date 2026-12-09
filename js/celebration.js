/* =====================================================================
   celebration.js — screen 3: balloons, the big message and confetti
   ===================================================================== */

function balloons(){const w=$("balloons");w.innerHTML="";const cols=["#f4a3b5","#ffd66b","#a9d6e5","#c9b6e8","#b5e2b0","#ffb38a"];
  for(let i=0;i<16;i++){const b=document.createElement("i");b.className="balloon";
    b.style.cssText=`--c:${cols[i%6]};left:${4+Math.random()*88}%;--d:${7+Math.random()*6}s;--dl:${-Math.random()*8}s;--s:${.7+Math.random()*.6}`;w.appendChild(b)}}
function celebrate(){go(3);$("mute").hidden=false;$("hb").textContent=`Happy Birthday, ${FRIEND_NAME}! 🎂`;balloons();
  if(MUSIC){const m=$("music");m.src=MUSIC;m.play().catch(()=>{})}else{pianoSetup();playSong()}
  if(window.confetti){const burst=()=>confetti({particleCount:140,spread:100,startVelocity:45,origin:{y:.6}});burst();setTimeout(burst,700);
    const end=Date.now()+6000;(function f(){confetti({particleCount:4,angle:60,spread:60,origin:{x:0,y:.75}});confetti({particleCount:4,angle:120,spread:60,origin:{x:1,y:.75}});
      if(Date.now()<end)requestAnimationFrame(f)})()}}
$("toGallery").onclick=()=>go(4);
