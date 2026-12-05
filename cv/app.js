(function(){
'use strict';
var KEY='cvbuilder.v1', AIKEY='cvbuilder.ai';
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
 aiTitle:'مساعد الذكاء الاصطناعي (اختياري)',aiIntro:'ضع مفتاح API الخاص بك. يُحفظ في هذا المتصفح فقط ويُرسل مباشرة لمزوّد الخدمة. التطبيق لا يتضمن أي مفتاح، وأي استهلاك يُحسب على حسابك أنت.',
 provider:'المزوّد',apiKey:'مفتاح API',model:'النموذج',clearKey:'مسح المفتاح',aiText:'النص (نقطة خبرة أو نبذة)',improve:'حسّن النص',writeSum:'اكتب نبذة من بياناتي',useSum:'استخدمها كنبذة',copy:'نسخ',
 aiPrivacy:'عند الضغط، النص المكتوب (أو بيانات سيرتك عند "اكتب نبذة") يُرسل لمزوّد الخدمة الذي اخترته.',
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
 aiTitle:'AI helper (optional)',aiIntro:'Paste your own API key. It stays in this browser and is sent directly to the provider you pick. The app ships no key, and any usage is billed to your own account.',
 provider:'Provider',apiKey:'API key',model:'Model',clearKey:'Remove key',aiText:'Text (a bullet or a summary)',improve:'Improve text',writeSum:'Write a summary from my CV',useSum:'Use as summary',copy:'Copy',
 aiPrivacy:'When you click, the text (or your CV data for "write a summary") is sent to the provider you chose.',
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
 h+='<label>'+t.cvLang+'</label><div class="seg"><button class="btn'+(S.cvLang==='ar'?' on':'')+'" data-cl="ar">العربية</button><button class="btn'+(S.cvLang==='en'?' on':'')+'" data-cl="en">English</button></div>';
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
function defModel(p){return p==='gemini'?'gemini-3.8-flash':'claude-haiku-5-5'}
var STALE=['gemini-1.5-flash','gemini-1.5-flash-8b','gemini-1.5-pro','gemini-2.0-flash','gemini-2.0-flash-lite','gemini-2.5-flash','gemini-2.5-pro','claude-3-5-haiku-latest','claude-haiku-4-5'];
(function(){try{var c=JSON.parse(localStorage.getItem(AIKEY)||'null');if(c&&c.model&&STALE.indexOf(c.model)>-1){c.model=defModel(c.provider||'gemini');localStorage.setItem(AIKEY,JSON.stringify(c))}}catch(e){}})();
function saveAiCfg(){var c={provider:$('aiProv').value,model:$('aiModel').value.trim(),key:cleanKey($('aiKey').value)};localStorage.setItem(AIKEY,JSON.stringify(c));return c}
function setRes(html){aiMsg=html;var r=$('aiRes');if(r)r.innerHTML=html}
/* ---------- shared AI transport (helper tab + chat tab) ---------- */
var AI_TIMEOUT=45000;
function cleanKey(k){return String(k==null?'':k).replace(/[^\x21-\x7E]/g,'')}
function aiPost(url,opt,key,cb){
 if(cleanKey(key)!==String(key==null?'':key)){cb({keyErr:'chars'});return}
 var ctl=null,tm=null;
 try{if(window.AbortController){ctl=new AbortController();opt.signal=ctl.signal;tm=setTimeout(function(){try{ctl.abort()}catch(e){}},AI_TIMEOUT)}}catch(e){}
 fetch(url,opt).then(function(r){
  return r.text().then(function(txt){var j=null;try{j=JSON.parse(txt)}catch(e){j=null}return {ok:r.ok,status:r.status,json:j}});
 }).then(function(res){
  if(tm)clearTimeout(tm);
  if(!res.ok||!res.json){cb({res:res});return}
  var j=res.json,out='';
  if(j.candidates){
   var cand=j.candidates[0]||{},parts=(cand.content&&cand.content.parts)||[];
   out=parts.map(function(p){return p.text||''}).join('');
  }else if(j.content){
   out=j.content.map(function(p){return p.text||''}).join('');
  }
  out=String(out||'').trim();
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
function callAi(prompt){
 var t=tr(),c=saveAiCfg();if(!c.key){setRes('<div class="err">'+t.noKey+'</div>');return}
 setRes('<div class="hint">'+t.working+'</div>');
 var url,opt;
 if(c.provider==='gemini'){
  url='https://generativelanguage.googleapis.com/v1beta/models/'+encodeURIComponent(c.model||defModel('gemini'))+':generateContent';
  opt={method:'POST',headers:{'Content-Type':'application/json','x-goog-api-key':c.key},body:JSON.stringify({contents:[{parts:[{text:prompt}]}]})};
 }else{
  url='https://api.anthropic.com/v1/messages';
  opt={method:'POST',headers:{'Content-Type':'application/json','x-api-key':c.key,'anthropic-version':'2023-06-01','anthropic-dangerous-direct-browser-access':'true'},
   body:JSON.stringify({model:c.model||defModel('claude'),max_tokens:600,messages:[{role:'user',content:prompt}]})};
 }
 aiPost(url,opt,c.key,function(err,out){
  if(err){setRes('<div class="err" dir="auto">'+esc(aiReason(err))+'</div>');return}
  aiOut=String(out||'').trim();
  setRes('<div class="ok" dir="auto">'+esc(aiOut)+'</div><div class="seg"><button class="btn" id="aiUse">'+t.useSum+'</button><button class="btn" id="aiCopy">'+t.copy+'</button></div>');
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
 openAi:'افتح تاب المساعد',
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
 nothing:'مفيش حاجة أقراها. اكتب إجابة الأول.'},
en:{tab:'Chat assistant',
 intro:'Hi I will ask a few short questions, one at a time, and fill the CV with you. Type "skip" on any optional question, and you can edit everything afterwards in the Content tab.',
 noKey:'Note: no key is saved. The questions and form filling work anyway, but improving the summary and reading an old CV need a key from the AI helper tab.',
 openAi:'Open the AI helper tab',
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
 nothing:'Nothing to read. Type an answer first.'}
};
var chat={msgs:[],step:'idle',cur:{},pending:null,sum:null,keyIssue:false};
var chatBusy=false;
try{var _ch=JSON.parse(localStorage.getItem(CKEY)||'null');if(_ch&&_ch.msgs)chat=_ch}catch(e){}
function ct(){return CH[S.uiLang]}
function chatSave(){try{localStorage.setItem(CKEY,JSON.stringify(chat))}catch(e){}}
function chatSay(w,text){chat.msgs.push({w:w,t:text});chatSave();chatPaint()}
function chatPaint(){
 var el=$('chatLog');if(!el)return;
 el.innerHTML=chat.msgs.map(function(m){return '<div class="msg '+(m.w==='me'?'me':'bot')+'" dir="auto">'+esc(m.t)+'</div>'}).join('');
 el.scrollTop=el.scrollHeight;
 var t=ct();
 var bx=$('chatExtra');
 if(bx){
  var h='';
  if(chat.pending)h+='<button class="btn primary" data-c="fill">'+t.fill+'</button><button class="btn" data-c="cancelfill">'+t.cancel+'</button>';
  if(chat.keyIssue)h+='<button class="btn small" data-c="goai">'+t.openAi+'</button>';
  if(chat.sum)h+='<div class="ok" dir="auto">'+esc(chat.sum)+'</div><button class="btn primary" data-c="usesum">'+t.useSum+'</button><button class="btn" data-c="closesum">'+t.cancel+'</button>';
  if((chat.step==='done'||chat.canImprove)&&!chat.sum)h+='<button class="btn" data-c="sum">'+t.improveSum+'</button><button class="btn" data-c="exp">'+t.improveExp+'</button>';
  bx.innerHTML=h;
 }
 var hn=$('chatHint');
 if(hn)hn.textContent=(chat.step==='exp_details'||chat.step==='proj_details')?t.enterHint:'';
}
function chatKey(){var c=null;try{c=JSON.parse(localStorage.getItem(AIKEY)||'{}')}catch(e){c={}}if(!c||!c.key)return null;var k=cleanKey(c.key);if(k!==c.key){c.key=k;try{localStorage.setItem(AIKEY,JSON.stringify(c))}catch(e){}}return c.key?c:null}
function chatAi(prompt,part,cb){
 var c=chatKey(),t=ct();
 if(!c){cb(null,ct().noKey);return}
 var prov=c.provider||'gemini',model=c.model||defModel(prov),url,opt;
 if(prov==='gemini'&&!/^gemini-/.test(model))model=defModel('gemini');
 if(prov!=='gemini'&&!/^claude-/.test(model))model=defModel('claude');
 if(prov==='gemini'){
  url='https://generativelanguage.googleapis.com/v1beta/models/'+encodeURIComponent(model)+':generateContent';
  var parts=[];if(part)parts.push({inline_data:{mime_type:part.mime,data:part.b64}});parts.push({text:prompt});
  opt={method:'POST',headers:{'Content-Type':'application/json','x-goog-api-key':c.key},body:JSON.stringify({contents:[{parts:parts}]})};
 }else{
  url='https://api.anthropic.com/v1/messages';
  var content=[];
  if(part){
   if(part.mime==='application/pdf')content.push({type:'document',source:{type:'base64',media_type:part.mime,data:part.b64}});
   else content.push({type:'image',source:{type:'base64',media_type:part.mime,data:part.b64}});
  }
  content.push({type:'text',text:prompt});
  opt={method:'POST',headers:{'Content-Type':'application/json','x-api-key':c.key,'anthropic-version':'2023-06-01','anthropic-dangerous-direct-browser-access':'true'},body:JSON.stringify({model:model,max_tokens:2000,messages:[{role:'user',content:content}]})};
 }
 chat.keyIssue=false;
 aiPost(url,opt,c.key,function(err,out){
  if(err){
   if(err.keyErr||(err.res&&(err.res.status===400||err.res.status===401||err.res.status===403))){chat.keyIssue=true;chatSave()}
   cb(null,aiReason(err));return
  }
  if(chat.keyIssue){chat.keyIssue=false;chatSave()}
  cb(String(out||'').trim(),null);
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
   chat.pending=m;chatSay('bot',t.found+'\n'+cvDigest(m));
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
  chat.sum=out.replace(/^["']|["']$/g,'');chatSave();chatSay('bot',t.sumHint);chatPaint();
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
  syncForm();chatSay('bot',t.expHint);
 });
}
function clearCvData(){S=Object.assign(blank(),{uiLang:S.uiLang,cvLang:S.cvLang,template:S.template,accent:S.accent,font:S.font,size:S.size})}
function hasCvData(){return !!(S.p.name||S.p.title||S.p.email||S.p.phone||S.p.location||S.p.link||S.summary||S.experience.length||S.education.length||S.skills||S.languages.length||S.projects.length)}
function chatRestart(){
 if(hasCvData()&&!confirm(ct().restartConfirm))return;
 chatBusy=false;
 clearCvData();syncForm();
 chat.msgs=[];chat.step='name';chat.cur={};chat.pending=null;chat.sum=null;chatSave();
 chatSay('bot',ct().intro);chatSay('bot',ct().qName);
}
function dataSig(o){return JSON.stringify([o.p,o.summary,o.experience,o.education,o.skills,o.languages,o.projects])}
function formIsExample(){var s=dataSig(S);return s===dataSig(example('ar'))||s===dataSig(example('en'))}
function chatStart(){
 if(!chat.msgs.length){
  if(formIsExample()){clearCvData();syncForm()}
  chatSay('bot',ct().intro);
  chat.step='name';chatSave();chatSay('bot',ct().qName);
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
function buildChat(){
 var t=ct(),h='';
 if(!chatKey())h+='<div class="note">'+t.noKey+' <button class="btn small" data-c="goai">'+t.openAi+'</button></div>';
 h+='<div class="chat-actions"><label class="btn small" for="cvUp">'+t.fromOld+'</label><input type="file" id="cvUp" accept="application/pdf,image/png,image/jpeg,image/webp" hidden><button class="btn small" data-c="restart">'+t.restart+'</button></div>';
 h+='<div class="hint">'+t.uploadNote+'</div>';
 h+='<div class="chat-log" id="chatLog"></div><div id="chatExtra" class="chat-extra"></div>';
 h+='<div class="chat-bar"><textarea id="chatIn" dir="auto" placeholder="'+esc(t.placeholder)+'"></textarea><button class="btn primary" data-c="send">'+t.send+'</button></div><div class="hint" id="chatHint"></div>';
 var pane=$('paneChat');pane.innerHTML=h;
 var inp=$('chatIn'),up=$('cvUp');
 inp.addEventListener('keydown',function(e){
  if(e.key!=='Enter'||e.shiftKey)return;
  if(chat.step==='exp_details'||chat.step==='proj_details')return;
  e.preventDefault();var v=inp.value;inp.value='';if(v.trim())chatAnswer(v);
 });
 up.addEventListener('change',function(){var f=up.files&&up.files[0];up.value='';chatUpload(f)});
 pane.onclick=function(e){
  var b=e.target.closest('[data-c]');if(!b)return;var a=b.getAttribute('data-c');
  if(a==='send'){var v=inp.value;inp.value='';if(v.trim())chatAnswer(v);else chatSay('bot',t.nothing)}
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
function syncForm(){buildEdit();render()}

/* ---------- events ---------- */
function setPath(path,v){var k=path.split('.'),o=S;for(var i=0;i<k.length-1;i++)o=o[k[i]];o[k[k.length-1]]=v}
function blankEntry(sec){return {experience:{role:'',company:'',period:'',details:''},education:{degree:'',school:'',period:'',details:''},languages:{name:'',level:''},projects:{name:'',link:'',details:''}}[sec]}
function rebuild(){buildEdit();buildDesign();buildAi();buildChat();applyUi()}
function applyUi(){
 var t=tr(),rtl=S.uiLang==='ar';
 document.documentElement.lang=S.uiLang;document.documentElement.dir=rtl?'rtl':'ltr';
 document.querySelectorAll('[data-i]').forEach(function(n){n.textContent=t[n.getAttribute('data-i')]});
 $('uiLang').textContent=t.uiLangBtn;
 document.querySelectorAll('.pane').forEach(function(p){p.hidden=p.getAttribute('data-pane')!==tab});
 document.querySelectorAll('#tabs button').forEach(function(b){b.classList.toggle('on',b.getAttribute('data-tab')===tab)});
 document.body.classList.toggle('show-preview',tab==='preview');
 setTimeout(fit,0);
}
document.addEventListener('input',function(e){
 var n=e.target;
 if(n.dataset&&n.dataset.path){setPath(n.dataset.path,n.value);render();return}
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
 if(b.dataset.tab){tab=b.dataset.tab;applyUi();return}
 if(b.dataset.act){var s=b.dataset.sec,i=+b.dataset.n,a=S[s];
  if(b.dataset.act==='add')a.push(blankEntry(s));
  if(b.dataset.act==='del')a.splice(i,1);
  if(b.dataset.act==='up'&&i>0){var x=a[i];a[i]=a[i-1];a[i-1]=x}
  if(b.dataset.act==='down'&&i<a.length-1){var y=a[i];a[i]=a[i+1];a[i+1]=y}
  buildEdit();render();return}
 if(b.dataset.cl){S.cvLang=b.dataset.cl;autoFont();buildDesign();render();return}
 if(b.dataset.tpl){S.template=b.dataset.tpl;buildDesign();render();return}
 if(b.dataset.col){S.accent=b.dataset.col;buildDesign();render();return}
 switch(b.id){
  case 'uiLang':S.uiLang=S.uiLang==='ar'?'en':'ar';rebuild();render();break;
  case 'btnPdf':window.print();break;
  case 'bExp':var blob=new Blob([JSON.stringify(S,null,2)],{type:'application/json'});var a2=document.createElement('a');a2.href=URL.createObjectURL(blob);a2.download='cv-data.json';document.body.appendChild(a2);a2.click();a2.remove();break;
  case 'bImp':$('fileIn').click();break;
  case 'bEx':if(confirm(t.confirmReset)){S=example(S.cvLang);autoFont();rebuild();render()}break;
  case 'bReset':if(confirm(t.confirmReset)){var u=S.uiLang;S=blank();S.uiLang=u;localStorage.removeItem(KEY);localStorage.removeItem(CKEY);chat={msgs:[],step:'idle',cur:{},pending:null,sum:null};rebuild();render()}break;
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
rebuild();render();
})();
