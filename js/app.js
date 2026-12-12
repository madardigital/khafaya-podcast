const LOGO="assets/logo.webp";
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
$$("img[data-logo]").forEach(i=>i.src=LOGO);
$("#lk").innerHTML=navHTML();
const epCard=e=>`<article class="card ep" style="--a:${e.c}"><a class="episode-art" href="#episodes/${e.n}"><img width="1600" height="900" loading="lazy" src="${esc(e.poster)}" alt="${esc(e.g)}"><h3>${esc(e.title)}</h3></a><b>${esc(e.g)}</b><span class="tag">${esc(e.f)}</span><p>${esc(e.d)}</p><a class="btn o" href="#episodes/${e.n}">تفاصيل الحلقة</a></article>`;
$("#feat").innerHTML=EP.map(epCard).join("");
$("#tm").innerHTML=TEAM.map(n=>`<div class="card mem rv"><div class="av">${esc(n[0])}</div><b>${esc(n)}</b></div>`).join("");
let cat="news",activeArticleId=null;
document.addEventListener("click",e=>{const g=e.target.closest("[data-go]");if(g)location.hash=g.dataset.go;});
$("#bg").onclick=()=>{const open=$("#lk").classList.toggle("open");$("#bg").setAttribute("aria-expanded",String(open))};
addEventListener("keydown",e=>{if(e.key==="Escape"){$("#lk").classList.remove("open");$("#bg").setAttribute("aria-expanded","false")}});
let io;function watch(){io&&io.disconnect();io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add("v");io.unobserve(x.target)}}),{threshold:.08});$$("section.on .rv").forEach(n=>io.observe(n))}
function route(){document.documentElement.removeAttribute('data-r');const [r0,p,part]=(location.hash.slice(1)||"home").split("/");const r=ROUTES.some(x=>x[0]===r0)?r0:"home";
$$("section[data-r]").forEach(s=>s.classList.toggle("on",s.dataset.r===r));
$("#lk").classList.remove("open");$("#bg").setAttribute("aria-expanded","false");
if(r!=="episodes")$("#epdet video")?.pause();
if(r==="episodes"){studio(p);if(part==="dictionary") requestAnimationFrame(()=>$("#epdet .resource-card")?.focus());$("#epdet").hidden=false}
if(r==="journalism"){const isC=JT.some(t=>t[0]===p);if(isC)cat=p;const ok=p&&!isC&&(p===activeArticleId||jRead(p));$("#jread").hidden=!ok;$("#jlist").hidden=!!ok;if(!ok)drawJ();else cat=ARTICLES.find(a=>a.id===p).type}
const path=r==="journalism"?`journalism/${cat}`:r;
$$("[data-path]").forEach(a=>{const on=a.dataset.path===path;a.classList.toggle("on",on);if(on)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current")});
const readerId=r==="journalism"&&!$("#jread").hidden?p:null,opened=readerId&&readerId!==activeArticleId;activeArticleId=readerId;
const stay=(r==="episodes"||r==="journalism")&&window.__r===r;if(!stay||opened||(r==="journalism"&&!readerId))scrollTo({top:0,behavior:"instant"});
if(window.__r&&(!stay||opened)){const h=opened?$("#jread .rh h2"):$("section.on h1,section.on h2");if(h){h.tabIndex=-1;h.focus({preventScroll:true})}}
if(readerId&&part){requestAnimationFrame(()=>{const target=document.getElementById(part);if(target){target.scrollIntoView({behavior:"instant",block:"start"});target.focus({preventScroll:true})}})}
window.__r=r;if(r!=="episodes")document.title=(r==="journalism"?(JT.find(t=>t[0]===cat)||[])[1]:ROUTES.find(x=>x[0]===r)[1])+" | خفايا";watch();
if(readerId)document.title=$("#jread .rh h2").textContent+" | خفايا";
if(r!=="home")$("#introVideo").pause();
}
$("#tabs").addEventListener("click",e=>{const b=e.target.closest("[data-j]");if(b)location.hash="#journalism/"+b.dataset.j});
$("#tabs").addEventListener("keydown",e=>{const k={ArrowLeft:1,ArrowRight:-1}[e.key];if(!k)return;const bs=$$("[role=tab]",$("#tabs")),i=bs.indexOf(document.activeElement);if(i<0)return;e.preventDefault();const n=bs[(i+k+bs.length)%bs.length];n.focus();location.hash="#journalism/"+n.dataset.j});
addEventListener("hashchange",route);addEventListener("scroll",()=>$("#up").classList.toggle("s",scrollY>500),{passive:true});$("#up").onclick=()=>scrollTo({top:0,behavior:"smooth"});
document.querySelector(".skip").onclick=e=>{e.preventDefault();$("#main").focus()};
