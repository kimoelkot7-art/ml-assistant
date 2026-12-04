(function(){
'use strict';
var KEY='cvbuilder.v1', AIKEY='cvbuilder.ai';
var T={
ar:{appName:'منشئ السيرة الذاتية',pdf:'تحميل PDF',tabEdit:'البيانات',tabDesign:'التصميم',tabAi:'مساعد الذكاء الاصطناعي',tabPreview:'معاينة',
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
 apiErr:'رد المزوّد برسالة خطأ: ',
 sections:{summary:'نبذة مختصرة',experience:'الخبرة العملية',education:'التعليم',skills:'المهارات',languages:'اللغات',projects:'المشاريع'}},
en:{appName:'CV Builder',pdf:'Download PDF',tabEdit:'Content',tabDesign:'Design',tabAi:'AI helper',tabPreview:'Preview',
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
if(!localStorage.getItem(KEY)){S=example('ar');}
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
var STALE=['gemini-2.0-flash','gemini-2.0-flash-lite','gemini-2.5-flash','gemini-2.5-pro','claude-3-5-haiku-latest','claude-haiku-4-5'];
(function(){try{var c=JSON.parse(localStorage.getItem(AIKEY)||'null');if(c&&c.model&&STALE.indexOf(c.model)>-1){c.model=defModel(c.provider||'gemini');localStorage.setItem(AIKEY,JSON.stringify(c))}}catch(e){}})();
function saveAiCfg(){var c={provider:$('aiProv').value,model:$('aiModel').value.trim(),key:$('aiKey').value.trim()};localStorage.setItem(AIKEY,JSON.stringify(c));return c}
function setRes(html){aiMsg=html;var r=$('aiRes');if(r)r.innerHTML=html}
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
 fetch(url,opt).then(function(r){return r.json().then(function(j){return {ok:r.ok,j:j}})}).then(function(x){
  if(!x.ok){var m=(x.j&&x.j.error&&(x.j.error.message||x.j.error.type))||'unknown';var hint=(/model/i.test(m)&&/(no longer|not found|not available|not supported|deprecat|retired|does not exist)/i.test(m))?'<br><b>'+t.modelHint+'</b>':'';setRes('<div class="err">'+t.apiErr+esc(m)+hint+'</div>');return}
  var out=c.provider==='gemini'?((x.j.candidates||[{}])[0].content||{parts:[]}).parts.map(function(p){return p.text||''}).join(''):(x.j.content||[]).map(function(p){return p.text||''}).join('');
  aiOut=out.trim();
  setRes('<div class="ok" dir="auto">'+esc(aiOut)+'</div><div class="seg"><button class="btn" id="aiUse">'+t.useSum+'</button><button class="btn" id="aiCopy">'+t.copy+'</button></div>');
 }).catch(function(){setRes('<div class="err">'+t.corsErr+'</div>')});
}
function langName(){return S.cvLang==='ar'?'Arabic':'English'}
function cvText(){return JSON.stringify({title:S.p.title,experience:S.experience,education:S.education,skills:S.skills})}

/* ---------- events ---------- */
function setPath(path,v){var k=path.split('.'),o=S;for(var i=0;i<k.length-1;i++)o=o[k[i]];o[k[k.length-1]]=v}
function blankEntry(sec){return {experience:{role:'',company:'',period:'',details:''},education:{degree:'',school:'',period:'',details:''},languages:{name:'',level:''},projects:{name:'',link:'',details:''}}[sec]}
function rebuild(){buildEdit();buildDesign();buildAi();applyUi()}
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
  case 'bReset':if(confirm(t.confirmReset)){var u=S.uiLang;S=blank();S.uiLang=u;localStorage.removeItem(KEY);rebuild();render()}break;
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
if(q.get('cl')){S=example(q.get('cl'));autoFont()}
if(q.get('tpl'))S.template=q.get('tpl');
if(q.get('ui'))S.uiLang=q.get('ui');
if(q.get('tab'))tab=q.get('tab');
rebuild();render();
})();
