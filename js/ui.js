(()=>{
const RM=matchMedia("(prefers-reduced-motion: reduce)").matches;
// ---- hero waveform: reacts to pointer / touch
const cv=$("#wv2");
if(cv){const x=cv.getContext("2d");if(!x.roundRect)x.roundRect=function(a,b,c,d){this.rect(a,b,c,d)};
let W,H,N,px=-1,t=0,vis=true;
const fit=()=>{const d=devicePixelRatio||1,r=cv.getBoundingClientRect();W=cv.width=r.width*d;H=cv.height=r.height*d;N=Math.max(26,Math.floor(r.width/11))};
fit();addEventListener("resize",fit);const hr=$("#hero");
const mv=e=>{const r=cv.getBoundingClientRect();px=(e.clientX-r.left)/r.width};hr.addEventListener("pointermove",mv);hr.addEventListener("pointerdown",mv);hr.addEventListener("pointerleave",()=>px=-1);
new IntersectionObserver(es=>vis=es[0].isIntersecting).observe(cv);
(function draw(){if(vis&&W){x.clearRect(0,0,W,H);const g=W/N;for(let i=0;i<N;i++){const u=i/N;let a=.36+.24*Math.sin(u*9+t*1.4)+.14*Math.sin(u*23-t*2.1);if(px>=0)a+=.7*Math.exp(-Math.pow((u-px)*8,2));a=Math.max(.1,Math.min(1,a));const h=a*H*.92;x.fillStyle=a>.6?"#EADBC6":"rgba(234,219,198,.72)";x.beginPath();x.roundRect(i*g+g*.2,(H-h)/2,g*.68,h,g*.3);x.fill()}t+=(RM||window.__stop)?0:.03}requestAnimationFrame(draw)})()}
// ---- reading progress + journey steps
const rb=document.createElement("div");rb.className="rbar";document.body.appendChild(rb);
const sc=()=>{const r=location.hash.startsWith("#journalism/");const m=document.documentElement.scrollHeight-innerHeight;rb.style.width=r&&m>0?(scrollY/m*100)+"%":"0";
};
addEventListener("scroll",sc,{passive:true});addEventListener("hashchange",()=>setTimeout(sc,50));sc();
// ---- cards game
const fl=$("#flip"),cq=$("#cq");let pool=[],pi=0,ty="الكل";const seen=new Set();
const types=["الكل",...EP.map(e=>e.f)];
$("#chips").innerHTML=types.map(t=>`<button aria-pressed="${t==ty}" data-t="${t}">${t}</button>`).join("");
function show(){fl.classList.remove("f");const o=pool[pi];cq.innerHTML=`<span><small>الحلقة 0${o.n}، ${esc(o.t)}</small>${esc(o.q)}</span>`;fl.setAttribute("aria-label","اقلب الكرت، "+o.t);$("#cn").textContent=`${pi+1} من ${pool.length}`;
$("#dt").innerHTML=pool.map((p,i)=>`<i class="${seen.has(p.q)?"s":""} ${i==pi?"c":""}"></i>`).join("");$("#sn").textContent=seen.size?`كشفت ${seen.size} من ${ALLQ.length}`:""}
function build(){pool=ALLQ.filter(o=>ty=="الكل"||o.t==ty);pi=0;show()}
const tg=()=>fl.classList.toggle("f");fl.onclick=tg;$("#cf").onclick=tg;
$("#nx").onclick=()=>{pi=(pi+1)%pool.length;show()};$("#pv").onclick=()=>{pi=(pi-1+pool.length)%pool.length;show()};
$("#sh").onclick=()=>{for(let i=pool.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[pool[i],pool[j]]=[pool[j],pool[i]]}pi=0;show()};
$("#chips").addEventListener("click",e=>{const b=e.target.closest("[data-t]");if(!b)return;ty=b.dataset.t;$$("#chips button").forEach(x=>x.setAttribute("aria-pressed",x==b));build()});
new MutationObserver(()=>{if(!fl.classList.contains("f")){$("#cf").textContent="اكشف السؤال";return}$("#cf").textContent="اقلب الكرت";fl.setAttribute("aria-label","السؤال: "+pool[pi].q);seen.add(pool[pi].q);show2();
if(!RM)for(let i=0;i<3;i++){const b=document.createElement("span");b.className="burst";fl.parentElement.appendChild(b);setTimeout(()=>b.remove(),1300)}}).observe(fl,{attributes:true,attributeFilter:["class"]});
function show2(){$("#dt").innerHTML=pool.map((p,i)=>`<i class="${seen.has(p.q)?"s":""} ${i==pi?"c":""}"></i>`).join("");$("#sn").textContent=`كشفت ${seen.size} من ${ALLQ.length}`}
fl.addEventListener("pointermove",e=>{if(e.pointerType!="mouse"||RM)return;const r=fl.getBoundingClientRect();fl.style.setProperty("--ry",((e.clientX-r.left)/r.width-.5)*14+"deg");fl.style.setProperty("--rx",(-((e.clientY-r.top)/r.height-.5))*10+"deg")});
fl.addEventListener("pointerleave",()=>{fl.style.setProperty("--rx","0deg");fl.style.setProperty("--ry","0deg")});
build();
// route-dependent drawing already handled by route(); redraw once for the current hash
if(location.hash.startsWith("#journalism")&&!location.hash.includes("/"))drawJ();
})();
