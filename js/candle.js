/* =====================================================================
   candle.js — screen 2: the cake, the microphone and blowing the candle
   ===================================================================== */

let blown=false,stream,ctx;
function initAudio(){if(!ctx)ctx=new (window.AudioContext||window.webkitAudioContext)();ctx.resume()}
function blowOut(){if(blown)return;blown=true;$("cake").classList.add("out");$("blowmsg").textContent="Your wish is on its way ✨";
  stream&&stream.getTracks().forEach(t=>t.stop());setTimeout(celebrate,1500)}
$("tap").onclick=()=>{initAudio();blowOut()};
$("mic").onclick=async()=>{
  initAudio();
  try{
    stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false}});
    const an=ctx.createAnalyser();an.fftSize=512;
    ctx.createMediaStreamSource(stream).connect(an);const d=new Uint8Array(an.fftSize);
    $("mic").hidden=true;$("blowmsg").textContent="Listening… blow! 🌬️";let acc=0,last=performance.now();
    (function loop(t){if(blown)return;an.getByteTimeDomainData(d);
      let s=0;for(const v of d)s+=((v-128)/128)**2;const rms=Math.sqrt(s/d.length),dt=t-last;last=t;
      acc=rms>BLOW_LEVEL?acc+dt:Math.max(0,acc-dt);
      document.querySelector(".flame").style.transform=`scaleY(${1-Math.min(acc/500,.5)}) rotate(${rms*30}deg)`;
      acc>450?blowOut():requestAnimationFrame(loop)})(last);
  }catch(e){$("blowmsg").textContent="Mic isn't available (needs HTTPS + permission). Tap the button instead 👇";$("mic").hidden=true}};
