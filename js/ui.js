(()=>{
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const rb=document.createElement('div');rb.className='rbar';document.body.appendChild(rb);
const sc=()=>{const m=document.documentElement.scrollHeight-innerHeight;rb.style.width=location.hash.startsWith('#journalism/')&&m>0?(scrollY/m*100)+'%':'0'};
addEventListener('scroll',sc,{passive:true});addEventListener('hashchange',sc);
let ci=0;const fl=$('#flip');
function show(){fl.classList.remove('f');$('#cq').textContent=Q[ci];$('#cn').textContent=`${ci+1} من ${Q.length}`;$('#cf').textContent='اكشف السؤال';$('#sn').textContent='سؤال لك، من وحي خفايا المهن';if(window.mountReflection)mountReflection($('#audience-response'),'audience-'+ci,Q[ci]);}
function flip(){const on=fl.classList.toggle('f');$('#cf').textContent=on?'اقلب الكرت':'اكشف السؤال';fl.setAttribute('aria-label',on?Q[ci]:'اكشف سؤالًا للجمهور')}
fl.onclick=$('#cf').onclick=flip;
$('#nx').onclick=()=>{ci=(ci+1)%Q.length;show()};$('#pv').onclick=()=>{ci=(ci-1+Q.length)%Q.length;show()};$('#sh').onclick=()=>{ci=(ci+1+Math.floor(Math.random()*(Q.length-1)))%Q.length;show()};
let sx=null;fl.addEventListener('touchstart',e=>sx=e.touches[0].clientX,{passive:true});fl.addEventListener('touchend',e=>{if(sx===null)return;const d=e.changedTouches[0].clientX-sx;sx=null;if(Math.abs(d)>60)$(d<0?'#nx':'#pv').click()});
addEventListener('keydown',e=>{if(!location.hash.startsWith('#participate')||/INPUT|TEXTAREA/.test(document.activeElement.tagName))return;if(e.key==='ArrowLeft')$('#nx').click();if(e.key==='ArrowRight')$('#pv').click()});
let mi=0;$('#mq').textContent=Q[0];$('#mini').onclick=$('#mflip').onclick=()=>{const m=$('#mini');if(m.classList.contains('f')){m.classList.remove('f');mi=(mi+1)%Q.length;setTimeout(()=>$('#mq').textContent=Q[mi],RM?0:350)}else m.classList.add('f')};
window.refreshAudience=show;show();
})();
