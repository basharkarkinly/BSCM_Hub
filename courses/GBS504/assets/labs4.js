/* GBS504 — مختبرات الفصل 4 (تصميم قواعد البيانات): أمثلة الكتاب */
(function(){
"use strict";
const $=(s,r)=>(r||document).querySelector(s);
const $$=(s,r)=>Array.from((r||document).querySelectorAll(s));
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const msg=(t,kind)=>`<div class="l5-msg ${kind||""}">${t}</div>`;
function table(cols,rows,opt){
 opt=opt||{};
 return `<div class="xl-wrap"><table class="xl l5t">${opt.caption?`<caption>${opt.caption}</caption>`:""}<tr class="xl-cols">${cols.map((c,j)=>`<th class="${opt.colClass?opt.colClass(j):""}">${c}</th>`).join("")}</tr>${
  rows.length?rows.map((r,i)=>`<tr class="${opt.rowClass?opt.rowClass(r,i):""}">${r.map((v,j)=>v===null||v===""?`<td class="nul ${opt.colClass?opt.colClass(j):""}">فارغ</td>`:`<td class="${opt.cellClass?opt.cellClass(i,j):""} ${opt.colClass?opt.colClass(j):""}">${esc(v)}</td>`).join("")}</tr>`).join(""):`<tr><td colspan="${cols.length}" class="l5-empty">(ولا سطر)</td></tr>`
 }</table></div>`;
}

/* =====================================================================
   1) اختيار المفتاح الرئيسي: وحيد؟ مو فارغ؟ ما بينختزل؟
   ===================================================================== */
function labPK(root){
 const COLS=["الرقم الجامعي","الرقم الوطني","الاسم","الإيميل","المدينة","الهاتف"];
 const ROWS=[
  ["S101","01010011","محمد أحمد","m.ahmad@svuonline.org","دمشق","0933111222"],
  ["S102","01010022","ريم خليل","reem.k@svuonline.org","حمص","0944333444"],
  ["S103","01010033","محمد أحمد","m.ahmad2@svuonline.org","حلب",""],
  ["S104","01010044","سامر يوسف","samer.y@svuonline.org","دمشق","0955666777"],
  ["S105","01010055","ريم خليل","reem.kh@svuonline.org","دمشق","0966888999"]
 ];
 let sel=new Set([2]);
 const unique=ks=>{const seen=new Set();for(const r of ROWS){const k=ks.map(j=>r[j]).join("|");if(seen.has(k))return false;seen.add(k);}return true;};
 const noNull=ks=>ROWS.every(r=>ks.every(j=>r[j]!==""&&r[j]!==null));
 function draw(){
  const ks=[...sel].sort();
  const u=ks.length&&unique(ks), n=ks.length&&noNull(ks);
  // قابل للاختزال؟ إذا في جزء أصغر منو وحيد
  const reducible=ks.length>1&&ks.some(j=>{const rest=ks.filter(x=>x!==j);return unique(rest)&&noNull(rest);});
  const dup=new Set(); if(ks.length&&!u){const m={};ROWS.forEach((r,i)=>{const k=ks.map(j=>r[j]).join("|");(m[k]=m[k]||[]).push(i);});Object.values(m).forEach(a=>{if(a.length>1)a.forEach(i=>dup.add(i));});}
  const cands=COLS.map((_,j)=>j).filter(j=>unique([j])&&noNull([j]));
  const ok=ks.length&&u&&n&&!reducible;
  root.innerHTML=`<p class="l5-ar">اكبس على عنوان عمود (أو أكتر) لتجرّبو مفتاح رئيسي:</p>
  <div class="lab-row">${COLS.map((c,j)=>`<button class="lab-btn ${sel.has(j)?"on":""}" data-c="${j}">${sel.has(j)?"🔑 ":""}${c}</button>`).join("")}</div>
  ${table(COLS,ROWS,{caption:"جدول الطلاب",colClass:j=>sel.has(j)?"l4-key":"",rowClass:(r,i)=>dup.has(i)?"l5-orph":""})}
  <div class="l4-checks">
   <div class="${!ks.length?"":u?"y":"n"}">${!ks.length?"⬜":u?"✅":"❌"} <b>وحيد</b>: ما بيتكرر بين الأسطر${ks.length&&!u?" (الأسطر الحمرا متكررة)":""}</div>
   <div class="${!ks.length?"":n?"y":"n"}">${!ks.length?"⬜":n?"✅":"❌"} <b>مو فارغ</b> (قاعدة الكيان المتكامل)${ks.length&&!n?" (في خانة فاضية)":""}</div>
   <div class="${ks.length<2?"":reducible?"n":"y"}">${ks.length<2?"⬜":reducible?"❌":"✅"} <b>ما بينختزل</b> (إذا مركّب: ما فيك تشيل منو صفة)${ks.length<2?" — بيخص المفتاح المركّب بس":reducible?" — جزء منو لحالو بيكفي":""}</div>
  </div>
  ${ok?msg(`✅ <b>${ks.map(j=>COLS[j]).join(" + ")}</b> بيصلح مفتاح رئيسي.`,"ok"):ks.length?msg("❌ ما بيصلح مفتاح رئيسي. جرّب عمود تاني.","bad"):""}
  <p class="lab-hint">🎯 تحدّي: لقيت كل <b>المفاتيح المرشحة</b>؟ (كل عمود لحالو بيصلح). ${cands.length} عواميد بيصلحوا. وجرّب «الاسم + المدينة» سوا، وبعدين زيد عليهن «الرقم الجامعي».</p>`;
  $$("[data-c]",root).forEach(b=>b.onclick=()=>{const j=+b.dataset.c; sel.has(j)?sel.delete(j):sel.add(j); draw();});
 }
 draw();
}

/* =====================================================================
   2) خصائص الرابطة
   ===================================================================== */
function labProps(root){
 const base={cols:["رقم","توصيف","كمية","تكلفة"],rows:[["1","شاي","40","25000"],["2","سكر","25","9000"],["3","رز","30","14000"]]};
 let R=JSON.parse(JSON.stringify(base)), last=null;
 function draw(){
  root.innerHTML=`<div class="lab-row">
   <button class="lab-btn" data-a="rows">🔀 بدّل ترتيب الأسطر</button><button class="lab-btn" data-a="cols">↔️ بدّل ترتيب الأعمدة</button>
   <button class="lab-btn" data-a="dup">📄 كرّر سطر «سكر»</button><button class="lab-btn" data-a="multi">✍️ حط قيمتين بخانة الكمية</button>
   <button class="lab-btn" data-a="add">➕ زيد عمود «المورّد»</button><button class="lab-btn" data-a="reset">↺ رجّع</button></div>
  <div class="l4-deg">درجة الرابطة = عدد الأعمدة = <b>${R.cols.length}</b></div>
  ${table(R.cols,R.rows,{caption:"رابطة المنتجات"})}
  ${last?msg(last.t,last.k):msg("الرابطة (الجدول) = <b>مجموعة</b> أسطر. جرّب كل زر وشوف شو بيقبل النظام وشو بيرفض.","")}`;
  $$("[data-a]",root).forEach(b=>b.onclick=()=>act(b.dataset.a));
 }
 function act(a){
  if(a==="rows"){R.rows.reverse();last={t:"✅ تغيّر ترتيب الأسطر، بس <b>نفس الرابطة</b>: أسطر الرابطة <b>غير مرتّبة</b> لأنها مجموعة.",k:"ok"};}
  else if(a==="cols"){const p=[1,0,3,2].filter(i=>i<R.cols.length).concat(R.cols.length>4?[4]:[]);R.cols=p.map(i=>R.cols[i]);R.rows=R.rows.map(r=>p.map(i=>r[i]));last={t:"✅ تغيّر ترتيب الأعمدة، و<b>ما نشأت رابطة جديدة</b>: منرجع للصفة <b>باسمها</b> مو بمكانها.",k:"ok"};}
  else if(a==="dup"){last={t:"❌ مرفوض: <b>ما بيجوز تكرار سطر</b> بالرابطة، لأنها مجموعة، والمجموعة ما فيها عنصر مكرر.",k:"bad"};}
  else if(a==="multi"){last={t:"❌ مرفوض: قيم الصفات <b>أحادية</b>، فما بتنكتب «25 و30» بخانة وحدة. إذا في أكتر من قيمة، بتلزمنا رابطة تانية.",k:"bad"};}
  else if(a==="add"){if(R.cols.length<5){R.cols.push("المورّد");R.rows.forEach((r,i)=>r.push(["الشام","المرج","الساحل"][i%3]));last={t:"✅ صار في 5 أعمدة، فـ<b>درجة الرابطة = 5</b>. (الدرجة = عدد الأعمدة، مو عدد الأسطر.)",k:"ok"};}else last={t:"العمود موجود. الدرجة 5.",k:""};}
  else {R=JSON.parse(JSON.stringify(base));last=null;}
  draw();
 }
 draw();
}

/* =====================================================================
   3) متعدد لمتعدد: ليش بدنا جدول وسيط؟
   ===================================================================== */
function labMN(root){
 const ST=[["1","رنا"],["2","باسل"],["3","لمى"]], SU=[["M1","رياضيات"],["E1","إنكليزي"],["C1","حاسوب"]];
 let mode="mid", reg={"1|M1":85,"1|C1":72,"2|M1":64,"3|E1":90,"3|C1":81};
 function draw(){
  const pairs=Object.keys(reg);
  const tabs=[["inS","المواد جوّا جدول الطالب"],["inU","الطلاب جوّا جدول المادة"],["mid","جدول وسيط ✅"]];
  let body="";
  if(mode==="inS") body=table(["🔑 رقم الطالب","الاسم","المواد"],ST.map(s=>[s[0],s[1],pairs.filter(p=>p.split("|")[0]===s[0]).map(p=>p.split("|")[1]).join("، ")]),{caption:"الطلاب"})+msg("❌ خانة «المواد» فيها <b>أكتر من قيمة</b>، وهاد ممنوع (القيم أحادية). ووين بدك تكتب علامة كل مادة؟","bad");
  else if(mode==="inU") body=table(["🔑 رقم المادة","المادة","الطلاب"],SU.map(u=>[u[0],u[1],pairs.filter(p=>p.split("|")[1]===u[0]).map(p=>ST.find(s=>s[0]===p.split("|")[0])[1]).join("، ")]),{caption:"المواد"})+msg("❌ نفس المشكلة من الطرف التاني: خانة «الطلاب» فيها عدة قيم.","bad");
  else body=`<div class="l4-three">${table(["🔑 رقم الطالب","الاسم"],ST,{caption:"Student"})}
   ${table(["🔑 رقم الطالب","🔑 رقم المادة","النتيجة"],pairs.sort().map(p=>{const [a,b]=p.split("|");return [a,b,String(reg[p])];}),{caption:"النتائج (الجدول الوسيط)"})}
   ${table(["🔑 رقم المادة","المادة"],SU,{caption:"Subject"})}</div>`+msg(`✅ الحل يلي بالكتاب: <b>جدول إضافي</b> مفتاحو مركّب (رقم الطالب + رقم المادة)، وكل واحد منهن <b>مفتاح أجنبي</b>. هيك صارت العلاقة <bdi dir="ltr">M:N</bdi> علاقتين <bdi dir="ltr">1:N</bdi>، وصار في مكان «لتسجيل نتائج الطلاب». فيه ${pairs.length} أسطر.`,"ok");
  root.innerHTML=`<p class="l5-ar">سجّل الطلاب بالمواد (كبسة = تسجيل/إلغاء):</p>
  <div class="xl-wrap"><table class="xl l4-grid"><tr><th></th>${SU.map(u=>`<th>${u[1]}</th>`).join("")}</tr>${ST.map(s=>`<tr><th>${s[1]}</th>${SU.map(u=>{const k=s[0]+"|"+u[0];return `<td><button class="l4-tg ${reg[k]?"on":""}" data-k="${k}">${reg[k]?"✓":"+"}</button></td>`;}).join("")}</tr>`).join("")}</table></div>
  <div class="lab-row"><span class="l5-lbl">وين منخزّن التسجيل؟</span>${tabs.map(t=>`<button class="lab-btn ${mode===t[0]?"on":""}" data-m="${t[0]}">${t[1]}</button>`).join("")}</div>
  ${body}`;
  $$("[data-k]",root).forEach(b=>b.onclick=()=>{const k=b.dataset.k; if(reg[k]) delete reg[k]; else reg[k]=60+Math.floor(Math.random()*40); draw();});
  $$("[data-m]",root).forEach(b=>b.onclick=()=>{mode=b.dataset.m;draw();});
 }
 draw();
}

/* =====================================================================
   4) الوصل JOIN خطوة خطوة
   ===================================================================== */
function labJoin(root){
 const CU=[["101","سيدرة","دمشق"],["102","رامي","حمص"],["103","كارلا","دمشق"]];
 const IN=[["1","101","5000"],["2","103","2500"],["3","101","1200"],["4","102","800"]];
 let done=[], cur=null;
 function draw(){
  const c=cur!==null?IN[cur][1]:null;
  root.innerHTML=`<div class="lab-row"><button class="lab-btn go" data-n>▶ السطر التالي</button><button class="lab-btn" data-all>⏩ وصل الكل</button><button class="lab-btn" data-r>↺ من الأول</button></div>
  <div class="lab-two"><div>${table(["رقم الفاتورة","<u>رقم العميل</u>","المبلغ"],IN,{caption:"الفواتير",rowClass:(r,i)=>i===cur?"l5-hit":done.includes(i)?"l4-done":"",colClass:j=>j===1?"l4-common":""})}</div>
  <div>${table(["<u>رقم العميل</u>","الاسم","المدينة"],CU,{caption:"العملاء",rowClass:r=>r[0]===c?"l5-hit":"",colClass:j=>j===0?"l4-common":""})}</div></div>
  ${cur!==null?msg(`الفاتورة ${IN[cur][0]} رقم عميلها <b>${c}</b> ← دوّرنا بجدول العملاء على <b>${c}</b> ← لقينا <b>${CU.find(x=>x[0]===c)[1]}</b> ← طلع سطر جديد.`,""):msg("العمود المشترك = <b>رقم العميل</b> (ملوّن). الوصل بيمشي على الفواتير سطر سطر وبيلاقيلو العميل يلي إلو نفس الرقم.","")}
  ${table(["رقم الفاتورة","رقم العميل","المبلغ","الاسم","المدينة"],done.map(i=>{const x=CU.find(z=>z[0]===IN[i][1]);return [...IN[i],x[1],x[2]];}),{caption:"النتيجة: رابطة جديدة",rowClass:(r,i)=>i===done.length-1?"l5-new":""})}
  <p class="lab-hint">🎯 تحدّي: كم سطر رح يطلع لـ«سيدرة» بالنتيجة؟ ليش؟</p>`;
  $("[data-n]",root).onclick=()=>{const nx=IN.findIndex((_,i)=>!done.includes(i)); if(nx<0) return; cur=nx; done.push(nx); draw();};
  $("[data-all]",root).onclick=()=>{done=IN.map((_,i)=>i);cur=null;draw();};
  $("[data-r]",root).onclick=()=>{done=[];cur=null;draw();};
 }
 draw();
}

/* =====================================================================
   5) ERD شركة الطيران: حدد نوع كل علاقة
   ===================================================================== */
function labERD(root){
 const R=[
  ["مسافر","تذكرة","1:N","المسافر بيحجز عدة تذاكر بنفس الوقت، والتذكرة بتخص مسافر واحد بس."],
  ["تذكرة","قسيمة","1:N","التذكرة الوحدة فيها عدة قسائم إذا الرحلة متعددة المراحل (ترانزيت)."],
  ["رحلة","قسيمة","1:N","القسيمة بتتبع رحلة محددة دون غيرها، والرحلة إلها قسائم كتير."],
  ["طائرة","رحلة","1:N","الرحلة بتكون على متن طائرة محددة، والطائرة بتعمل رحلات كتير."],
  ["طاقم","رحلة","1:N","الطاقم بيخدم عدة رحلات، والرحلة ما بيخدمها إلا طاقم واحد."],
  ["طيار","طائرة","M:N","الطيار مرخّص لعدة طائرات، والطائرة بيقودها عدة طيارين."],
  ["طيار","رحلة","1:N","الرحلة بيقودها طيار واحد، والطيار بيقود عدة رحلات."]
 ];
 const MIN=[
  ["عميل","أمر بيع","0","الشركة بتحتفظ بسجلات <b>عملاء محتملين</b> ما اشتروا شي بعد، فممكن عميل بلا ولا أمر بيع."],
  ["منتج","فاتورة","0","ممكن يكون في <b>منتجات ما انباعت بعد</b>، فما إلها ولا فاتورة."],
  ["عميل","حساب","1","كل عميل <b>إلو حساب</b>، فالحد الأدنى 1 (والأعلى كمان 1)."]
 ];
 let ans={}, mans={}, checked=false;
 function draw(){
  const score=R.filter((r,i)=>ans[i]===r[2]).length+MIN.filter((r,i)=>mans[i]===r[2]).length;
  root.innerHTML=`<div class="l5-step">① نوع العلاقة (الحد الأعلى) بمثال شركة الطيران</div>
  <div class="l4-rels">${R.map((r,i)=>`<div class="l4-rel ${checked?(ans[i]===r[2]?"y":"n"):""}"><div class="l4-ents"><span class="l4-ent">${r[0]}</span><span class="l4-dia">◇</span><span class="l4-ent">${r[1]}</span></div>
   <div class="lab-row">${["1:1","1:N","M:N"].map(t=>`<button class="lab-btn ${ans[i]===t?"on":""}" data-i="${i}" data-t="${t}"><bdi dir="ltr">${t}</bdi></button>`).join("")}</div>
   ${checked&&ans[i]!==r[2]?`<div class="l4-why">الصح: <b><bdi dir="ltr">${r[2]}</bdi></b> — ${r[3]}</div>`:checked?`<div class="l4-why">${r[3]}</div>`:""}</div>`).join("")}</div>
  <div class="l5-step">② الحد الأدنى: 0 ولا 1؟</div>
  <div class="l4-rels">${MIN.map((r,i)=>`<div class="l4-rel ${checked?(mans[i]===r[2]?"y":"n"):""}"><div class="l4-ents"><span class="l4-ent">${r[0]}</span><span class="l4-dia">◇</span><span class="l4-ent">${r[1]}</span></div>
   <p class="lab-hint" style="margin:2px 0">أقل عدد ${r[1]} مرتبط بـ${r[0]} واحد:</p>
   <div class="lab-row">${["0","1"].map(t=>`<button class="lab-btn ${mans[i]===t?"on":""}" data-mi="${i}" data-t="${t}"><bdi dir="ltr">${t}</bdi></button>`).join("")}</div>
   ${checked?`<div class="l4-why">${mans[i]===r[2]?"":"الصح: <b>"+r[2]+"</b> — "}${r[3]}</div>`:""}</div>`).join("")}</div>
  <div class="lab-row"><button class="lab-btn go" data-c>✔ صحّحلي</button><button class="lab-btn" data-r>↺ من جديد</button></div>
  ${checked?msg(`النتيجة: <b>${score}</b> من ${R.length+MIN.length}. ${score===R.length+MIN.length?"🎉 ممتاز! هيك بتقرا الـERD متل الكتاب.":"راجع الأسباب تحت كل علاقة غلط."} تذكّر: درجة العلاقة بتحكي عن <b>سياسة المنظمة</b>.`,score===R.length+MIN.length?"ok":"warn"):""}`;
  $$("[data-i]",root).forEach(b=>b.onclick=()=>{ans[+b.dataset.i]=b.dataset.t;checked=false;draw();});
  $$("[data-mi]",root).forEach(b=>b.onclick=()=>{mans[+b.dataset.mi]=b.dataset.t;checked=false;draw();});
  $("[data-c]",root).onclick=()=>{checked=true;draw();};
  $("[data-r]",root).onclick=()=>{ans={};mans={};checked=false;draw();};
 }
 draw();
}

/* =====================================================================
   6) REA: اربط الحدث وشوف القواعد التلاتة
   ===================================================================== */
function labREA(root){
 const EV={sale:"البيع (إعداد أمر البيع)",cash:"استلام النقدية",order:"استلام طلب العميل"};
 const RES=["المخزون","النقدية"], AG=["موظف المبيعات","أمين الصندوق","الزبون"];
 const BOOK={sale:{r:["المخزون"],a:["موظف المبيعات","الزبون"],e:["cash","order"]},cash:{r:["النقدية"],a:["أمين الصندوق","الزبون"],e:["sale"]},order:{r:["المخزون"],a:["موظف المبيعات","الزبون"],e:["sale"]}};
 let ev="sale", L={sale:{r:[],a:[],e:[]},cash:{r:[],a:[],e:[]},order:{r:[],a:[],e:[]}}, show=false;
 function draw(){
  const l=L[ev];
  const r1=l.r.length>=1, r2=l.e.length>=1, r3=l.a.length>=2;
  const chip=(kind,v,lbl)=>`<button class="l4-chip ${kind} ${l[kind[0]].includes(v)?"on":""}" data-k="${kind[0]}" data-v="${v}">${lbl}</button>`;
  const b=BOOK[ev];
  root.innerHTML=`<div class="lab-row"><span class="l5-lbl">الحدث:</span>${Object.keys(EV).map(k=>`<button class="lab-btn ${ev===k?"on":""}" data-ev="${k}">${EV[k]}</button>`).join("")}</div>
  <div class="l4-rea">
   <div class="l4-col"><div class="l4-h res">الموارد</div>${RES.map(x=>chip("res",x,x)).join("")}</div>
   <div class="l4-col mid"><div class="l4-evbox">${EV[ev]}</div><div class="l4-h ev">أحداث تانية</div>${Object.keys(EV).filter(k=>k!==ev).map(k=>chip("ev",k,EV[k])).join("")}</div>
   <div class="l4-col"><div class="l4-h ag">الوكلاء</div>${AG.map(x=>chip("ag",x,x)).join("")}</div>
  </div>
  <div class="l4-checks">
   <div class="${r1?"y":"n"}">${r1?"✅":"❌"} القاعدة 1: مربوط بـ<b>مورد واحد</b> عالأقل (${l.r.length})</div>
   <div class="${r2?"y":"n"}">${r2?"✅":"❌"} القاعدة 2: مربوط بـ<b>حدث واحد</b> عالأقل (${l.e.length})</div>
   <div class="${r3?"y":"n"}">${r3?"✅":"❌"} القاعدة 3: مربوط بـ<b>وكيلين</b> عالأقل (${l.a.length})</div>
  </div>
  <div class="lab-row"><button class="lab-btn" data-s>📘 شو قال الكتاب؟</button></div>
  ${show?msg(`<b>${EV[ev]}</b>: المورد = ${b.r.join("، ")}${ev==="sale"?" (بينقص)":ev==="cash"?" (بيزيد)":" (ما بيتأثر هلّق، بس بيفيد بالتخطيط)"}. الوكيل الداخلي = <b>${b.a[0]}</b>، والخارجي = <b>${b.a[1]}</b>. ${ev==="order"?"هاد حدث <b>غير مالي</b>، بس بينحط بالمخطط لأنو الإدارة بدها تعرف شو الطلبات يلي ما انفذت.":"هاد حدث <b>مالي</b>."}`,"ok"):""}
  <p class="lab-hint">🎯 تحدّي: خلّي التلات قواعد خضرا لكل حدث من التلاتة. وليش «إعداد الفاتورة» مو بالقائمة؟ (لميح: ما بتزيد ولا بتنقّص مورد.)</p>`;
  $$("[data-ev]",root).forEach(x=>x.onclick=()=>{ev=x.dataset.ev;show=false;draw();});
  $$("[data-k]",root).forEach(x=>x.onclick=()=>{const a=L[ev][x.dataset.k],v=x.dataset.v,i=a.indexOf(v); i>=0?a.splice(i,1):a.push(v); draw();});
  $("[data-s]",root).onclick=()=>{show=!show;draw();};
 }
 draw();
}

const LABS={"l4-pk":labPK,"l4-props":labProps,"l4-mn":labMN,"l4-join":labJoin,"l4-erd":labERD,"l4-rea":labREA};
Object.keys(LABS).forEach(id=>{const el=document.getElementById(id); if(el) try{LABS[id](el);}catch(e){console.error(id,e);}});
})();
