/* =====================================================================
   letter.js — screen 5: the envelope and the typewriter letter
   ===================================================================== */

let typeT;
function openEnv(){const e=$("env");if(e.classList.contains("open"))return;e.classList.add("open");
  setTimeout(()=>{$("letter").classList.add("on");const p=$("paper"),txt=LETTER+`\n\n— ${YOUR_NAME}`;let i=0;
    (function t(){p.textContent=txt.slice(0,++i);p.scrollTop=p.scrollHeight;if(i<txt.length)typeT=setTimeout(t,32)})()},900)}
function closeEnv(){clearTimeout(typeT);$("letter").classList.remove("on");$("env").classList.remove("open");$("contact").classList.add("on")}
$("env").onclick=openEnv;$("env").addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" ")openEnv()});
$("letter").onclick=e=>{if(e.target===$("letter"))closeEnv()};
