(()=>{
function read(key){try{return localStorage.getItem('khafaya-response:'+key)||''}catch{return ''}}
window.mountReflection=function(host,key,question){if(!host)return;
host.innerHTML=`<section class="reader-response" aria-label="مساحة القارئ"><div class="kick">تجربتك تستحق أن تُروى</div><h3>ما رأيك؟</h3><p class="response-question">${esc(question)}</p><form><label>إجابتك أو تجربتك<textarea rows="5" maxlength="2000" placeholder="اكتب ما أضافته لك هذه الفكرة أو شارك موقفًا من تجربتك…" required></textarea></label><small class="privacy-note">تُحفظ إجابتك على هذا الجهاز فقط. يمكنك مشاركتها مع الآخرين عبر زر المشاركة.</small><div class="response-actions"><button class="btn" type="submit">حفظ إجابتي</button><button class="btn o share-response" type="button">مشاركة إجابتي</button><button class="text-button clear-response" type="button">مسح الإجابة</button></div><p class="response-status" role="status" aria-live="polite"></p></form></section>`;
const input=host.querySelector('textarea'),status=host.querySelector('[role=status]');input.value=read(key);
host.querySelector('form').onsubmit=e=>{e.preventDefault();if(!input.value.trim()){input.setCustomValidity('اكتب إجابتك أولًا');input.reportValidity();return}try{localStorage.setItem('khafaya-response:'+key,input.value.trim());status.textContent='حُفظت إجابتك على هذا الجهاز.'}catch{status.textContent='تعذّر الحفظ في هذا المتصفح. يمكنك نسخ الإجابة أو مشاركتها.'}};
input.oninput=()=>input.setCustomValidity('');
host.querySelector('.clear-response').onclick=()=>{try{localStorage.removeItem('khafaya-response:'+key)}catch{}input.value='';status.textContent='مُسحت الإجابة من هذا الجهاز.'};
host.querySelector('.share-response').onclick=async()=>{if(!input.value.trim()){status.textContent='اكتب إجابتك قبل مشاركتها.';input.focus();return}const text=question+'\n\n'+input.value.trim();try{if(navigator.share)await navigator.share({title:'مشاركتي في خفايا',text,url:location.href});else {await navigator.clipboard.writeText(text+'\n'+location.href);status.textContent='نُسخت إجابتك ورابط الصفحة، ويمكنك مشاركتهما.'}}catch(e){if(e.name!=='AbortError')status.textContent='يمكنك تحديد نص الإجابة ونسخه لمشاركته.'}};
};
if(window.refreshAudience)refreshAudience();
})();
