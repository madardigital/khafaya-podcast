// Contextual links preserve the submitted prose; destinations are editorially selected.
(()=>{
window.hyperText=(text,a,used)=>{
const candidates=(a.links||[]).filter(([phrase])=>!used.has(phrase)).map(([phrase,dest])=>({phrase,url:typeof dest==='number'?a.sources?.[dest]?.url:dest})).filter(x=>x.url);
let cursor=0,out='';
while(cursor<text.length){let next=null;for(const x of candidates){if(used.has(x.phrase))continue;const at=text.indexOf(x.phrase,cursor);if(at>=0&&(!next||at<next.at))next={...x,at}}if(!next){out+=esc(text.slice(cursor));break}used.add(next.phrase);const external=next.url.startsWith('https://');out+=esc(text.slice(cursor,next.at))+`<a class="context-link" href="${esc(next.url)}"${external?' target="_blank" rel="noopener" title="فتح المرجع في نافذة جديدة"':''}>${esc(next.phrase)}</a>`;cursor=next.at+next.phrase.length;}return out;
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
const toc=headings.length>2?`<nav class="story-index" aria-label="محاور المادة"><h3>في هذا ${a.type==="reports"?"التقرير":"التحقيق"}</h3><div>${headings.map(h=>`<a href="#journalism/${a.id}/part-${h.i}">${esc(h.text)}</a>`).join('')}</div></nav>`:'';
const g=graphics[a.id];if(!g)return toc;
return `${toc}<section class="story-graphic" aria-label="${esc(g.title)}"><span class="graphic-kicker">التحقيق في مشهد</span><h3>${esc(g.title)}</h3><p>${esc(g.intro)}</p><div class="graphic-path">${g.items.map((x,i)=>`<details${i===0?' open':''}><summary><span class="path-number" aria-hidden="true">${i+1}</span><span><small>${esc(x[0])}</small><strong>${esc(x[1])}</strong></span></summary><div class="path-detail"><p>${esc(x[2])}</p><a href="#journalism/${a.id}/part-${x[3]}">اقرأ المحور في سياقه ←</a></div></details>`).join('')}</div><p class="graphic-caption">المصدر: محاور التحقيق وإفادات المشاركين فيه. افتح البطاقات لاستكشاف التفاصيل.</p></section>`;
};
})();

// Inserts follow the original paragraph indices so bookmarked headings stay valid.
function storyInsert(a,i){
 const ref=(n,label)=>{
  const {url}=a.sources[n];
  return `<a class="context-link" href="${esc(url)}"${url.startsWith('https:')?' target="_blank" rel="noopener"':''}>${esc(label)}</a>`;
 };
 const panel=(title,body)=>`<aside class="story-panel"><h4>${title}</h4>${body}</aside>`;
 const strip=items=>`<ol class="story-strip">${items.map(([k,v])=>`<li><strong>${k}</strong>${v}</li>`).join('')}</ol>`;
 const picture=(path,label,caption)=>`<figure class="story-photo"><img src="assets/${path}" alt="${esc(label)}" loading="lazy" decoding="async"><figcaption>${caption}</figcaption></figure>`;
 switch(a.id+':'+i){
 case 'report-radar:0':return picture('photos/harbi.jpeg','محمد الحربي','محمد الحربي · من النسخة الأصلية للتقرير');
 case 'report-radar:8':return panel('من الشغف إلى برج المراقبة',strip([['البداية','فضول تجاه الطيران منذ الصغر'],['نيوزيلندا','خمس سنوات من الابتعاث والتدريب'],['جدة','المراقبة الجوية في مطار الملك عبدالعزيز']])+'<small>من حديث محمد الحربي للهنوف الجهني ورانيا الرشيدي</small>');
 case 'report-mohammed-saleh:5':return picture('photos/news-red-crescent.webp','داخل سيارة إسعاف','صورة توضيحية لتجهيزات النقل الإسعافي');
 case 'news-engineering:4':return panel('كيف تختلف نتيجة التحقق؟',strip([['٦٠٣ غير صحيحة','بيانات تخالف سجلات الجهة المصدرة'],['٩٩٠ غير معتمدة','جهة أو برنامج لا يستوفي شروط الاعتراف']])+ref(0,'سبق عن هيئة المهندسين · يناير إلى أكتوبر ٢٠٢٦')+'<small>وفي مهنة أخرى، <a class="context-link" href="#journalism/news-lawyers">كيف تضبط هيئة المحامين الاستشارات العلنية؟</a></small>');
 case 'investigation-fires:13':return panel('الحرائق المنزلية في أرشيف الصحافة',strip([['٤٣٪','من الحرائق وقعت في المنازل'],['٨١٪','من ضحايا الحرائق المنزلية أطفال']])+ref(5,'الرياض نقلًا عن الدفاع المدني · ٨ مارس ٢٠١٩')+'<small>هذه النسب من خبر أرشيفي، ولا تصف الوضع الحالي أو وفيات عام ٢٠٢٤.</small>');
 case 'investigation-fires:18':return panel('من سجلات الإنقاذ',strip([['القريات · ٢٠١٧',ref(4,'طفل عالق في منزل بحي الرفاع')],['٢٠٢٢',ref(3,'أم تروي لحظات إنقاذ طفليها')],['الرياض · ٢٠٢٣',ref(2,'إنقاذ شخص من حريق منزلي')],['٢٠٢٤',ref(1,'زائرة تروي كيف ساعدها الدفاع المدني')]]));
 case 'investigation-fires:39':return picture('photos/makkah.webp','أحد رجال الدفاع المدني',ref(0,'صحيفة مكة · اللواء المطرفي يستعيد مواقف من حياة رجال الدفاع المدني، ٢٠٢٠'));
 case 'investigation-fires:42':return panel('من يتأثر بعد انتهاء المهمة؟',strip([['رجال الإطفاء',ref(7,'إجهاد الصدمة الثانوية والأداء المهني في السعودية · ٢٠٢٦')],['فرق الإسعاف',ref(8,'الصدمة النفسية بالطائف · ٢٠٢٤')+'، '+ref(10,'اضطراب ما بعد الصدمة بالرياض · ٢٠٢٣')+'، '+ref(21,'الاحتراق النفسي بالرياض · ٢٠١٩')],['رجال الأمن',ref(11,'الأحداث الأمنية وأثرها النفسي · ٢٠١٦')]])+ref(9,'للتوسع في التدخلات العلاجية للمستجيبين الأوائل · ٢٠٢٦'));
 case 'investigation-fires:54':return panel('أدوات السلامة في المنزل',strip([['الإنذار المبكر','كاشف الدخان وكاشف تسرّب الغاز'],['الحد من انتشار الحريق','طفاية الحريق وبطانية الحريق']])+ref(17,'الدفاع المدني عبر واس · أكتوبر ٢٠٢٥'));
 case 'investigation-rehab:34':return picture('photos/waiting.webp','مقاعد انتظار في منشأة صحية','صورة توضيحية لقاعة انتظار · Unsplash');
 case 'investigation-rehab:44':return panel('كيف دُرست صعوبات المتابعة؟',strip([['٤٣٤ استجابة',ref(5,'استبيان لممارسي العلاج الطبيعي في السعودية · ٢٠٢٥')],['٤٠ مقابلة',ref(3,'دراسة نوعية عن العلاج المنزلي المدعوم · ٢٠٢٤')]])+'<small>تصف الأعداد طريقة جمع المعلومات في دراستين مستقلتين.</small>');
 case 'investigation-rehab:74':return panel('العلاج الطبيعي في السعودية',strip([['المركز',ref(8,'اشتراطات مراكز العلاج الطبيعي')],['الممارس',ref(10,'الدليل الإجرائي لتوطين المهن')],['البحث',ref(9,'مشاركة سعودية في مؤتمر عالمي · ٢٠٠٨')]]));
 default:return '';
 }
}
