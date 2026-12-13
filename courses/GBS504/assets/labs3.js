/* GBS504 — مختبرات الفصل 3 (قواعد البيانات وDBMS) */
(function(){
"use strict";
const $=(s,r)=>(r||document).querySelector(s);
const $$=(s,r)=>Array.from((r||document).querySelectorAll(s));
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const msg=(t,kind)=>`<div class="l5-msg ${kind||""}">${t}</div>`;
const sql=s=>`<div class="fn-syntax l5-sql">${s}</div>`;
function table(cols,rows,opt){
 opt=opt||{};
 return `<div class="xl-wrap"><table class="xl l5t">${opt.caption?`<caption>${opt.caption}</caption>`:""}<tr class="xl-cols">${cols.map(c=>`<th>${c}</th>`).join("")}</tr>${
  rows.length?rows.map((r,i)=>`<tr class="${opt.rowClass?opt.rowClass(r,i):""}">${r.map((v,j)=>`<td class="${opt.cellClass?opt.cellClass(r,i,j):""}">${esc(v)}</td>`).join("")}</tr>`).join(""):`<tr><td colspan="${cols.length}" class="l5-empty">(ولا سجل)</td></tr>`
 }</table></div>`;
}

/* =====================================================================
   1) الملفات التقليدية مقابل قاعدة البيانات: التكرار والتناقض
   ===================================================================== */
function labFiles(root){
 let mode="files", sales="011-7778899", acc="011-7778899", db="011-7778899", last=null;
 function draw(){
  const bad=mode==="files"&&sales!==acc;
  const box=(t,v,who,edit,cls)=>`<div class="l3-file ${cls||""}"><div class="l3-file-h">${t}</div>
   ${table(["رقم العميل","الاسم","الهاتف"],[["103","سلمى",v]],{cellClass:(r,i,j)=>j===2&&bad?"l3-bad":""})}
   ${edit?`<div class="lab-row"><input class="l5-in" dir="ltr" data-v="${who}" value="${esc(v)}" style="width:140px"><button class="lab-btn go" data-s="${who}">حفظ</button></div>`:""}</div>`;
  root.innerHTML=`<div class="lab-row"><button class="lab-btn ${mode==="files"?"on":""}" data-m="files">📁 قبل: كل قسم إلو ملفو</button><button class="lab-btn ${mode==="db"?"on":""}" data-m="db">🗄️ بعد: قاعدة بيانات وحدة</button></div>
  ${mode==="files"
   ?`<div class="l3-two">${box("ملف عملاء قسم المبيعات",sales,"s",true)}${box("ملف عملاء قسم المحاسبة",acc,"a",false)}</div>
     <p class="lab-hint">سلمى غيّرت رقمها لـ <bdi dir="ltr">011-5556677</bdi>. موظف المبيعات عدّل بملفو. جرّب انت!</p>`
   :`<div class="l3-two">${box("شاشة قسم المبيعات",db,"d",true,"l3-view")}${box("شاشة قسم المحاسبة",db,"d2",false,"l3-view")}</div>
     <div class="l3-core">🗄️ سجل سلمى مخزّن <b>مرة وحدة</b> بقاعدة البيانات، والشاشتين عم يقروا منو</div>`}
  ${last?msg(last.t,last.k):""}
  <div class="l3-stats"><span>عدد نسخ رقم سلمى: <b>${mode==="files"?2:1}</b></span><span>${mode==="files"?(bad?"❌ في <b>تناقض</b>":"✅ متطابقين (لهلّق)"):"✅ مستحيل يصير تناقض"}</span></div>`;
  $$("[data-m]",root).forEach(b=>b.onclick=()=>{mode=b.dataset.m;last=null;draw();});
  const s=$("[data-s]",root); if(s) s.onclick=()=>{
   const v=$(`[data-v="${s.dataset.s}"]`,root).value.trim();
   if(mode==="files"){sales=v; last=sales!==acc?{t:"❌ تعدّل الرقم بملف المبيعات بس، وملف المحاسبة ضل عالقديم. هاد <b>التكرار والحشو</b> يلي بيجيب <b>تناقض</b>، وكل ملف <b>تابع لبرنامجو</b>. المحاسب رح يتصل عالرقم الغلط!",k:"bad"}:{t:"الملفين متطابقين.",k:"ok"};}
   else {db=v; last={t:"✅ تعدّل الرقم <b>مرة وحدة</b> وبيّن عند القسمين فوراً: <b>ندرة التكرار</b> و<b>التكامل</b> و<b>التشارك</b>.",k:"ok"};}
   draw();
  };
 }
 draw();
}

/* =====================================================================
   2) المستويات التلاتة + التشارك: نفس القاعدة، كل واحد بيشوف شي
   ===================================================================== */
function labLevels(root){
 const COLS=["رقم المنتج","التوصيف","مستوى إعادة الطلب","كمية المخزون","تكلفة الوحدة"];
 const ROWS=[["P1","غسالة","5","12","450000"],["P2","براد","4","3","900000"],["P3","مكيف","6","9","1200000"]];
 const ROLE={sales:["موظف المبيعات",[0,1,4],"بيهمّو المنتج والسعر"],store:["أمين المستودع",[0,1,2,3],"بيهمّو «مستوى إعادة الطلب» والكمية، مو التكلفة"],acc:["المحاسب",[0,1,3,4],"بيهمّو الكمية والتكلفة ليحسب قيمة المخزون"]};
 let lv="ext", role="store";
 function draw(){
  let body="";
  if(lv==="ext"){const R=ROLE[role]; body=`<div class="lab-row"><span class="l5-lbl">المستخدم:</span>${Object.keys(ROLE).map(k=>`<button class="lab-btn ${role===k?"on":""}" data-r="${k}">${ROLE[k][0]}</button>`).join("")}</div>
   ${table(R[1].map(j=>COLS[j]),ROWS.map(r=>R[1].map(j=>r[j])),{caption:"شاشة "+R[0]})}
   ${msg(`<b>المستوى الخارجي</b> = مستوى المستخدم المفرد. ${R[0]} ${R[2]}. كل مستخدم إلو <b>مقطع</b> من القاعدة، وكلهن عم يستعملوا <b>نفس البيانات بنفس الوقت</b> (التشارك). وبيتعامل معها بلغة معالجة متل SQL.`,"")}`;}
  else if(lv==="log") body=`${table(COLS,ROWS,{caption:"Products (كل الحقول)"})}<div class="l3-rel">العملاء ⟷ الفواتير ⟷ المبيعات ⟷ المنتجات</div>
   ${msg("<b>المستوى المنطقي</b> = نظرة <b>كل المستخدمين مع بعض</b>: شو الجداول، شو البيانات يلي لازم تنخزّن، وشو العلاقات بين الملفات. هي <b>أهم مرحلة</b> ببناء القاعدة.","")}`;
  else body=`<div class="l3-phys"><div>📄 الملف: <span class="mono" dir="ltr">products.dat</span> على القرص</div><div>📇 فهرس على: <b>رقم المنتج</b></div><div>📏 حجم السجل: <b>120 بايت</b></div><div>🔐 التشفير: <b>مفعّل</b></div><div>🔢 نوع «تكلفة الوحدة» داخلياً: <span class="mono" dir="ltr">INTEGER (4 bytes)</span></div></div>
   ${msg("<b>المستوى الفيزيائي</b> = <b>الأقل تجريداً</b>: وين وكيف البيانات متخزّنة فعلياً (أماكن التخزين، الفهارس، وصف السجلات وحجمها، التشفير، الأنواع الداخلية). المستخدم العادي ما بيشوف هالشي أبداً.","")}`;
  root.innerHTML=`<div class="l3-levels">${[["ext","👤 الخارجي (المستخدم)"],["log","🧩 المنطقي"],["phys","💾 الفيزيائي"]].map(x=>`<button class="l3-lv ${lv===x[0]?"on":""}" data-l="${x[0]}">${x[1]}</button>`).join("")}</div>${body}
  <p class="lab-hint">🎯 تحدّي: مين بيشوف عمود «مستوى إعادة الطلب»؟ وبأي مستوى منقرر إنو في فهرس على رقم المنتج؟</p>`;
  $$("[data-l]",root).forEach(b=>b.onclick=()=>{lv=b.dataset.l;draw();});
  $$("[data-r]",root).forEach(b=>b.onclick=()=>{role=b.dataset.r;draw();});
 }
 draw();
}

/* =====================================================================
   3) لغات DBMS: DDL / DML / SQL
   ===================================================================== */
function labLang(root){
 const STEPS=[
  ["DDL","تعريف",`CREATE TABLE Customer (\n  CustNr INTEGER PRIMARY KEY,\n  Name TEXT, City TEXT );`,"عرّفنا الملف وحقولو والمفتاح. لسا ما في ولا سجل.",s=>{s.made=true;}],
  ["DML","معالجة",`INSERT INTO Customer\nVALUES (101,'أبو خالد','دمشق');`,"ضفنا سجل.",s=>{s.rows.push(["101","أبو خالد","دمشق"]);}],
  ["DML","معالجة",`INSERT INTO Customer\nVALUES (102,'مطعم الياسمين','حمص');`,"ضفنا سجل تاني.",s=>{s.rows.push(["102","مطعم الياسمين","حمص"]);}],
  ["DML","معالجة",`INSERT INTO Customer\nVALUES (103,'سلمى','دمشق');`,"وسجل تالت.",s=>{s.rows.push(["103","سلمى","دمشق"]);}],
  ["DML","معالجة",`UPDATE Customer SET City='حلب'\nWHERE CustNr=102;`,"عدّلنا سجل.",s=>{s.rows.forEach(r=>{if(r[0]==="102")r[2]="حلب";});}],
  ["SQL","استعلام",`SELECT * FROM Customer\nWHERE City='دمشق';`,"استرجعنا مجموعة فرعية تجاوب عسؤال، والجدول نفسو ما تغيّر.",s=>{s.q=s.rows.filter(r=>r[2]==="دمشق");}],
  ["DML","معالجة",`DELETE FROM Customer\nWHERE CustNr=101;`,"حذفنا سجل.",s=>{s.rows=s.rows.filter(r=>r[0]!=="101");s.q=null;}]
 ];
 let i=0, st={made:false,rows:[],q:null}, guess=null, res=null;
 function draw(){
  const cur=STEPS[i];
  root.innerHTML=`<div class="l3-prog">${STEPS.map((s,k)=>`<span class="${k<i?"done":k===i?"cur":""}">${k+1}</span>`).join("")}</div>
  ${cur?`${sql(esc(cur[2]))}
   <div class="lab-row"><span class="l5-lbl">أي لغة هي؟</span>${["DDL","DML","SQL"].map(l=>`<button class="lab-btn ${guess===l?(l===cur[0]?"on":"l3-no"):""}" data-g="${l}">${l}</button>`).join("")}</div>
   ${res?msg(res.t,res.k):""}`:msg("🎉 خلصت! لاحظ: <b>DDL</b> بتعرّف البنية، <b>DML</b> بتغيّر السجلات (إضافة، تعديل، حذف)، و<b>SQL</b> بتسترجع وبتجاوب عالاستعلام.","ok")}
  <div class="lab-two"><div>${st.made?table(["CustNr 🔑","Name","City"],st.rows,{caption:"Customer"}):'<div class="l3-none">ما في جدول لسا</div>'}</div>
  <div>${st.q?table(["CustNr","Name","City"],st.q,{caption:"نتيجة الاستعلام"}):""}</div></div>
  <div class="lab-row"><button class="lab-btn" data-r>↺ من الأول</button></div>`;
  $$("[data-g]",root).forEach(b=>b.onclick=()=>{
   guess=b.dataset.g;
   if(guess===cur[0]){cur[4](st); res={t:`✅ صح، <b>${cur[0]}</b> = لغة ${cur[0]==="DDL"?"تعريف":cur[0]==="DML"?"معالجة":"استعلام"} البيانات. ${cur[3]}`,k:"ok"}; draw(); setTimeout(()=>{i++;guess=null;res=null;draw();},1400);}
   else {res={t:`❌ مو ${guess}. ${guess==="DDL"?"DDL بتعرّف الملفات والحقول والعلاقات، وهون ما عم نعرّف شي جديد.":guess==="DML"?"DML بتغيّر السجلات (إضافة، حذف، تعديل).":"لغة الاستعلام بتسترجع البيانات بس، ما بتغيّرها."}`,k:"bad"}; draw();}
  });
  $("[data-r]",root).onclick=()=>{i=0;st={made:false,rows:[],q:null};guess=null;res=null;draw();};
 }
 draw();
}

/* =====================================================================
   4) الأمن والسلامة والاستعادة
   ===================================================================== */
function labGuard(root){
 const USERS={dba:"مدير القاعدة DBA",sales:"موظف المبيعات",store:"أمين المستودع"};
 const ACTS=[
  ["view","يشوف أسطر الفاتورة",{dba:1,sales:1,store:1}],
  ["edit","يعدّل أسطر الفاتورة",{dba:1,sales:1,store:0}],
  ["perm","يعطي صلاحيات للمستخدمين",{dba:1,sales:0,store:0}]
 ];
 let who="store", inv=[["5001","101"],["5002","103"]], cust=["101","102","103"], backup=null, broken=false, last=null;
 function draw(){
  root.innerHTML=`<div class="l3-cards">
   <div class="l3-card"><div class="l3-card-h">🔐 الأمن: مين بيقدر يعمل شو؟</div>
    <div class="lab-row">${Object.keys(USERS).map(k=>`<button class="lab-btn ${who===k?"on":""}" data-u="${k}">${USERS[k]}</button>`).join("")}</div>
    <div class="lab-row">${ACTS.map(a=>`<button class="lab-btn" data-a="${a[0]}">${a[1]}</button>`).join("")}</div></div>
   <div class="l3-card"><div class="l3-card-h">✅ السلامة: البيانات صحيحة دايماً؟</div>
    <div class="lab-row"><span class="l5-lbl">فاتورة جديدة لعميل رقم:</span><select class="l5-in" data-c>${["102","999"].map(c=>`<option>${c}</option>`).join("")}</select><button class="lab-btn go" data-ins>إدخال</button></div>
    ${table(["رقم الفاتورة","رقم العميل"],broken?[]:inv,{caption:"الفواتير"})}</div>
   <div class="l3-card"><div class="l3-card-h">💾 الاستعادة: نسخة احتياطية</div>
    <div class="lab-row"><button class="lab-btn" data-bk>📦 خذ نسخة احتياطية</button><button class="lab-btn" data-crash>💥 عطل بالقرص</button><button class="lab-btn go" data-rs ${backup?"":"disabled"}>♻️ استعيد</button></div>
    <p class="lab-hint" style="margin:0">${backup?`آخر نسخة فيها ${backup.length} فواتير.`:"ما في نسخة لسا."}</p></div>
  </div>${last?msg(last.t,last.k):""}`;
  $$("[data-u]",root).forEach(b=>b.onclick=()=>{who=b.dataset.u;last=null;draw();});
  $$("[data-a]",root).forEach(b=>b.onclick=()=>{const a=ACTS.find(x=>x[0]===b.dataset.a), ok=a[2][who];
   last=ok?{t:`✅ مسموح: ${USERS[who]} ${a[1]}.`,k:"ok"}:{t:`⛔ مرفوض: ${USERS[who]} ما بيقدر ${a[1]}. هاد <b>أمن البيانات</b>: النظام بيحدد <b>أدوار</b> المستخدمين ونوع العمليات المسموحة لكل واحد (مثال الكتاب: أمين المستودع ما بيعدّل أسطر الفاتورة).`,k:"bad"}; draw();});
  $("[data-ins]",root).onclick=()=>{ if(broken){last={t:"القاعدة معطّلة! استعيد النسخة الاحتياطية أول.",k:"warn"};return draw();}
   const c=$("[data-c]",root).value;
   if(!cust.includes(c)){last={t:`⛔ مرفوض: ما في عميل رقم ${c}. هاد <b>سلامة البيانات</b> (Integrity): البيانات المخزّنة لازم تكون <b>صحيحة وخالية من التناقض</b> بكل وقت. كيف بدنا نعمل فاتورة لعميل مو موجود؟`,k:"bad"};}
   else {inv.push([String(5001+inv.length),c]);last={t:`✅ انضافت الفاتورة للعميل ${c} (موجود بجدول العملاء).`,k:"ok"};}
   draw();};
  $("[data-bk]",root).onclick=()=>{if(broken){last={t:"ما فيك تاخد نسخة من قاعدة معطّلة.",k:"warn"};return draw();} backup=inv.map(r=>r.slice());last={t:`📦 أخدنا نسخة احتياطية فيها ${backup.length} فواتير.`,k:"ok"};draw();};
  $("[data-crash]",root).onclick=()=>{broken=true;last={t:"💥 القرص خرب والفواتير راحت! المنظمة حاطة معظم بياناتها بالقاعدة… شو العمل؟",k:"bad"};draw();};
  $("[data-rs]",root).onclick=()=>{if(!backup)return; inv=backup.map(r=>r.slice());broken=false;last={t:`♻️ رجعت البيانات من آخر نسخة (${inv.length} فواتير). هي <b>استعادة البيانات</b>: DBMS بيأمّن وسائل لإعادة إنتاج البيانات. وأي شي انضاف بعد النسخة راح، لهيك النسخ لازم تكون دورية.`,k:"ok"};draw();};
 }
 draw();
}

/* =====================================================================
   5) مين بيعمل هالشغلة؟ (مستخدمو قاعدة البيانات)
   ===================================================================== */
function labWho(root){
 const R={dba:"مدير القاعدة DBA",prog:"مبرمج التطبيقات",end:"المستخدم النهائي",an:"محلل النظم"};
 const Q=[
  ["بيقعد مع صاحب المحل وبيكتب شو بدهن يعرفوا من القاعدة","an"],
  ["بيعطي الكاشير صلاحية بيع بس","dba"],
  ["بيبني شاشة البيع وتقرير المبيعات اليومي","prog"],
  ["بيكتب SELECT ليعرف مبيعات اليوم","end"],
  ["بيعمل نسخ احتياطية ويعيد تنظيم القاعدة","dba"],
  ["بيحوّل التصميم لقاعدة فعلية","prog"],
  ["بيطوّر المواصفات المطلوبة من القاعدة","an"],
  ["بيستعمل شاشة البيع ليسجّل فاتورة","end"]
 ];
 let ans={};
 function draw(){
  const done=Object.keys(ans).length, ok=Q.filter((q,i)=>ans[i]===q[1]).length;
  root.innerHTML=`<div class="l3-who">${Q.map((q,i)=>`<div class="l3-wq ${ans[i]?(ans[i]===q[1]?"y":"n"):""}"><div>${q[0]}</div><div class="lab-row">${Object.keys(R).map(k=>`<button class="lab-btn ${ans[i]===k?"on":""}" data-i="${i}" data-k="${k}">${R[k]}</button>`).join("")}</div>${ans[i]&&ans[i]!==q[1]?`<div class="l4-why">الصح: <b>${R[q[1]]}</b></div>`:""}</div>`).join("")}</div>
  ${done===Q.length?msg(`النتيجة: <b>${ok}</b> من ${Q.length}. ${ok===Q.length?"🎉 ممتاز!":"راجع فقرة «مستخدمو قاعدة البيانات»."}`,ok===Q.length?"ok":"warn"):""}`;
  $$("[data-i]",root).forEach(b=>b.onclick=()=>{ans[+b.dataset.i]=b.dataset.k;draw();});
 }
 draw();
}

const LABS={"l3-files":labFiles,"l3-levels":labLevels,"l3-lang":labLang,"l3-guard":labGuard,"l3-who":labWho};
Object.keys(LABS).forEach(id=>{const el=document.getElementById(id); if(el) try{LABS[id](el);}catch(e){console.error(id,e);}});
})();
