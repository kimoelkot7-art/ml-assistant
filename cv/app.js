(function(){
'use strict';

/* anonymous counter: 3 numbers only (opens, started, pdf). No IP, no name, no cookie. */
var CNT=(function(){
 var NS=/github\.io$/.test(location.hostname)?'mlcv-k7q3x9':'mlcv-test';
 var off=false;try{if(/[?&]nocount=1/.test(location.search))localStorage.setItem('cvbuilder.nocount','1');if(/[?&]nocount=0/.test(location.search))localStorage.removeItem('cvbuilder.nocount');off=localStorage.getItem('cvbuilder.nocount')==='1'}catch(e){}
 function hit(k){if(off)return;try{fetch('https://abacus.jasoncameron.dev/hit/'+NS+'/'+k,{keepalive:true,mode:'cors'}).catch(function(){})}catch(e){}}
 function once(k,flag,perDay){var v='';try{v=localStorage.getItem(flag)||''}catch(e){}var d=perDay?new Date().toISOString().slice(0,10):'1';if(v===d)return;try{localStorage.setItem(flag,d)}catch(e){}hit(k)}
 var lastPdf=0;
 window.addEventListener('beforeprint',function(){var n=Date.now();if(n-lastPdf<10000)return;lastPdf=n;hit('pdf')});
 once('visit','cvbuilder.c.visit',true);
 return {start:function(){once('start','cvbuilder.c.start',false)}};
})();
var KEY='cvbuilder.v1', AIKEY='cvbuilder.ai';
var BUILTIN_KEY='';
var GROQ_KEY='';
var GROQ_MODEL='openai/gpt-oss-120b';
var GROQ_URL='https://api.groq.com/openai/v1/chat/completions';
var lastVia='';
/* keys live on the proxy Worker, never in this page */
var PROXIES=['https://mlcv-proxy.nova-agentdesk.workers.dev','https://mlcv-proxy-b.nova-agentdesk.workers.dev'];
function proxyGenerate(body,cb){
 var i=0;
 function next(last){
  if(i>=PROXIES.length){cb(last||{netErr:'proxy'});return}
  var host=PROXIES[i++];
  aiPost(host+'/api/generate',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)},'',function(e,out){
   if(!e&&out){cb(null,out);return}
   next(e);
  },70000);
 }
 next(null);
}
var T={
ar:{appName:'منشئ السيرة الذاتية',pdf:'تحميل PDF',tabEdit:'البيانات',tabDesign:'التصميم',tabAi:'مساعد الذكاء الاصطناعي',tabChat:'مساعد المحادثة',tabPreview:'معاينة',
 uiLangBtn:'English',cvLang:'لغة السيرة',template:'القالب',accent:'اللون',font:'الخط',size:'حجم الخط',
 tClassic:'كلاسيكي',tModern:'عصري',tCompact:'مضغوط',
 personal:'البيانات الشخصية',name:'الاسم الكامل',jobTitle:'المسمى الوظيفي',email:'البريد الإلكتروني',phone:'الهاتف',location:'المدينة / الدولة',link:'رابط (لينكدإن / موقع)',
 summary:'نبذة مختصرة',experience:'الخبرات',education:'التعليم',skills:'المهارات',languages:'اللغات',projects:'المشاريع',
 role:'المسمى',company:'الشركة',period:'الفترة (مثال: 2021 - 2024)',details:'التفاصيل (كل سطر نقطة)',degree:'الدرجة / التخصص',school:'الجامعة / المعهد',
 skillsHint:'اكتب المهارات مفصولة بفاصلة أو سطر جديد',langName:'اللغة',langLevel:'المستوى',projName:'اسم المشروع',projLink:'الرابط',
 add:'+ إضافة',remove:'حذف',up:'أعلى',down:'أسفل',
 exportJson:'تصدير JSON',importJson:'استيراد JSON',reset:'مسح كل البيانات',loadExample:'تحميل مثال',
 saveNote:'الحفظ تلقائي داخل متصفحك فقط. لا يتم رفعه ولا مزامنته، وممكن يختفي لو مسحت بيانات المتصفح. صدّر ملف JSON كنسخة احتياطية، وانتبه: الملف فيه كل بيانات سيرتك.',
 atsNote:'القوالب مصممة لتكون ATS-friendly: عمود واحد، بدون جداول أو أيقونات أو صور، وعناوين أقسام قياسية، ونص حقيقي قابل للتحديد. لكن لا أحد يضمن قبولها في كل أنظمة الفرز.',
 pdfNote:'اختر "حفظ كـ PDF" من نافذة الطباعة. الحجم A4.',
 confirmReset:'هتمسح كل البيانات المحفوظة. متأكد؟',imported:'تم الاستيراد',badFile:'ملف غير صالح',
 aiTitle:'مساعد الذكاء الاصطناعي (اختياري)',aiIntro:'التطبيق فيه مفتاح جاهز بيشتغل على طول من غير أي إعداد. ولو حبيت تستخدم مفتاحك الخاص، الصقه هنا وهو اللي هيشتغل بدل المفتاح الجاهز، وبيتحفظ في المتصفح ده بس.',
 provider:'المزوّد',apiKey:'مفتاح API',model:'النموذج',clearKey:'مسح المفتاح',aiText:'النص (نقطة خبرة أو نبذة)',improve:'حسّن النص',writeSum:'اكتب نبذة من بياناتي',useSum:'استخدمها كنبذة',copy:'نسخ',
 switchProv:'بجرّب المساعد الاحتياطي…',aiPrivacy:'عند الضغط، النص المكتوب (أو بيانات سيرتك عند "اكتب نبذة") يُرسل لمزوّد الخدمة الذي اخترته.',
 modelHint:'اسم النموذج ده مش متاح دلوقتي. غيّر خانة «النموذج» لاسم النموذج الحالي عند المزوّد (الافتراضي الجديد اتحط تلقائياً) وجرب تاني.',
 noKey:'اكتب المفتاح أولاً.',working:'جارٍ العمل...',
 corsErr:'فشل الطلب. غالباً المتصفح حجب الاتصال (CORS) أو لا يوجد إنترنت أو المفتاح غير صحيح.',
 netErr:'مفيش اتصال بالسيرفر. اتأكد من الإنترنت وجرب تاني. لو الإنترنت شغال، شوف لو فيه مانع إعلانات أو وضع توفير بيانات في المتصفح بيقطع الطلب.',
 timeoutErr:'السيرفر ماردش في 45 ثانية. جرب تاني.',
 badKey:'المفتاح مرفوض. اتأكد إنه مفتاح Gemini صح من aistudio.google.com.',
 quotaErr:'وصلت لحد الاستخدام المسموح للمفتاح ده. استنى شوية أو جرب مفتاح تاني.',
 notJson:'السيرفر رد برد مش مفهوم (مش JSON).',
 emptyAns:'السيرفر رجّع رد فاضي من غير نص. جرب تاني أو قصّر النص.',
 keyChars:'المفتاح فيه حرف مخفي أو مسافة، غالباً جاي مع النسخ. امسح المفتاح والصقه تاني.',
 apiErr:'رد المزوّد برسالة خطأ: ',
 sections:{summary:'نبذة مختصرة',experience:'الخبرة العملية',education:'التعليم',skills:'المهارات',languages:'اللغات',projects:'المشاريع'}},
en:{appName:'CV Builder',pdf:'Download PDF',tabEdit:'Content',tabDesign:'Design',tabAi:'AI helper',tabChat:'Chat assistant',tabPreview:'Preview',
 uiLangBtn:'العربية',cvLang:'CV language',template:'Template',accent:'Accent colour',font:'Font',size:'Font size',
 tClassic:'Classic',tModern:'Modern',tCompact:'Compact',
 personal:'Personal info',name:'Full name',jobTitle:'Job title',email:'Email',phone:'Phone',location:'City / Country',link:'Link (LinkedIn / website)',
 summary:'Summary',experience:'Experience',education:'Education',skills:'Skills',languages:'Languages',projects:'Projects',
 role:'Role',company:'Company',period:'Period (e.g. 2021 - 2024)',details:'Details (one bullet per line)',degree:'Degree / major',school:'University / school',
 skillsHint:'Separate skills with commas or new lines',langName:'Language',langLevel:'Level',projName:'Project name',projLink:'Link',
 add:'+ Add',remove:'Remove',up:'Up',down:'Down',
 exportJson:'Export JSON',importJson:'Import JSON',reset:'Clear all data',loadExample:'Load example',
 saveNote:'Saved automatically in this browser only. It is not uploaded or synced, and it can disappear if you clear browser data. Export a JSON file as a backup, and note that the file contains your full CV.',
 atsNote:'Templates are designed to be ATS-friendly: single column, no tables, icons or images, standard section headings, real selectable text. No tool can guarantee every parser will accept a CV.',
 pdfNote:'Choose "Save as PDF" in the print dialog. Size is A4.',
 confirmReset:'This deletes all saved data. Sure?',imported:'Imported',badFile:'Invalid file',
 aiTitle:'AI helper (optional)',aiIntro:'A ready key is built in, so the AI works with no setup. If you paste your own key, yours is used instead, and it stays in this browser.',
 provider:'Provider',apiKey:'API key',model:'Model',clearKey:'Remove key',aiText:'Text (a bullet or a summary)',improve:'Improve text',writeSum:'Write a summary from my CV',useSum:'Use as summary',copy:'Copy',
 switchProv:'Trying the backup assistant...',aiPrivacy:'When you click, the text (or your CV data for "write a summary") is sent to the provider you chose.',
 modelHint:'This model name is not available any more. Change the Model field to the provider\'s current model name (the new default is set automatically) and try again.',
 noKey:'Enter a key first.',working:'Working...',
 corsErr:'Request failed. Most likely the browser blocked the call (CORS), you are offline, or the key is wrong.',
 netErr:'No connection to the server. Check your internet and try again. If you are online, an ad blocker or the browser data-saver may be cutting the request.',
 timeoutErr:'The server did not answer within 45 seconds. Try again.',
 badKey:'The key was rejected. Make sure it is a valid Gemini key from aistudio.google.com.',
 quotaErr:'This key has hit its usage limit. Wait a bit or use another key.',
 notJson:'The server answered with something the app could not read (not JSON).',
 emptyAns:'The server returned an empty answer. Try again or shorten the text.',
 keyChars:'The key has a hidden character or a space, usually picked up when copying. Clear it and paste the key again.',
 apiErr:'The provider returned an error: ',
 sections:{summary:'Summary',experience:'Experience',education:'Education',skills:'Skills',languages:'Languages',projects:'Projects'}}
};
var FONTS={
 'Noto Kufi':'"Noto Kufi Arabic",Arial,sans-serif',
 'Noto Naskh':'"Noto Naskh Arabic",Georgia,serif',
 Arial:'Arial,Helvetica,"Noto Kufi Arabic",sans-serif',
 Georgia:'Georgia,"Times New Roman","Noto Naskh Arabic",serif',
 Times:'"Times New Roman",Times,"Noto Naskh Arabic",serif',
 Calibri:'Calibri,Carlito,Arial,"Noto Kufi Arabic",sans-serif'};
var COLORS=['#1f3a5f','#0b6e4f','#7a1f3d','#b45309','#374151','#1d4ed8','#000000'];

function blank(){return {uiLang:'ar',cvLang:'ar',template:'classic',accent:'#1f3a5f',font:'Noto Kufi',size:11,
 p:{name:'',title:'',email:'',phone:'',location:'',link:''},summary:'',
 experience:[],education:[],skills:'',languages:[],projects:[]};}
function example(lang){
 var ar=lang==='ar';
 return {uiLang:S.uiLang,cvLang:lang,template:S.template,accent:S.accent,font:S.font,size:S.size,
 p:ar?{name:'سارة أحمد',title:'محاسبة أولى',email:'sara.example@example.com',phone:'+20 100 000 0000',location:'القاهرة، مصر',link:'linkedin.com/in/sara-example'}
     :{name:'Sara Ahmed',title:'Senior Accountant',email:'sara.example@example.com',phone:'+20 100 000 0000',location:'Cairo, Egypt',link:'linkedin.com/in/sara-example'},
 summary:ar?'محاسبة بخبرة ٨ سنوات في الحسابات والتقارير المالية وإعداد الميزانيات، أبحث عن دور قيادي في فريق مالي.'
   :'Accountant with 8 years of experience in general ledger, financial reporting and budgeting, looking for a lead role in a finance team.',
 experience:ar?[{role:'محاسبة أولى',company:'شركة النيل للتجارة',period:'2020 - الآن',details:'إعداد التقارير المالية الشهرية\nتقليل وقت الإقفال الشهري من ٩ إلى ٥ أيام\nالتنسيق مع المراجع الخارجي (Excel, SAP)'},
   {role:'محاسبة',company:'مؤسسة الدلتا',period:'2016 - 2020',details:'مسك دفاتر الحسابات والموردين\nمطابقة الحسابات البنكية'}]
  :[{role:'Senior Accountant',company:'Nile Trading Co.',period:'2020 - Present',details:'Prepared monthly financial reports\nCut month-end close from 9 to 5 days\nWorked with external auditors (Excel, SAP)'},
   {role:'Accountant',company:'Delta Group',period:'2016 - 2020',details:'Maintained payables and general ledger\nReconciled bank accounts'}],
 education:ar?[{degree:'بكالوريوس تجارة - محاسبة',school:'جامعة القاهرة',period:'2012 - 2016',details:''}]
  :[{degree:'BCom in Accounting',school:'Cairo University',period:'2012 - 2016',details:''}],
 skills:ar?'Excel, SAP, الميزانيات, التقارير المالية, IFRS':'Excel, SAP, Budgeting, Financial reporting, IFRS',
 languages:ar?[{name:'العربية',level:'اللغة الأم'},{name:'English',level:'جيد جداً'}]:[{name:'Arabic',level:'Native'},{name:'English',level:'Fluent'}],
 projects:ar?[{name:'أتمتة تقرير المصروفات',link:'',details:'قالب Excel يوفر ١٠ ساعات شهرياً'}]:[{name:'Expense report automation',link:'',details:'Excel template that saves 10 hours a month'}]};
}
/* ===== translate CV content ===== */
var TLF={experience:['role','company','period','details'],education:['degree','school','period','details'],languages:['name','level'],projects:['name','details']};
var TLSEC=['p','summary','experience','education','skills','languages','projects'];
var tlTok=0;
function tlHas(){return !!(S.p.name||S.p.title||S.summary||S.skills||S.experience.length||S.education.length||S.languages.length||S.projects.length)}
function tlSrc(){
 var o={p:{name:S.p.name||'',title:S.p.title||'',location:S.p.location||''},summary:S.summary||'',skills:S.skills||''};
 Object.keys(TLF).forEach(function(k){o[k]=S[k].map(function(e){var r={};TLF[k].forEach(function(f){r[f]=e[f]||''});return r})});
 return o;
}
function tlDg(x){return (String(x||'').replace(/[\u0660-\u0669]/g,function(c){return c.charCodeAt(0)-1632}).replace(/[\u06f0-\u06f9]/g,function(c){return c.charCodeAt(0)-1776}).match(/\d+/g)||[]).join(',')}
function tlPer(v,to){return to==='ar'?v.replace(/\b(present|now|current|ongoing|to date)\b/ig,'الآن'):v.replace(/(الآن|حاليا|حالياً|حتى الآن|لحد دلوقتي)/g,'Present')}
function tlCheck(src,out,to){
 function fail(w){return {ok:false,why:w}}
 if(!out||typeof out!=='object')return fail('shape');
 var res={p:{},summary:'',skills:''};
 function pair(a,b,path){
  if(typeof b!=='string')return 'type '+path;
  if(!a&&b.trim())return 'added '+path;
  if(tlDg(a)!==tlDg(b))return 'digits '+path;
  return '';
 }
 var e;
 if(!out.p||typeof out.p!=='object')return fail('p');
 for(var f in src.p){e=pair(src.p[f],out.p[f],'p.'+f);if(e)return fail(e);res.p[f]=out.p[f].trim()}
 e=pair(src.summary,out.summary,'summary');if(e)return fail(e);res.summary=out.summary.trim();
 e=pair(src.skills,out.skills,'skills');if(e)return fail(e);res.skills=out.skills.trim();
 for(var k in TLF){
  if(!Array.isArray(out[k])||out[k].length!==src[k].length)return fail('len '+k);
  res[k]=[];
  for(var i=0;i<src[k].length;i++){
   var r={};
   for(var j=0;j<TLF[k].length;j++){var fl=TLF[k][j];if(!out[k][i]||typeof out[k][i]!=='object')return fail('item '+k);e=pair(src[k][i][fl],out[k][i][fl],k+'.'+i+'.'+fl);if(e)return fail(e);r[fl]=out[k][i][fl].trim();if(fl==='period')r[fl]=tlPer(r[fl],to)}
   res[k].push(r);
  }
 }
 var rl=tlLangOf(res);if(rl&&rl!==to)return fail('language');
 return {ok:true,res:res};
}
function tlParse(t){
 t=String(t||'').trim().replace(/^```(?:json)?/i,'').replace(/```$/,'').trim();
 try{return JSON.parse(t)}catch(e){}
 var a=t.indexOf('{'),b=t.lastIndexOf('}');if(a>-1&&b>a){try{return JSON.parse(t.slice(a,b+1))}catch(e){}}
 return null;
}
function tlText(sec,d){
 var out=[];
 function ln(a){a=a.filter(function(x){return x&&String(x).trim()});return a.join('\n')}
 if(sec==='p')return ln([d.p.name,d.p.title,d.p.location]);
 if(sec==='summary'||sec==='skills')return d[sec]||'';
 return (d[sec]||[]).map(function(e){return ln(TLF[sec].map(function(f){return e[f]}))}).join('\n\n');
}
function tlSnap(){
 return JSON.parse(JSON.stringify({p:S.p,summary:S.summary,experience:S.experience,education:S.education,skills:S.skills,languages:S.languages,projects:S.projects}));
}
function tlLoad(o){S.p=o.p;S.summary=o.summary;S.experience=o.experience;S.education=o.education;S.skills=o.skills;S.languages=o.languages;S.projects=o.projects}
function tlRefresh(){autoFont();rebuild();render()}
function tlTexts(){
 var ar=S.uiLang==='ar';
 return ar?{h:'ترجمة السيرة',busy:'بترجم السيرة… ممكن تاخد لحظات.',noKey:'الترجمة محتاجة مفتاح الذكاء الاصطناعي. حطه في تاب «مساعد الذكاء الاصطناعي» وارجع جرب تاني. السيرة زي ما هي.',empty:'السيرة فاضية، اكتب بياناتك الأول.',orig:'الأصل',tr:'الترجمة',all:'اقبل الكل',sec:'اقبل القسم',done:'اتطبق ✓',cancel:'إلغاء',close:'قفل',retry:'جرب تاني',fail:'الترجمة مطلعتش سليمة (',failEnd:'). مفيش حاجة اتغيرت في السيرة.',note:'راجع الترجمة. مفيش حاجة بتتغير في السيرة غير لما تقبل. النسخة الأصلية بتتحفظ وتقدر ترجع لها.',
  names:{p:'البيانات الشخصية',summary:'النبذة',experience:'الخبرات',education:'التعليم',skills:'المهارات',languages:'اللغات',projects:'المشاريع'}}
 :{h:'Translate CV',busy:'Translating your CV… this can take a moment.',noKey:'Translation needs your AI key. Add it in the AI assistant tab and try again. Your CV is unchanged.',empty:'Your CV is empty. Add your details first.',orig:'Original',tr:'Translation',all:'Accept all',sec:'Accept section',done:'Applied ✓',cancel:'Cancel',close:'Close',retry:'Try again',fail:'The translation came back invalid (',failEnd:'). Nothing in your CV changed.',note:'Review the translation. Nothing changes in your CV until you accept. The original is kept and you can switch back.',
  names:{p:'Personal',summary:'Summary',experience:'Experience',education:'Education',skills:'Skills',languages:'Languages',projects:'Projects'}};
}
var tlUiPrev=null,tlApplied=false;
function tlClose(){tlTok++;if(tlUiPrev&&!tlApplied){S.uiLang=tlUiPrev;tlUiPrev=null;rebuild();render()}tlUiPrev=null;var o=document.getElementById('tlSheet');if(o)o.remove()}
function tlShell(){
 var o=document.getElementById('tlSheet');if(o)o.remove();
 var d=document.createElement('div');d.id='tlSheet';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');d.dir=S.uiLang==='ar'?'rtl':'ltr';
 d.innerHTML='<div class="pdf-card tl-card"></div>';
 d.onclick=function(e){if(e.target===d)tlClose()};
 document.body.appendChild(d);return d.firstChild;
}
function tlMsg(text,btns){
 var T2=tlTexts(),c=tlShell();
 c.innerHTML='<h3></h3><p class="tl-p"></p><div class="pdf-act"></div>';
 c.querySelector('h3').textContent=T2.h;c.querySelector('p').textContent=text;
 (btns||[{t:T2.close,f:tlClose}]).forEach(function(b){var x=document.createElement('button');x.className='btn'+(b.p?' primary':'');x.textContent=b.t;x.onclick=b.f;c.querySelector('.pdf-act').appendChild(x)});
}
function startTranslate(auto){
 var T2=tlTexts();
 var say=auto?tlNote:tlMsg;
 if(!tlHas()){say(T2.empty);return}
 if(!chatKey()){say(T2.noKey);return}
 var from=S.cvLang,to=from==='ar'?'en':'ar',my=++tlTok;
 var src=tlSrc();
 var A=from==='ar'?'Arabic':'English',B=to==='ar'?'Arabic':'English';
 var prompt='Translate this CV content from '+A+' to '+B+' for a professional CV. Return ONLY one JSON object with exactly the same keys, the same nested structure and the same array lengths as the input. Rules: translate faithfully; never add, drop or infer any fact; keep every number and year exactly (same digits, you may write them with western digits); an empty string stays empty; transliterate person names and company, school and university names into natural '+B+' (for example the Arabic name of a company becomes a natural English company name such as "Al Nour Company", not a literal word-by-word translation); translate job titles, degrees and skills literally and never add a word that is not in the source (no added rank or descriptor such as specialist, senior, manager or representative); keep technical terms, tools and product names as they are; translate current-date words like "now" or "present" ("الآن" is "Present"); keep line breaks inside text fields (one bullet per line); skills stay comma-separated; keep it concise CV style. Do not add commentary.\n\nINPUT JSON:\n'+JSON.stringify(src);
 say(T2.busy,[{t:T2.cancel,f:function(){tlTok++;if(auto)tlNoteHide();else tlClose()}}]);
 chatAi(prompt,null,function(out,err){
  if(my!==tlTok)return;
  if(err){say(err,[{t:T2.retry,p:1,f:function(){startTranslate(auto)}},{t:T2.close,f:auto?tlNoteHide:tlClose}]);return}
  var v=tlCheck(src,tlParse(out),to);
  if(!v.ok){say(T2.fail+v.why+T2.failEnd,[{t:T2.retry,p:1,f:function(){startTranslate(auto)}},{t:T2.close,f:auto?tlNoteHide:tlClose}]);return}
  if(auto){tlApplyAll(v.res,from,to);return}
  tlReview(src,v.res,from,to);
 },{json:true,max:8000});
}
function tlReview(src,res,from,to){
 var T2=tlTexts(),c=tlShell(),saved=false,applied={};
 c.innerHTML='<h3></h3><p class="tl-p"></p><div class="tl-secs"></div><div class="pdf-act"><button class="btn primary" data-all></button><button class="btn" data-x></button></div>';
 c.querySelector('h3').textContent=T2.h;c.querySelector('.tl-p').textContent=T2.note;
 var box=c.querySelector('.tl-secs');
 function ensureSaved(){if(saved)return;saved=true;S.alt=S.alt||{};S.alt[from]=tlSnap()}
 function apply(sec){
  if(applied[sec])return;ensureSaved();applied[sec]=1;tlApplied=true;
  if(sec==='p'){for(var f in res.p)S.p[f]=res.p[f]}
  else if(sec==='summary'||sec==='skills')S[sec]=res[sec];
  else S[sec]=S[sec].map(function(e,i){return Object.assign({},e,res[sec][i])});
  S.cvLang=to;tlRefresh();
  var b=box.querySelector('[data-s="'+sec+'"]');if(b){b.disabled=true;b.textContent=T2.done}
 }
 var shown=[];
 TLSEC.forEach(function(sec){
  var a=tlText(sec,src),b=tlText(sec,res);if(!a&&!b)return;shown.push(sec);
  var w=document.createElement('div');w.className='tl-sec';
  w.innerHTML='<div class="tl-hd"><b></b><button class="btn small"></button></div><div class="tl-cols"><div><div class="tl-lb"></div><div class="tl-tx tl-o"></div></div><div><div class="tl-lb"></div><div class="tl-tx tl-t"></div></div></div>';
  w.querySelector('b').textContent=T2.names[sec];
  var bt=w.querySelector('button');bt.textContent=T2.sec;bt.setAttribute('data-s',sec);bt.onclick=function(){apply(sec)};
  var lb=w.querySelectorAll('.tl-lb');lb[0].textContent=T2.orig;lb[1].textContent=T2.tr;
  var o=w.querySelector('.tl-o'),t=w.querySelector('.tl-t');tlFill(o,a,from==='ar');tlFill(t,b,to==='ar');
  box.appendChild(w);
 });
 c.querySelector('[data-all]').textContent=T2.all;c.querySelector('[data-x]').textContent=T2.cancel;
 c.querySelector('[data-all]').onclick=function(){shown.forEach(apply);if(!shown.length){ensureSaved();S.cvLang=to;tlRefresh()}tlClose()};
 c.querySelector('[data-x]').onclick=tlClose;
}
function tlFill(el,txt,rtl){el.innerHTML=String(txt).split('\n').map(function(l){return l.trim()?(/[A-Za-z\u0600-\u06ff]/.test(l)?'<div dir="auto">'+esc(l)+'</div>':'<div dir="ltr" style="text-align:'+(rtl?'right':'left')+'">'+esc(l)+'</div>'):'<div class="tl-gap"></div>'}).join('')}

function tlStr(d){
 var o=[];function add(x){if(typeof x==='string')o.push(x)}
 if(!d)return '';
 if(d.p){add(d.p.name);add(d.p.title);add(d.p.location)}
 add(d.summary);add(d.skills);
 ['experience','education','languages','projects'].forEach(function(k){(d[k]||[]).forEach(function(e){for(var f in e){if(f!=='link'&&f!=='period')add(e[f])}})});
 return o.join(' ');
}
function tlLangOf(d){var t=tlStr(d),a=(t.match(/[\u0600-\u06ff]/g)||[]).length,l=(t.match(/[A-Za-z]/g)||[]).length;if(!a&&!l)return null;return a>=l?'ar':'en'}
function tlHasAlt(o){var d=S.alt&&S.alt[o];if(!d)return false;var l=tlLangOf(d);return !l||l===o}
function tlSync(){
 var c=tlLangOf(S);if(c&&c!==S.cvLang){S.cvLang=c;autoFont();return true}return false;
}
function langToggle(){
 tlNoteHide();tlTok++;tlSync();
 var target=S.cvLang==='ar'?'en':'ar';
 if(!tlHas()){S.cvLang=target;autoFont();rebuild();render();return}
 if(target==='ar'&&tlHasAlt('ar')){tlRestore();return}
 rebuild();startTranslate(true);
}

function tlNoteHide(){var n=document.getElementById('tlNote');if(n)n.remove()}
function tlNote(text,btns){
 tlNoteHide();var n=document.createElement('div');n.id='tlNote';n.className='tl-note';n.setAttribute('role','status');
 var sp=document.createElement('span');sp.textContent=text;sp.className='tl-nt';n.appendChild(sp);
 (btns||[{t:'×',f:tlNoteHide}]).forEach(function(b){var x=document.createElement('button');x.className='btn small'+(b.p?' primary':'');x.textContent=b.t;x.onclick=b.f;n.appendChild(x)});
 var h=document.querySelector('.topbar');h.parentNode.insertBefore(n,h.nextSibling);
}
function tlApplyAll(res,from,to){
 S.alt=S.alt||{};S.alt[from]=tlSnap();
 S.p.name=res.p.name;S.p.title=res.p.title;S.p.location=res.p.location;S.summary=res.summary;S.skills=res.skills;
 ['experience','education','languages','projects'].forEach(function(k){S[k]=S[k].map(function(e,i){return Object.assign({},e,res[k][i])})});
 S.cvLang=to;tlRefresh();
 var ar=S.uiLang==='ar';
 tlNote(to==='en'?(ar?'اتترجمت السيرة للإنجليزي. نسختك العربية محفوظة.':'The CV was translated to English. Your Arabic version is saved.'):(ar?'اتترجمت السيرة للعربي. نسختك الإنجليزية محفوظة.':'The CV was translated to Arabic. Your English version is saved.'),
  [{t:to==='en'?(ar?'رجّع العربي':'Back to Arabic'):(ar?'رجّع الإنجليزي':'Back to English'),f:function(){tlBack(from)}},{t:ar?'شوف الأصل':'View original',f:function(){tlOrig(from)}},{t:'×',f:tlNoteHide}]);
}
function tlBack(lang){langToggle()}
function tlOrig(lang){
 var d=S.alt&&S.alt[lang];if(!d)return;var c=tlShell(),T2=tlTexts();
 c.innerHTML='<h3></h3><div class="tl-secs"></div><div class="pdf-act"><button class="btn primary" data-x></button></div>';
 c.querySelector('h3').textContent=(lang==='ar'?'النسخة الأصلية':'Original version');
 var box=c.querySelector('.tl-secs');
 TLSEC.forEach(function(sec){var a=tlText(sec,d);if(!a)return;var w=document.createElement('div');w.className='tl-sec';w.innerHTML='<div class="tl-hd"><b></b></div><div class="tl-tx"></div>';w.querySelector('b').textContent=T2.names[sec];tlFill(w.querySelector('.tl-tx'),a,lang==='ar');box.appendChild(w)});
 c.querySelector('[data-x]').textContent=T2.close;c.querySelector('[data-x]').onclick=tlClose;
}
function tlRestore(){
 var o=S.cvLang==='ar'?'en':'ar';if(!S.alt||!S.alt[o])return;
 var back=S.alt[o],cur=tlSnap();delete S.alt[o];S.alt[S.cvLang]=cur;tlLoad(back);S.cvLang=o;tlRefresh();
}
function tlUi(){
 var ar=S.uiLang==='ar',o=S.cvLang==='ar'?'en':'ar',h='';
 var arabicIn=/[\u0600-\u06ff]/.test(JSON.stringify(tlSrc()));
 var mism=S.cvLang==='en'&&arabicIn&&tlHas();
 var lab=S.cvLang==='ar'?(ar?'ترجم محتوى السيرة للإنجليزية':'Translate CV content to English'):(ar?'ترجم محتوى السيرة للعربية':'Translate CV content to Arabic');
 h+='<div class="tl-box">';
 if(mism)h+='<div class="note">'+(ar?'عناوين السيرة بالإنجليزي لكن المحتوى لسه بالعربي. اضغط الزرار وترجمه.':'The headings are English but the content is still Arabic. Translate it with one tap.')+'</div>';
 h+='<button class="btn primary" data-tl="go">'+lab+'</button>';
 if(S.alt&&S.alt[o])h+=' <button class="btn" data-tl="back">'+(o==='ar'?(ar?'رجّع النسخة العربية':'Restore the Arabic version'):(ar?'رجّع النسخة الإنجليزية':'Restore the English version'))+'</button>';
 h+='</div>';return h;
}

var S;
try{S=JSON.parse(localStorage.getItem(KEY));}catch(e){S=null}
S=Object.assign(blank(),S||{});S.p=Object.assign(blank().p,S.p||{});
var tab='edit';

function $(id){return document.getElementById(id)}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function tr(){return T[S.uiLang]}
var saveT;
function save(){clearTimeout(saveT);saveT=setTimeout(function(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}},150)}

/* ---------- CV render ---------- */
function bd(s,d){return s?'<bdi dir="'+(d||'auto')+'">'+esc(s)+'</bdi>':''}
function bullets(t){var l=String(t||'').split(/\r?\n/).map(function(x){return x.trim()}).filter(Boolean);
 return l.length?'<ul>'+l.map(function(x){return '<li>'+esc(x)+'</li>'}).join('')+'</ul>':''}
function cvHtml(){
 var L=T[S.cvLang].sections,p=S.p,h='';
 var contact=[bd(p.email,'ltr'),bd(p.phone,'ltr'),bd(p.location),bd(p.link,'ltr')].filter(Boolean).join(' | ');
 h+='<div class="head"><h1>'+esc(p.name)+'</h1>'+(p.title?'<p class="title">'+esc(p.title)+'</p>':'')+(contact?'<p class="contact">'+contact+'</p>':'')+'</div>';
 if(S.summary.trim())h+='<h2>'+L.summary+'</h2><p>'+esc(S.summary)+'</p>';
 if(S.experience.length)h+='<h2>'+L.experience+'</h2>'+S.experience.map(function(e){
  return '<div class="item"><h3>'+esc(e.role)+(e.company?(S.cvLang==='ar'?' - ':' | ')+esc(e.company):'')+'</h3>'+(e.period?'<p class="meta">'+bd(e.period)+'</p>':'')+bullets(e.details)+'</div>'}).join('');
 if(S.education.length)h+='<h2>'+L.education+'</h2>'+S.education.map(function(e){
  return '<div class="item"><h3>'+esc(e.degree)+(e.school?(S.cvLang==='ar'?' - ':' | ')+esc(e.school):'')+'</h3>'+(e.period?'<p class="meta">'+bd(e.period)+'</p>':'')+bullets(e.details)+'</div>'}).join('');
 var sk=S.skills.split(/[,،\n]/).map(function(x){return x.trim()}).filter(Boolean);
 if(sk.length)h+='<h2>'+L.skills+'</h2><p>'+sk.map(esc).join(', ')+'</p>';
 if(S.languages.length)h+='<h2>'+L.languages+'</h2><p>'+S.languages.map(function(l){return esc(l.name)+(l.level?' ('+esc(l.level)+')':'')}).join(', ')+'</p>';
 if(S.projects.length)h+='<h2>'+L.projects+'</h2>'+S.projects.map(function(e){
  return '<div class="item"><h3>'+esc(e.name)+'</h3>'+(e.link?'<p class="meta">'+esc(e.link)+'</p>':'')+bullets(e.details)+'</div>'}).join('');
 return h;
}
function autoFont(){if(S.cvLang==='en'&&S.font==='Noto Kufi')S.font='Arial';if(S.cvLang==='ar'&&(S.font==='Arial'||S.font==='Calibri'))S.font='Noto Kufi'}
function applyCv(el){
 el.className='cv t-'+S.template+(el.id==='paper'?' paper':'');
 el.setAttribute('lang',S.cvLang);el.setAttribute('dir',S.cvLang==='ar'?'rtl':'ltr');
 el.style.setProperty('--ac',S.accent);el.style.setProperty('--ff',FONTS[S.font]||FONTS.Arial);el.style.setProperty('--fs',S.size+'pt');
 el.innerHTML=cvHtml();
}
function fit(){
 var box=$('paperBox'),paper=$('paper');if(!box.offsetParent&&!box.getClientRects().length)return;
 var w=box.parentElement.clientWidth||box.clientWidth;var pw=paper.offsetWidth;var sc=Math.min(1,w/pw);
 var rtl=document.documentElement.dir==='rtl';
 paper.style.transform='scale('+sc+')';
 paper.style.transformOrigin=rtl?'top right':'top left';
 box.style.height=(paper.offsetHeight*sc)+'px';
}
function render(){
 applyCv($('paper'));
 var pr=$('printRoot');var d=document.createElement('div');applyCv(d);pr.innerHTML='';pr.appendChild(d);
 fit();save();
}

/* ---------- editor ---------- */
function fld(label,val,path,type,ta){
 return '<label>'+label+'</label>'+(ta?'<textarea data-path="'+path+'">'+esc(val)+'</textarea>':'<input type="'+(type||'text')+'" data-path="'+path+'" value="'+esc(val)+'">');
}
function tools(sec,i,n){var t=tr();
 return '<div class="entry-tools"><button class="btn small" data-act="up" data-sec="'+sec+'" data-n="'+i+'"'+(i===0?' disabled':'')+'>'+t.up+'</button><button class="btn small" data-act="down" data-sec="'+sec+'" data-n="'+i+'"'+(i===n-1?' disabled':'')+'>'+t.down+'</button><button class="btn small danger" data-act="del" data-sec="'+sec+'" data-n="'+i+'">'+t.remove+'</button></div>'}
function list(sec,title,fields){
 var t=tr(),a=S[sec],h='<fieldset><legend>'+title+'</legend>';
 a.forEach(function(e,i){h+='<div class="entry">'+tools(sec,i,a.length)+fields(e,i)+'</div>'});
 return h+'<button class="btn" data-act="add" data-sec="'+sec+'">'+t.add+'</button></fieldset>';
}
function buildEdit(){
 var t=tr(),p=S.p,h='';
 h+='<div class="note">'+t.saveNote+'</div>';
 h+='<div class="seg" style="margin-bottom:8px"><button class="btn" id="bExp">'+t.exportJson+'</button><button class="btn" id="bImp">'+t.importJson+'</button><button class="btn" id="bEx">'+t.loadExample+'</button><button class="btn danger" id="bReset">'+t.reset+'</button></div><input type="file" id="fileIn" accept="application/json,.json" hidden>';
 h+='<fieldset><legend>'+t.personal+'</legend>'+fld(t.name,p.name,'p.name')+fld(t.jobTitle,p.title,'p.title')+
  '<div class="row2"><div>'+fld(t.email,p.email,'p.email','email')+'</div><div>'+fld(t.phone,p.phone,'p.phone','tel')+'</div></div>'+
  '<div class="row2"><div>'+fld(t.location,p.location,'p.location')+'</div><div>'+fld(t.link,p.link,'p.link')+'</div></div></fieldset>';
 h+='<fieldset><legend>'+t.summary+'</legend>'+fld('',S.summary,'summary','',1)+'</fieldset>';
 h+=list('experience',t.experience,function(e,i){var b='experience.'+i+'.';return '<div class="row2"><div>'+fld(t.role,e.role,b+'role')+'</div><div>'+fld(t.company,e.company,b+'company')+'</div></div>'+fld(t.period,e.period,b+'period')+fld(t.details,e.details,b+'details','',1)});
 h+=list('education',t.education,function(e,i){var b='education.'+i+'.';return '<div class="row2"><div>'+fld(t.degree,e.degree,b+'degree')+'</div><div>'+fld(t.school,e.school,b+'school')+'</div></div>'+fld(t.period,e.period,b+'period')+fld(t.details,e.details,b+'details','',1)});
 h+='<fieldset><legend>'+t.skills+'</legend><div class="hint">'+t.skillsHint+'</div>'+fld('',S.skills,'skills','',1)+'</fieldset>';
 h+=list('languages',t.languages,function(e,i){var b='languages.'+i+'.';return '<div class="row2"><div>'+fld(t.langName,e.name,b+'name')+'</div><div>'+fld(t.langLevel,e.level,b+'level')+'</div></div>'});
 h+=list('projects',t.projects,function(e,i){var b='projects.'+i+'.';return fld(t.projName,e.name,b+'name')+fld(t.projLink,e.link,b+'link')+fld(t.details,e.details,b+'details','',1)});
 $('paneEdit').innerHTML=h;
}
function buildDesign(){
 var t=tr(),h='<div class="note">'+t.atsNote+'</div><div class="note">'+t.pdfNote+'</div>';

 h+='<label>'+t.template+'</label><div class="seg">'+[['classic',t.tClassic],['modern',t.tModern],['compact',t.tCompact]].map(function(x){return '<button class="btn'+(S.template===x[0]?' on':'')+'" data-tpl="'+x[0]+'">'+x[1]+'</button>'}).join('')+'</div>';
 h+='<label>'+t.accent+'</label><div class="sw">'+COLORS.map(function(c){return '<button style="background:'+c+'" class="'+(S.accent===c?'on':'')+'" data-col="'+c+'" aria-label="'+c+'"></button>'}).join('')+'</div><input type="color" id="colIn" value="'+S.accent+'">';
 h+='<label>'+t.font+'</label><select id="fontSel">'+Object.keys(FONTS).map(function(f){return '<option'+(S.font===f?' selected':'')+'>'+f+'</option>'}).join('')+'</select>';
 h+='<label>'+t.size+': <span id="szV">'+S.size+'</span>pt</label><input type="range" id="szIn" min="9" max="13" step="0.5" value="'+S.size+'">';
 $('paneDesign').innerHTML=h;
}
var aiOut='',aiMsg='';
function buildAi(){
 var t=tr(),cfg=JSON.parse(localStorage.getItem(AIKEY)||'{}');
 var prov=cfg.provider||'gemini';
 var h='<div class="note">'+t.aiIntro+'</div><div class="hint">'+t.aiPrivacy+'</div>';
 h+='<label>'+t.provider+'</label><select id="aiProv"><option value="gemini"'+(prov==='gemini'?' selected':'')+'>Google Gemini</option><option value="claude"'+(prov==='claude'?' selected':'')+'>Anthropic Claude</option></select>';
 h+='<label>'+t.model+'</label><input type="text" id="aiModel" dir="ltr" value="'+esc(cfg.model||defModel(prov))+'">';
 h+='<label>'+t.apiKey+'</label><input type="password" id="aiKey" dir="ltr" autocomplete="off" value="'+esc(cfg.key||'')+'"><button class="btn small danger" id="aiClear" style="margin-top:6px">'+t.clearKey+'</button>';
 h+='<label>'+t.aiText+'</label><textarea id="aiText" dir="auto"></textarea>';
 h+='<div class="seg" style="margin-top:8px"><button class="btn primary" id="aiImp">'+t.improve+'</button><button class="btn" id="aiSum">'+t.writeSum+'</button></div><div id="aiRes">'+aiMsg+'</div>';
 $('paneAi').innerHTML=h;
}
function defModel(p){return p==='gemini'?'gemini-3.5-flash':'claude-haiku-5-5'}
var STALE=['gemini-1.5-flash','gemini-1.5-flash-8b','gemini-1.5-pro','gemini-2.0-flash','gemini-2.0-flash-lite','gemini-2.5-flash','gemini-2.5-pro','claude-3-5-haiku-latest','claude-haiku-4-5','gemini-3.8-flash','gemini-flash-latest','gemini-flash-lite-latest'];
(function(){try{var c=JSON.parse(localStorage.getItem(AIKEY)||'null');if(c&&c.model&&STALE.indexOf(c.model)>-1){c.model=defModel(c.provider||'gemini');localStorage.setItem(AIKEY,JSON.stringify(c))}}catch(e){}})();
function saveAiCfg(){var c={provider:$('aiProv').value,model:$('aiModel').value.trim(),key:cleanKey($('aiKey').value)};localStorage.setItem(AIKEY,JSON.stringify(c));return c}
function setRes(html){aiMsg=html;var r=$('aiRes');if(r)r.innerHTML=html}
/* ---------- shared AI transport (helper tab + chat tab) ---------- */
var AI_TIMEOUT=45000;
function cleanKey(k){return String(k==null?'':k).replace(/[^\x21-\x7E]/g,'')}
function aiPost(url,opt,key,cb,ms){
 if(cleanKey(key)!==String(key==null?'':key)){cb({keyErr:'chars'});return}
 var ctl=null,tm=null;
 try{if(window.AbortController){ctl=new AbortController();opt.signal=ctl.signal;tm=setTimeout(function(){try{ctl.abort()}catch(e){}},ms||AI_TIMEOUT)}}catch(e){}
 fetch(url,opt).then(function(r){
  return r.text().then(function(txt){var j=null;try{j=JSON.parse(txt)}catch(e){j=null}return {ok:r.ok,status:r.status,json:j}});
 }).then(function(res){
  if(tm)clearTimeout(tm);
  if(!res.ok||!res.json){cb({res:res});return}
  var j=res.json,out='';
  if(j.choices){out=(((j.choices[0]||{}).message||{}).content)||''}
  else if(j.candidates){
   var cand=j.candidates[0]||{},parts=(cand.content&&cand.content.parts)||[];
   out=parts.map(function(p){return p.text||''}).join('');
  }else if(j.content){
   out=j.content.map(function(p){return p.text||''}).join('');
  }
  out=String(out||'').trim();
  if(j&&j.via)lastVia=(j.via==='groq'?'Groq':'Gemini');
  if(!out){cb({res:res,empty:true});return}
  cb(null,out);
 }).catch(function(e){
  if(tm)clearTimeout(tm);
  var n=(e&&e.name)||'',m=(e&&e.message)||String(e||'');
  cb({netErr:(n==='AbortError'?'timeout':((n?n+': ':'')+m))});
 });
}
function aiReason(e){
 var t=tr();
 if(!e)return '';
 if(e.keyErr)return t.keyChars;
 if(e.netErr==='timeout')return t.timeoutErr;
 if(e.netErr)return t.netErr+' ('+e.netErr+')';
 var res=e.res||{},j=res.json||{},m=(j.error&&(j.error.message||j.error.status||j.error.type))||'',st=res.status||0;
 if(st===401||st===403||(st===400&&/api key|api_key|unauthenticated|permission/i.test(m)))return t.badKey+' ('+(m||('HTTP '+st))+')';
 if(st===429)return t.quotaErr+' ('+(m||'HTTP 429')+')';
 if(!res.ok)return t.apiErr+(m||('HTTP '+st))+' ('+st+')'+(/model/i.test(m)&&/(no longer|not found|not available|not supported|deprecat|retired|does not exist|invalid)/i.test(m)?'\n'+t.modelHint:'');
 if(e.empty)return t.emptyAns+' (HTTP '+st+')';
 if(!res.json)return t.notJson+' (HTTP '+st+')';
 return t.apiErr+'HTTP '+st;
}
function limitMsg(){return S.uiLang==='ar'?'وصلت لحد الاستخدام المجاني بتاع النهارده. جرّب تاني بعد شوية، أو حط مفتاحك الخاص من تاب «مساعد الذكاء الاصطناعي».':'The free daily limit is reached for now. Try again later, or add your own key in the AI helper tab.'}
function groqAsk(prompt,o,cb){
 o=o||{};
 if(!GROQ_KEY){cb({res:{status:0}});return}
 var body={model:GROQ_MODEL,messages:[{role:'user',content:prompt}],temperature:0.3};
 if(o.json)body.response_format={type:'json_object'};
 if(o.max)body.max_completion_tokens=o.max;
 aiPost(GROQ_URL,{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+GROQ_KEY},body:JSON.stringify(body)},GROQ_KEY,cb,30000);
}
function aiOk(out,via){
 aiOut=String(out||'').trim();
 setRes('<div class="ok" dir="auto">'+esc(aiOut)+'</div><div class="via">'+esc(via)+'</div><div class="seg"><button class="btn" id="aiUse">'+tr().useSum+'</button><button class="btn" id="aiCopy">'+tr().copy+'</button></div>');
}
function callAi(prompt){
 lastVia='';
 var t=tr(),c=saveAiCfg();
 if(!c.key)c={provider:'gemini',model:defModel('gemini'),key:BUILTIN_KEY,builtin:true};
 var builtin=!!c.builtin,prov=c.provider||'gemini';
 setRes('<div class="hint">'+t.working+'</div>');
 if(builtin){
  proxyGenerate({model:c.model||defModel('gemini'),contents:[{parts:[{text:prompt}]}]},function(e,out){
   if(!e&&out){aiOk(out,lastVia||'Gemini');return}
   setRes('<div class="err" dir="auto">'+esc(limitMsg())+'</div>');
  });
  return;
 }
 var url,opt;
 if(prov==='gemini'){
  url='https://generativelanguage.googleapis.com/v1beta/models/'+encodeURIComponent(c.model||defModel('gemini'))+':generateContent';
  opt={method:'POST',headers:{'Content-Type':'application/json','x-goog-api-key':c.key},body:JSON.stringify({contents:[{parts:[{text:prompt}]}]})};
 }else{
  url='https://api.anthropic.com/v1/messages';
  opt={method:'POST',headers:{'Content-Type':'application/json','x-api-key':c.key,'anthropic-version':'2023-06-01','anthropic-dangerous-direct-browser-access':'true'},
   body:JSON.stringify({model:c.model||defModel('claude'),max_tokens:600,messages:[{role:'user',content:prompt}]})};
 }
 aiPost(url,opt,c.key,function(err,out){
  if(!err&&out){lastVia=(prov==='gemini'?'Gemini':'Claude');aiOk(out,lastVia);return}
  if(builtin){
   if(!GROQ_KEY){setRes('<div class="err" dir="auto">'+esc(limitMsg())+'</div>');return}
   setRes('<div class="hint">'+(t.switchProv||t.working)+'</div>');
   groqAsk(prompt,{max:800},function(e2,o2){
    if(e2||!o2){setRes('<div class="err" dir="auto">'+esc(limitMsg())+'</div>');return}
    lastVia='Groq';aiOk(o2,'Groq');
   });
   return;
  }
  setRes('<div class="err" dir="auto">'+esc(aiReason(err))+'</div>');
 });
}
function langName(){return S.cvLang==='ar'?'Arabic':'English'}
function cvText(){return JSON.stringify({title:S.p.title,experience:S.experience,education:S.education,skills:S.skills})}

/* ---------- chat assistant ---------- */
var CKEY='cvbuilder.chat';
var CH={
ar:{tab:'مساعد المحادثة',
 intro:'أهلاً هسألك أسئلة قصيرة واحدة واحدة وأملا السيرة الذاتية معاك. تقدر تكتب «تخطي» لأي سؤال اختياري، وتعدّل أي حاجة بعدها من تاب «البيانات».',
 noKey:'ملحوظة: مفيش مفتاح محفوظ. الأسئلة وملء الفورم بيشتغلوا عادي، لكن تحسين النبذة وقراءة سيرة قديمة محتاجين مفتاح من تاب «مساعد الذكاء الاصطناعي».',
 openAi:'افتح تاب المساعد',switchProv:'بجرّب المساعد الاحتياطي…',
 fromOld:'من سيرتي القديمة',restart:'ابدأ من جديد',restartConfirm:'هيتمسح اللي مكتوب في السيرة الحالية ونبدأ من الأول. متأكد؟',
 placeholder:'اكتب إجابتك هنا...',send:'إرسال',enterHint:'Enter بيعمل سطر جديد هنا. اضغط «إرسال» لما تخلص.',
 qName:'اسمك الكامل إيه؟',
 qTitle:'المسمى الوظيفي اللي بتدور عليه أو شغال فيه دلوقتي؟ (مثال: محاسب أول)',
 qEmail:'الإيميل؟ (اكتب «تخطي» لو مش عايزه)',
 qPhone:'رقم الموبايل؟ (اكتب «تخطي» لو مش عايزه)',
 qLocation:'المدينة والدولة؟ (مثال: القاهرة، مصر)',
 qLink:'عندك لينكدإن أو موقع؟ ابعت اللينك أو «تخطي».',
 qSummary:'اكتب سطرين عن نفسك: خبرتك قد إيه، في إيه، وبتبحث عن إيه؟ (أو «تخطي»)',
 qExpFirst:'أول خبرة: اسم الشركة؟ (اكتب «تخطي» لو مفيش خبرة)',
 qExpMore:'فيه خبرة تانية؟ اكتب اسم الشركة، أو «لأ» لو خلصنا.',
 qRole:'المسمى الوظيفي فيها؟',
 qPeriod:'الفترة؟ (مثال: 2020 - الآن)',
 qDetails:'اكتب إنجازاتك فيها، كل إنجاز في سطر.',
 qEduFirst:'التعليم: الدرجة والتخصص؟ (مثال: بكالوريوس تجارة - محاسبة)',
 qEduMore:'فيه تعليم تاني؟ اكتب الدرجة، أو «لأ».',
 qSchool:'الجامعة أو المعهد؟',
 qEduPeriod:'سنين الدراسة؟ (مثال: 2012 - 2016)',
 qSkills:'مهاراتك؟ اكتبها مفصولة بفاصلة. (أو «تخطي»)',
 qLangs:'اللغات ومستواها؟ (مثال: العربية - اللغة الأم، English - جيد جداً)',
 qProjFirst:'فيه مشروع تحب تضيفه؟ اكتب اسمه، أو «لأ».',
 qProjMore:'فيه مشروع تاني؟ اكتب اسمه، أو «لأ».',
 qProjLink:'لينك المشروع؟ (أو «تخطي»)',
 qProjDetails:'سطرين عن المشروع؟',
 done:'تمام الفورم اتملا. راجع أي حاجة من تاب «البيانات» وعدّلها براحتك، ولو حابب أحسّن الصياغة أنا جاهز.',
 improveSum:'حسّن النبذة',improveExp:'حسّن نقاط الخبرة',useSum:'استخدمها كنبذة',
 saved:'اتحفظ في الفورم.',improving:'بشتغل على ده...',
 sumHint:'النبذة الجديدة:',expHint:'اتحسّنت نقاط الخبرة. راجعها من تاب «البيانات».',
 noSum:'مفيش نبذة مكتوبة عشان أحسّنها. اكتب نبذة الأول.',
 noExp:'مفيش خبرات مكتوبة.',
 uploadNote:'الملف بيتبعت لمزوّد الخدمة اللي اخترته (Gemini أو Claude) عشان يقراه. باقي بياناتك في المتصفح بس.',
 reading:'بقرأ الملف...',
 badType:'نوع الملف مش مدعوم. ارفع PDF أو صورة PNG/JPG/WEBP.',
 tooBig:'الملف كبير. الحد ٤ ميجا. صغّر الصورة أو ارفع PDF.',
 badFile:'مش عارف أقرا الملف. جرّب ملف تاني أو صورة أوضح.',
 parseFail:'قرأت الملف لكن مش عارف أطلّع منه بيانات منظمة. جرّب صورة أوضح أو PDF نصي.',
 found:'لقيت ده في سيرتك:',fill:'املأ الفورم بيها',cancel:'إلغاء',
 filled:'تم الملء كمسودة قابلة للتعديل. راجعها من تاب «البيانات».',
 restartOk:'يلا من الأول. هسألك من جديد، وأي حاجة كتبتها هتتغير.',
 nothing:'مفيش حاجة أقراها. اكتب إجابة الأول.',
 busyRetry:'السيرفر مشغول، بحاول تاني...',busySwitch:'لسه مشغول، بجرب موديل تاني...',
 switched:'الموديل الأساسي كان مشغول، فاستخدمت موديل تاني (%m) للرد ده بس.',retry:'جرب تاني',
 smartIntro:'أهلاً! احكيلي عن نفسك زي ما تحب: اسمك وشغلك ودراستك، ومش لازم بترتيب. أنا هفهم، أصلّح أي غلط في الكتابة والتواريخ، وأحسّن الصياغة، وأعرضها عليك. مفيش حاجة بتتسجل في السيرة غير لما توافق.',
 thinking:'بفكر...',
 badReply:'الرد اللي رجع مش مفهوم، ومفيش حاجة اتغيرت في سيرتك. جرّب تبعت تاني أو كمّل بالأسئلة الجاهزة.',
 defReply:'ده اللي فهمته. راجعه تحت.',
 checkCards:'فيه ملاحظات على التواريخ أو الأرقام. شوفها تحت قبل ما توافق.',
 toGuided:'كمّل بالأسئلة الجاهزة',toSmart:'ارجع للمحادثة الذكية',
 guidedOn:'تمام، هكمل بالأسئلة الجاهزة. اللي اتسجل قبل كده زي ما هو.',
 smartOn:'رجعنا للمحادثة. احكيلي أي حاجة.',
 smartHint:'Enter بيبعت. Shift+Enter سطر جديد. الرسايل وبيانات سيرتك بتتبعت لمزوّد الخدمة اللي اخترته عشان يفهم ويصحح.',
 youWrote:'كتبت',suggest:'المقترح',accept:'اقبل المقترح',asTyped:'استخدم زي ما كتبت',skipP:'تجاهل',acceptAll:'اقبل الكل',
 newItem:'عنصر جديد',editItem:'تعديل العنصر',
 warnNum:'أرقام مش مكتوبة في كلامك، راجعها:',
 addedWords:'كلمات اتزادت عن اللي كتبته، امسحها لو مش قصدك:',
 orderErr:'التاريخ كان مقلوب (النهاية قبل البداية). قلبته في المقترح، اتأكد إنه صح.',
 futureErr:'تاريخ في المستقبل. اكتب التاريخ الصح أو استخدم زي ما كتبت لو ده صح.',
 oldErr:'سنة البداية قبل 1950. راجعها.',
 eduFuture:'سنة التخرج لسه جاية. هتتكتب كتاريخ متوقع.',
 overlap:'الفترة دي متداخلة مع خبرة تانية. تمام لو ده حقيقي.',
 birthWarn:'الفترة دي بتبدأ قبل ما تتم 14 سنة بحسب سنة ميلادك اللي قلتها.',
 dateUnclear:'مش قادر أفهم التاريخ ده. اكتبه بسنة البداية والنهاية.',
 badEmail:'الإيميل شكله مش مظبوط.',
 noChange:'(من غير تغيير)',
 savedP:'اتسجل في الفورم.',sortedP:'رتبتها من الأحدث للأقدم.',skippedP:'تمام، سيبتها.',
 blockedP:'التاريخ محتاج تأكيد الأول. صححه في رسالة أو اختر «استخدم زي ما كتبت».'},
en:{tab:'Chat assistant',
 intro:'Hi I will ask a few short questions, one at a time, and fill the CV with you. Type "skip" on any optional question, and you can edit everything afterwards in the Content tab.',
 noKey:'Note: no key is saved. The questions and form filling work anyway, but improving the summary and reading an old CV need a key from the AI helper tab.',
 openAi:'Open the AI helper tab',switchProv:'Trying the backup assistant...',
 fromOld:'From my old CV',restart:'Start over',restartConfirm:'This clears the CV you have now and starts from scratch. Sure?',
 placeholder:'Type your answer...',send:'Send',enterHint:'Enter adds a new line here. Press Send when you are done.',
 qName:'What is your full name?',
 qTitle:'Which job title are you targeting or working in now? (e.g. Senior Accountant)',
 qEmail:'Your email? (type "skip" if you prefer)',
 qPhone:'Your phone number? (type "skip" if you prefer)',
 qLocation:'City and country? (e.g. Cairo, Egypt)',
 qLink:'Do you have LinkedIn or a website? Send the link, or "skip".',
 qSummary:'Two lines about yourself: how much experience, in what, and what you are looking for? (or "skip")',
 qExpFirst:'First job: company name? (type "skip" if you have none)',
 qExpMore:'Any other job? Type the company name, or "no" when done.',
 qRole:'Your role there?',
 qPeriod:'Dates? (e.g. 2020 - Present)',
 qDetails:'Your achievements there, one per line.',
 qEduFirst:'Education: degree and major? (e.g. BCom in Accounting)',
 qEduMore:'Any other education? Type the degree, or "no".',
 qSchool:'University or school?',
 qEduPeriod:'Years? (e.g. 2012 - 2016)',
 qSkills:'Your skills, separated by commas. (or "skip")',
 qLangs:'Languages and level? (e.g. Arabic - Native, English - Fluent)',
 qProjFirst:'Any project you want to add? Type its name, or "no".',
 qProjMore:'Another project? Type its name, or "no".',
 qProjLink:'Project link? (or "skip")',
 qProjDetails:'Two lines about the project?',
 done:'Done The form is filled. Review and edit anything in the Content tab, and I can polish the wording if you like.',
 improveSum:'Improve the summary',improveExp:'Improve the experience bullets',useSum:'Use as summary',
 saved:'Saved to the form.',improving:'Working on it...',
 sumHint:'The new summary:',expHint:'Experience bullets improved. Review them in the Content tab.',
 noSum:'There is no summary to improve yet. Write one first.',
 noExp:'No experience entries yet.',
 uploadNote:'The file is sent to the provider you picked (Gemini or Claude) so it can read it. Everything else stays in your browser.',
 reading:'Reading the file...',
 badType:'That file type is not supported. Upload a PDF or a PNG/JPG/WEBP image.',
 tooBig:'The file is too large. The limit is 4 MB. Shrink the image or upload a PDF.',
 badFile:'I could not read that file. Try another file or a clearer image.',
 parseFail:'I read the file but could not extract structured data. Try a clearer image or a text PDF.',
 found:'Found this in your CV:',fill:'Fill the form with it',cancel:'Cancel',
 filled:'Filled as an editable draft. Review it in the Content tab.',
 restartOk:'Starting over. I will ask again, and anything you typed will change.',
 nothing:'Nothing to read. Type an answer first.',
 busyRetry:'The server is busy, trying again...',busySwitch:'Still busy, trying another model...',
 switched:'The main model was busy, so I used another one (%m) for this reply only.',retry:'Try again',
 smartIntro:'Hi! Tell me about yourself however you like: your name, work and studies, in any order. I will understand it, fix spelling and date mistakes, polish the wording and show it to you. Nothing goes into the CV until you accept it.',
 thinking:'Thinking...',
 badReply:'The reply could not be read, and nothing in your CV changed. Try again or continue with the guided questions.',
 defReply:'Here is what I understood. Review it below.',
 checkCards:'There are notes about dates or numbers. Check them below before you accept.',
 toGuided:'Continue with the guided questions',toSmart:'Back to smart chat',
 guidedOn:'OK, continuing with the guided questions. What you saved so far stays as it is.',
 smartOn:'Back to chatting. Tell me anything.',
 smartHint:'Enter sends. Shift+Enter adds a new line. Your messages and CV data are sent to the provider you picked so it can understand and correct them.',
 youWrote:'You wrote',suggest:'Suggested',accept:'Accept suggestion',asTyped:'Use as I typed',skipP:'Ignore',acceptAll:'Accept all',
 newItem:'New entry',editItem:'Edit entry',
 warnNum:'Numbers that are not in your messages, please check:',
 addedWords:'Words added that you did not write, remove them if unintended:',
 orderErr:'The dates were reversed (end before start). I swapped them in the suggestion, please check.',
 futureErr:'A date in the future. Type the right date, or use as typed if it is correct.',
 oldErr:'The start year is before 1950. Please check it.',
 eduFuture:'The graduation year has not come yet. It will be saved as an expected date.',
 overlap:'This period overlaps another job. Fine if that is real.',
 birthWarn:'This period starts before you turned 14 based on the birth year you gave.',
 dateUnclear:'I could not read this date. Write it with a start and end year.',
 badEmail:'The email looks wrong.',
 noChange:'(unchanged)',
 savedP:'Saved to the form.',sortedP:'Sorted newest first.',skippedP:'OK, left it out.',
 blockedP:'The date needs confirming first. Fix it in a message or choose "Use as I typed".'}
};
var chat={msgs:[],step:'idle',cur:{},pending:null,sum:null,keyIssue:false};
var chatBusy=false;
try{var _ch=JSON.parse(localStorage.getItem(CKEY)||'null');if(_ch&&_ch.msgs)chat=_ch}catch(e){}
chat.msgs=(chat.msgs||[]).filter(function(m){return !m.tmp});if(!Array.isArray(chat.props))chat.props=[];
function ct(){return CH[S.uiLang]}
function chatSave(){try{localStorage.setItem(CKEY,JSON.stringify(chat))}catch(e){}}
function chatSay(w,text,via){if(w==='me')CNT.start();chat.msgs.push({w:w,t:text,via:via||''});chatSave();chatPaint()}
function chatPaint(){
 var el=$('chatLog');if(!el)return;
 el.innerHTML=chat.msgs.map(function(m){return '<div class="msg '+(m.w==='me'?'me':'bot')+'" dir="auto">'+esc(m.t)+(m.via?'<div class="via">'+esc(m.via)+'</div>':'')+'</div>'}).join('');
 el.scrollTop=el.scrollHeight;
 var t=ct();
 var bx=$('chatExtra');
 if(bx){
  var h='';
  if(chat.pending)h+='<button class="btn primary" data-c="fill">'+t.fill+'</button><button class="btn" data-c="cancelfill">'+t.cancel+'</button>';
  if(chat.keyIssue)h+='<button class="btn small" data-c="goai">'+t.openAi+'</button>';
  if(chat.lastFail&&chat.mode==='smart'&&chat.retryText)h+='<button class="btn primary small" data-c="retry">'+t.retry+'</button>';
  if(chat.lastFail&&chat.mode==='smart')h+='<button class="btn small" data-c="toguided">'+t.toGuided+'</button>';
  h+=propCards();
  if(chat.sum)h+='<div class="ok" dir="auto">'+esc(chat.sum)+'</div>'+(chat.sumVia?'<div class="via">'+esc(chat.sumVia)+'</div>':'')+'<button class="btn primary" data-c="usesum">'+t.useSum+'</button><button class="btn" data-c="closesum">'+t.cancel+'</button>';
  if((chat.step==='done'||chat.canImprove)&&!chat.sum)h+='<button class="btn" data-c="sum">'+t.improveSum+'</button><button class="btn" data-c="exp">'+t.improveExp+'</button>';
  bx.innerHTML=h;
 }
 var hn=$('chatHint');
 if(hn)hn.textContent=chat.mode==='smart'?t.smartHint:((chat.step==='exp_details'||chat.step==='proj_details')?t.enterHint:'');
}
function chatKey(){var c=null;try{c=JSON.parse(localStorage.getItem(AIKEY)||'{}')}catch(e){c={}}if(c&&c.key){var k=cleanKey(c.key);if(k!==c.key){c.key=k;try{localStorage.setItem(AIKEY,JSON.stringify(c))}catch(e){}}if(c.key)return c}return {provider:'gemini',model:defModel('gemini'),key:BUILTIN_KEY,builtin:true}}
function chatStatus(text){var m=chat.msgs.filter(function(x){return x.tmp});if(m.length){m[m.length-1].t=text;chatPaint()}}
function pickFallback(prov,key,cur,cb){
 var fin=false;function end(v){if(fin)return;fin=true;cb(v)}
 var stat=prov==='gemini'?['gemini-flash-lite-latest','gemini-3.1-flash-lite','gemini-flash-latest']:['claude-haiku-4-5','claude-sonnet-4-5'];
 function stc(){end(stat.filter(function(x){return x!==cur}).slice(0,2))}
 try{
  var ctl=window.AbortController?new AbortController():null,tm=setTimeout(function(){try{ctl&&ctl.abort()}catch(e){}stc()},8000);
  var url,h;
  if(prov==='gemini'){url='https://generativelanguage.googleapis.com/v1beta/models?pageSize=200';h={'x-goog-api-key':key}}
  else{url='https://api.anthropic.com/v1/models?limit=100';h={'x-api-key':key,'anthropic-version':'2023-06-01','anthropic-dangerous-direct-browser-access':'true'}}
  fetch(url,{headers:h,signal:ctl?ctl.signal:undefined}).then(function(r){return r.ok?r.json():null}).then(function(j){
   clearTimeout(tm);var ids=[];
   if(j&&prov==='gemini'&&Array.isArray(j.models))ids=j.models.filter(function(m){return (m.supportedGenerationMethods||[]).indexOf('generateContent')>-1}).map(function(m){return String(m.name||'').replace(/^models\//,'')}).filter(function(n){return /^gemini-/.test(n)&&/flash/.test(n)&&!/(image|tts|audio|live|embed|vision|robotics|computer|native|omni|transcribe|customtools|nano|banana|preview|exp|thinking)/.test(n)});
   if(j&&prov!=='gemini'&&Array.isArray(j.data))ids=j.data.map(function(m){return String(m.id||'')}).filter(function(n){return /^claude-/.test(n)&&/(haiku|sonnet)/.test(n)});
   ids=ids.filter(function(n){return n!==cur});
   var PREF=['gemini-flash-lite-latest','gemini-3.1-flash-lite','gemini-3.5-flash','gemini-flash-latest'];function sc(n){var x=PREF.indexOf(n);return x<0?99:x}
   ids.sort(function(a,b){return sc(a)-sc(b)||(a<b?1:-1)});
   if(ids.length)end(ids.slice(0,2));else stc();
  }).catch(function(){clearTimeout(tm);stc()});
 }catch(e){stc()}
}
function chatAi(prompt,part,cb,o){
 o=o||{};
 lastVia='';
 var c=chatKey(),t=ct();
 if(!c){cb(null,ct().noKey);return}
 var builtin=!!c.builtin;
 var prov=c.provider||'gemini',model=c.model||defModel(prov);
 if(prov==='gemini'&&!/^gemini-/.test(model))model=defModel('gemini');
 if(prov!=='gemini'&&!/^claude-/.test(model))model=defModel('claude');
 if(builtin){
  var pparts=[];if(part)pparts.push({inline_data:{mime_type:part.mime,data:part.b64}});pparts.push({text:prompt});
  var pbody={contents:[{parts:pparts}]};
  if(o.json)pbody.generationConfig={responseMimeType:'application/json'};
  if(o.max)pbody.max=o.max;
  proxyGenerate(pbody,function(pe,pout){
   if(!pe&&pout){if(chat.keyIssue){chat.keyIssue=false;chatSave()}cb(String(pout).trim(),null);return}
   chat.keyIssue=false;chatSave();cb(null,limitMsg());
  });
  return;
 }
 function build(m){
  var url,opt;
  if(prov==='gemini'){
   url='https://generativelanguage.googleapis.com/v1beta/models/'+encodeURIComponent(m)+':generateContent';
   var parts=[];if(part)parts.push({inline_data:{mime_type:part.mime,data:part.b64}});parts.push({text:prompt});
   opt={method:'POST',headers:{'Content-Type':'application/json','x-goog-api-key':c.key},body:JSON.stringify(o.json?{contents:[{parts:parts}],generationConfig:{responseMimeType:'application/json'}}:{contents:[{parts:parts}]})};
  }else{
   url='https://api.anthropic.com/v1/messages';
   var content=[];
   if(part){
    if(part.mime==='application/pdf')content.push({type:'document',source:{type:'base64',media_type:part.mime,data:part.b64}});
    else content.push({type:'image',source:{type:'base64',media_type:part.mime,data:part.b64}});
   }
   content.push({type:'text',text:prompt});
   opt={method:'POST',headers:{'Content-Type':'application/json','x-api-key':c.key,'anthropic-version':'2023-06-01','anthropic-dangerous-direct-browser-access':'true'},body:JSON.stringify({model:m,max_tokens:o.max||2000,messages:[{role:'user',content:content}]})};
  }
  return {url:url,opt:opt};
 }
 var ms=30000;
 function once(m,cb2){var r=build(m);aiPost(r.url,r.opt,c.key,cb2,ms)}
 function transient(e){if(!e)return false;if(e.keyErr)return false;if(e.netErr)return true;var st=(e.res&&e.res.status)||0;return st===429||st===404||st>=500||!!e.empty}
 function ok(out,note){
  if(chat.keyIssue){chat.keyIssue=false;chatSave()}
  lastVia=(prov==='gemini'?'Gemini':'Claude');
  if(note)chatSay('bot',note);
  cb(String(out||'').trim(),null);
 }
 function bothFail(){chat.keyIssue=false;chatSave();cb(null,limitMsg())}
 function toGroq(){
  if(!GROQ_KEY){bothFail();return}
  chatStatus(t.switchProv||'');
  groqAsk(prompt,{json:!!o.json,max:o.max},function(e2,out){
   if(e2||!out){bothFail();return}
   lastVia='Groq';
   cb(String(out||'').trim(),null);
  });
 }
 function fail(err){
  if(!builtin&&err&&(err.keyErr||(err.res&&(err.res.status===400||err.res.status===401||err.res.status===403)))){chat.keyIssue=true;chatSave()}
  if(builtin&&!part){toGroq();return}
  cb(null,aiReason(err));
 }
 once(model,function(e1,o1){
  if(!e1||!transient(e1)){if(e1)fail(e1);else ok(o1);return}
  function fallback(elast){
   chatStatus(t.busySwitch);
   pickFallback(prov,c.key,model,function(list){
    if(!list||!list.length){fail(elast);return}
    (function nxt(n,el){
     if(n>=list.length){fail(el);return}
     once(list[n],function(e3,o3){
      if(!e3){ok(o3,t.switched.replace('%m',list[n]));return}
      if(!transient(e3)){fail(e3);return}
      nxt(n+1,e3);
     });
    })(0,elast);
   });
  }
  if(e1.netErr==='timeout'){fallback(e1);return}
  chatStatus(t.busyRetry);
  setTimeout(function(){
   once(model,function(e2,o2){
    if(!e2||!transient(e2)){if(e2)fail(e2);else ok(o2);return}
    fallback(e2);
   });
  },1500);
 });
}
var CV_PROMPT='Read this CV file and return ONLY a JSON object, no markdown and no code fences, with exactly this shape:\n'+
'{"name":"","title":"","email":"","phone":"","location":"","link":"","summary":"","experience":[{"role":"","company":"","period":"","details":""}],"education":[{"degree":"","school":"","period":"","details":""}],"skills":"","languages":[{"name":"","level":""}],"projects":[{"name":"","link":"","details":""}]}\n'+
'Use an empty string for anything missing. Keep the CV in its own language. In details put one bullet per line, at most four per role. Do not invent anything that is not in the file.';
function parseJsonBlock(s){
 var t=String(s||'').replace(/```[a-z]*/gi,'').trim();
 var i=t.indexOf('{'),j=t.lastIndexOf('}');
 if(i<0||j<=i)return null;
 try{var o=JSON.parse(t.slice(i,j+1));return o&&typeof o==='object'?o:null}catch(e){return null}
}
function str(v){return typeof v==='string'?v.trim():''}
function arr(v){return Array.isArray(v)?v:[]}
function mapCv(d){
 var o={p:{},summary:'',experience:[],education:[],skills:'',languages:[],projects:[]};
 o.p.name=str(d.name);o.p.title=str(d.title);o.p.email=str(d.email);o.p.phone=str(d.phone);o.p.location=str(d.location);o.p.link=str(d.link);
 o.summary=str(d.summary);
 o.experience=arr(d.experience).map(function(e){return {role:str(e&&e.role),company:str(e&&e.company),period:str(e&&e.period),details:str(e&&e.details)}}).filter(function(e){return e.role||e.company});
 o.education=arr(d.education).map(function(e){return {degree:str(e&&e.degree),school:str(e&&e.school),period:str(e&&e.period),details:str(e&&e.details)}}).filter(function(e){return e.degree||e.school});
 o.skills=Array.isArray(d.skills)?d.skills.map(str).filter(Boolean).join(', '):str(d.skills);
 o.languages=arr(d.languages).map(function(e){return {name:str(e&&e.name),level:str(e&&e.level)}}).filter(function(e){return e.name});
 o.projects=arr(d.projects).map(function(e){return {name:str(e&&e.name),link:str(e&&e.link),details:str(e&&e.details)}}).filter(function(e){return e.name});
 return o;
}
function cvDigest(d){
 var t=ct(),l=[];
 if(d.p.name)l.push('• '+d.p.name+(d.p.title?' - '+d.p.title:''));
 if(d.experience.length)l.push('• '+tr().experience+': '+d.experience.length);
 if(d.education.length)l.push('• '+tr().education+': '+d.education.length);
 if(d.skills)l.push('• '+tr().skills+': '+d.skills.slice(0,80));
 if(d.languages.length)l.push('• '+tr().languages+': '+d.languages.length);
 if(d.projects.length)l.push('• '+tr().projects+': '+d.projects.length);
 return l.join('\n');
}
function applyCvDraft(d){
 ['name','title','email','phone','location','link'].forEach(function(k){if(d.p[k])S.p[k]=d.p[k]});
 if(d.summary)S.summary=d.summary;
 if(d.experience.length)S.experience=d.experience;
 if(d.education.length)S.education=d.education;
 if(d.skills)S.skills=d.skills;
 if(d.languages.length)S.languages=d.languages;
 if(d.projects.length)S.projects=d.projects;
 chat.pending=null;chat.canImprove=true;chatSave();syncForm();
}
function chatUpload(file){
 var t=ct();if(!file)return;
 var ok=['application/pdf','image/png','image/jpeg','image/webp'];
 if(ok.indexOf(file.type)<0){chatSay('bot',t.badType);return}
 if(file.size>4*1024*1024){chatSay('bot',t.tooBig);return}
 if(!file.size){chatSay('bot',t.badFile);return}
 if(!chatKey()){chatSay('bot',t.noKey);return}
 var fr=new FileReader();
 fr.onerror=function(){chatSay('bot',t.badFile)};
 fr.onload=function(){
  var s=String(fr.result||''),b64=s.slice(s.indexOf(',')+1);
  if(!b64){chatSay('bot',t.badFile);return}
  chatSay('bot',t.reading);
  chatBusy=true;
  chatAi(CV_PROMPT,{mime:file.type,b64:b64},function(out,err){
   chatBusy=false;
   if(err){chatSay('bot',err);return}
   var d=parseJsonBlock(out);
   if(!d){chatSay('bot',t.parseFail);return}
   var m=mapCv(d);
   if(!m.p.name&&!m.experience.length&&!m.education.length&&!m.summary){chatSay('bot',t.parseFail);return}
   chat.pending=m;chatSay('bot',t.found+'\n'+cvDigest(m),lastVia);
  });
 };
 fr.readAsDataURL(file);
}
function chatImproveSummary(){
 var t=ct();
 if(chatBusy)return;
 if(!S.summary.trim()){chatSay('bot',t.noSum);return}
 if(!chatKey()){chatSay('bot',t.noKey);return}
 chatBusy=true;chatSay('bot',t.improving);
  chatAi('Rewrite this CV summary in '+langName()+'. Keep it truthful, 2 to 3 sentences, professional, and use only facts in the text. Return only the summary.\n\n'+S.summary,null,function(out,err){
  chatBusy=false;
  if(err){chatSay('bot',err);return}
  if(!out){chatSay('bot',t.parseFail);return}
  chat.sum=out.replace(/^["']|["']$/g,'');chat.sumVia=lastVia;chatSave();chatSay('bot',t.sumHint);chatPaint();
 });
}
function chatImproveExp(){
 var t=ct();
 if(chatBusy)return;
 if(!S.experience.length){chatSay('bot',t.noExp);return}
 if(!chatKey()){chatSay('bot',t.noKey);return}
 chatBusy=true;chatSay('bot',t.improving);
 var data=S.experience.map(function(e,i){return {i:i,role:e.role,company:e.company,details:e.details}});
  chatAi('Improve the CV bullets below in '+langName()+'. Keep every fact, do not invent anything, keep 2 to 4 bullets each, one per line, start each with a strong verb. Return ONLY JSON: {"items":[{"i":0,"details":"line1\\nline2"}]}.\n\n'+JSON.stringify(data),null,function(out,err){
  chatBusy=false;
  if(err){chatSay('bot',err);return}
  var d=parseJsonBlock(out);
  if(!d||!Array.isArray(d.items)){chatSay('bot',t.parseFail);return}
  var n=0;
  d.items.forEach(function(it){var i=+it.i;if(i>=0&&i<S.experience.length&&str(it.details)){S.experience[i].details=str(it.details);n++}});
  if(!n){chatSay('bot',t.parseFail);return}
  syncForm();chatSay('bot',t.expHint,lastVia);
 });
}
function clearCvData(){S=Object.assign(blank(),{uiLang:S.uiLang,cvLang:S.cvLang,template:S.template,accent:S.accent,font:S.font,size:S.size})}
function hasCvData(){return !!(S.p.name||S.p.title||S.p.email||S.p.phone||S.p.location||S.p.link||S.summary||S.experience.length||S.education.length||S.skills||S.languages.length||S.projects.length)}
function chatRestart(){
 if(hasCvData()&&!confirm(ct().restartConfirm))return;
 chatBusy=false;
 clearCvData();syncForm();
 chat.msgs=[];chat.cur={};chat.pending=null;chat.sum=null;chatBegin();
}
function dataSig(o){return JSON.stringify([o.p,o.summary,o.experience,o.education,o.skills,o.languages,o.projects])}
function formIsExample(){var s=dataSig(S);return s===dataSig(example('ar'))||s===dataSig(example('en'))}
function chatBegin(){
 chat.step='name';chat.props=[];chat.lastFail=false;chat.birth=null;
 if(chatKey()){chat.mode='smart';chatSave();chatSay('bot',ct().smartIntro)}
 else{chat.mode='guided';chatSave();chatSay('bot',ct().intro);chatSay('bot',ct().qName)}
}
function chatStart(){
 if(!chat.msgs.length){
  if(formIsExample()){clearCvData();syncForm()}
  chatBegin();
 }
}
function isSkip(x){return /^(تخطي|تخطى|تخط|skip|-|—)$/i.test(x)}
function isNo(x){return /^(لأ|لا|no|n|خلص|خلاص|كفاية|done|تم)$/i.test(x)}
function chatQ(st){
 var t=ct(),n=S.experience.length,m=S.education.length,p=S.projects.length;
 switch(st){
  case 'name':return t.qName;case 'title':return t.qTitle;case 'email':return t.qEmail;case 'phone':return t.qPhone;
  case 'location':return t.qLocation;case 'link':return t.qLink;case 'summary':return t.qSummary;
  case 'exp_company':return n?t.qExpMore:t.qExpFirst;
  case 'exp_role':return t.qRole;case 'exp_period':return t.qPeriod;case 'exp_details':return t.qDetails;
  case 'edu_degree':return m?t.qEduMore:t.qEduFirst;
  case 'edu_school':return t.qSchool;case 'edu_period':return t.qEduPeriod;
  case 'skills':return t.qSkills;case 'langs':return t.qLangs;
  case 'proj_name':return p?t.qProjMore:t.qProjFirst;
  case 'proj_link':return t.qProjLink;case 'proj_details':return t.qProjDetails;
 }
 return '';
}
function parseLangs(x){
 return x.split(/[,،\n]/).map(function(s){return s.trim()}).filter(Boolean).map(function(s){
  var m=s.split(/\s*[-–:]\s*/);
  return {name:(m[0]||'').trim(),level:(m[1]||'').trim()};
 }).filter(function(l){return l.name});
}
function chatAnswer(raw){
 var text=String(raw||'').trim();if(!text){return}
 if(chat.mode==='smart'){if(chatBusy)return;smartSend(text);return}
 var t=ct(),skip=isSkip(text),no=isNo(text),st=chat.step,changed=false;
 chatSay('me',text);
 if(st==='name'){if(!skip)S.p.name=text;chat.step='title'}
 else if(st==='title'){if(!skip)S.p.title=text;chat.step='email'}
 else if(st==='email'){if(!skip)S.p.email=text;chat.step='phone'}
 else if(st==='phone'){if(!skip)S.p.phone=text;chat.step='location'}
 else if(st==='location'){if(!skip)S.p.location=text;chat.step='link'}
 else if(st==='link'){if(!skip)S.p.link=text;chat.step='summary'}
 else if(st==='summary'){if(!skip)S.summary=text;chat.step='exp_company'}
 else if(st==='exp_company'){
  if(skip||no){chat.step='edu_degree'}
  else{chat.cur={role:'',company:text,period:'',details:''};chat.step='exp_role'}
 }
 else if(st==='exp_role'){chat.cur.role=skip?'':text;chat.step='exp_period'}
 else if(st==='exp_period'){chat.cur.period=skip?'':text;chat.step='exp_details'}
 else if(st==='exp_details'){
  chat.cur.details=skip?'':text;S.experience.push(chat.cur);chat.cur={};chat.step='exp_company';
 }
 else if(st==='edu_degree'){
  if(skip||no){chat.step='skills'}
  else{chat.cur={degree:text,school:'',period:'',details:''};chat.step='edu_school'}
 }
 else if(st==='edu_school'){chat.cur.school=skip?'':text;chat.step='edu_period'}
 else if(st==='edu_period'){chat.cur.period=skip?'':text;S.education.push(chat.cur);chat.cur={};chat.step='skills'}
 else if(st==='skills'){if(!skip)S.skills=text;chat.step='langs'}
 else if(st==='langs'){if(!skip)S.languages=parseLangs(text);chat.step='proj_name'}
 else if(st==='proj_name'){
  if(skip||no){chat.step='done'}
  else{chat.cur={name:text,link:'',details:''};chat.step='proj_link'}
 }
 else if(st==='proj_link'){chat.cur.link=skip?'':text;chat.step='proj_details'}
 else if(st==='proj_details'){chat.cur.details=skip?'':text;S.projects.push(chat.cur);chat.cur={};chat.step='proj_name'}
 else {chatSay('bot',t.done);return}
 changed=true;chatSave();
 if(changed)syncForm();
 if(chat.step==='done'){chat.canImprove=true;chatSay('bot',t.done)}
 else chatSay('bot',chatQ(chat.step));
}
/* ---------- smart (conversational) mode ---------- */
var SEC_KEYS={experience:['role','company','period','details'],education:['degree','school','period','details'],language:['name','level'],project:['name','link','details']};
var SCAL=['name','title','email','phone','location','link','summary','skills'];
var EMAIL_RE=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;
function secOf(k){return {experience:'experience',education:'education',language:'languages',project:'projects'}[k]}
function toLatin(s){return String(s==null?'':s).replace(/[\u0660-\u0669]/g,function(c){return c.charCodeAt(0)-0x660}).replace(/[\u06F0-\u06F9]/g,function(c){return c.charCodeAt(0)-0x6F0})}
var PRESENT_RE=/(present|now|current|ongoing|till date|to date|الآن|الان|حاليا|حاليًا|الحالي|دلوقتي)/i;
function curYear(){return new Date().getFullYear()}
function parsePeriod(p){
 var t=toLatin(p),ys=(t.match(/(?:^|[^0-9])((?:19|20)[0-9]{2})(?![0-9])/g)||[]).map(function(x){return +x.replace(/[^0-9]/g,'')});
 var pres=PRESENT_RE.test(t);
 if(!ys.length)return null;
 if(pres&&ys.length===1)return {s:ys[0],e:9999,pres:true,raw:ys};
 if(ys.length===1)return {s:ys[0],e:ys[0],pres:false,raw:ys};
 return {s:ys[0],e:ys[1],pres:pres,raw:ys};
}
function checkDates(k,period,others,depth){
 var r={errs:[],warns:[],fix:null},t=ct(),cy=curYear(),pp=period?parsePeriod(period):null;
 if(!period)return r;
 if(!pp){r.warns.push(t.dateUnclear);return r}
 if(!pp.pres&&pp.e<pp.s&&!depth){
  var fixed=pp.raw[1]+' - '+pp.raw[0],r2=checkDates(k,fixed,others,1);
  r2.fix=fixed;r2.warns.unshift(t.orderErr);return r2;
 }
 if(pp.s<1950)r.errs.push(t.oldErr);
 if(pp.s>cy)r.errs.push(t.futureErr);
 else if(!pp.pres&&pp.e>cy){if(k==='experience')r.errs.push(t.futureErr);else r.warns.push(t.eduFuture)}
 if(chat.birth&&pp.s<chat.birth+14)r.warns.push(t.birthWarn);
 if(k==='experience'){
  (others||[]).forEach(function(o){var q=o?parsePeriod(o):null;if(!q)return;
   var lo=Math.max(pp.s,q.s),hi=Math.min(Math.min(pp.e,cy),Math.min(q.e,cy));
   if(hi-lo>1&&r.warns.indexOf(t.overlap)<0)r.warns.push(t.overlap)});
 }
 return r;
}
function sortRecent(a){
 var ps=a.map(function(e){return e.period?parsePeriod(e.period):null});
 if(!a.length||ps.some(function(x){return !x}))return a;
 return a.map(function(e,i){return {e:e,p:ps[i],i:i}}).sort(function(x,y){return (y.p.e-x.p.e)||(y.p.s-x.p.s)||(x.i-y.i)}).map(function(x){return x.e});
}
function mergeSkills(a,b){
 var seen={},out=[];
 (String(a||'')+','+String(b||'')).split(/[,،\n]/).forEach(function(x){x=x.trim();var k=x.toLowerCase();if(x&&!seen[k]){seen[k]=1;out.push(x)}});
 return out.join(', ');
}
function snapshot(){
 function ix(a){return a.map(function(e,i){var o={i:i};for(var k in e)o[k]=e[k];return o})}
 return {name:S.p.name,title:S.p.title,email:S.p.email,phone:S.p.phone,location:S.p.location,link:S.p.link,summary:S.summary,skills:S.skills,
  experience:ix(S.experience),education:ix(S.education),languages:ix(S.languages),projects:ix(S.projects)};
}
var SMART_SYS='You are a friendly CV-writing assistant chatting with the owner of the CV, like a helpful chatbot. Reply in the language the user writes (Egyptian Arabic if they write Arabic). Understand free-form answers. The user may jump between topics, give several facts at once, or correct earlier answers.\n'+
'Return ONLY one JSON object, no markdown: {"reply":"short conversational reply: what you understood and what you propose","updates":[...],"question":"one short follow-up or empty","birth_year":null}\n'+
'Each update: {"k":"name|title|email|phone|location|link|summary|skills|experience|education|language|project","i":null,"orig":...,"val":...,"why":"short reason"}\n'+
'- For name,title,email,phone,location,link,summary,skills: orig and val are strings. For skills give only the skills the user mentioned, comma separated.\n'+
'- experience: orig and val are objects with role, company, period, details (one bullet per line). education: degree, school, period, details. language: name, level. project: name, link, details.\n'+
'- i is the index of an existing entry from the CV snapshot to change, or null to add a new entry.\n'+
'- orig is copied word for word from the user message, including its typos and wrong digits. Never leave orig empty when the user typed something for that piece. val is the corrected version: fix Arabic and English spelling, transposed or garbled letters, typos and spacing, then polish the wording for a CV (short bullets that start with an action verb). Keep the same facts.\n'+
'- details must contain only achievements or duties the user described, one short bullet per line, no leading dashes, and no commentary about corrections or about what you did. role must be a job title the user stated; if he did not state a title, leave role empty and ask for it in question. Do not add words to a title, name or company that the user did not write (for example do not turn customer service into customer service representative). Do not add claims.\n'+
'- For an email address or link, never change it; if the domain looks misspelled, keep it as typed and ask him to confirm in question.\n'+
'- NEVER invent facts, employers, job titles, dates, numbers, skills or achievements the user did not state. If something is missing or too vague, leave it out and ask for it in "question" (for example a vague job needs company, dates and what they did).\n'+
'- Put every fact in the right section: studying goes to education, jobs to experience, side work to project.\n'+
'- Dates: write periods as "YYYY - YYYY" or "YYYY - Present" (in Arabic CVs "YYYY - الآن"). Fix a date only when the typo is obvious (a letter typed in place of a digit, Arabic digits). Never change a real year silently. Check chronology against today: end before start, future years, overlapping jobs, studies that end before they start, work before the age of 16 if a birth year is known. If a date is ambiguous or impossible, keep what the user typed and ask in "question". If the user states a birth year, put it in birth_year.\n'+
'- reply is one or two short sentences. Never put the follow-up question inside reply; put it only in question.\n'+
'- If the message is a question or small talk, return no updates and answer in "reply".\n'+
'- Write the CV text itself in the CV language given below.';
function smartSend(text,redo){
 var t=ct(),base=chat.msgs.filter(function(m){return !m.tmp});
 if(redo){var li=-1;base.forEach(function(m,n){if(m.w==='me')li=n});if(li>-1)base=base.slice(0,li)}
 var hist=base.slice(-10).map(function(m){return (m.w==='me'?'User: ':'Assistant: ')+m.t}).join('\n');
 var pend=(chat.props||[]).map(function(p){return {k:p.k,i:p.i,val:p.val}});
 if(!redo)chatSay('me',text);
 chatBusy=true;chat.lastFail=false;chat.retryText=text;
 chat.msgs.push({w:'bot',t:t.thinking,tmp:1});chatSave();chatPaint();
 var d0=new Date(),today=d0.getFullYear()+'-'+('0'+(d0.getMonth()+1)).slice(-2)+'-'+('0'+d0.getDate()).slice(-2);
 var prompt=SMART_SYS+'\n\nToday: '+today+'\nCV language: '+langName()+'\nCurrent CV (JSON): '+JSON.stringify(snapshot())+'\nSuggestions waiting for the user to accept (not in the CV yet): '+JSON.stringify(pend)+'\nConversation so far:\n'+hist+'\n\nUser: '+text;
 chatAi(prompt,null,function(out,err){
  chatBusy=false;chat.msgs=chat.msgs.filter(function(m){return !m.tmp});
  if(err){chat.lastFail=true;chatSay('bot',err);return}
  chat.retryText='';
  var d=sanitizeSmart(parseJsonBlock(out));
  if(!d){chat.lastFail=true;chat.retryText=text;chatSay('bot',t.badReply);return}
  if(d.birth)chat.birth=d.birth;
  var ps=d.updates.map(makeProp);
  ps.forEach(addProp);
  var msg=d.reply||(ps.length?t.defReply:'');
  if(d.question&&msg.indexOf(d.question)<0)msg+=(msg?'\n\n':'')+d.question;
  if(ps.some(function(p){return p.errs.length||p.warns.length}))msg+='\n\n'+t.checkCards;
  chatSave();chatSay('bot',msg||t.defReply,lastVia);
 },{json:true,max:3000});
}
function cleanField(f,v){if(f!=='details')return v;return v.split(/\r?\n/).map(function(l){return l.replace(/^\s*[-\u2022*\u2013\u2014]+\s*/,'').trim()}).filter(Boolean).join('\n')}
function sanitizeSmart(d){
 if(!d||typeof d!=='object'||Array.isArray(d))return null;
 if(d.reply!=null&&typeof d.reply!=='string')return null;
 var reply=str(d.reply),q=str(d.question),ups=Array.isArray(d.updates)?d.updates:[],out=[];
 ups.forEach(function(u){
  if(!u||typeof u!=='object')return;
  var k=str(u.k);
  if(SCAL.indexOf(k)>-1){
   var v=str(u.val);if(!v||v.length>3000)return;
   out.push({k:k,i:null,val:v,orig:str(u.orig).slice(0,3000),why:str(u.why).slice(0,300)});return;
  }
  var F=SEC_KEYS[k];if(!F)return;
  var vo=(u.val&&typeof u.val==='object'&&!Array.isArray(u.val))?u.val:null,oo=(u.orig&&typeof u.orig==='object'&&!Array.isArray(u.orig))?u.orig:{};
  if(!vo)return;
  var val={},orig={},any=false;
  F.forEach(function(f){val[f]=cleanField(f,str(vo[f]).slice(0,1500));orig[f]=str(oo[f]).slice(0,1500);if(val[f])any=true});
  if(!any)return;
  var arr_=S[secOf(k)],i=(typeof u.i==='number'&&u.i%1===0&&u.i>=0&&u.i<arr_.length)?u.i:null;
  if(i===null){
   if(k==='experience'&&!(val.role||val.company))return;
   if(k==='education'&&!(val.degree||val.school))return;
   if((k==='language'||k==='project')&&!val.name)return;
  }
  out.push({k:k,i:i,val:val,orig:orig,why:str(u.why).slice(0,300)});
 });
 if(!reply&&!q&&!out.length)return null;
 var by=d.birth_year;
 return {reply:reply,question:q,updates:out.slice(0,12),birth:(typeof by==='number'&&by>1930&&by<curYear())?Math.floor(by):null};
}
function userNums(){
 var all=toLatin(chat.msgs.filter(function(m){return m.w==='me'}).map(function(m){return m.t}).join(' ')+' '+JSON.stringify(snapshot())),o={};
 (all.match(/[0-9]+/g)||[]).forEach(function(x){o[x]=1});return o;
}
function makeProp(u){
 var t=ct(),p={id:'p'+Date.now().toString(36)+Math.random().toString(36).slice(2,6),k:u.k,i:u.i,val:u.val,orig:u.orig,why:u.why,warns:[],errs:[]};
 if(u.k==='experience'||u.k==='education'){
  var sec=secOf(u.k),cur=u.i!=null?S[sec][u.i]:null,period=u.val.period||(cur&&cur.period)||'';
  var others=S[sec].filter(function(_,x){return x!==u.i}).map(function(e){return e.period});
  var r=checkDates(u.k,period,others);
  if(r.fix&&u.val.period)p.val.period=r.fix;
  p.warns=p.warns.concat(r.warns);p.errs=r.errs;
 }
 if(u.k==='email'&&!EMAIL_RE.test(u.val))p.warns.push(t.badEmail);
 (function(){
  var pairs=[];
  if(typeof p.val==='string'){if(u.k==='name'||u.k==='title')pairs.push([p.orig,p.val])}
  else ['role','company','degree','school'].forEach(function(f){if(p.val[f]!==undefined)pairs.push([p.orig[f],p.val[f]])});
  var add=[];
  pairs.forEach(function(x){
   var o=String(x[0]||'').trim().split(/\s+/).filter(Boolean),v=String(x[1]||'').trim().split(/\s+/).filter(Boolean);
   if(o.length&&v.length>o.length)v.forEach(function(w){if(o.indexOf(w)<0&&add.indexOf(w)<0)add.push(w)});
  });
  if(add.length)p.warns.push(t.addedWords+' '+add.slice(0,5).join(' '));
 })();
 var txt=typeof p.val==='string'?p.val:Object.keys(p.val).map(function(f){return p.val[f]}).join(' ');
 var allowed=userNums(),bad=(toLatin(txt).match(/[0-9]+/g)||[]).filter(function(x){return !allowed[x]});
 if(bad.length)p.warns.push(t.warnNum+' '+bad.slice(0,4).join(', '));
 return p;
}
function propKey(p){
 if(typeof p.val==='string')return p.k;
 var v=p.val,nm=p.k==='experience'?(v.company||v.role):(p.k==='education'?(v.school||v.degree):v.name);return p.k+'|'+(p.i!=null?'i'+p.i:'n'+String(nm||'').replace(/\s+/g,' ').trim());
}
function addProp(p){chat.props=(chat.props||[]).filter(function(x){return propKey(x)!==propKey(p)});chat.props.push(p)}
function labelOf(k,f){
 var t=tr();
 if(!f)return {name:t.name,title:t.jobTitle,email:t.email,phone:t.phone,location:t.location,link:t.link,summary:t.summary,skills:t.skills,experience:t.experience,education:t.education,language:t.languages,project:t.projects}[k]||k;
 var m={role:t.role,company:t.company,period:t.period.replace(/\s*\(.*\)/,''),details:t.details.replace(/\s*\(.*\)/,''),degree:t.degree,school:t.school,level:t.langLevel,link:t.projLink};
 if(f==='name')return k==='language'?t.langName:t.projName;
 return m[f]||f;
}
function showVal(k,v){
 if(typeof v==='string')return v;
 return SEC_KEYS[k].filter(function(f){return v[f]}).map(function(f){return labelOf(k,f)+': '+v[f]}).join('\n');
}
function hasOrig(p){return typeof p.orig==='string'?!!p.orig:Object.keys(p.orig).some(function(f){return p.orig[f]})}
function propCards(){
 var t=ct(),ps=chat.props||[],h='';
 ps.forEach(function(p){
  var item=typeof p.val!=='string',same=hasOrig(p)&&showVal(p.k,p.orig)===showVal(p.k,p.val);
  h+='<div class="pcard" dir="auto"><div class="ph">'+esc(labelOf(p.k))+(item?' ('+(p.i!=null?t.editItem+' '+(p.i+1):t.newItem)+')':'')+'</div>';
  if(hasOrig(p))h+='<div class="pl">'+t.youWrote+'</div><div class="pv" dir="auto">'+esc(showVal(p.k,p.orig))+'</div>';
  h+='<div class="pl">'+t.suggest+(same?' '+t.noChange:'')+'</div><div class="pv new" dir="auto">'+esc(showVal(p.k,p.val))+'</div>';
  if(p.why)h+='<div class="hint">'+esc(p.why)+'</div>';
  p.errs.forEach(function(x){h+='<div class="err" dir="auto">'+esc(x)+'</div>'});
  p.warns.forEach(function(x){h+='<div class="pw" dir="auto">'+esc(x)+'</div>'});
  h+='<div class="pb"><button class="btn primary small" data-c="pacc" data-id="'+p.id+'"'+(p.errs.length?' disabled':'')+'>'+t.accept+'</button>'+
   '<button class="btn small" data-c="ptype" data-id="'+p.id+'"'+(hasOrig(p)?'':' disabled')+'>'+t.asTyped+'</button>'+
   '<button class="btn small" data-c="pskip" data-id="'+p.id+'">'+t.skipP+'</button></div></div>';
 });
 if(ps.length>1&&!ps.some(function(p){return p.errs.length}))h+='<button class="btn primary" data-c="paccall">'+t.acceptAll+'</button>';
 return h;
}
function applyProp(p,typed){
 var k=p.k;
 if(typeof p.val==='string'){
  var v=typed?p.orig:p.val;if(!v)return false;
  if(k==='skills')S.skills=mergeSkills(S.skills,v);
  else if(k==='summary')S.summary=v;
  else S.p[k]=v;
  return true;
 }
 var sec=secOf(k),F=SEC_KEYS[k],src={},any=false;
 F.forEach(function(f){var x=typed?(p.orig[f]||(f===F[0]?p.val[f]:'')):p.val[f];src[f]=x||'';if(x)any=true});
 if(!any)return false;
 if(p.i!=null&&S[sec][p.i]){F.forEach(function(f){if(src[f])S[sec][p.i][f]=src[f]})}
 else{var e=blankEntry(sec);F.forEach(function(f){e[f]=src[f]});S[sec].push(e)}
 return true;
}
function resortAfter(){
 var moved=false;
 ['experience','education'].forEach(function(sec){
  var old=S[sec].slice(),nw=sortRecent(old);
  if(nw.some(function(e,i){return e!==old[i]})){
   moved=true;S[sec]=nw;
   (chat.props||[]).forEach(function(q){if(secOf(q.k)===sec&&q.i!=null&&old[q.i])q.i=nw.indexOf(old[q.i])});
  }
 });
 return moved;
}
function propAct(a,id){
 var t=ct(),p=(chat.props||[]).filter(function(x){return x.id===id})[0];if(!p)return;
 if(a==='pskip'){chat.props=chat.props.filter(function(x){return x!==p});chatSave();chatSay('bot',t.skippedP);return}
 if(a==='pacc'&&p.errs.length){chatSay('bot',t.blockedP);return}
 if(!applyProp(p,a==='ptype')){return}
 chat.props=chat.props.filter(function(x){return x!==p});
 var m=resortAfter();chat.canImprove=true;chatSave();syncForm();
 chatSay('bot',t.savedP+(m?' '+t.sortedP:''));
}
function propAll(){
 var t=ct(),n=0;
 (chat.props||[]).slice().forEach(function(p){if(!p.errs.length&&applyProp(p,false)){chat.props=chat.props.filter(function(x){return x!==p});n++}});
 var m=resortAfter();chatSave();syncForm();
 chatSay('bot',t.savedP+(m?' '+t.sortedP:''));
}
function firstMissing(){
 var p=S.p;
 if(!p.name)return 'name';if(!p.title)return 'title';if(!p.email)return 'email';if(!p.phone)return 'phone';if(!p.location)return 'location';
 if(!S.summary)return 'summary';if(!S.experience.length)return 'exp_company';if(!S.education.length)return 'edu_degree';
 if(!S.skills)return 'skills';if(!S.languages.length)return 'langs';return 'proj_name';
}
function toGuided(){
 chat.mode='guided';chat.lastFail=false;chat.cur={};chat.step=firstMissing();chatSave();
 buildChat();chatSay('bot',ct().guidedOn);chatSay('bot',chatQ(chat.step));
}
function toSmart(){
 if(!chatKey()){chatSay('bot',ct().noKey);return}
 chat.mode='smart';chat.lastFail=false;chatSave();buildChat();chatSay('bot',ct().smartOn);
}

function buildChat(){
 var started=chat.msgs.some(function(m){return m.w==='me'}),hasKey=!!chatKey();
 if(!started&&chat.msgs.length&&(chat.mode==='smart')!==hasKey){chat.msgs=[];chatBegin()}
 var t=ct(),h='';
 if(!chatKey())h+='<div class="note">'+t.noKey+' <button class="btn small" data-c="goai">'+t.openAi+'</button></div>';
 h+='<div class="chat-actions"><label class="btn small" for="cvUp">'+t.fromOld+'</label><input type="file" id="cvUp" accept="application/pdf,image/png,image/jpeg,image/webp" hidden><button class="btn small" data-c="restart">'+t.restart+'</button>'+(chat.mode==='smart'?'<button class="btn small" data-c="toguided">'+t.toGuided+'</button>':'<button class="btn small" data-c="tosmart">'+t.toSmart+'</button>')+'</div>';
 h+='<div class="hint">'+t.uploadNote+'</div>';
 h+='<div class="chat-log" id="chatLog"></div><div id="chatExtra" class="chat-extra"></div>';
 h+='<div class="chat-bar"><textarea id="chatIn" dir="auto" placeholder="'+esc(t.placeholder)+'"></textarea><button class="btn primary" data-c="send">'+t.send+'</button></div><div class="hint" id="chatHint"></div>';
 if(!chat.mode)chat.mode=chatKey()?'smart':'guided';
 var pane=$('paneChat');pane.innerHTML=h;
 var inp=$('chatIn'),up=$('cvUp');
 inp.addEventListener('keydown',function(e){
  if(e.key!=='Enter'||e.shiftKey)return;
  if(chat.mode!=='smart'&&(chat.step==='exp_details'||chat.step==='proj_details'))return;
  e.preventDefault();if(chatBusy&&chat.mode==='smart')return;var v=inp.value;if(v.trim()){inp.value='';chatAnswer(v)}
 });
 up.addEventListener('change',function(){var f=up.files&&up.files[0];up.value='';chatUpload(f)});
 pane.onclick=function(e){
  var b=e.target.closest('[data-c]');if(!b)return;var a=b.getAttribute('data-c');
  if(a==='send'){var v=inp.value;if(!v.trim())chatSay('bot',t.nothing);else if(!(chatBusy&&chat.mode==='smart')){inp.value='';chatAnswer(v)}}
  else if(a==='pacc'||a==='ptype'||a==='pskip'){propAct(a,b.getAttribute('data-id'))}
  else if(a==='paccall'){propAll()}
  else if(a==='retry'){if(!chatBusy&&chat.retryText)smartSend(chat.retryText,true)}
  else if(a==='toguided'){toGuided()}
  else if(a==='tosmart'){toSmart()}
  else if(a==='restart'){chatRestart()}
  else if(a==='goai'){tab='ai';applyUi()}
  else if(a==='fill'){applyCvDraft(chat.pending);chatSay('bot',t.filled)}
  else if(a==='cancelfill'){chat.pending=null;chatSave();chatPaint()}
  else if(a==='sum'){chatImproveSummary()}
  else if(a==='exp'){chatImproveExp()}
  else if(a==='usesum'){S.summary=chat.sum;chat.sum=null;chatSave();syncForm();chatSay('bot',t.saved)}
  else if(a==='closesum'){chat.sum=null;chatSave();chatPaint()}
 };
 chatPaint();chatStart();
}
function chatEnter(){buildChat()}
function syncForm(){buildEdit();render()}

/* ---------- events ---------- */
function setPath(path,v){var k=path.split('.'),o=S;for(var i=0;i<k.length-1;i++)o=o[k[i]];o[k[k.length-1]]=v}
function blankEntry(sec){return {experience:{role:'',company:'',period:'',details:''},education:{degree:'',school:'',period:'',details:''},languages:{name:'',level:''},projects:{name:'',link:'',details:''}}[sec]}
function rebuild(){buildEdit();buildDesign();buildAi();buildChat();applyUi()}
function applyUi(){
 var t=tr(),rtl=S.uiLang==='ar';
 document.documentElement.lang=S.uiLang;document.documentElement.dir=rtl?'rtl':'ltr';
 document.querySelectorAll('[data-i]').forEach(function(n){n.textContent=t[n.getAttribute('data-i')]});
 $('uiLang').textContent=S.cvLang==='ar'?'English':'عربي';
 document.querySelectorAll('.pane').forEach(function(p){p.hidden=p.getAttribute('data-pane')!==tab});
 document.querySelectorAll('#tabs button').forEach(function(b){b.classList.toggle('on',b.getAttribute('data-tab')===tab)});
 document.body.classList.toggle('show-preview',tab==='preview');
 setTimeout(fit,0);
}
document.addEventListener('input',function(e){
 var n=e.target;
 if(n.dataset&&n.dataset.path){CNT.start();setPath(n.dataset.path,n.value);render();return}
 if(n.id==='colIn'){S.accent=n.value;render();buildDesign();return}
 if(n.id==='szIn'){S.size=parseFloat(n.value);$('szV').textContent=S.size;render()}
});
document.addEventListener('change',function(e){
 var n=e.target;
 if(n.id==='fontSel'){S.font=n.value;render()}
 if(n.id==='aiProv'){var c=JSON.parse(localStorage.getItem(AIKEY)||'{}');c.provider=n.value;c.model=defModel(n.value);localStorage.setItem(AIKEY,JSON.stringify(c));buildAi()}
 if(n.id==='aiModel'||n.id==='aiKey')saveAiCfg();
 if(n.id==='fileIn'&&n.files[0]){var r=new FileReader();r.onload=function(){try{var d=JSON.parse(r.result);if(!d||!d.p)throw 0;S=Object.assign(blank(),d);S.p=Object.assign(blank().p,d.p);rebuild();render();alert(tr().imported)}catch(x){alert(tr().badFile)}};r.readAsText(n.files[0])}
});
document.addEventListener('click',function(e){
 var b=e.target.closest('button');if(!b)return;var t=tr();
 if(b.dataset.tab){tab=b.dataset.tab;if(tab==='chat')chatEnter();applyUi();return}
 if(b.dataset.act){var s=b.dataset.sec,i=+b.dataset.n,a=S[s];
  if(b.dataset.act==='add')a.push(blankEntry(s));
  if(b.dataset.act==='del')a.splice(i,1);
  if(b.dataset.act==='up'&&i>0){var x=a[i];a[i]=a[i-1];a[i-1]=x}
  if(b.dataset.act==='down'&&i<a.length-1){var y=a[i];a[i]=a[i+1];a[i+1]=y}
  buildEdit();render();return}
 if(b.dataset.tl){if(b.dataset.tl==='go')startTranslate();else tlRestore();return}
 if(b.dataset.cl){S.cvLang=b.dataset.cl;autoFont();buildDesign();render();return}
 if(b.dataset.tpl){S.template=b.dataset.tpl;buildDesign();render();return}
 if(b.dataset.col){S.accent=b.dataset.col;buildDesign();render();return}
 switch(b.id){
  case 'uiLang':langToggle();break;
  case 'btnPdf':startPdf();break;
  case 'bExp':var blob=new Blob([JSON.stringify(S,null,2)],{type:'application/json'});var a2=document.createElement('a');a2.href=URL.createObjectURL(blob);a2.download='cv-data.json';document.body.appendChild(a2);a2.click();a2.remove();break;
  case 'bImp':$('fileIn').click();break;
  case 'bEx':if(confirm(t.confirmReset)){S=example(S.cvLang);autoFont();rebuild();render()}break;
  case 'bReset':if(confirm(t.confirmReset)){var u=S.uiLang;S=blank();S.uiLang=u;localStorage.removeItem(KEY);localStorage.removeItem(CKEY);chat={msgs:[],step:'idle',cur:{},pending:null,sum:null,props:[]};rebuild();render()}break;
  case 'aiClear':localStorage.removeItem(AIKEY);buildAi();break;
  case 'aiImp':var tx=$('aiText').value.trim();if(tx)callAi('Improve this CV text. Keep the same language ('+langName()+'), keep it truthful, concise and professional, and do not invent facts. Return only the improved text.\n\n'+tx);break;
  case 'aiSum':callAi('Write a 2 to 3 sentence professional CV summary in '+langName()+' from this CV data. Use only facts in the data. Return only the summary.\n\n'+cvText());break;
  case 'aiUse':S.summary=aiOut;buildEdit();render();break;
  case 'aiCopy':if(navigator.clipboard)navigator.clipboard.writeText(aiOut);break;
 }
});
window.addEventListener('resize',fit);
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fit);
var q=new URLSearchParams(location.search);
if(q.get('cl')){S.cvLang=q.get('cl')==='en'?'en':'ar';autoFont()}
if(q.get('tpl'))S.template=q.get('tpl');
if(q.get('ui'))S.uiLang=q.get('ui');
if(q.get('tab'))tab=q.get('tab');
var tlFixed=tlSync();
rebuild();render();
if(tlFixed)tlNote(S.uiLang==='ar'?'عدّلت لغة السيرة لتطابق المحتوى.':'CV language was adjusted to match its content.',[{t:'×',f:tlNoteHide}]);

/* ===== PDF hint sheet ===== */
function startPdf(){
 var skip=false;try{skip=localStorage.getItem('cvbuilder.pdfhint')==='1'}catch(e){}
 if(skip){window.print();return}
 var ar=S.uiLang==='ar';
 var old=document.getElementById('pdfSheet');if(old)old.remove();
 var d=document.createElement('div');d.id='pdfSheet';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');d.dir=ar?'rtl':'ltr';
 d.innerHTML='<div class="pdf-card"><h3></h3><ol></ol><label class="pdf-skip"><input type="checkbox"> <span></span></label><div class="pdf-act"><button class="btn primary" data-go></button><button class="btn" data-x></button></div></div>';
 var T2=ar?{h:'حفظ السيرة كملف PDF',st:['هتفتحلك شاشة الطباعة بعد الضغط على «فتح الطباعة».','فوق في الشاشة، دوس على القائمة اللي جنب «الطابعة» واختار «حفظ كـ PDF». لو ملقتهاش، افتح النقط التلاتة.','دوس على زرار التحميل (سهم تحميل أو «حفظ»).'],skip:'مش محتاج أشوفها تاني',go:'فتح الطباعة',x:'إلغاء'}
 :{h:'Save your CV as a PDF',st:['Tap "Open print" and the print screen opens.','At the top, choose "Save as PDF" from the printer list, or from the three-dot menu ⋮.','Tap the download (or Save) button.'],skip:"Don't show this again",go:'Open print',x:'Cancel'};
 d.querySelector('h3').textContent=T2.h;
 T2.st.forEach(function(t){var li=document.createElement('li');li.textContent=t;d.querySelector('ol').appendChild(li)});
 d.querySelector('.pdf-skip span').textContent=T2.skip;
 d.querySelector('[data-go]').textContent=T2.go;d.querySelector('[data-x]').textContent=T2.x;
 function close(){d.remove()}
 d.querySelector('[data-x]').onclick=close;
 d.onclick=function(e){if(e.target===d)close()};
 d.querySelector('[data-go]').onclick=function(){
  try{if(d.querySelector('input').checked)localStorage.setItem('cvbuilder.pdfhint','1')}catch(e){}
  close();setTimeout(function(){window.print()},60)};
 document.body.appendChild(d);d.querySelector('[data-go]').focus();
}
})();
