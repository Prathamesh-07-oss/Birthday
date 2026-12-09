/* =====================================================================
   quiz.js — screen 1: the "how well do you know us" quiz
   ===================================================================== */

let qi=0,lock=false;const norm=x=>x.toLowerCase().trim().replace(/\s+/g," ");
function showQ(){lock=false;$("q").textContent=QUIZ[qi].q;$("ans").value="";$("msg").textContent="";
  $("prog").style.width=(qi/QUIZ.length*100)+"%";$("ans").focus({preventScroll:true})}
function nextQ(){qi++;if(qi>=QUIZ.length){$("hero").style.backgroundImage=`url(${HERO_PHOTO})`;go(2)}else showQ()}
$("check").onclick=()=>{if(lock||!$("ans").value.trim())return;lock=true;
  const ok=QUIZ[qi].a.map(norm).includes(norm($("ans").value));
  $("msg").textContent=ok?"Yesss! You know me 😍":"Wrong! 😂 I'll let you go this time";
  setTimeout(nextQ,1400)};
$("ans").addEventListener("keydown",e=>{if(e.key==="Enter")$("check").click()});
showQ();
