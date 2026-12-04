(()=>{
const RMq=matchMedia("(prefers-reduced-motion: reduce)");
// ---- hero: profession entry points + motion pause control
const calm=()=>{window.__stop=RMq.matches;document.documentElement.classList.toggle("calm",RMq.matches)};calm();RMq.addEventListener("change",calm);
// ---- episode studio (tabs with live panel)
const pn=e=>{const i=EP.indexOf(e),pv=EP[i-1],nx=EP[i+1];
const media=e.video?`<video controls preload="none" playsinline${e.poster?` poster="${esc(e.poster)}"`:""} src="${esc(e.video)}">${e.captions?`<track kind="captions" srclang="ar" label="العربية" src="${esc(e.captions)}" default>`:""}</video>`:e.audio?`<audio controls preload="none" src="${esc(e.audio)}" aria-label="تسجيل الحلقة 0${e.n}"></audio>`:`<p class="soon-note">التسجيل غير متاح حاليًا</p>`;
const tr=e.transcript?`<details class="tr"><summary>النص المفرغ</summary>${[].concat(e.transcript).map(t=>`<p>${esc(t)}</p>`).join("")}</details>`:"";
return `<div class="edet" style="--a:${e.c}"><div class="eband"><span class="ebig" aria-hidden="true">0${e.n}</span><span class="eic" aria-hidden="true">${svg(e.i)}</span><div><h3 style="color:#fff;font-size:clamp(22px,4vw,32px);margin:0 0 8px">${esc(e.title||e.g)}</h3><span class="chip">${esc(e.f)}</span></div></div><div class="ebody">${e.img?`<img class="guest" src="${esc(e.img)}" width="132" height="132" alt="صورة ${esc(e.g)}">`:""}<p class="lead">${esc(e.d)}</p><div class="dl"><div><span>المدة المستهدفة</span><b>من 4 إلى 5 دقائق تقريبًا</b></div></div><h3>الاستماع</h3>${(e.audio||e.video)?'<span class="pill ok">التسجيل متاح</span>':""}${media}${tr}<h3>أسئلة الحلقة</h3><ol class="qs">${e.qs.map(q=>`<li>${esc(q)}</li>`).join("")}</ol><div class="nav2">${pv?`<a class="btn o" href="#episodes/${pv.n}">الحلقة السابقة 0${pv.n}</a>`:"<span></span>"}${nx?`<a class="btn o" href="#episodes/${nx.n}">الحلقة التالية 0${nx.n}</a>`:""}</div></div></div>`};
window.studio=function(p){const box=$("#epdet"),n=EP.some(e=>e.n==p)?+p:1,e=EP.find(z=>z.n==n);
if(!box.dataset.ready){box.dataset.ready=1;
box.innerHTML=`<h2>استوديو الحلقات</h2><p class="lead">اختر مهنة لعرض تفاصيل حلقتها.</p><div class="studio"><div class="tabs2" role="tablist" aria-label="مهن الحلقات" aria-orientation="vertical">${EP.map(z=>`<button role="tab" id="tb${z.n}" aria-controls="pn" data-n="${z.n}" style="--a:${z.c}"><span class="rn">0${z.n}</span><span><b>${esc(z.g)}</b><small>${esc(z.f)}</small></span></button>`).join("")}</div><div id="pn" role="tabpanel" tabindex="-1"></div></div><p class="sr" id="ann" aria-live="polite"></p>`;
const tl=$(".tabs2",box);tl.addEventListener("click",ev=>{const b=ev.target.closest("[data-n]");if(b)location.hash="#episodes/"+b.dataset.n});
tl.addEventListener("keydown",ev=>{const k={ArrowDown:1,ArrowLeft:1,ArrowUp:-1,ArrowRight:-1}[ev.key],bs=$$("[role=tab]",tl),i=bs.indexOf(document.activeElement);let j=k?(i+k+bs.length)%bs.length:ev.key=="Home"?0:ev.key=="End"?bs.length-1:-1;if(j<0)return;ev.preventDefault();bs[j].focus();location.hash="#episodes/"+bs[j].dataset.n})}
$$("[role=tab]",box).forEach(b=>{const on=b.dataset.n==n;b.setAttribute("aria-selected",on);b.tabIndex=on?0:-1});
const el=$("#pn");el.setAttribute("aria-labelledby","tb"+n);el.innerHTML=pn(e);$("#ann").textContent=`الحلقة 0${n}، ${e.g}، ${e.f}`;
document.title=`${e.g} | استوديو الحلقات | بودكاست خفايا`};
// ---- keyboard: Escape closes the mobile menu; lightbox returns focus
let opener=null;addEventListener("keydown",e=>{if(e.key=="Escape"&&$("#lk").classList.contains("open")){$("#lk").classList.remove("open");$("#bg").setAttribute("aria-expanded","false");$("#bg").focus()}});
document.addEventListener("click",e=>{const g=e.target.closest("[data-lb]");if(g)opener=g},true);
new MutationObserver(()=>{if(!$("#lb").classList.contains("open")&&opener){opener.focus();opener=null}}).observe($("#lb"),{attributes:true,attributeFilter:["class"]});
document.querySelector(".skip").onclick=e=>{e.preventDefault();$("#main").focus()};
})();

// ---- dropdown + journalism tabs
const dd=$(".dd"),db=$(".ddb"),closeDd=()=>{dd.classList.remove("open");db.setAttribute("aria-expanded","false")};
db.onclick=e=>{e.stopPropagation();const o=dd.classList.toggle("open");db.setAttribute("aria-expanded",o)};
document.addEventListener("click",e=>{if(!e.target.closest(".dd"))closeDd();else if(e.target.closest(".ddm a")){closeDd();document.activeElement.blur()}});
addEventListener("keydown",e=>{if(e.key=="Escape"&&dd.classList.contains("open")){closeDd();db.focus()}});
dd.addEventListener("focusout",e=>{if(e.relatedTarget&&!dd.contains(e.relatedTarget))closeDd()});addEventListener("hashchange",closeDd);
$("#tabs").addEventListener("click",e=>{const b=e.target.closest("[data-j]");if(b)location.hash="#journalism/"+b.dataset.j});
$("#tabs").addEventListener("keydown",e=>{const k={ArrowLeft:1,ArrowRight:-1}[e.key];if(!k)return;const bs=$$("[role=tab]",$("#tabs")),i=bs.indexOf(document.activeElement);if(i<0)return;e.preventDefault();const n=bs[(i+k+bs.length)%bs.length];n.focus();location.hash="#journalism/"+n.dataset.j});
route();
