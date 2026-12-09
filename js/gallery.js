/* =====================================================================
   gallery.js — screen 4: the polaroid memory wall + photo lightbox
   ===================================================================== */

const tints=["#f4c9c0","#f2dfa8","#cfe3d0","#c9d8ef","#e6cdea","#f3cfa6"],track=$("track"),wall=$("wall");
const rows=[0,1,2].map(()=>{const d=document.createElement("div");d.className="row";track.appendChild(d);return d});
function photoEl(p,i){const ph=document.createElement("span");ph.className="ph";ph.style.setProperty("--c",tints[i%6]);
  const im=new Image();im.alt=p.cap;im.src=p.src;im.onerror=()=>{im.remove();ph.textContent="🌸"};ph.appendChild(im);return ph}
PHOTOS.forEach((p,i)=>{const s=document.createElement("div");s.className="slot";s.innerHTML='<div class="seg"></div><div class="bulb"></div>';
  const b=document.createElement("button");b.className="pol";b.setAttribute("aria-label","Open photo: "+p.cap);b.style.setProperty("--r",((i*37)%9-4)+"deg");
  b.appendChild(photoEl(p,i));const c=document.createElement("span");c.className="cap";c.textContent=p.cap;b.appendChild(c);
  b.onclick=()=>{const g=$("big");g.innerHTML="";g.appendChild(photoEl(p,i));const k=document.createElement("span");k.className="cap";k.textContent=p.cap;g.appendChild(k);$("box").classList.add("on")};
  s.appendChild(b);rows[i%3].appendChild(s)});
rows.forEach(r=>{const e=document.createElement("div");e.className="slot";e.style.width="0";e.innerHTML='<div class="bulb"></div>';r.appendChild(e)});
const prev=document.querySelector(".prev"),next=document.querySelector(".next"),step=()=>Math.max(wall.clientWidth*.8,200);
next.onclick=()=>wall.scrollBy({left:step()});prev.onclick=()=>wall.scrollBy({left:-step()});
function syncArrows(){prev.hidden=wall.scrollLeft<20;next.hidden=wall.scrollLeft+wall.clientWidth>=wall.scrollWidth-20}
wall.addEventListener("scroll",syncArrows,{passive:true});addEventListener("resize",syncArrows);
$("box").onclick=()=>$("box").classList.remove("on");
$("toLetter").onclick=()=>go(5);
