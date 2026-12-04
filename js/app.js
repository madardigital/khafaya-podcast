
const LOGO="assets/logo.webp";
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];











$$("img[data-logo]").forEach(i=>i.src=LOGO);
$("#lk").innerHTML=navHTML();

const epCard=e=>false?`<article class="card ep soon rv"><div class="top"><span class="no">0${e.n}</span><span class="ic">${svg(e.i)}</span></div><span class="pill">قريبًا</span><h3>الضيف: لم يُحدد بعد</h3><span class="tag">التخصص: لم يُحدد بعد</span></article>`:
`<article class="card ep" style="--a:${e.c}"><div class="top"><span class="no">0${e.n}</span><span class="ic">${svg(e.i)}</span></div><h3>${esc(e.g)}</h3><span class="tag">${esc(e.f)}</span><p>${esc(e.d)}</p><a class="btn o" href="#episodes/${e.n}">تفاصيل الحلقة</a></article>`;
$("#feat").innerHTML=EP.slice(0,3).map(epCard).join("");
let cat="news";
$("#steps").innerHTML=STEPS.map((s,i)=>`<div class="step rv"><b>${i+1}</b><div>${s}</div></div>`).join("");
const gi=GAL.filter(g=>g.src);$("#gal").innerHTML=gi.length?gi.map((g,i)=>`<figure><img src="${esc(g.src)}" alt="${esc(g.cap||g.t)}" tabindex="0" data-lb="${i}"><figcaption>${esc(g.cap||g.t)}</figcaption></figure>`).join(""):`<p class="empty">ستُضاف صور الكواليس لاحقًا.</p>`;
$("#sw").innerHTML=COL.slice(0,4).map(c=>`<div class="sw rv"><i style="background:${c[1]}"></i><div><b>${c[0]}</b><code>${c[1]}</code></div></div>`).join("");
$("#wv").innerHTML=Array.from({length:34},(_,i)=>`<i style="--h:${10+Math.round(Math.abs(Math.sin(i*.8))*34)}px;--d:${(i%9)*.13}s"></i>`).join("");
$("#tm").innerHTML=TEAM.map((n,i)=>`<div class="card mem rv"><div class="av">${esc(n[0])}</div><b>${esc(n)}</b></div>`).join("");
// cards
let ci=0;const fl=$("#flip"),cq=$("#cq");
function showC(){fl.classList.remove("f");cq.textContent=Q[ci];$("#cn").textContent=`${ci+1} / ${Q.length}`}
const togg=()=>fl.classList.toggle("f");fl.onclick=togg;$("#cf").onclick=togg;
$("#nx").onclick=()=>{ci=(ci+1)%Q.length;showC()};$("#pv").onclick=()=>{ci=(ci-1+Q.length)%Q.length;showC()};showC();
let mi=0;const mf=$("#mini");$("#mq").textContent=Q[0];mf.onclick=$("#mflip").onclick=()=>{if(mf.classList.contains("f")){mf.classList.remove("f");mi=(mi+1)%Q.length;setTimeout(()=>$("#mq").textContent=Q[mi],400)}else mf.classList.add("f")};
addEventListener("keydown",e=>{if($("#lb").classList.contains("open")&&e.key=="Escape")return closeLb();if(!location.hash.startsWith("#identity")||/INPUT|TEXTAREA/.test(document.activeElement.tagName))return;
if(e.key=="ArrowLeft"){$("#nx").click()}else if(e.key=="ArrowRight"){$("#pv").click()}else if(e.key==" "&&document.activeElement.tagName!="BUTTON"){e.preventDefault();togg()}});
// swipe
let sx=null;fl.addEventListener("touchstart",e=>sx=e.touches[0].clientX,{passive:true});fl.addEventListener("touchend",e=>{if(sx==null)return;const d=e.changedTouches[0].clientX-sx;sx=null;if(Math.abs(d)>60){d<0?$("#nx").click():$("#pv").click()}});
// lightbox
const lb=$("#lb");function closeLb(){lb.classList.remove("open")}
$("#gal").addEventListener("click",e=>{const i=e.target.closest("[data-lb]");if(i){$("img",lb).src=i.src;$("img",lb).alt=i.alt;lb.classList.add("open");$("button",lb).focus()}});
$("#gal").addEventListener("keydown",e=>{if(e.key=="Enter")e.target.click()});
lb.onclick=e=>{if(e.target!=$("img",lb))closeLb()};
// events
document.addEventListener("click",e=>{const g=e.target.closest("[data-go]");if(g)location.hash=g.dataset.go;});
$("#bg").onclick=()=>{const o=$("#lk").classList.toggle("open");$("#bg").setAttribute("aria-expanded",o)};
// router
let activeArticleId = null;
function route(){document.documentElement.removeAttribute('data-r');const [r0,p]=(location.hash.slice(1)||"home").split("/");const r=ROUTES.some(x=>x[0]==r0)?r0:"home";
$$("section[data-r]").forEach(s=>s.classList.toggle("on",s.dataset.r==r));$$("[data-l]").forEach(a=>{a.classList.toggle("on",a.dataset.l==r);a.toggleAttribute("aria-current",a.dataset.l==r)});
$("#lk").classList.remove("open");$("#bg").setAttribute("aria-expanded","false");
if(r=="episodes"){studio(p);$("#epdet").hidden=false}
if(r=="journalism"){const isC=JT.some(t=>t[0]==p);if(isC)cat=p;const ok=p&&!isC&&jRead(p);$("#jread").hidden=!ok;$("#jlist").hidden=ok;if(!ok)drawJ()}
const readerId = r === "journalism" && !$("#jread").hidden ? p : null;
const openedArticle = readerId && readerId !== activeArticleId;
activeArticleId = readerId;
const stay=(r=="episodes"||r=="journalism")&&window.__r==r;
if(!stay||openedArticle)scrollTo({top:0,behavior:"instant"});
if(window.__r&&(!stay||openedArticle)){const h=openedArticle?$("#jread .rh h2"):$("section.on h1,section.on h2");if(h){h.tabIndex=-1;h.focus({preventScroll:true})}}window.__r=r;if(r!="episodes")document.title=(ROUTES.find(x=>x[0]==r)[1])+" | بودكاست خفايا";watch()}
let io;function watch(){io&&io.disconnect();io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add("v");io.unobserve(x.target)}}),{threshold:.12});$$("section.on .rv").forEach(n=>io.observe(n))}
addEventListener("hashchange",route);addEventListener("scroll",()=>$("#up").classList.toggle("s",scrollY>500),{passive:true});$("#up").onclick=()=>scrollTo({top:0,behavior:"smooth"});
