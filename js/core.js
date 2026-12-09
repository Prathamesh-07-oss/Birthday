/* =====================================================================
   core.js — shared helpers: element lookup + screen navigation
   ===================================================================== */

const $=id=>document.getElementById(id), screens=[...document.querySelectorAll(".screen")];
const go=n=>{screens.forEach((s,i)=>s.classList.toggle("on",i===n-1));scrollTo(0,0);if(n===4)syncArrows()};
