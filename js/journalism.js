// ---- Journalism: four editorial templates + reader pages
(()=>{const meta=a=>[a.author,a.date,a.source].filter(Boolean).map(esc).join("، "),mins=a=>Math.max(1,Math.round(JSON.stringify(a.body||(a.body||[]).find(x=>typeof x==="string")||""||"").split(/\s+/).length/180)),
im=(a,c)=>a.img?`<img class="${c}" src="${esc(a.img)}" alt="${esc(a.alt||"")}" loading="lazy">`:"",lk=a=>`<a href="#journalism/${esc(a.id)}">${esc(a.title)}</a>`,nm=a=>a.img?"":" noimg";
const T={
news:L=>{const[l,...r]=L;return`<article class="n-lead${nm(l)}">${im(l,"n-img")}<div><h3>${lk(l)}</h3><p>${esc(l.summary)}</p><span class="st">${meta(l)}</span></div></article>`+(r.length?`<div class="n-list">${r.map(a=>`<article class="n-row${nm(a)}">${im(a,"n-th")}<div><h3>${lk(a)}</h3><span class="st">${meta(a)}</span></div></article>`).join("")}</div>`:"")},
reports:L=>L.map(a=>`<article class="r-card${nm(a)}">${im(a,"r-img")}<div><span class="st">${meta(a)}</span><h3>${lk(a)}</h3><p>${esc((a.body||[]).find(x=>typeof x==="string")||"")}</p><a class="more" href="#journalism/${esc(a.id)}">اقرأ التقرير</a></div></article>`).join(""),
articles:L=>`<div class="a-list">${L.map(a=>`<article class="a-row">${im(a,"a-img")}<div><span class="a-by">${esc(a.author||"")}</span><h3>${lk(a)}</h3><p>${esc((a.body||[]).find(x=>typeof x==="string")||"")}</p><span class="st">${[a.date,""].filter(Boolean).map(esc).join("، ")}</span></div></article>`).join("")}</div>`,
investigations:L=>L.map(a=>`<article class="i-card${nm(a)}">${im(a,"i-img")}<div><span class="st">${meta(a)}</span><h3>${lk(a)}</h3><p>${esc((a.body||[]).find(x=>typeof x==="string")||"")}</p></div></article>`).join("")};
window.drawJ=function(){const f=document.activeElement&&document.activeElement.dataset&&document.activeElement.dataset.j,L=ARTICLES.filter(a=>a.type==cat);
const tb=$("#tabs");tb.setAttribute("role","tablist");tb.setAttribute("aria-label","الفنون الصحفية");
tb.innerHTML=JT.map(t=>`<button role="tab" id="jt-${t[0]}" aria-controls="posts" aria-selected="${t[0]==cat}" tabindex="${t[0]==cat?0:-1}" data-j="${t[0]}">${t[1]}</button>`).join("");
const p=$("#posts");p.className="jp jp-"+cat;p.setAttribute("role","tabpanel");p.setAttribute("aria-labelledby","jt-"+cat);
p.innerHTML=L.length?T[cat](L):`<p class="empty">المواد قيد الإعداد، وستُنشر هنا بعد اعتمادها.</p>`;if(f)$("#jt-"+cat).focus()};
const blk=b=>typeof b=="string"?`<p>${esc(b)}</p>`:b.bullet?`<p class="source-bullet">• ${esc(b.bullet)}</p>`:b.h?`<h3>${esc(b.h)}</h3>`:b.img?`<figure class="reader-inline-image"><img src="${esc(b.img)}" alt="${esc(b.alt||"")}" loading="lazy"></figure>`:b.quote?`<blockquote>${esc(b.quote)}${b.by?`<cite>${esc(b.by)}</cite>`:""}</blockquote>`:"";
const relatedIds = {
  "news-khafaya": ["article-khafaya","report-radar","investigation-rehab"],
  "news-lawyers": ["news-engineering","article-khafaya","report-seasonal"],
  "news-red-crescent": ["investigation-fires","investigation-rehab","article-khafaya"],
  "news-engineering": ["news-lawyers","report-radar","article-khafaya"],
  "report-seasonal": ["article-khafaya","report-radar","news-khafaya"],
  "report-radar": ["article-khafaya","news-engineering","report-seasonal"],
  "article-khafaya": ["report-radar","investigation-rehab","news-khafaya"],
  "investigation-fires": ["news-red-crescent","investigation-rehab","report-radar"],
  "investigation-rehab": ["article-khafaya","news-red-crescent","investigation-fires"],
};
const relatedLabels = {news:"خبر", reports:"تقرير", articles:"مقال", investigations:"تحقيق"};
function relatedArticles(id) {
  const matches = (relatedIds[id] || []).map(relatedId =>
    ARTICLES.find(article => article.id === relatedId)
  ).filter(Boolean);
  if (!matches.length) return "";
  return `<section class="reader-related" aria-labelledby="reader-related-heading">
    <h3 id="reader-related-heading">اقرأ أيضًا</h3>
    <div class="reader-related-grid">${matches.map(article => `<a class="related-story" href="#journalism/${esc(article.id)}">
      ${im(article,"related-thumb")}<div><span class="related-type">${relatedLabels[article.type]}</span>
      <h4>${esc(article.title)}</h4></div></a>`).join("")}</div>
  </section>`;
}
window.jRead=function(id){const a=ARTICLES.find(z=>z.id==id);if(!a)return false;const lb=JT.find(t=>t[0]==a.type)[1];
const src=a.url?`<a href="${esc(a.url)}" target="_blank" rel="noopener" style="text-decoration:underline">${esc(a.source||"المصدر الأصلي")}</a>`:esc(a.source||"");
const m=[a.author&&esc(a.author),a.date&&esc(a.date),src&&"المصدر: "+src,""].filter(Boolean).join("، ");
const ss=a.sources&&a.sources.length?`<aside class="srcs"><h3>المصادر</h3><ul>${a.sources.map(s=>`<li>${s.url?`<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.t)}</a>`:esc(s.t)}</li>`).join("")}</ul></aside>`:"";
$("#jread").innerHTML=`<article class="reader rd-${a.type}"><button class="back" data-go="#journalism/${a.type}">العودة إلى ${lb}</button><header class="rh"><span class="pill">${lb}</span><h2 style="margin-top:10px">${esc(a.title)}</h2>${a.deck?`<p class="reader-deck">${esc(a.deck)}</p>`:""}${a.img?`<figure class="cover"><img src="${esc(a.img)}" alt="${esc(a.alt||"")}"></figure>`:""}<div class="meta">${m}</div></header>${(a.body||[]).map(blk).join("")}${ss}${relatedArticles(id)}</article>`;return true};
})();
