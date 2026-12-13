
const form=document.getElementById('enrollForm');
const panels=[...document.querySelectorAll('.wizard-panel')];
const steps=[...document.querySelectorAll('.step')];
const progressFill=document.getElementById('progressFill'),progressLabel=document.getElementById('progressLabel'),progressPercent=document.getElementById('progressPercent');
const prevBtn=document.getElementById('prevBtn'),nextBtn=document.getElementById('nextBtn'),submitBtn=document.getElementById('submitBtn');
const priceValue=document.getElementById('priceValue'),oldPrice=document.getElementById('oldPrice'),priceHint=document.getElementById('priceHint'),discountNote=document.getElementById('discountNote');
let current=0,discount=0,appliedCode='',questionIndex=0;
const courses={beginner:{name:'المستوى المبتدئ',months:3,price:400000},intermediate:{name:'المستوى المتوسط',months:3,price:400000},advanced:{name:'المستوى المتقدم',months:3,price:400000},full:{name:'المسار الكامل — الدورات الثلاث',months:9,price:1200000}};
const money=n=>new Intl.NumberFormat('ar-SD').format(n)+' جنيه سوداني';
const discountCodes={"5010":10,"5020":20,"5030":30,"5050":50};
document.getElementById('applyDiscount').addEventListener('click',()=>{const code=document.getElementById('discountCode').value.trim();if(!/^\d+$/.test(code)){discount=0;appliedCode='';discountNote.textContent='أدخل كوداً رقمياً صحيحاً.';updatePrice();return}if(Object.prototype.hasOwnProperty.call(discountCodes,code)){discount=discountCodes[code];appliedCode=code;discountNote.textContent=`تم تفعيل الكود بنجاح — خصم ${discount}%.`}else{discount=0;appliedCode='';discountNote.textContent='الكود غير صحيح أو غير مفعّل. تحقق منه مع إدارة المركز.'}updatePrice()});
function selectedCourse(){return courses[form.querySelector('[name="course"]:checked')?.value]||null}
function selectedSpecialization(){return form.querySelector('[name="specialization"]:checked')?.value||''}
function syncSpecialization(){const isFull=form.querySelector('[name="course"]:checked')?.value==='full';const panel=document.getElementById('specializationPanel');if(panel)panel.hidden=!isFull;if(!isFull)form.querySelectorAll('[name="specialization"]').forEach(r=>r.checked=false)}

function updatePrice(){const c=selectedCourse();if(!c){priceValue.textContent='اختر البرنامج';oldPrice.textContent='';return}const total=Math.round(c.price*(1-discount/100));priceValue.textContent=money(total);oldPrice.textContent=discount?money(c.price):'';priceHint.textContent=`مدة البرنامج ${c.months} أشهر • الخصم ${discount}% • ${c.months===9?'يشمل الدورات الثلاث؛ سعر الباقة النهائي يعتمده المركز.':'الدفع حسب الوسيلة المختارة'}`}
form.querySelectorAll('[name="course"]').forEach(r=>r.addEventListener('change',()=>{syncSpecialization();updatePrice();}));
// Class-based selected states keep card highlighting functional in browsers without CSS :has().
function syncSelectedStates(){document.querySelectorAll('input[type=radio],input[type=checkbox]').forEach(input=>{const label=input.closest('label');if(label)label.classList.toggle('is-selected',input.checked);});}
document.addEventListener('change',event=>{if(event.target.matches?.('input[type=radio],input[type=checkbox]'))syncSelectedStates();});
syncSelectedStates();

const questions=[
 {field:'arabicName',label:'ما اسمك الكامل باللغة العربية؟',placeholder:'اكتب الاسم الكامل',type:'text'},
 {field:'englishName',label:'اكتب اسمك الكامل باللغة الإنجليزية للشهادة.',placeholder:'Full name',type:'text',dir:'ltr'},
 {field:'email',label:'ما بريدك الإلكتروني؟',placeholder:'name@example.com',type:'email',dir:'ltr'},
 {field:'phone',label:'ما رقم الهاتف أو واتساب؟',placeholder:'+249...',type:'tel',dir:'ltr'},
 {field:'age',label:'كم عمرك؟',placeholder:'العمر بالأرقام',type:'number'},
 {field:'city',label:'في أي مدينة أو منطقة تسكن؟',placeholder:'مثال: أم درمان',type:'text'},
 {field:'education',label:'ما مؤهلك الدراسي؟',type:'select',options:['أساس','ثانوي','دبلوم','بكالوريوس','ماجستير','دكتوراه','أخرى']},
 {field:'major',label:'ما تخصصك الدراسي؟ إذا لا يوجد اكتب: لا يوجد',placeholder:'التخصص أو لا يوجد',type:'text'},
 {field:'experience',label:'كيف تصف خبرتك في التقنية والأمن السيبراني؟',type:'select',options:['لا توجد خبرة — أبدأ من الصفر','معرفة بسيطة بالحاسوب','خبرة في البرمجة أو الشبكات','خبرة في الأمن السيبراني','خبرة عملية وأبحث عن تطوير مهاراتي']},
 {field:'goal',label:'ما هدفك من التدريب؟',placeholder:'اكتب هدفك باختصار',type:'textarea'},
 {field:'mode',label:'تفضّل التدريب حضورياً أم أونلاين؟',type:'select',options:['حضوري','أونلاين']},
 {field:'time',label:'ما الفترة الزمنية المناسبة لك؟',type:'select',options:['08:00 صباحاً – 10:00 صباحاً','10:00 صباحاً – 12:00 ظهراً','12:00 ظهراً – 02:00 مساءً','02:00 مساءً – 04:00 مساءً','04:00 مساءً – 06:00 مساءً','06:00 مساءً – 08:00 مساءً','08:00 مساءً – 10:00 مساءً','مرن — أفضّل التنسيق معي']},
 {field:'sessionLength',label:'كم ساعة تفضّل أن تكون المحاضرة؟',type:'select',options:['ساعة واحدة','ساعة ونصف','ساعتان','3 ساعات','مرن حسب الجدول']},
 {field:'days',label:'اختر أيام الدراسة المناسبة لك (يمكن أكثر من يوم).',type:'multiselect',options:['السبت','الأحد','الإثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','كل الأيام'],multi:true},
 {field:'scheduleNotes',label:'هل لديك ملاحظات أو ظروف خاصة بالجدول؟',placeholder:'اكتب ملاحظاتك أو اكتب: لا يوجد',type:'text'}
];
const terminalLog=document.getElementById('terminalLog'),questionLabel=document.getElementById('questionLabel'),answerControl=document.getElementById('answerControl'),answerNext=document.getElementById('answerNext'),answerBack=document.getElementById('answerBack'),terminalCounter=document.getElementById('terminalCounter');
function fieldValue(name){const el=form.elements[name];if(!el)return '';if(el.type==='radio')return form.querySelector(`[name="${name}"]:checked`)?.value||'';return el.value||''}
function putAnswer(q,value){if(q.field==='days'){form.querySelectorAll('[name="days"]').forEach(c=>c.checked=false);let chosen=value==='كل الأيام'?['السبت','الأحد','الإثنين','الثلاثاء','الأربعاء','الخميس','الجمعة']:String(value).split(/[،,]/).map(x=>x.trim());form.querySelectorAll('[name="days"]').forEach(c=>c.checked=chosen.includes(c.value));return}if(q.field==='mode'){form.querySelectorAll('[name="mode"]').forEach(r=>r.checked=r.value===value);return}const el=form.elements[q.field];if(el)el.value=value}
function currentAnswer(){const q=questions[questionIndex];if(q.field==='days')return [...form.querySelectorAll('[name="days"]:checked')].map(x=>x.value).join('، ');return fieldValue(q.field)}
function renderQuestion(){const q=questions[questionIndex];questionLabel.textContent=q.label;answerControl.innerHTML='';let el;if(q.field==='days'){el=document.createElement('div');el.id='terminalAnswer';el.className='terminal-days-grid';el.innerHTML=q.options.filter(o=>o!=='كل الأيام').map(o=>`<label><input type="checkbox" value="${escapeHtml(o)}" name="terminalDay"><span>${escapeHtml(o)}</span></label>`).join('')+'<button type="button" class="terminal-select-all" id="terminalSelectAll">اختيار كل الأيام</button>';setTimeout(()=>{form.querySelectorAll('[name=terminalDay]').forEach(c=>c.checked=form.querySelector(`[name=days][value="${c.value}"]`)?.checked||false);document.getElementById('terminalSelectAll')?.addEventListener('click',()=>form.querySelectorAll('[name=terminalDay]').forEach(c=>c.checked=true));},0)}else if(q.type==='select'){el=document.createElement('select');el.id='terminalAnswer';el.innerHTML='<option value="">اختر إجابتك</option>'+q.options.map(o=>`<option>${escapeHtml(o)}</option>`).join('')}else if(q.type==='textarea'){el=document.createElement('textarea');el.id='terminalAnswer';el.rows=3;el.placeholder=q.placeholder||''}else{el=document.createElement('input');el.id='terminalAnswer';el.type=q.type;el.placeholder=q.placeholder||'';if(q.dir)el.dir=q.dir;if(q.field==='age'){el.min=14;el.max=100}}if(q.field!=='days')el.value=fieldValue(q.field);answerControl.appendChild(el);answerBack.disabled=questionIndex===0;terminalCounter.textContent=`INPUT ${String(questionIndex+1).padStart(2,'0')} / ${String(questions.length).padStart(2,'0')}`;answerNext.innerHTML=questionIndex===questions.length-1?'إنهاء المقابلة <i data-lucide="check"></i>':'إدخال <i data-lucide="corner-down-left"></i>';if(window.lucide)lucide.createIcons();el.focus()}
function appendLog(command,answer){terminalLog.innerHTML+=`<p><span class="prompt">root@alharith:~$</span> ${escapeHtml(command)}</p><p class="user-line"><span class="ok">[OK]</span> ${escapeHtml(answer||'—')}</p>`;terminalLog.scrollTop=terminalLog.scrollHeight}
function submitQuestion(){const q=questions[questionIndex],el=document.getElementById('terminalAnswer');let answer=q.field==='days'?[...answerControl.querySelectorAll('[name=terminalDay]:checked')].map(o=>o.value).join('، '):el.value.trim();if(!answer){el.focus();el.reportValidity?.();return}if(q.field==='email'&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(answer)){el.setCustomValidity('أدخل بريد إلكتروني صحيحاً');el.reportValidity();el.setCustomValidity('');return}if(q.field==='age'&&(Number(answer)<14||Number(answer)>100)){alert('العمر يجب أن يكون بين 14 و100.');return}putAnswer(q,answer);saveSession();appendLog(q.field,answer);if(questionIndex<questions.length-1){questionIndex++;renderQuestion()}else{questionLabel.textContent='اكتملت إدخالات البيانات';answerControl.innerHTML='<div class="terminal-complete"><i data-lucide="shield-check"></i> تم حفظ إجاباتك داخل نموذج التسجيل. انتقل إلى الدفع والتأكيد.</div>';answerNext.hidden=true;answerBack.hidden=true;terminalCounter.textContent='INPUT COMPLETE';if(window.lucide)lucide.createIcons()}}
answerNext.addEventListener('click',submitQuestion);answerControl.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.tagName!=='TEXTAREA'){e.preventDefault();submitQuestion()}});answerBack.addEventListener('click',()=>{if(questionIndex>0){questionIndex--;renderQuestion()}});renderQuestion();
function syncTerminalDraft(){const q=questions[questionIndex];const control=document.getElementById('terminalAnswer');if(!control)return;const value=q.field==='days'?[...answerControl.querySelectorAll('[name=terminalDay]:checked')].map(x=>x.value).join('، '):control.value;putAnswer(q,value);saveSession();}
answerControl.addEventListener('input',syncTerminalDraft);answerControl.addEventListener('change',syncTerminalDraft);
function showStep(n){
 current=n;panels.forEach((p,i)=>p.classList.toggle('active',i===n));
 steps.forEach((s,i)=>{s.classList.toggle('active',i===n);s.classList.toggle('done',i<n)});
 const pct=[25,50,75,100][n];progressFill.style.width=pct+'%';progressPercent.textContent=pct+'%';
 progressLabel.textContent=`الخطوة ${n+1} من 4 — ${['اختيار المسار','طرفية البيانات','الجدول والتوقيت','المراجعة والدفع'][n]}`;
 prevBtn.disabled=n===0;nextBtn.hidden=n===3;submitBtn.hidden=n!==3;
 if(n===2)renderScheduleReview();if(n===3)renderSummary();if(document.documentElement.lang==='en'){translateDynamic(document.getElementById('registration'));const labels=['Choose a track','Your details','Schedule','Review & payment'];progressLabel.textContent=`Step ${n+1} of 4 — ${labels[n]}`;}document.getElementById('registration').scrollIntoView({behavior:'smooth',block:'start'});
}
function validateStep(n){
 if(n===0){if(!selectedCourse()){alert('اختر البرنامج التدريبي أولاً.');return false}if(selectedCourse().months===9&&!selectedSpecialization()){alert('اختر تخصصاً واحداً من خارطة مسارات اختبار الاختراق للمتابعة.');document.getElementById('specializationPanel')?.scrollIntoView({behavior:'smooth',block:'center'});return false}return true}
 if(n===1){const missing=questions.filter(q=>!fieldValue(q.field)&&q.field!=='days');if(missing.length){alert('أكمل أسئلة الطرفية واحداً واحداً قبل الانتقال.');return false}if(!form.elements.email.checkValidity()){alert('تحقق من البريد الإلكتروني.');return false}const phoneDigits=String(val('phone')).replace(/\D/g,'');if(phoneDigits.length<8||phoneDigits.length>15){alert('أدخل رقم هاتف صحيحاً مع رمز الدولة عند الحاجة.');return false}return true}
 if(n===2){if(!checked('mode')||!val('time')||!val('sessionLength')||!form.querySelectorAll('[name="days"]:checked').length){alert('أكمل طريقة الدراسة والوقت ومدة المحاضرة واختر يوماً واحداً على الأقل.');return false}return true}
 if(n===3){if(!form.querySelector('[name="payment"]:checked')){alert('اختر وسيلة دفع واحدة.');return false}if(!form.elements.terms.checked){alert('وافق على شروط التسجيل للمتابعة.');return false}return true}
 return true;
}
nextBtn.addEventListener('click',()=>{if(validateStep(current))showStep(Math.min(3,current+1))});prevBtn.addEventListener('click',()=>showStep(Math.max(0,current-1)));

function renderScheduleReview(){const box=document.getElementById('scheduleReview');if(!box)return;box.innerHTML=`<div class="summary-row"><span>نمط التدريب</span><b>${escapeHtml(checked('mode'))}</b></div><div class="summary-row"><span>الفترة</span><b>${escapeHtml(val('time'))}</b></div><div class="summary-row"><span>مدة المحاضرة</span><b>${escapeHtml(val('sessionLength'))}</b></div><div class="summary-row"><span>أيام الدراسة</span><b>${escapeHtml(checked('days'))}</b></div><div class="summary-row"><span>ملاحظات</span><b>${escapeHtml(val('scheduleNotes'))}</b></div><p class="schedule-hint">للتعديل: اضغط «السابق» للعودة إلى مقابلة الطرفية وتغيير الإجابات.</p>`}
function val(name){return form.elements[name]?.value||'—'}function checked(name){return [...form.querySelectorAll(`[name="${name}"]:checked`)].map(x=>x.value).join('، ')||'—'}function totalPrice(){const c=selectedCourse();return c?Math.round(c.price*(1-discount/100)):0}
function renderSummary(){const c=selectedCourse();const currency=checked('currency');const due=currency==='دولار أمريكي (USD)'?'يحدد بالدولار بعد التنسيق مع المركز':money(totalPrice());document.getElementById('checkoutSummary').innerHTML=`<div class="summary-row"><span>البرنامج</span><b>${escapeHtml(c?.name||'—')}</b></div>${c?.months===9?`<div class="summary-row"><span>تخصص اختبار الاختراق</span><b>${escapeHtml(selectedSpecialization()||'—')}</b></div>`:'' }<div class="summary-row"><span>المدة</span><b>${c?.months||'—'} أشهر</b></div><div class="summary-row"><span>المتدرب</span><b>${escapeHtml(val('arabicName'))}</b></div><div class="summary-row"><span>طريقة الدراسة</span><b>${escapeHtml(checked('mode'))}</b></div><div class="summary-row"><span>الوقت والأيام</span><b>${escapeHtml(val('time'))}<br>${escapeHtml(checked('days'))}</b></div><div class="summary-row"><span>العملة</span><b>${escapeHtml(checked('currency'))}</b></div><div class="summary-row"><span>وسيلة الدفع</span><b>${escapeHtml(checked('payment'))}</b></div><div class="summary-row"><span>التخفيض</span><b>${discount}%</b></div><div class="summary-row"><span>السعر قبل التخفيض</span><b>${money(c?.price||0)}</b></div><div class="summary-row summary-total"><span>المبلغ المطلوب</span><b>${escapeHtml(due)}</b></div>`}
const currencyRadios=form.querySelectorAll('[name="currency"]');currencyRadios.forEach(r=>r.addEventListener('change',()=>{document.getElementById('sdgMethods').hidden=r.value!=='جنيه سوداني (SDG)';document.getElementById('usdMethods').hidden=r.value!=='دولار أمريكي (USD)';form.querySelectorAll('[name="payment"]').forEach(x=>x.checked=false)}));
const modal=document.getElementById('developerModal');function openDev(){modal.classList.add('show');modal.setAttribute('aria-hidden','false');const name=form.elements.arabicName.value.trim()||'أيها المتدرب';document.getElementById('devUser').textContent=name;const c=selectedCourse();document.getElementById('devMessage').innerHTML=`<span>$ whoami</span><br>Magellan — Developer & Cyber Enthusiast<br><span>$ scan --profile</span><br>الاسم: ${escapeHtml(name)}<br>المسار: ${escapeHtml(c?.name||'لم يتم اختياره بعد')}<br>الخبرة: ${escapeHtml(val('experience'))}<br>هدفك: ${escapeHtml(val('goal'))}<br><br><span>$ status</span><br>رصدنا طموحك من المعلومات التي شاركتها هنا. ابدأ التعلم، وخلّي مهاراتك تتكلم!`};document.getElementById('developerOpen').addEventListener('click',openDev);document.getElementById('developerClose').addEventListener('click',()=>modal.classList.remove('show'));modal.addEventListener('click',e=>{if(e.target===modal)modal.classList.remove('show')});function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function buildRegistrationMessage(){
 const c=selectedCourse(), currency=checked('currency');
 const amount=currency==='دولار أمريكي (USD)'?'المقابل بالدولار يحدد بالتنسيق مع المركز':money(totalPrice());
 const n=Number(form.querySelector('[name="installments"]:checked')?.value||1);
 const ref=window.alharithRequestRef||(window.alharithRequestRef=temporaryRef());
 const lines=[
 'طلب تسجيل جديد | مركز الحارث للتدريب',
 '━━━━━━━━━━━━━━━━━━━━',
 'رقم الطلب: '+ref,
 '', '1) تفاصيل البرنامج',
 '• البرنامج: '+(c?.name||'—'),
 '• المدة: '+(c?.months||'—')+' أشهر', ...(c?.months===9?['• التخصص: '+(selectedSpecialization()||'—'),'• مكونات المسار: المستوى المبتدئ + المتوسط + المتقدم']:[]),
 '• السعر الأساسي: '+money(c?.price||0),
 '• كود التخفيض: '+(appliedCode||'بدون كود')+' | الخصم: '+discount+'%',
 '• المبلغ بعد التخفيض: '+amount,
 '• العملة: '+currency,
 '• خطة الدفع: '+n+' دفعة',
 '• توزيع الدفعات: '+(document.getElementById('installmentBreakdown')?.textContent||'يُنسق مع المركز'),
 '', '2) بيانات المتدرب',
 '• الاسم بالعربية: '+val('arabicName'),
 '• الاسم بالإنجليزية: '+val('englishName'),
 '• البريد الإلكتروني: '+val('email'),
 '• الهاتف / واتساب: '+val('phone'),
 '• العمر: '+val('age'),
 '• المدينة: '+val('city'),
 '• المؤهل: '+val('education'),
 '• التخصص: '+val('major'),
 '• الخبرة: '+val('experience'),
 '• الهدف: '+val('goal'),
 '', '3) الجدول التدريبي',
 '• طريقة الدراسة: '+checked('mode'),
 '• الوقت المناسب: '+val('time'),
 '• مدة المحاضرة: '+val('sessionLength'),
 '• الأيام: '+checked('days'),
 '• ملاحظات: '+val('scheduleNotes'),
 '', 'أقر بموافقتي على شروط التسجيل المذكورة في النموذج.',
 '━━━━━━━━━━━━━━━━━━━━',
 'تم تجهيز هذا الطلب عبر نموذج التسجيل الإلكتروني — بانتظار الإرسال من المتدرب.'
 ];
 return lines.join('\n');
}
document.getElementById('copySummaryBtn').addEventListener('click',async()=>{
 try{await navigator.clipboard.writeText(buildRegistrationMessage());document.getElementById('copyStatus').textContent=document.documentElement.lang==='en'?'Request summary copied.':'تم نسخ الملخص.'}
 catch{document.getElementById('copyStatus').textContent=document.documentElement.lang==='en'?'Copy failed; use WhatsApp instead.':'تعذر النسخ التلقائي؛ استخدم إرسال واتساب.'}
});
// V8: prepare first, then let the trainee choose how to send. No automatic WhatsApp launch.
const thankPage=document.getElementById('thankYouPage');
const deliveryStatus=document.getElementById('deliveryStatus');
function setDeliveryStatus(message){if(deliveryStatus)deliveryStatus.textContent=message;}
function openWhatsApp(text){const url='https://wa.me/249923915072?text='+encodeURIComponent(text);window.open(url,'_blank','noopener,noreferrer');}
form.addEventListener('submit',e=>{
 e.preventDefault();
 if(!validateStep(3))return;
 const msg=buildRegistrationMessage();
 document.getElementById('thankReference').textContent='REQUEST ID / '+(window.alharithRequestRef||'');
 form.hidden=true;thankPage.hidden=false;
 document.querySelector('.progress-wrap').hidden=true;
 document.querySelector('.section-heading').hidden=true;
 setDeliveryStatus(document.documentElement.lang==='en'?'Status: Prepared locally — waiting for your delivery choice.':'حالة الطلب: تم التجهيز محلياً — بانتظار اختيار طريقة الإرسال.');
 thankPage.scrollIntoView({behavior:'smooth',block:'start'});
 if(window.lucide)lucide.createIcons();
});
document.getElementById('copyRequestTextBtn')?.addEventListener('click',async()=>{const text=buildRegistrationMessage();try{await navigator.clipboard.writeText(text);setDeliveryStatus('تم نسخ نص الطلب. يمكنك لصقه في محادثة واتساب وإرساله بنفسك.');}catch{setDeliveryStatus('تعذر النسخ التلقائي. استخدم خيار PDF أو الصورة، أو حاول من متصفح آمن عبر HTTPS.');}});
document.getElementById('sendTextBtn')?.addEventListener('click',()=>{
 const msg=buildRegistrationMessage();
 if(msg.length>6000){setDeliveryStatus('الرسالة طويلة وقد لا تفتح بشكل موثوق كرابط واتساب. يمكنك نسخ النص على أجزاء أو حفظ نسخة PDF على جهازك.');return;}
 openWhatsApp(msg);
 setDeliveryStatus('تم فتح واتساب برسالة جاهزة. راجع البيانات واضغط إرسال بنفسك؛ لم يتم تأكيد استلام المركز.');
});
function requestDocumentRows(){
 const c=selectedCourse();
 return [
  ['رقم الطلب',window.alharithRequestRef||'—'],['البرنامج التدريبي',c?.name||'—'],['مدة البرنامج',(c?.months||'—')+' أشهر'],
  ...(c?.months===9?[['مكونات المسار','المستوى المبتدئ + المستوى المتوسط + المستوى المتقدم'],['تخصص اختبار الاختراق',selectedSpecialization()||'—']]:[]),
  ['الاسم بالعربية',val('arabicName')],['الاسم بالإنجليزية',val('englishName')],['الهاتف / واتساب',val('phone')],['البريد الإلكتروني',val('email')],
  ['العمر',val('age')],['المدينة',val('city')],['المؤهل الدراسي',val('education')],['التخصص الدراسي',val('major')],['الخبرة',val('experience')],['هدف التدريب',val('goal')],
  ['نمط التدريب',checked('mode')],['الفترة المناسبة',val('time')],['مدة المحاضرة',val('sessionLength')],['أيام الدراسة',checked('days')],['ملاحظات الجدول',val('scheduleNotes')],
  ['العملة',checked('currency')],['وسيلة الدفع',checked('payment')],['السعر الأساسي',money(c?.price||0)],['كود التخفيض',appliedCode||'بدون كود'],['نسبة التخفيض',discount+'%'],
  ['المبلغ بعد التخفيض',checked('currency')==='دولار أمريكي (USD)'?'يحدد بالتنسيق مع المركز':money(totalPrice())],
  ['خطة الدفع',(form.querySelector('[name="installments"]:checked')?.value||1)+' دفعة'],['تفاصيل الأقساط',document.getElementById('installmentBreakdown')?.textContent||'يحدد بالتنسيق مع المركز']
 ];
}
function canvasForRequest(){
 const W=1500,pad=88,labelW=330,valueW=W-pad*2-labelW-38,canvas=document.createElement('canvas'),ctx=canvas.getContext('2d');
 ctx.font='25px Cairo, Noto Sans Arabic Local, Noto Sans Arabic, Arial, sans-serif';ctx.textBaseline='alphabetic';
 const rows=requestDocumentRows().map(([label,value])=>{let line='',lines=[];for(const word of String(value||'—').split(/\s+/)){const t=line?line+' '+word:word;if(ctx.measureText(t).width>valueW&&line){lines.push(line);line=word}else line=t}if(line)lines.push(line);return {label,lines}});
 const heights=rows.map(r=>Math.max(92,r.lines.length*38+48)),header=300,footer=175;
 canvas.width=W;canvas.height=Math.max(900,header+heights.reduce((a,b)=>a+b,0)+footer);
 const bg=ctx.createLinearGradient(0,0,W,canvas.height);bg.addColorStop(0,'#07130f');bg.addColorStop(.52,'#103321');bg.addColorStop(1,'#07130f');ctx.fillStyle=bg;ctx.fillRect(0,0,W,canvas.height);
 ctx.strokeStyle='#36f59a';ctx.lineWidth=4;ctx.strokeRect(28,28,W-56,canvas.height-56);
 ctx.fillStyle='#123a25';ctx.fillRect(pad,65,W-pad*2,205);
 ctx.textAlign='center';ctx.direction='ltr';ctx.fillStyle='#61efa7';ctx.font='bold 34px Cairo, Noto Sans Arabic Local, Noto Sans Arabic, Arial, sans-serif';ctx.fillText('AL HARITH TRAINING CENTER',W/2,125);
 ctx.direction='rtl';ctx.fillStyle='#f0fff6';ctx.font='bold 48px Cairo, Noto Sans Arabic Local, Noto Sans Arabic, Arial, sans-serif';ctx.fillText('ملف طلب التسجيل',W/2,190);
 ctx.fillStyle='#a9d9bb';ctx.font='24px Cairo, Noto Sans Arabic Local, Noto Sans Arabic, Arial, sans-serif';ctx.fillText('نسخة شخصية محفوظة على جهاز المتدرب',W/2,232);
 let y=header;
 rows.forEach((r,i)=>{const rh=heights[i];ctx.fillStyle=i%2?'#10271b':'#0b1e15';ctx.fillRect(pad,y,W-pad*2,rh-8);ctx.strokeStyle='#28553a';ctx.lineWidth=1.5;ctx.strokeRect(pad,y,W-pad*2,rh-8);ctx.direction='rtl';ctx.textAlign='right';ctx.fillStyle='#68eaa4';ctx.font='bold 25px Cairo, Noto Sans Arabic Local, Noto Sans Arabic, Arial, sans-serif';ctx.fillText(r.label,W-pad-22,y+43);ctx.fillStyle='#f0fff5';ctx.font='25px Cairo, Noto Sans Arabic Local, Noto Sans Arabic, Arial, sans-serif';r.lines.forEach((line,k)=>ctx.fillText(line,W-pad-labelW-35,y+43+k*38));y+=rh});
 ctx.textAlign='center';ctx.direction='rtl';ctx.fillStyle='#ffd58a';ctx.font='bold 25px Cairo, Noto Sans Arabic Local, Noto Sans Arabic, Arial, sans-serif';ctx.fillText('طلب مبدئي — لا يعد التسجيل مؤكداً إلا بعد مراجعة المركز',W/2,y+58);
 ctx.fillStyle='#a7c4b1';ctx.font='20px Cairo, Noto Sans Arabic Local, Noto Sans Arabic, Arial, sans-serif';ctx.fillText('تم إنشاء الملف محلياً داخل المتصفح • لم يتم إرساله إلى المركز',W/2,y+100);
 return canvas;
}
function pdfFromCanvasPages(sourceCanvas){
 // Build a standards-compliant image-based A4 PDF. Every page embeds a complete JPEG XObject.
 const enc=value=>new TextEncoder().encode(value);
 const pageW=595,pageH=842,sourceW=sourceCanvas.width;
 const sourcePageH=Math.max(1,Math.floor(sourceW*pageH/pageW));
 const pageCount=Math.max(1,Math.ceil(sourceCanvas.height/sourcePageH));
 const objects=[]; const contentIds=new Set();
 objects[1]=enc('<< /Type /Catalog /Pages 2 0 R >>');
 const kids=Array.from({length:pageCount},(_,i)=>`${3+i*3} 0 R`).join(' ');
 objects[2]=enc(`<< /Type /Pages /Kids [${kids}] /Count ${pageCount} >>`);
 for(let i=0;i<pageCount;i++){
  const pageId=3+i*3,imageId=pageId+1,contentId=pageId+2;
  const slice=document.createElement('canvas');slice.width=sourceW;slice.height=sourcePageH;
  const ctx=slice.getContext('2d',{alpha:false});
  ctx.fillStyle='#07130f';ctx.fillRect(0,0,sourceW,sourcePageH);
  const sy=i*sourcePageH,sh=Math.min(sourcePageH,sourceCanvas.height-sy);
  if(sh>0)ctx.drawImage(sourceCanvas,0,sy,sourceW,sh,0,0,sourceW,sh);
  const dataUrl=slice.toDataURL('image/jpeg',0.9);
  const binary=atob(dataUrl.slice(dataUrl.indexOf(',')+1));
  const jpeg=new Uint8Array(binary.length);
  for(let j=0;j<binary.length;j++)jpeg[j]=binary.charCodeAt(j);
  const stream=enc(`q\n${pageW} 0 0 ${pageH} 0 0 cm\n/Im${i} Do\nQ\n`);
  objects[pageId]=enc(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageW} ${pageH}] /Resources << /XObject << /Im${i} ${imageId} 0 R >> >> /Contents ${contentId} 0 R >>`);
  objects[imageId]={jpeg,width:sourceW,height:sourcePageH};
  objects[contentId]={stream};contentIds.add(contentId);
 }
 const chunks=[];let byteOffset=0;const offsets=[0];
 const push=bytes=>{chunks.push(bytes);byteOffset+=bytes.length;};
 push(enc('%PDF-1.4\n% ALHARITH\n'));
 for(let id=1;id<objects.length;id++){
  offsets[id]=byteOffset;push(enc(`${id} 0 obj\n`));
  const item=objects[id];
  if(item?.jpeg){
   push(enc(`<< /Type /XObject /Subtype /Image /Width ${item.width} /Height ${item.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${item.jpeg.length} >>\nstream\n`));
   push(item.jpeg);push(enc('\nendstream\nendobj\n'));
  }else if(contentIds.has(id)){
   push(enc(`<< /Length ${item.stream.length} >>\nstream\n`));push(item.stream);push(enc('endstream\nendobj\n'));
  }else{push(item);push(enc('\nendobj\n'));}
 }
 const xrefOffset=byteOffset;let xref=`xref\n0 ${objects.length}\n0000000000 65535 f \n`;
 for(let id=1;id<objects.length;id++)xref+=`${String(offsets[id]).padStart(10,'0')} 00000 n \n`;
 push(enc(xref+`trailer\n<< /Size ${objects.length} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`));
 return new Blob(chunks,{type:'application/pdf'});
}
async function deliverFile(kind){
 try{
  if(document.fonts?.ready){await document.fonts.ready;try{await Promise.all([document.fonts.load('25px Cairo'),document.fonts.load('bold 25px Cairo'),document.fonts.load('25px \"Noto Sans Arabic Local\"'),document.fonts.load('bold 25px \"Noto Sans Arabic Local\"')]);}catch{}}
  const canvas=canvasForRequest(),isPdf=kind==='pdf';
  const blob=isPdf?pdfFromCanvasPages(canvas):await new Promise(resolve=>canvas.toBlob(resolve,'image/png'));
  if(!blob)throw new Error('file generation failed');
  const name=`AlHarith-${window.alharithRequestRef||'request'}.${isPdf?'pdf':'png'}`,url=URL.createObjectURL(blob);
  const link=document.getElementById(isPdf?'downloadPdfLink':'downloadImageLink');
  if(link){if(link.dataset.url)URL.revokeObjectURL(link.dataset.url);link.href=url;link.download=name;link.dataset.url=url;link.hidden=false;link.click()}
  setDeliveryStatus(isPdf?'تم إنشاء ملف PDF وحفظه على جهازك. هذا الخيار لا يرسل الملف إلى المركز.':'تم إنشاء صورة الطلب وحفظها على جهازك. هذا الخيار لا يرسل الصورة إلى المركز.');
 }catch(err){setDeliveryStatus('تعذر إنشاء الملف في هذا المتصفح. يمكنك استخدام خيار رسالة واتساب النصية.');console.error(err)}
}
document.getElementById('sendPdfBtn')?.addEventListener('click',()=>deliverFile('pdf'));
document.getElementById('sendImageBtn')?.addEventListener('click',()=>deliverFile('image'));
document.getElementById('editRequestBtn')?.addEventListener('click',()=>{thankPage.hidden=true;form.hidden=false;document.querySelector('.progress-wrap').hidden=false;document.querySelector('.section-heading').hidden=false;showStep(3);});
document.getElementById('backToHome')?.addEventListener('click',()=>{thankPage.hidden=true;form.hidden=false;document.querySelector('.progress-wrap').hidden=false;document.querySelector('.section-heading').hidden=false;showStep(0);});
// Session-only autosave: data stays in this browser tab and is never uploaded by this code.
const SESSION_KEY='alharith-v10-form-session';
function saveSession(){try{const state={};form.querySelectorAll('input[name],select[name],textarea[name]').forEach(el=>{if(el.type==='radio'||el.type==='checkbox'){if(!state[el.name])state[el.name]=[];if(el.checked)state[el.name].push(el.value);}else state[el.name]=el.value;});sessionStorage.setItem(SESSION_KEY,JSON.stringify(state));const st=document.getElementById('autosaveStatus');if(st)st.textContent='تم حفظ تقدمك في جلسة المتصفح الحالية.';}catch(e){const st=document.getElementById('autosaveStatus');if(st)st.textContent='الحفظ المؤقت غير متاح في هذا المتصفح.';}}
function restoreSession(){try{const state=JSON.parse(sessionStorage.getItem(SESSION_KEY)||'null');if(!state)return;for(const [name,value] of Object.entries(state)){const els=[...form.querySelectorAll(`[name="${name}"]`)];if(!els.length)continue;if(els[0].type==='radio'||els[0].type==='checkbox'){els.forEach(el=>el.checked=(value||[]).includes(el.value));}else els[0].value=value;}const code=document.getElementById('discountCode');if(code?.value){const c=code.value.trim();if(Object.prototype.hasOwnProperty.call(discountCodes,c)){discount=discountCodes[c];appliedCode=c;}}updatePrice();syncSpecialization();syncSelectedStates();const currency=checked('currency');document.getElementById('sdgMethods').hidden=currency!=='جنيه سوداني (SDG)';document.getElementById('usdMethods').hidden=currency!=='دولار أمريكي (USD)';}catch(e){console.warn('Session restore skipped',e);}}
form.addEventListener('input',saveSession);form.addEventListener('change',saveSession);restoreSession();renderQuestion();
document.getElementById('clearLocalData')?.addEventListener('click',()=>{if(!confirm('هل تريد مسح البيانات المحفوظة مؤقتاً وإفراغ النموذج؟'))return;try{sessionStorage.removeItem(SESSION_KEY);}catch{}form.reset();discount=0;appliedCode='';document.getElementById('discountCode').value='';document.getElementById('discountNote').textContent='تم مسح بيانات الجلسة.';questionIndex=0;terminalLog.innerHTML='<p><span class="prompt">root@alharith:~$</span> init enrollment --interactive</p>';answerNext.hidden=false;answerBack.hidden=false;renderQuestion();syncSpecialization();updatePrice();showStep(0);});
if(window.lucide)lucide.createIcons();showStep(0);

// V5 UX enhancements
const welcomeScreen=document.getElementById('welcomeScreen');
document.getElementById('startRegistration')?.addEventListener('click',()=>{welcomeScreen.classList.add('dismissed');document.getElementById('registration').scrollIntoView({behavior:'smooth'});});
document.getElementById('themeToggle')?.addEventListener('click',()=>{document.body.classList.toggle('body-light');const light=document.body.classList.contains('body-light');document.getElementById('themeToggle').textContent=light?'☾ الوضع الليلي':'☼ الوضع النهاري';localStorage.setItem('alharith-theme',light?'light':'dark');});
if(localStorage.getItem('alharith-theme')==='light'){document.body.classList.add('body-light');document.getElementById('themeToggle').textContent='☾ الوضع الليلي';}else document.getElementById('themeToggle').textContent='☼ الوضع النهاري';
// V7 complete bilingual UI. Form answers remain stored in Arabic; labels and options are translated for display.
const i18n={
'مرحباً بك في ':'Welcome to ','مركز الحارث':'Al Harith Center','ابدأ رحلتك في':'Start your journey in','الأمن السيبراني':'Cybersecurity',
'ابدأ التسجيل':'Start Registration','تثبيت التطبيق':'Install App','الوضع الليلي':'Dark mode','الوضع النهاري':'Light mode','نموذج التسجيل الذكي':'Smart Registration Form',
'تنبيه:':'Notice:','هذه الصفحة نموذج تسجيل للمسارات التدريبية الأربعة، وليست الموقع الرسمي لمركز الحارث.':'This page is an enrollment form for four training programs; it is not the official Al Harith Center website.',
'الخطوة 1 من 4 — اختيار المسار':'Step 1 of 4 — Choose a track','الخطوة 2 من 4 — طرفية البيانات':'Step 2 of 4 — Your details','الخطوة 3 من 4 — الجدول والتوقيت':'Step 3 of 4 — Schedule','الخطوة 4 من 4 — المراجعة والدفع':'Step 4 of 4 — Review & payment',
'الدورة':'Course','البيانات':'Details','الجدول':'Schedule','الدفع والإرسال':'Payment & submit','اختيار المسار':'Choose a track','طرفية البيانات':'Data terminal','الجدول والتوقيت':'Schedule & time','المراجعة والدفع':'Review & payment',
'اختر البرنامج التدريبي المناسب':'Choose one training course','المستوى المبتدئ':'Beginner Level','المستوى المتوسط':'Intermediate Level','المستوى المتقدم':'Advanced Level',
'هاردوير، سوفت وير، أنظمة تشغيل ومبادئ البرمجة.':'Hardware, software, operating systems and programming fundamentals.',
'مفاهيم الأمن السيبراني، الشبكات، الحماية والمخاطر.':'Cybersecurity concepts, networking, protection and risk.',
'تخصص عملي في اختبار الاختراق الأخلاقي ومختبرات آمنة.':'Practical ethical hacking specialization in safe labs.',
'ستتعلم:':'What you will learn:','أساسيات الحاسوب، مكونات الجهاز، أنظمة التشغيل، مبادئ البرمجة والتعامل مع بيئة Linux.':'Computer fundamentals, hardware components, operating systems, programming basics and Linux.',
'أساسيات الشبكات، مفاهيم الأمن السيبراني، إدارة المخاطر، حماية الأنظمة ومبادئ الاستجابة للحوادث.':'Networking basics, cybersecurity concepts, risk management, system protection and incident response.',
'منهجية اختبار الاختراق الأخلاقي، الاستطلاع، تقييم الثغرات، تقارير الاختبار والتدرب في مختبرات قانونية آمنة.':'Ethical hacking methodology, reconnaissance, vulnerability assessment, reporting and practice in authorized labs.',
'كود التخفيض':'Discount code','أدخل كود التخفيض الذي أرسله لك المركز':'Enter the discount code provided by the center','تفعيل الكود':'Apply code','إجمالي الدورة المختارة':'Selected course total','اختر البرنامج':'Choose a course',
'المعلومات الشخصية':'Personal information','ما اسمك الكامل باللغة العربية؟':'What is your full name in Arabic?','اكتب اسمك الكامل باللغة الإنجليزية للشهادة.':'Enter your full name in English for the certificate.',
'ما بريدك الإلكتروني؟':'What is your email address?','ما رقم الهاتف أو واتساب؟':'What is your phone or WhatsApp number?','كم عمرك؟':'How old are you?','في أي مدينة أو منطقة تسكن؟':'Which city or area do you live in?',
'ما مؤهلك الدراسي؟':'What is your education level?','ما تخصصك الدراسي؟ إذا لا يوجد اكتب: لا يوجد':'What is your field of study? Enter None if not applicable.','كيف تصف خبرتك في التقنية والأمن السيبراني؟':'How would you describe your technology and cybersecurity experience?',
'ما هدفك من التدريب؟':'What is your training goal?','تفضّل التدريب حضورياً أم أونلاين؟':'Do you prefer in-person or online training?','ما الفترة الزمنية المناسبة لك؟':'Which time slot works best for you?','كم ساعة تفضّل أن تكون المحاضرة؟':'How long would you like each session to be?',
'اختر أيام الدراسة المناسبة لك (يمكن أكثر من يوم).':'Choose your preferred study days (multiple selections allowed).','هل لديك ملاحظات أو ظروف خاصة بالجدول؟':'Any schedule notes or special circumstances?',
'حضوري':'In person','أونلاين':'Online','أساس':'Basic','ثانوي':'High school','دبلوم':'Diploma','بكالوريوس':'Bachelor’s','ماجستير':'Master’s','دكتوراه':'Doctorate','أخرى':'Other',
'لا توجد خبرة — أبدأ من الصفر':'No experience — starting from scratch','معرفة بسيطة بالحاسوب':'Basic computer knowledge','خبرة في البرمجة أو الشبكات':'Programming or networking experience','خبرة في الأمن السيبراني':'Cybersecurity experience','خبرة عملية وأبحث عن تطوير مهاراتي':'Practical experience; seeking to advance my skills',
'السبت':'Saturday','الأحد':'Sunday','الإثنين':'Monday','الثلاثاء':'Tuesday','الأربعاء':'Wednesday','الخميس':'Thursday','الجمعة':'Friday','كل الأيام':'Every day',
'اختر إجابتك':'Select an answer','إدخال':'Submit answer','السؤال السابق':'Previous question','إنهاء المقابلة':'Finish interview','الخطوة السابقة':'Previous','التالي':'Next','السابق':'Previous',
'طريقة الدراسة':'Study mode','الفترة':'Time slot','مدة المحاضرة':'Session length','أيام الدراسة':'Study days','ملاحظات':'Notes','وسيلة الدفع':'Payment method','العملة':'Currency','التخفيض':'Discount','المبلغ المطلوب':'Amount due',
'اختر وسيلة دفع واحدة':'Choose one payment method','أوافق على شروط التسجيل':'I agree to the enrollment terms','إرسال الطلب عبر واتساب':'Send request via WhatsApp','نسخ الملخص':'Copy summary','تواصل مع المطور':'Contact the developer',
'شكراً لثقتك بمركز الحارث':'Thank you for choosing Al Harith Center','تم تجهيز طلب التسجيل. أرسل بياناتك عبر واتساب لإكمال المراجعة والتأكيد من إدارة المركز.':'Your enrollment request is ready. Send it through WhatsApp so the center team can review and confirm it.',
'ملاحظة: هذا طلب مبدئي، ولا يُعد التسجيل مؤكداً إلا بعد مراجعة المركز والتواصل معك.':'Note: This is a preliminary request. Enrollment is confirmed only after the center reviews it and contacts you.','العودة إلى الصفحة الرئيسية':'Back to the home page'
};
Object.assign(i18n,{
'اختر البرنامج التدريبي المناسب':'Choose one training course',
'المسار الكامل — الدورات الثلاث':'Complete Path — All Three Courses',
'برنامج متكامل يبدأ من الأساسيات، ثم الأمن السيبراني، وينتهي بالتخصص العملي في اختبار الاختراق.':'A complete program from fundamentals to cybersecurity and practical penetration testing specialization.',
'9 أشهر':'9 months',
'1,200,000 ج.س*':'1,200,000 SDG*',
'يشمل:':'Includes:',
'المستوى المبتدئ + المستوى المتوسط + المستوى المتقدم، ثم اختيار تخصص واحد من مسارات اختبار الاختراق التسعة.':'Beginner + Intermediate + Advanced levels, followed by one of nine penetration testing specializations.',
'* مجموع أسعار الدورات الثلاث الحالية؛ سعر الباقة النهائي وأي عرض خاص يعتمدهما المركز.':'* Sum of the current three course prices; the center confirms the final bundle price and any offer.',
'اختر تخصصك في مسارات الهجوم':'Choose your offensive security specialization',
'بعد اختيار المسار الكامل، حدد مجالاً واحداً للتركيز عليه. تظهر المسارات كخارطة طريق تعليمية، ويكون التدريب والاختبار داخل بيئات تملك تصريحاً باستخدامها فقط.':'After choosing the complete path, select one focus area. The roadmap is educational; all testing must take place in authorized environments.',
'اختبار اختراق تطبيقات الويب':'Web Application Penetration Testing',
'واجهات الويب، الجلسات، المصادقة، منطق التطبيق واختبار واجهات API.':'Web interfaces, sessions, authentication, application logic and API testing.',
'اختبار اختراق تطبيقات الموبايل':'Mobile Application Penetration Testing',
'تطبيقات Android وiOS، التخزين المحلي، الاتصالات وأمان التطبيق.':'Android and iOS apps, local storage, communications and application security.',
'اختبار اختراق أنظمة التشغيل':'Operating Systems Penetration Testing',
'إعدادات الأنظمة، الصلاحيات، الخدمات وتقوية الأنظمة.':'System configurations, permissions, services and hardening.',
'اختبار اختراق الشبكات':'Network Penetration Testing',
'بنية الشبكات، تقسيمها، خدماتها وتقييم ضوابط الحماية.':'Network architecture, segmentation, services and security control assessment.',
'اختبار اختراق الهاردوير':'Hardware Penetration Testing',
'واجهات الأجهزة، المنافذ، أمن المكونات وتحليل الأجهزة المصرح بها.':'Device interfaces, ports, component security and authorized device analysis.',
'اختبار اختراق إنترنت الأشياء':'IoT Penetration Testing',
'أجهزة IoT، بروتوكولات الاتصال، تحديثات البرامج وأمن الجهاز.':'IoT devices, communication protocols, firmware updates and device security.',
'اختبار اختراق الذكاء الاصطناعي':'AI Security Testing',
'سلامة المدخلات والمخرجات، حماية البيانات وتقييم مخاطر نماذج الذكاء الاصطناعي.':'Input/output safety, data protection and AI model risk assessment.',
'اختبار اختراق الكلاود والأنظمة السحابية':'Cloud Security Testing',
'الهوية والصلاحيات، إعدادات الخدمات السحابية وأمن البنية.':'Identity and access, cloud service configurations and infrastructure security.',
'اختبار اختراق أنظمة SCADA':'SCADA Systems Penetration Testing',
'أمن أنظمة التحكم الصناعي، الفصل الشبكي وتقييم المخاطر في بيئات محاكاة آمنة.':'Industrial control security, network segmentation and risk assessment in safe simulated environments.',
'جميع التطبيقات العملية محصورة في مختبرات تدريبية أو أنظمة لديك تصريح صريح باختبارها.':'All hands-on activities are limited to training labs or systems you are explicitly authorized to test.',
'رسالة واتساب هي طريقة الإرسال الأساسية. أما PDF والصورة فهما لحفظ نسخة شخصية على جهازك فقط.':'WhatsApp text is the primary submission method. PDF and image options only save a personal copy on your device.',
'رسالة نصية عبر واتساب':'WhatsApp text message',
'يفتح واتساب برسالة جاهزة. راجع النص ثم اضغط «إرسال» بنفسك. قد لا تعمل الرسائل الطويلة جداً بسبب حدود الرابط.':'Opens WhatsApp with a prepared message. Review it and press Send yourself. Very long messages may exceed link limits.',
'ملف PDF':'PDF file',
'نسخة PDF منسقة تُحفظ على جهازك للاحتفاظ بها أو طباعتها. هذا الخيار لا يفتح واتساب ولا يرسل الملف إلى المركز.':'A formatted PDF saved locally for your records or printing. This does not open WhatsApp or send the file to the center.',
'حفظ ملف PDF':'Save PDF',
'صورة للطلب':'Request image',
'صورة أنيقة لملخص التسجيل تُحفظ على جهازك فقط. لا يتم إرسال الصورة إلى المركز.':'A formatted image of your enrollment summary saved only on your device. It is not sent to the center.',
'حفظ صورة الطلب':'Save request image',
'تم إنشاء ملف PDF وحفظه على جهازك. هذا الخيار لا يرسل الملف إلى المركز.':'The PDF was created and saved on your device. It was not sent to the center.',
'تم إنشاء صورة الطلب وحفظها على جهازك. هذا الخيار لا يرسل الصورة إلى المركز.':'The request image was created and saved on your device. It was not sent to the center.'
});
Object.assign(i18n, {"مركز الحارث للتدريب": "Al Harith Training Center", "☼ الوضع": "☼ Theme", "المطور / Magellan": "Developer / Magellan", "ابدأ رحلتك في الأمن السيبراني من خلال دورات مستقلة، تدريب عملي، وتجربة تسجيل بطابع الطرفية.": "Begin your cybersecurity journey through focused courses, practical training and a terminal-inspired enrollment experience.", "هذا نموذج تسجيل مبدئي وليس الموقع الرسمي للمركز.": "This is a preliminary enrollment form, not the official website of the center.", "مسارات تدريب عملية في الأمن السيبراني واختبار الاختراق الأخلاقي.": "Practical training paths in cybersecurity and ethical hacking.", "تُراجع صلاحية الكود وقيمة الخصم النهائية مع إدارة المركز. لا تشارك الكود مع الآخرين.": "The center administration verifies discount codes and the final discount. Do not share your code.", "المبلغ بالجنيه السوداني — قابل للدفع على دفعات.": "Amounts are in Sudanese pounds; installment plans are available.", "تم تشغيل جلسة التسجيل التفاعلية. سأطرح عليك سؤالاً واحداً في كل مرة.": "The interactive enrollment session is ready. I will ask one question at a time.", "الاسم الكامل بالعربية *": "Full name in Arabic *", "البريد الإلكتروني *": "Email address *", "رقم الهاتف / واتساب *": "Phone / WhatsApp *", "العمر *": "Age *", "المدينة / المنطقة *": "City / Area *", "المؤهل الدراسي *": "Education level *", "اختر المؤهل": "Choose education level", "التخصص الدراسي": "Field of study", "خبرتك الحالية في التقنية والأمن السيبراني *": "Current technology and cybersecurity experience *", "اختر مستوى خبرتك": "Choose your experience level", "ما هدفك من الكورس؟": "What is your course goal?", "مراجعة الجدول وطريقة الدراسة": "Review your schedule and study mode", "تم إدخال هذه البيانات في المقابلة التفاعلية. يمكنك الرجوع للخطوة السابقة لتعديل إجاباتك.": "These details were entered in the interactive interview. Go back to the previous step to edit your answers.", "التدريب في مقر المركز": "Training at the center", "التدريب عبر الإنترنت": "Training online", "وقت الدراسة المفضل (بالساعات) *": "Preferred study time *", "حدد الفترة": "Select a time slot", "08:00 صباحاً – 10:00 صباحاً": "08:00 AM – 10:00 AM", "10:00 صباحاً – 12:00 ظهراً": "10:00 AM – 12:00 PM", "12:00 ظهراً – 02:00 مساءً": "12:00 PM – 02:00 PM", "02:00 مساءً – 04:00 مساءً": "02:00 PM – 04:00 PM", "04:00 مساءً – 06:00 مساءً": "04:00 PM – 06:00 PM", "06:00 مساءً – 08:00 مساءً": "06:00 PM – 08:00 PM", "08:00 مساءً – 10:00 مساءً": "08:00 PM – 10:00 PM", "مرن — أفضّل التنسيق معي": "Flexible — coordinate with me", "عدد الساعات في المحاضرة *": "Session duration *", "اختر المدة": "Choose duration", "ساعة واحدة": "One hour", "ساعة ونصف": "One and a half hours", "ساعتان": "Two hours", "3 ساعات": "3 hours", "مرن حسب الجدول": "Flexible", "حدد أيام الدراسة المناسبة لك (من السبت إلى الجمعة) *": "Choose your preferred study days (Saturday to Friday) *", "يمكنك اختيار أكثر من يوم.": "You can select more than one day.", "تفاصيل أو ملاحظات عن جدولك": "Schedule details or notes", "ملخص التسجيل ووسيلة الدفع": "Enrollment summary and payment method", "راجع معلوماتك وطريقة الدفع قبل إرسال الطلب. لن يتم إرسال أي شيء تلقائياً.": "Review your information and payment method before submitting. Nothing is sent automatically.", "نسخ ملخص التسجيل": "Copy enrollment summary", "اختر العملة وطريقة الدفع *": "Choose currency and payment method *", "الجنيه السوداني": "Sudanese Pound", "SDG — دفع محلي": "SDG — Local payment", "الدولار الأمريكي": "US Dollar", "USD — دفع دولي": "USD — International payment", "كاش": "Cash", "الدفع النقدي بالجنيه السوداني": "Cash payment in Sudanese pounds", "بنكك": "Bankak", "أوكاش": "O-Cash", "كاشي": "Kashi", "فوري": "Fawry", "ساهل": "Sahel", "أمن بلس": "Aman Plus", "المشرق": "Mashreq", "برافو": "Bravo", "وطني": "Watani", "زاخر": "Zakher", "البركة": "Al Baraka", "الفرنسي": "Sudan French Bank", "بلدنا": "Baladna", "مصرفك": "Masrafak", "رابح": "Rabeh", "دفع بالدولار / العملات الرقمية حسب الاتفاق": "USD / digital currency payment by arrangement", "تُرسل تفاصيل الحساب أو رقم التحويل بعد مراجعة طلب التسجيل والتواصل مع المركز.": "Account or transfer details are provided after the center reviews your request and contacts you.", "اختر عدد دفعات الدفع": "Choose the number of installments", "تقسيم المبلغ إلى دفعات مبدئية، ويُعتمد جدولها النهائي بعد التنسيق مع إدارة المركز.": "This is a preliminary installment split. The final schedule is agreed with the center administration.", "دفعة واحدة": "One installment", "دفعتان": "Two installments", "3 دفعات": "3 installments", "4 دفعات": "4 installments", "أوافق على شروط التسجيل: يجب الاتفاق على خطة الدفع قبل بدء التدريب،": "I agree to the enrollment terms: the payment plan must be agreed before training begins,", "ولا يُسترد المبلغ بعد حضور أول محاضرة": "and fees are non-refundable after attending the first lecture", "وأقر بأن أي خصم أو سعر نهائي يخضع لمراجعة إدارة المركز.": "I acknowledge that all discounts and final prices are subject to the center administration review.", "الموقع لا يحفظ بياناتك في خادم. عند الإرسال ستفتح رسالة واتساب جاهزة للمراجعة والإرسال.": "This site does not store your data on a server. Submitting opens a WhatsApp message for you to review and send.", "إرسال طلب التسجيل عبر واتساب": "Submit enrollment request via WhatsApp", "أسئلة سريعة": "Quick questions", "هل التسجيل يعني أن مقعدي تأكد؟": "Does submitting the form confirm my seat?", "لا. التسجيل طلب مبدئي، ويصبح مؤكداً بعد مراجعة المركز والتواصل معك.": "No. This is a preliminary request. It is confirmed only after the center reviews it and contacts you.", "هل تظهر بيانات الحسابات أو أرقام التحويل هنا؟": "Are bank details or transfer numbers shown here?", "لا. تختار وسيلة الدفع فقط، ويرسل المركز تفاصيل الدفع بعد مراجعة الطلب.": "No. You only select a payment method. The center provides payment details after reviewing your request.", "هل تحفظ الصفحة بياناتي على الإنترنت؟": "Does this page save my information online?", "لا يوجد خادم خلفي أو قاعدة بيانات في هذا النموذج. عند الإرسال تُفتح رسالة واتساب تحتوي المعلومات التي أدخلتها لتراجعها وترسلها بنفسك.": "This form has no backend or database. Submitting opens a WhatsApp message containing your details for you to review and send yourself.", "هل كود الخصم آمن وسري؟": "Are discount codes secure and private?", "هذه صفحة ثابتة، لذلك لا يمكنها التحقق من صلاحية الكود أو استخدامه مرة واحدة بشكل آمن. تأكيد الخصم النهائي يكون لدى إدارة المركز.": "This is a static page, so it cannot securely verify code validity or single use. The center administration confirms the final discount.", "أسئلة تقنية أو ملاحظات حول تجربة الموقع؟ اختر موضوعاً جاهزاً لفتح دردشة واتساب.": "Technical questions or feedback? Choose a topic to open a WhatsApp chat.", "استفسار عن الموقع": "Website question", "اقتراح تطوير": "Development suggestion", "مساعدة تقنية": "Technical support", "مناقشة مشروع": "Project discussion", "☏ واتساب المطور: +249923915072": "☏ Developer WhatsApp: +249923915072", "© مركز الحارث للتدريب": "© Al Harith Training Center", "مرحباً": "Welcome", "أيها المتدرب": "trainee", "، لنراجع ما أدخلته!": ", let’s review your details!", "بالطبع… كل ما أعرفه هو ما أدخلته بنفسك في هذا النموذج 😎 لا وصول لملفاتك أو جهازك أو بياناتك خارج الصفحة.": "Of course… I only know what you entered in this form. I cannot access your files, device or information outside this page.", "أكمل نموذج التسجيل أولاً لأعرض لك ملخصاً لطيفاً من بياناتك.": "Complete the form first and I will show you a summary of your details.", "البرنامج": "Course", "المدة": "Duration", "المتدرب": "Trainee", "طريقة الدراسة": "Study mode", "الوقت والأيام": "Time and days", "وسيلة الدفع": "Payment method", "السعر قبل التخفيض": "Price before discount", "المبلغ المطلوب": "Amount due", "خطة الدفع": "Payment plan", "للتعديل: اضغط «السابق» للعودة إلى مقابلة الطرفية وتغيير الإجابات.": "To edit, select Previous to return to the terminal interview and change your answers.", "لا توجد خبرة": "No experience", "تم نسخ الملخص.": "Summary copied.", "تعذر النسخ التلقائي؛ استخدم إرسال واتساب.": "Automatic copy failed; use WhatsApp."});
Object.assign(i18n, {"مرحباً بك في": "Welcome to", "3 أشهر": "3 months", "400,000 ج.س": "SDG 400,000", "السعر الأساسي": "Base price", "جنيه سوداني": "Sudanese pounds", "الجنيه السوداني": "Sudanese Pound", "مبلغ التسجيل": "Enrollment fee", "الاسم كما يظهر في الهوية": "Name as shown on your ID", "Full name as on certificate": "Full name as shown on your certificate", "الهدف": "Goal", "الخبرة": "Experience", "اختر البرنامج التدريبي أولاً.": "Please choose a training course first.", "أكمل أسئلة الطرفية واحداً واحداً قبل الانتقال.": "Complete the terminal interview before continuing.", "تحقق من البريد الإلكتروني.": "Please check your email address.", "العمر يجب أن يكون بين 14 و100.": "Age must be between 14 and 100.", "أكمل طريقة الدراسة والوقت ومدة المحاضرة واختر يوماً واحداً على الأقل.": "Choose a study mode, time, session duration and at least one day.", "اختر وسيلة دفع واحدة.": "Please choose one payment method.", "وافق على شروط التسجيل للمتابعة.": "Please accept the enrollment terms to continue.", "أدخل كوداً رقمياً صحيحاً.": "Enter a valid numeric code.", "تم تفعيل الكود بنجاح — خصم": "Code applied successfully — discount", "الكود غير صحيح أو غير مفعّل. تحقق منه مع إدارة المركز.": "Invalid or inactive code. Please check with the center administration.", "لديك ملاحظات أو ظروف خاصة بالجدول؟": "Do you have schedule notes or special circumstances?", "الشروط والأحكام": "Terms and conditions", "رسالة التسجيل": "Enrollment message", "إرسال": "Send", "اختر": "Select", "مرحباً بك": "Welcome"});
const originalQuestionData=questions.map(q=>({...q,options:q.options?[...q.options]:undefined}));
function translateDynamic(root){if(!root||document.documentElement.lang!=='en')return;const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;while((n=w.nextNode())){const t=n.nodeValue.trim();if(i18n[t])n.nodeValue=n.nodeValue.replace(t,i18n[t]);}}
function translatePage(toEnglish){
 const root=document.body;const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let node;
 while((node=walker.nextNode())){const raw=node.nodeValue.trim();if(!raw)continue;if(toEnglish&&i18n[raw])node.nodeValue=node.nodeValue.replace(raw,i18n[raw]);else if(!toEnglish){const en=Object.entries(i18n).find(([,v])=>v===raw)?.[0];if(en)node.nodeValue=node.nodeValue.replace(raw,en);}}
 document.querySelectorAll('[placeholder]').forEach(el=>{const v=el.getAttribute('placeholder');if(toEnglish&&i18n[v]){el.dataset.arPlaceholder=v;el.placeholder=i18n[v]}else if(!toEnglish&&el.dataset.arPlaceholder){el.placeholder=el.dataset.arPlaceholder;delete el.dataset.arPlaceholder}});
 document.querySelectorAll('option').forEach(el=>{const v=el.textContent.trim();if(toEnglish&&i18n[v]){el.dataset.arText=v;el.textContent=i18n[v]}else if(!toEnglish&&el.dataset.arText){el.textContent=el.dataset.arText;delete el.dataset.arText}});
 questions.forEach((q,i)=>{const orig=originalQuestionData[i];q.label=toEnglish?(i18n[orig.label]||orig.label):orig.label;if(orig.placeholder)q.placeholder=toEnglish?(i18n[orig.placeholder]||orig.placeholder):orig.placeholder;if(orig.options)q.options=orig.options.map(x=>toEnglish?(i18n[x]||x):x)});
 const english=document.documentElement.lang!=='en';document.documentElement.lang=toEnglish?'en':'ar';document.documentElement.dir=toEnglish?'ltr':'rtl';
 const toggle=document.getElementById('languageToggle');if(toggle)toggle.textContent=toEnglish?'عربي':'EN';document.title=toEnglish?'Al Harith Training Center | Cyber Security':'مركز الحارث للتدريب | Cyber Security';
 const h=document.querySelector('.hero-copy h1');if(h)h.innerHTML=toEnglish?'<span class="terminal-prompt">root@alharith:~$</span><br>Start your journey in<br><em>Cybersecurity</em>':'<span class="terminal-prompt">root@alharith:~$</span><br>ابدأ رحلتك في<br><em>الأمن السيبراني</em>';
 const hp=document.querySelector('.hero-copy p');if(hp)hp.textContent=toEnglish?'Practical training paths in cybersecurity and ethical hacking.':'مسارات تدريب عملية في الأمن السيبراني واختبار الاختراق الأخلاقي.';
 const label=document.getElementById('progressLabel');if(label&&toEnglish){const map={'الخطوة 1 من 4 — اختيار المسار':'Step 1 of 4 — Choose a track','الخطوة 2 من 4 — طرفية البيانات':'Step 2 of 4 — Your details','الخطوة 3 من 4 — الجدول والتوقيت':'Step 3 of 4 — Schedule','الخطوة 4 من 4 — المراجعة والدفع':'Step 4 of 4 — Review & payment'};label.textContent=map[label.textContent]||'Enrollment progress'}else if(label&&!toEnglish)showStep(current);
 questionIndex=questionIndex;renderQuestion();if(window.lucide)lucide.createIcons();
}
document.getElementById('languageToggle')?.addEventListener('click',()=>translatePage(document.documentElement.lang!=='en'));
function updateInstallments(){const n=Number(form.querySelector('[name="installments"]:checked')?.value||1),total=totalPrice(),portion=Math.floor(total/n),rest=total-portion*(n-1);const usd=checked('currency')==='دولار أمريكي (USD)';document.getElementById('installmentBreakdown').textContent=usd?'قيمة الدفعات بالدولار تُحدد بعد اعتماد السعر من المركز.':(n===1?`دفعة واحدة: ${money(total)}`:`${n} دفعات: ${Array.from({length:n},(_,i)=>money(i===n-1?rest:portion)).join(' + ')}`);}
form.querySelectorAll('[name="installments"]').forEach(r=>r.addEventListener('change',updateInstallments));form.querySelectorAll('[name="course"]').forEach(r=>r.addEventListener('change',updateInstallments));currencyRadios.forEach(r=>r.addEventListener('change',updateInstallments));
const originalUpdatePrice=updatePrice;updatePrice=function(){originalUpdatePrice();updateInstallments();};updateInstallments();
const originalRenderSummary=renderSummary;renderSummary=function(){originalRenderSummary();const n=Number(form.querySelector('[name="installments"]:checked')?.value||1);const breakdown=document.getElementById('installmentBreakdown')?.textContent||'';document.getElementById('checkoutSummary').insertAdjacentHTML('beforeend',`<div class="summary-row"><span>خطة الدفع</span><b>${n} ${n===1?'دفعة':n===2?'دفعتان':'دفعات'} — ${escapeHtml(breakdown)}</b></div>`);};
// Add temporary local reference to the WhatsApp message. It is not a server-backed enrollment number.
function temporaryRef(){const d=new Date();return 'HAR-'+d.getFullYear()+'-'+Math.random().toString(36).slice(2,7).toUpperCase();}
const originalBuildMessage=buildRegistrationMessage;buildRegistrationMessage=function(){const n=Number(form.querySelector('[name="installments"]:checked')?.value||1);return `رقم الطلب المؤقت: ${temporaryRef()} (مرجع محلي غير محفوظ على خادم)\nخطة الدفع: ${n} دفعة\n${originalBuildMessage()}`;};
document.querySelectorAll('[data-chat]').forEach(btn=>btn.addEventListener('click',()=>{const msg=`مرحباً بالمطور، ${btn.dataset.chat}\nمن صفحة مركز الحارث للتدريب.`;window.open('https://wa.me/249923915072?text='+encodeURIComponent(msg),'_blank','noopener');}));

let deferredInstall=null;window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferredInstall=e;let b=document.getElementById('installPwaBtn');if(b)b.hidden=false;});document.getElementById('installPwaBtn')?.addEventListener('click',async()=>{if(!deferredInstall){alert('يمكن تثبيت الموقع من قائمة المتصفح: Install app / إضافة إلى الشاشة الرئيسية.');return;}deferredInstall.prompt();await deferredInstall.userChoice;deferredInstall=null;});

Object.assign(i18n,{
'تم تجهيز طلب تسجيلك':'Your enrollment request is ready','راجع الملخص ثم اختر طريقة الإرسال المناسبة. لم يتم إرسال أي شيء بعد، ولن يتم تأكيد التسجيل إلا بعد مراجعة المركز والتواصل معك.':'Review your summary and choose a delivery method. Nothing has been sent yet. Enrollment is confirmed only after the center reviews your request and contacts you.',
'اختر طريقة إرسال الطلب':'Choose how to send your request','اختر طريقة إرسال الطلب أو حفظ نسخته':'Choose how to send your request or save a copy','كل طريقة لها متطلبات مختلفة حسب جهازك والمتصفح.':'Each method has different requirements depending on your device and browser.',
'رسالة نصية عبر واتساب':'WhatsApp text message','يفتح واتساب برسالة جاهزة. راجع النص ثم اضغط «إرسال» بنفسك. قد لا تعمل الرسائل الطويلة جداً بسبب حدود الرابط.':'Opens WhatsApp with a prepared message. Review it and press Send yourself. Very long messages may exceed link limits.',
'المتابعة برسالة نصية':'Continue with text message','إرسال الطلب عبر واتساب':'Send request via WhatsApp','ملف PDF':'PDF file','نسخة PDF منسقة تُحفظ على جهازك للاحتفاظ بها أو طباعتها. هذا الخيار لا يفتح واتساب ولا يرسل الملف إلى المركز.':'A formatted PDF saved locally for your records or printing. This option does not open WhatsApp or send the file to the center.',
'حفظ ملف PDF':'Save PDF','تنزيل ملف PDF':'Download PDF','صورة للطلب':'Request image','صورة أنيقة لملخص التسجيل تُحفظ على جهازك فقط. لا يتم إرسال الصورة إلى المركز.':'A formatted enrollment summary image saved only on your device. It is not sent to the center.',
'حفظ صورة الطلب':'Save request image','تنزيل صورة الطلب':'Download request image','خصوصيتك: يتم إنشاء الملفات داخل المتصفح ولا تُرفع إلى خادم من خلال هذا الموقع. لا يتم إرسال بيانات الطلب إلى المركز إلا عند إرسال رسالة واتساب بنفسك.':'Privacy: Files are created locally and are not uploaded. The request reaches the center only when you send the WhatsApp message yourself.',
'هذا طلب مبدئي. فتح واتساب أو حفظ PDF أو صورة لا يعني أن المركز استلم الطلب. أرسل رسالة واتساب بنفسك، وانتظر مراجعة الإدارة وتأكيدها.':'This is a preliminary request. Opening WhatsApp or saving a PDF or image does not mean the center received it. Send the WhatsApp message yourself and wait for review and confirmation.',
'العودة لتعديل الطلب':'Return to edit request','تم تجهيز الطلب محلياً — بانتظار اختيار طريقة الإرسال.':'Request prepared locally — waiting for your delivery choice.',
'لا يوجد خادم أو قاعدة بيانات. يمكن حفظ تقدمك مؤقتاً داخل جلسة هذا المتصفح لتجنب فقدان البيانات؛ لا تحفظ بيانات دفع أو كلمات مرور. يمكنك مسح البيانات من زر المسح أدناه.':'No backend or database is used. Your progress may be saved temporarily in this browser session; no payment credentials or passwords are saved. Use the clear button below to erase it.',
'مسح بيانات هذه الجلسة':'Clear this session data','الحفظ التلقائي للجلسة مفعّل':'Session autosave is enabled','تم حفظ تقدمك في جلسة المتصفح الحالية.':'Your progress was saved in this browser session.',
'تم مسح بيانات الجلسة.':'Session data cleared.','السعر المعروض بالجنيه السوداني؛ السعر النهائي والخصم يعتمدهما المركز.':'The displayed price is in SDG; the center confirms the final price and discount.',
'الكود يعرض خصماً مبدئياً فقط؛ لا يمكن التحقق منه بأمان دون خادم، وتعتمد القيمة النهائية بعد مراجعة إدارة المركز.':'The code displays a preliminary discount only. It cannot be securely validated without a backend; the center confirms the final amount.',
'اختيار وسيلة الدفع لا يعني تنفيذ عملية دفع أو تأكيدها.':'Selecting a payment method does not make or confirm a payment.',
'تُرسل تفاصيل الحساب أو رقم التحويل بعد مراجعة طلب التسجيل والتواصل مع المركز. اختيار وسيلة الدفع لا يعني تنفيذ عملية دفع أو تأكيدها.':'Account or transfer details are provided after review. Selecting a payment method does not make or confirm a payment.',
'تجهيز الطلب والانتقال لصفحة الشكر':'Prepare request and continue to confirmation page',
'المبلغ المطلوب':'Amount due','السعر قبل التخفيض':'Price before discount'
});

Object.assign(i18n,{
'المتطلبات: لا توجد خبرة سابقة':'Prerequisites: No prior experience required','المخرجات: أساس تقني متين ومهارات استخدام Linux':'Outcomes: Strong technical foundation and Linux skills',
'المتطلبات: إلمام أساسي بالحاسوب':'Prerequisites: Basic computer literacy','المخرجات: فهم الشبكات ومبادئ الدفاع السيبراني':'Outcomes: Networking knowledge and cybersecurity defense fundamentals',
'المتطلبات: أساسيات الشبكات وLinux':'Prerequisites: Networking and Linux fundamentals','المخرجات: تنفيذ تدريبات داخل مختبرات مصرح بها وإعداد تقارير':'Outcomes: Authorized lab practice and professional reporting',
'لا يوجد خادم خلفي أو قاعدة بيانات. يمكن تخزين تقدمك مؤقتاً في sessionStorage داخل تبويب المتصفح الحالي، ويمكن مسحه من النموذج. لا تُرفع الملفات المنشأة من الموقع إلى خادم.':'There is no backend or database. Progress may be stored temporarily in sessionStorage in this browser tab and can be cleared from the form. Files created by the site are not uploaded to a server.',
'هل يرسل الموقع الطلب تلقائياً؟':'Does the site send the request automatically?','لا. رسالة واتساب هي الخيار الوحيد لإرسال الطلب إلى المركز، ويجب أن تضغط إرسال بنفسك. PDF والصورة للحفظ الشخصي فقط ولا يتم إرسالهما إلى المركز. لا يستطيع الموقع التحقق من استلام المركز للطلب.':'No. WhatsApp text is the only way to send the request to the center, and you must press Send yourself. PDF and image are for personal saving only and are not sent to the center. The website cannot verify receipt.',
'حالة الطلب: تم التجهيز محلياً — بانتظار اختيار طريقة الإرسال.':'Status: Prepared locally — waiting for your delivery choice.',
'تم فتح واتساب برسالة جاهزة. راجع البيانات واضغط إرسال بنفسك؛ لم يتم تأكيد استلام المركز.':'WhatsApp opened with a prepared message. Review the details and press Send yourself; receipt by the center is not confirmed.',
'تم إنشاء الملف على جهازك. نزّله من الرابط ثم أرفقه يدوياً في محادثة واتساب المفتوحة واضغط إرسال.':'The file was created on your device. Download it, attach it manually in the open WhatsApp chat and press Send.',
'الرسالة طويلة وقد لا تفتح بشكل موثوق كرابط واتساب. اختر PDF أو صورة بدلاً منها.':'The message is too long and may not open reliably as a WhatsApp link. Choose PDF or image instead.',
'تعذر إنشاء الملف في هذا المتصفح. استخدم إرسال النص أو جرّب متصفحاً حديثاً.':'Could not create the file in this browser. Use text delivery or try a modern browser.',
'أدخل رقم هاتف صحيحاً مع رمز الدولة عند الحاجة.':'Enter a valid phone number, including the country code when needed.',
'توزيع الدفعات':'Installment breakdown','يحدد بالدولار بعد التنسيق مع المركز':'To be determined in USD with the center'
});

Object.assign(i18n,{'نسخ نص الطلب':'Copy request text','فتح محادثة واتساب لإرفاق الملف':'Open WhatsApp chat to attach the file','تم نسخ نص الطلب. يمكنك لصقه في محادثة واتساب وإرساله بنفسك.':'Request text copied. Paste it into WhatsApp and send it yourself.','تعذر النسخ التلقائي. استخدم خيار PDF أو الصورة، أو حاول من متصفح آمن عبر HTTPS.':'Automatic copy failed. Use PDF or image, or try a secure HTTPS browser.'});


/* V10: lightweight Matrix rain background, capped for mobile performance. */
(function initMatrixRain(){
 if(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)return;
 const canvas=document.createElement('canvas');canvas.className='matrix-rain';canvas.setAttribute('aria-hidden','true');
 document.body.prepend(canvas);
 const ctx=canvas.getContext('2d',{alpha:true});if(!ctx)return;
 let width=0,height=0,dpr=1,columns=[],lastFrame=0,raf=0;
 const glyphs='010101001101010101001101';
 function resize(){
  dpr=Math.min(window.devicePixelRatio||1,1.25);width=window.innerWidth;height=window.innerHeight;
  canvas.width=Math.max(1,Math.floor(width*dpr));canvas.height=Math.max(1,Math.floor(height*dpr));
  canvas.style.width=width+'px';canvas.style.height=height+'px';ctx.setTransform(dpr,0,0,dpr,0,0);
  const count=Math.ceil(width/22);columns=Array.from({length:count},()=>Math.random()*-height/16);
 }
 function draw(now){
  raf=0;if(document.hidden)return;
  if(now-lastFrame<55){raf=requestAnimationFrame(draw);return;}lastFrame=now;
  ctx.fillStyle='rgba(2,9,5,.105)';ctx.fillRect(0,0,width,height);
  ctx.font='12px Fira Code,monospace';ctx.textAlign='center';
  for(let i=0;i<columns.length;i++){
   const x=i*22+11,y=columns[i]*16;
   ctx.fillStyle=(i%5===0)?'rgba(116,255,170,.78)':'rgba(42,220,112,.46)';
   ctx.fillText(glyphs[(Math.floor(columns[i])+i)%glyphs.length],x,y);
   if(y>height&&Math.random()>.975)columns[i]=Math.random()*-18;
   columns[i]+=.42+(i%4)*.07;
  }
  raf=requestAnimationFrame(draw);
 }
 resize();window.addEventListener('resize',resize,{passive:true});
 document.addEventListener('visibilitychange',()=>{if(document.hidden){if(raf)cancelAnimationFrame(raf);raf=0;}else if(!raf)raf=requestAnimationFrame(draw);});
 raf=requestAnimationFrame(draw);
})();
