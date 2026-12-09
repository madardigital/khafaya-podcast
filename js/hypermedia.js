// Contextual links preserve the submitted prose; destinations are editorially selected.
(()=>{
const links={
'news-khafaya':[['بودكاست "خفايا"','#episodes']],
'news-lawyers':[['صحيفة الوطن',0]],
'news-red-crescent':[['اتفاقية',0]],
'news-engineering':[['نتائج أعمال التحقق',0]],
'news-special-education-training':[['وزارة التعليم',0]],
'news-civil-defense-volunteer':[['بيوم التطوع السعودي والعالمي',0]],
'news-ajeer-tourism':[['أعلنت وزارة السياحة السعودية',0]],
'report-mohammed-saleh':[['برنامج "كفو"',0],['صحيفة "عاجل"',1],['صحيفة "البلاد"',2],['صحيفة "صدى"',3]],
'investigation-rehab':[['منظمة الصحة العالمية',0],['de Amorim',1],['Gilanyi',2],['Withers',3],['Clemens Ley وPeter Putz',4],['جامعة الملك سعود',5]],
'article-deaf-child-trust':[['لغة الإشارة','#episodes/4']],
'article-shared-safety':[['ثقافة الوقاية','#journalism/investigation-fires/part-43']],
'article-seasonal-income-experience':[['الوظائف الموسمية','#journalism/news-ajeer-tourism']],
'report-seasonal':[['فرص عمل مؤقتة','#journalism/news-ajeer-tourism']]
};
window.hyperText=(text,a)=>{
const candidates=(links[a.id]||[]).map(([phrase,dest])=>({phrase,url:typeof dest==='number'?a.sources?.[dest]?.url:dest})).filter(x=>x.url);
let cursor=0,out='';
while(cursor<text.length){let next=null;for(const x of candidates){const at=text.indexOf(x.phrase,cursor);if(at>=0&&(!next||at<next.at))next={...x,at}}if(!next){out+=esc(text.slice(cursor));break}const external=next.url.startsWith('https://');out+=esc(text.slice(cursor,next.at))+`<a class="context-link" href="${esc(next.url)}"${external?' target="_blank" rel="noopener" title="فتح المرجع في نافذة جديدة"':''}>${esc(next.phrase)}</a>`;cursor=next.at+next.phrase.length;}return out;
};
const graphics={
'investigation-fires':{
 title:'الحريق لا ينتهي بانطفاء النيران',intro:'تتبّع جوانب القصة: من الخطر داخل المنزل إلى آثاره على الأسر وفرق الإنقاذ.',
 items:[['قبل الحريق','أخطاء يومية','يرصد التحقيق التوصيلات غير الآمنة، والأحمال الكهربائية، وترك مصادر الاشتعال دون مراقبة.',8],['أثناء الإنقاذ','مسؤولية تحت الضغط','توضح إفادات رجال الإطفاء تحديات الدخان، وضيق الوقت، والوصول إلى المحتجزين.',14],['بعد الحادث','أثر يتجاوز الجدران','تتناول الشهادات احتياجات الأسر والناجين، والدعم النفسي والاجتماعي بعد التدخل العاجل.',25],['على المدى الأبعد','الوقاية والدعم','يناقش التحقيق الوعي بوسائل السلامة، وجهود الدفاع المدني، وضغوط مهنة الإنقاذ.',43]]},
'investigation-rehab':{
 title:'ما الذي يعترض رحلة التعافي؟',intro:'عوامل متداخلة يرصدها التحقيق؛ افتح كل محور ثم انتقل إلى قصته وأدلته.',
 items:[['داخل المنزل','استمرار التمارين','قد تتعارض التمارين المنزلية مع العمل والمسؤوليات اليومية، وتبرز الحاجة إلى شرح ومتابعة يناسبان ظروف المريض.',5],['مع الحركة','الألم والخوف','يعرض التحقيق تجارب مرضى مع الألم والخوف من الحركة، وأثر ذلك في استمرار التأهيل.',14],['في الطريق للعلاج','الوصول والمتابعة','المسافة والتكلفة والمواعيد ووسائل المتابعة عوامل يناقشها التحقيق إلى جانب تجارب العلاج المنزلي المدعوم.',34],['خارج العيادة','الحياة والتوقعات','تدخل توقعات التحسن والنوم وضغط العمل والدعم الأسري في صورة التعافي كما ترويها التجارب المنشورة.',47]]}
};
window.hyperOverview=a=>{
const headings=(a.body||[]).map((b,i)=>b.h?{text:b.h,i}:null).filter(Boolean);
const toc=headings.length>2?`<nav class="story-index" aria-label="محاور التحقيق"><h3>في هذا التحقيق</h3><div>${headings.map(h=>`<a href="#journalism/${a.id}/part-${h.i}">${esc(h.text)}</a>`).join('')}</div></nav>`:'';
const g=graphics[a.id];if(!g)return toc;
return `${toc}<section class="story-graphic" aria-label="${esc(g.title)}"><span class="graphic-kicker">التحقيق في مشهد</span><h3>${esc(g.title)}</h3><p>${esc(g.intro)}</p><div class="graphic-path">${g.items.map((x,i)=>`<details${i===0?' open':''}><summary><span class="path-number" aria-hidden="true">${i+1}</span><span><small>${esc(x[0])}</small><strong>${esc(x[1])}</strong></span></summary><div class="path-detail"><p>${esc(x[2])}</p><a href="#journalism/${a.id}/part-${x[3]}">اقرأ المحور في سياقه ←</a></div></details>`).join('')}</div><p class="graphic-caption">المصدر: محاور التحقيق وإفادات المشاركين فيه. افتح البطاقات لاستكشاف التفاصيل.</p></section>`;
};
})();
