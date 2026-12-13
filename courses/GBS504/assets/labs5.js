/* GBS504 — مختبرات الفصل 5 (Access وSQL): أمثلة الكتاب على قاعدة SalesDataBase مصغّرة */
(function(){
"use strict";
const $=(s,r)=>(r||document).querySelector(s);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const clone=o=>JSON.parse(JSON.stringify(o));
/* ---------- البيانات ---------- */
const DB0={
 Customer:{cols:["CustNr","Name","City","TelNr"],key:"CustNr",rows:[
  [1,"Cedar","Damascus","2223344"],[2,"Rami","Homs","4445566"],[3,"Carla","Damascus","7778899"],[4,"Nour","Aleppo","1112233"],[5,"Ahmad","Homs","5556677"]]},
 Line:{cols:["InvNr","ProductNr","Quantity"],rows:[[10,101,30],[10,103,5],[11,101,40],[12,102,20],[12,103,10],[13,104,60],[14,103,25]]},
 Payment:{cols:["PayNr","PayDate","CustNr","Amount"],key:"PayNr",rows:[[1,"2020-01-15",1,500],[2,"2020-02-10",3,300],[3,"2020-03-05",2,700],[4,"2020-02-28",1,200],[5,"2020-04-01",4,400]]},
 Invoice:{cols:["InvNr","InvoiceDate","CustNr"],key:"InvNr",rows:[[10,"2020-01-10",1],[11,"2020-02-02",3],[12,"2020-02-20",2],[13,"2020-03-15",1],[14,"2020-04-03",4]]}
};
const fmtD=v=>{const m=/^(\d{4})-(\d\d)-(\d\d)$/.exec(v);return m?`${+m[3]}/${+m[2]}/${m[1]}`:v;};
function table(cols,rows,opt){
 opt=opt||{};
 const cls=r=>opt.rowClass?opt.rowClass(r):"";
 return `<div class="xl-wrap"><table class="xl l5t">${opt.caption?`<caption>${opt.caption}</caption>`:""}<tr class="xl-cols">${cols.map(c=>`<th>${esc(c)}</th>`).join("")}</tr>${
  rows.length?rows.map((r,i)=>`<tr class="${cls(r,i)}">${r.map(v=>v===null?'<td class="nul">NULL</td>':`<td class="xl-a">${esc(fmtD(v))}</td>`).join("")}</tr>`).join(""):`<tr><td colspan="${cols.length}" class="l5-empty">(ما في ولا سجل)</td></tr>`
 }</table></div>`;
}
const sql=s=>`<div class="fn-syntax l5-sql">${s}</div>`;
const msg=(t,kind)=>`<div class="l5-msg ${kind||""}">${t}</div>`;

/* ---------- نافذة حوار متل Access ---------- */
function dialog(title,text,opt){
 opt=opt||{};
 return new Promise(res=>{
  const ov=document.createElement("div");ov.className="l5-ov";
  ov.innerHTML=`<div class="l5-dlg" role="dialog" aria-modal="true"><div class="l5-dlg-t">${esc(title)}<span>✕</span></div><div class="l5-dlg-b"><div class="l5-dlg-p">${esc(text)}</div>${opt.input?`<input class="l5-dlg-i" dir="ltr" inputmode="${opt.numeric?"numeric":"text"}" placeholder="${esc(opt.placeholder||"")}">`:""}</div><div class="l5-dlg-f"><button class="lab-btn go" data-ok>موافق</button>${opt.cancel===false?"":'<button class="lab-btn" data-no>إلغاء</button>'}</div></div>`;
  document.body.appendChild(ov);
  const inp=ov.querySelector("input"); if(inp) setTimeout(()=>inp.focus(),50);
  const done=v=>{ov.remove();res(v);};
  ov.querySelector("[data-ok]").onclick=()=>done(inp?inp.value.trim():true);
  const no=ov.querySelector("[data-no]"); if(no) no.onclick=()=>done(null);
  ov.querySelector(".l5-dlg-t span").onclick=()=>done(null);
  if(inp) inp.onkeydown=e=>{if(e.key==="Enter")done(inp.value.trim());};
 });
}

/* ========== 1) استعلام المعلمات ========== */
function labParam(root){
 let mode="prod", prompt="Input the number of product";
 const db=DB0;
 function draw(out){
  const q= mode==="prod"
   ? `SELECT ProductNr, Quantity\nFROM Line\nWHERE ProductNr = <mark>[${esc(prompt)}]</mark>;`
   : `SELECT *\nFROM Payment\nWHERE PayDate BETWEEN <mark>[Start date]</mark>\n  AND <mark>[End date]</mark>;`;
  root.innerHTML=`<div class="lab-row"><button class="lab-btn ${mode==="prod"?"on":""}" data-m="prod">معلمة وحدة: رقم المنتج</button><button class="lab-btn ${mode==="date"?"on":""}" data-m="date">معلمتين: تاريخين</button></div>
  ${sql(q)}
  ${mode==="prod"?`<div class="lab-row"><label class="l5-lbl">🎯 تحدّي: غيّر النص يلي بين القوسين [ ] وشوف كيف بيتغيّر سؤال المربع:</label><input class="l5-in" dir="ltr" value="${esc(prompt)}" data-p></div>`:""}
  <div class="lab-row"><button class="lab-btn go" data-run>▶ تشغيل الاستعلام</button></div>
  <div data-out>${out||'<p class="lab-hint">اكبس «تشغيل» وشوف شو بيصير. الجدول Line فيه المنتجات 101 لـ 104.</p>'}</div>`;
  root.querySelectorAll("[data-m]").forEach(b=>b.onclick=()=>{mode=b.dataset.m;draw();});
  const p=$("[data-p]",root); if(p) p.oninput=()=>{prompt=p.value||"?";$(".l5-sql",root).innerHTML=`SELECT ProductNr, Quantity\nFROM Line\nWHERE ProductNr = <mark>[${esc(prompt)}]</mark>;`;};
  $("[data-run]",root).onclick=run;
 }
 async function run(){
  if(mode==="prod"){
   const v=await dialog("إدخال قيمة معلمة",prompt,{input:true,numeric:true,placeholder:"مثلاً 103"});
   if(v===null) return draw(msg("لغيت التشغيل، فما طلع شي.","warn"));
   const rows=db.Line.rows.filter(r=>String(r[1])===v).map(r=>[r[1],r[2]]);
   draw(`<p class="lab-hint">كتبت <b dir="ltr">${esc(v)}</b>، فـAccess حطها مكان المعلمة وصار الشرط <span class="mono" dir="ltr">ProductNr = ${esc(v)}</span>:</p>`+table(["ProductNr","Quantity"],rows)+
    msg(rows.length?`✅ هيك جبت مبيعات المنتج ${esc(v)} <b>بلا ما تعدّل نص الاستعلام</b>. شغّلو مرة تانية واكتب رقم غيرو (101 أو 102).`:"ما في منتج بهالرقم بالجدول. جرّب 101 أو 103.",rows.length?"ok":"warn"));
  } else {
   const a=await dialog("إدخال قيمة معلمة","Start date",{input:true,placeholder:"1/1/2020"}); if(a===null) return draw(msg("لغيت التشغيل.","warn"));
   const b=await dialog("إدخال قيمة معلمة","End date",{input:true,placeholder:"29/2/2020"}); if(b===null) return draw(msg("لغيت التشغيل.","warn"));
   const P=s=>{const m=/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(s);return m?`${m[3]}-${m[2].padStart(2,"0")}-${m[1].padStart(2,"0")}`:null;};
   const A=P(a),B=P(b);
   if(!A||!B) return draw(msg("اكتب التاريخ بالشكل يوم/شهر/سنة، متل 1/1/2020.","warn"));
   const rows=db.Payment.rows.filter(r=>r[1]>=A&&r[1]<=B);
   draw(`<p class="lab-hint">المربع طلع <b>مرتين</b> لأنو في معلمتين. صار الشرط: <span class="mono" dir="ltr">BETWEEN #${esc(a)}# AND #${esc(b)}#</span></p>`+table(db.Payment.cols,rows)+msg(`✅ ${rows.length} دفعات بين التاريخين. متل ما بيقول الكتاب: «يمكن تصميمه ليطالب بتاريخين، فيسترد كافة السجلات التي تقع بينهما».`,"ok"));
  }
 }
 draw();
}

/* ========== 2) باني الاستعلام ========== */
function labBuilder(root){
 const T=DB0.Customer;
 let st={fields:["Name","City"],distinct:false,where:"none",city:"Damascus",like:"C*",inList:["Damascus","Homs"],order:"none"};
 const EX=[
  ["الاسم والهاتف",{fields:["Name","TelNr"],distinct:false,where:"none",order:"none"}],
  ["عملاء دمشق مرتبين",{fields:["Name"],distinct:false,where:"eq",city:"Damascus",order:"Name"}],
  ["DISTINCT المدن",{fields:["City"],distinct:true,where:"none",order:"none"}],
  ["LIKE \"C*\"",{fields:["*"],distinct:false,where:"like",like:"C*",order:"none"}],
  ["IN دمشق وحمص",{fields:["*"],distinct:false,where:"in",inList:["Damascus","Homs"],order:"none"}]
 ];
 const likeRe=p=>new RegExp("^"+p.replace(/[.+^${}()|[\]\\]/g,"\\$&").replace(/\*/g,".*").replace(/\?/g,".")+"$","i");
 function run(){
  let rows=T.rows.slice();
  if(st.where==="eq") rows=rows.filter(r=>r[2]===st.city);
  if(st.where==="like"){const re=likeRe(st.like||"*");rows=rows.filter(r=>re.test(r[1]));}
  if(st.where==="in") rows=rows.filter(r=>st.inList.includes(r[2]));
  if(st.order!=="none"){const i=T.cols.indexOf(st.order);rows.sort((a,b)=>String(a[i]).localeCompare(String(b[i])));}
  const cols=st.fields.includes("*")?T.cols:T.cols.filter(c=>st.fields.includes(c));
  let out=rows.map(r=>cols.map(c=>r[T.cols.indexOf(c)]));
  if(st.distinct){const s=new Set();out=out.filter(r=>{const k=r.join("|");if(s.has(k))return false;s.add(k);return true;});}
  return {cols,out};
 }
 function text(){
  const f=st.fields.includes("*")?"*":(st.fields.length?st.fields.join(", "):"…");
  let w="";
  if(st.where==="eq") w=`\nWHERE City = "${st.city}"`;
  if(st.where==="like") w=`\nWHERE Name LIKE "${esc(st.like)}"`;
  if(st.where==="in") w=`\nWHERE City IN (${st.inList.map(x=>`"${x}"`).join(", ")})`;
  return `SELECT ${st.distinct?"DISTINCT ":""}${f}\nFROM Customer${w}${st.order!=="none"?`\nORDER BY ${st.order}`:""};`;
 }
 function arabic(){
  const f=st.fields.includes("*")?"كل الحقول":(st.fields.join(" و")||"…");
  let s=`جيبلي ${st.distinct?"(بلا تكرار) ":""}${f} من جدول العملاء`;
  if(st.where==="eq") s+=`، بس يلي مدينتن ${st.city}`;
  if(st.where==="like") s+=`، بس يلي اسمن مطابق للنمط ${st.like}`;
  if(st.where==="in") s+=`، بس يلي مدينتن وحدة من: ${st.inList.join("، ")||"…"}`;
  if(st.order!=="none") s+=`، ورتّبلي ياهن حسب ${st.order}`;
  return s+".";
 }
 function draw(){
  const r=run();
  const cities=["Damascus","Homs","Aleppo"];
  root.innerHTML=`<div class="lab-row"><span class="l5-lbl">أمثلة الكتاب:</span>${EX.map((e,i)=>`<button class="lab-btn" data-ex="${i}">${esc(e[0])}</button>`).join("")}</div>
  <div class="l5-grid">
   <div><div class="l5-step">1 SELECT: شو بدك تشوف؟</div><div class="lab-row">${["*",...T.cols].map(c=>`<label class="l5-chk"><input type="checkbox" data-f="${c}" ${st.fields.includes(c)?"checked":""}> ${c==="*"?"* (الكل)":c}</label>`).join("")}</div>
     <label class="l5-chk"><input type="checkbox" data-d ${st.distinct?"checked":""}> DISTINCT (شيل التكرار)</label></div>
   <div><div class="l5-step">2 WHERE: بأي شرط؟</div><select data-w><option value="none">بلا شرط</option><option value="eq">City = …</option><option value="like">Name LIKE …</option><option value="in">City IN (…)</option></select>
     <div class="lab-row">${st.where==="eq"?`<select data-c>${cities.map(c=>`<option ${c===st.city?"selected":""}>${c}</option>`).join("")}</select>`:""}${st.where==="like"?`<input class="l5-in" dir="ltr" data-l value="${esc(st.like)}" style="width:110px"><span class="lab-hint">* = أي حروف · ? = حرف واحد</span>`:""}${st.where==="in"?cities.map(c=>`<label class="l5-chk"><input type="checkbox" data-i="${c}" ${st.inList.includes(c)?"checked":""}> ${c}</label>`).join(""):""}</div></div>
   <div><div class="l5-step">3 ORDER BY: كيف ترتّب؟</div><select data-o><option value="none">بلا (حسب المفتاح الرئيسي)</option>${T.cols.map(c=>`<option ${st.order===c?"selected":""}>${c}</option>`).join("")}</select></div>
  </div>
  ${sql(text())}
  <p class="l5-ar">💬 ${esc(arabic())}</p>
  ${table(r.cols,r.out,{caption:"النتيجة"})}`;
  const W=$("[data-w]",root); W.value=st.where;
  root.querySelectorAll("[data-ex]").forEach(b=>b.onclick=()=>{Object.assign(st,clone(EX[+b.dataset.ex][1]));draw();});
  root.querySelectorAll("[data-f]").forEach(x=>x.onchange=()=>{const f=x.dataset.f;
   if(f==="*") st.fields=x.checked?["*"]:[]; else {st.fields=st.fields.filter(y=>y!=="*"&&y!==f); if(x.checked) st.fields.push(f); st.fields.sort((a,b)=>T.cols.indexOf(a)-T.cols.indexOf(b));}
   draw();});
  $("[data-d]",root).onchange=e=>{st.distinct=e.target.checked;draw();};
  W.onchange=()=>{st.where=W.value;draw();};
  const C=$("[data-c]",root); if(C) C.onchange=()=>{st.city=C.value;draw();};
  const L=$("[data-l]",root); if(L) L.onchange=()=>{st.like=L.value||"*";draw();};
  root.querySelectorAll("[data-i]").forEach(x=>x.onchange=()=>{st.inList=cities.filter(c=>c===x.dataset.i?x.checked:st.inList.includes(c));draw();});
  $("[data-o]",root).onchange=e=>{st.order=e.target.value;draw();};
 }
 draw();
}

/* ========== 3) التجميع GROUP BY / HAVING ========== */
function labGroup(root){
 const L=DB0.Line;
 let fn="SUM", step=0, where=false;
 const col={101:"g1",102:"g2",103:"g3",104:"g4"};
 const F={SUM:a=>a.reduce((x,y)=>x+y,0),AVG:a=>Math.round(a.reduce((x,y)=>x+y,0)/a.length*10)/10,MAX:a=>Math.max(...a),MIN:a=>Math.min(...a),COUNT:a=>a.length};
 function draw(){
  let rows=L.rows.slice(); if(where) rows=rows.filter(r=>r[2]>10);
  const g={}; rows.forEach(r=>(g[r[1]]=g[r[1]]||[]).push(r[2]));
  let grp=Object.keys(g).sort().map(k=>[+k,F[fn](g[k])]);
  const before=grp.length;
  if(step>=2) grp=grp.filter(r=>r[1]>50);
  const q=`SELECT ProductNr, ${fn}(Quantity)\nFROM Line${where?"\nWHERE Quantity > 10":""}${step>=1?"\nGROUP BY ProductNr":""}${step>=2?`\nHAVING ${fn}(Quantity) > 50`:""};`;
  let note;
  if(step===0) note=`هاد جدول Line كامل. كل لون = منتج. ${where?"<b>WHERE</b> شالت الأسطر يلي كميتها ≤ 10 <b>قبل</b> أي تجميع (شوف الأسطر المشطوبة).":""} اكبس «GROUP BY» لنجمع الأسطر يلي إلها نفس اللون.`;
  else if(step===1) note=`GROUP BY ضمّ كل الأسطر يلي إلها نفس ProductNr ب<b>سطر واحد</b>، و${fn} حسبت قيمة لكل مجموعة. صار عنا ${before} مجموعات.`;
  else note=`HAVING فلترت <b>المجموعات</b> (بعد التجميع): بقي ${grp.length} من ${before}. هاد مثال الكتاب «المنتجات التي بيع منها أكثر من 50 وحدة».`;
  root.innerHTML=`<div class="lab-row"><span class="l5-lbl">الدالة:</span>${Object.keys(F).map(k=>`<button class="lab-btn ${k===fn?"on":""}" data-fn="${k}">${k}</button>`).join("")}</div>
  <div class="lab-row"><button class="lab-btn ${where?"on":""}" data-w>WHERE Quantity &gt; 10</button><button class="lab-btn ${step>=1?"on":""}" data-s="1">① GROUP BY</button><button class="lab-btn ${step>=2?"on":""}" data-s="2">② HAVING &gt; 50</button><button class="lab-btn" data-s="0">↺ من الأول</button></div>
  ${sql(q)}
  <div class="lab-two"><div>${`<div class="xl-wrap"><table class="xl l5t"><caption>Line (الأسطر)</caption><tr class="xl-cols"><th>InvNr</th><th>ProductNr</th><th>Quantity</th></tr>${L.rows.map(r=>`<tr class="${col[r[1]]} ${where&&r[2]<=10?"l5-cut":""}"><td class="xl-a">${r[0]}</td><td class="xl-a">${r[1]}</td><td class="xl-a">${r[2]}</td></tr>`).join("")}</table></div>`}</div>
  <div>${step>=1?`<div class="xl-wrap"><table class="xl l5t"><caption>النتيجة</caption><tr class="xl-cols"><th>ProductNr</th><th>${fn}(Quantity)</th></tr>${grp.map(r=>`<tr class="${col[r[0]]}"><td class="xl-a">${r[0]}</td><td class="xl-a"><b>${r[1]}</b></td></tr>`).join("")||'<tr><td colspan="2" class="l5-empty">(ولا مجموعة)</td></tr>'}</table></div>`:'<p class="lab-hint">النتيجة بتطلع هون بعد GROUP BY.</p>'}</div></div>
  ${msg(note,step===2?"ok":"")}`;
  root.querySelectorAll("[data-fn]").forEach(b=>b.onclick=()=>{fn=b.dataset.fn;draw();});
  root.querySelectorAll("[data-s]").forEach(b=>b.onclick=()=>{step=+b.dataset.s;draw();});
  $("[data-w]",root).onclick=()=>{where=!where;draw();};
 }
 draw();
}

/* ========== 4) الاستعلام الفرعي ========== */
function labSub(root){
 let s=0; const mx=Math.max(...DB0.Line.rows.map(r=>r[2]));
 function draw(){
  const inner= s>=1?`<mark class="l5-done">${mx}</mark>`:`<mark>(SELECT MAX(Quantity) FROM Line)</mark>`;
  root.innerHTML=`${sql(`SELECT ProductNr, Quantity\nFROM Line\nWHERE Quantity = ${inner};`)}
  <div class="lab-row"><button class="lab-btn ${s>=1?"on":""}" data-s="1">① نفّذ الداخلي أول</button><button class="lab-btn ${s>=2?"on":""}" data-s="2" ${s<1?"disabled":""}>② نفّذ الرئيسي</button><button class="lab-btn" data-s="0">↺</button></div>
  ${s===0?'<p class="lab-hint">الاستعلام الفرعي هو الجزء الملوّن. حسب الكتاب: «يتم تنفيذ الاستعلام الفرعي أولاً ثم ينفذ الاستعلام الرئيسي».</p>':""}
  ${s>=1?msg(`الداخلي دوّر بكل جدول Line ولقى أكبر كمية = <b>${mx}</b>، وحطها مكانو. هلق الرئيسي صار سؤال بسيط: «جيبلي السطر يلي كميتو ${mx}».`):""}
  ${s>=2?table(["ProductNr","Quantity"],DB0.Line.rows.filter(r=>r[2]===mx).map(r=>[r[1],r[2]]),{caption:"النتيجة: المنتج الأكتر مبيعاً بسطر واحد"})+msg("✅ نتيجة الرئيسي متعلقة بنتيجة الفرعي.","ok"):""}`;
  root.querySelectorAll("[data-s]").forEach(b=>b.onclick=()=>{s=+b.dataset.s;draw();});
 }
 draw();
}

/* ========== 5) الاستعلامات الإجرائية ========== */
function labAction(root){
 let db=clone(DB0), sel=null, note="";
 const A={
  del:{t:"حذف",tbl:"Customer",q:`DELETE *\nFROM Customer\nWHERE Name = "Ahmad";`,hit:r=>r[1]==="Ahmad",run:()=>{const n=db.Customer.rows.length;db.Customer.rows=db.Customer.rows.filter(r=>r[1]!=="Ahmad");return `انحذف ${n-db.Customer.rows.length} سجل <b>كامل</b> (مو بس الاسم).`;}},
  ins:{t:"إضافة",tbl:"Invoice",q:`INSERT INTO Invoice (InvNr, InvoiceDate, CustNr)\nVALUES (200, #12/5/2020#, 3);`,hit:()=>false,run:()=>{if(db.Invoice.rows.some(r=>r[0]===200))return "الفاتورة 200 موجودة من قبل!";db.Invoice.rows.push([200,"2020-05-12",3]);return "انضاف سجل جديد لآخر الجدول.";}},
  upd:{t:"تحديث",tbl:"Customer",q:`UPDATE Customer\nSET TelNr = "011" & TelNr\nWHERE City = "Damascus";`,hit:r=>r[2]==="Damascus",run:()=>{let n=0;db.Customer.rows.forEach(r=>{if(r[2]==="Damascus"){r[3]="011"+r[3];n++;}});return `اتعدّل ${n} سجلات (عملاء دمشق انضافلن النداء 011).`;}}
 };
 function draw(){
  const a=sel?A[sel]:null;
  root.innerHTML=`<div class="lab-row">${Object.keys(A).map(k=>`<button class="lab-btn ${k===sel?"on":""}" data-a="${k}">${A[k].t}</button>`).join("")}<button class="lab-btn" data-reset>↩ رجّع الجداول متل ما كانت</button></div>
  ${a?sql(a.q)+`<div class="lab-row"><button class="lab-btn go" data-run>▶ نفّذ</button><span class="lab-hint">الأسطر الصفرا هي يلي رح تتأثر.</span></div>`:'<p class="lab-hint">اختار نوع استعلام إجرائي، شوف مين رح يتأثر، وبعدين نفّذ.</p>'}
  ${note?msg(note,"ok"):""}
  <div class="lab-two"><div>${table(db.Customer.cols,db.Customer.rows,{caption:"Customer",rowClass:r=>a&&a.tbl==="Customer"&&a.hit(r)?"l5-hit":""})}</div><div>${table(db.Invoice.cols,db.Invoice.rows,{caption:"Invoice",rowClass:r=>r[0]===200?"l5-new":""})}</div></div>
  ${msg("⚠️ انتبه: الاستعلام الإجرائي بيغيّر الجدول <b>فعلياً</b>، مو بس بيعرض. هون في زر «رجّع»، بس بـAccess الحقيقي ما في.","warn")}`;
  root.querySelectorAll("[data-a]").forEach(b=>b.onclick=()=>{sel=b.dataset.a;note="";draw();});
  $("[data-reset]",root).onclick=()=>{db=clone(DB0);note="رجعت الجداول متل الأصل.";sel=null;draw();};
  const R=$("[data-run]",root); if(R) R.onclick=()=>{note=A[sel].run();sel=null;draw();};
 }
 draw();
}

/* ========== 6) الجدول الافتراضي ========== */
function labView(root){
 let db=clone(DB0), made=false, note="";
 function draw(){
  root.innerHTML=`${sql(`CREATE VIEW CustomerLocal (Name, City)\nAS\nSELECT Customer.Name, Customer.City\nFROM Customer;`)}
  <div class="lab-row"><button class="lab-btn go" data-mk ${made?"disabled":""}>▶ أنشئ الجدول الافتراضي</button></div>
  <div class="lab-two"><div>${table(db.Customer.cols,db.Customer.rows,{caption:"Customer (الجدول الأصلي، فيه البيانات)"})}
   <div class="lab-row"><span class="l5-lbl">غيّر مدينة Rami بالجدول الأصلي:</span><select data-c>${["Homs","Damascus","Aleppo","Latakia"].map(c=>`<option ${db.Customer.rows[1][2]===c?"selected":""}>${c}</option>`).join("")}</select></div></div>
  <div>${made?table(["Name","City"],db.Customer.rows.map(r=>[r[1],r[2]]),{caption:"CustomerLocal (جدول افتراضي: بلا بيانات، بس شبّاك)"})+`<div class="lab-row"><button class="lab-btn" data-ed>✏️ جرّب احذف سطر من الـView</button></div>`:'<p class="lab-hint">لسا ما في View. اكبس «أنشئ».</p>'}</div></div>
  ${note?msg(note.t,note.k):""}`;
  $("[data-mk]",root).onclick=()=>{made=true;note={t:"✅ انعمل الجدول الافتراضي: ما نسخ ولا قيمة، فيه بس الأسماء وخطة الاسترجاع من Customer. وشوف: الهاتف والرقم مو ظاهرين.",k:"ok"};draw();};
  $("[data-c]",root).onchange=e=>{db.Customer.rows[1][2]=e.target.value;note=made?{t:"لاحظ: ما عدّلنا الـView أبداً، بس <b>تغيّر لحالو</b>، لأنو بيقرا من الجدول الأصلي كل مرة.",k:"ok"}:{t:"اتعدّل الجدول الأصلي. اعمل الـView وشوف.",k:""};draw();};
  const E=$("[data-ed]",root); if(E) E.onclick=()=>{note={t:"🔒 بهالمثال الـView للعرض بس: المستخدم بيشوف البيانات «من دون أن يتمكن من تعديلها أو حذفها» (الكتاب). هاد يلي بيعطي <b>الأمن والسرية</b>.",k:"warn"};draw();};
 }
 draw();
}

/* ========== 7) التكامل المرجعي ========== */
function labRI(root){
 let db, ri=true, cu=false, cd=false, log=[];
 const reset=()=>{db={C:[[1,"Cedar"],[2,"Rami"],[3,"Carla"]],I:[[10,1],[11,1],[12,3]]};};
 reset();
 function act(k){
  let t,ok;
  if(k==="add"){ if(ri&&!db.C.some(c=>c[0]===9)){t="❌ رفض: ما في عميل رقمو 9، فالفاتورة رح تكون <b>معزولة</b>.";ok=false;} else {db.I.push([13,9]);t=ri?"✅ انضافت.":"⚠️ انضافت الفاتورة 13 لعميل 9 <b>مو موجود</b> ← صارت سجل معزول (شوفها بالأحمر). هاد يلي بيمنعو التكامل المرجعي.";ok=!ri?null:true;} }
  if(k==="del"){ const has=db.I.some(i=>i[1]===1);
   if(!db.C.some(c=>c[0]===1)){t="العميل 1 مو موجود (انحذف من قبل). اكبس «رجّع».";ok=null;}
   else if(ri&&has&&!cd){t="❌ رفض: العميل 1 عندو فواتير. فعّل «تتالي حذف السجلات المرتبطة» إذا بدك ينحذف هو وفواتيرو.";ok=false;}
   else{db.C=db.C.filter(c=>c[0]!==1); if(ri&&cd){const n=db.I.filter(i=>i[1]===1).length;db.I=db.I.filter(i=>i[1]!==1);t=`✅ انحذف العميل 1 و${n} فواتير إلو معو (تتالي الحذف).`;ok=true;} else {t=has?"⚠️ انحذف العميل 1 بس فواتيرو بقيت بلا صاحب ← <b>سجلات معزولة</b>.":"✅ انحذف.";ok=has?null:true;}} }
  if(k==="upd"){ const c=db.C.find(c=>c[0]===1);
   if(!c){t="العميل 1 مو موجود. اكبس «رجّع».";ok=null;}
   else if(ri&&!cu&&db.I.some(i=>i[1]===1)){t="❌ رفض: في فواتير مربوطة بالرقم 1. فعّل «تتالي تحديث الحقول المرتبطة».";ok=false;}
   else{c[0]=100; if(ri&&cu){db.I.forEach(i=>{if(i[1]===1)i[1]=100;});t="✅ صار رقم العميل 100، وكل فواتيرو صارت CustNr = 100 لحالها.";ok=true;} else {const or=db.I.some(i=>i[1]===1);t=or?"⚠️ تغيّر رقم العميل بس فواتيرو لسا مكتوب فيها 1 ← ما عاد في عميل 1 ← <b>معزولة</b>.":"✅ تغيّر.";ok=or?null:true;}} }
  log.unshift({t,ok}); log=log.slice(0,3); draw();
 }
 function draw(){
  const ids=new Set(db.C.map(c=>c[0]));
  root.innerHTML=`<div class="lab-row"><label class="l5-chk"><input type="checkbox" data-x="ri" ${ri?"checked":""}> فرض التكامل المرجعي</label><label class="l5-chk ${ri?"":"l5-off"}"><input type="checkbox" data-x="cu" ${cu?"checked":""} ${ri?"":"disabled"}> تتالي تحديث الحقول المرتبطة</label><label class="l5-chk ${ri?"":"l5-off"}"><input type="checkbox" data-x="cd" ${cd?"checked":""} ${ri?"":"disabled"}> تتالي حذف السجلات المرتبطة</label></div>
  <div class="lab-row"><button class="lab-btn go" data-k="add">➕ فاتورة لعميل رقم 9</button><button class="lab-btn go" data-k="del">🗑️ احذف العميل 1</button><button class="lab-btn go" data-k="upd">✏️ غيّر رقم العميل 1 لـ 100</button><button class="lab-btn" data-r>↩ رجّع</button></div>
  <div class="lab-two"><div>${table(["CustNr 🔑","Name"],db.C,{caption:"العملاء (جهة «واحد»)"})}</div><div>${table(["InvNr 🔑","CustNr (أجنبي)"],db.I,{caption:"الفواتير (جهة «متعدد»)",rowClass:r=>ids.has(r[1])?"":"l5-orph"})}</div></div>
  ${log.map(l=>msg(l.t,l.ok===true?"ok":l.ok===false?"bad":"warn")).join("")}`;
  root.querySelectorAll("[data-x]").forEach(x=>x.onchange=()=>{const v=x.checked;if(x.dataset.x==="ri"){ri=v;if(!v){cu=cd=false;}}if(x.dataset.x==="cu")cu=v;if(x.dataset.x==="cd")cd=v;draw();});
  root.querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>act(b.dataset.k));
  $("[data-r]",root).onclick=()=>{reset();log=[];draw();};
 }
 draw();
}

/* ========== 8) قاعدة التحقق Validation Rule ========== */
function labValid(root){
 let rule=">=0", text="الرصيد ما بيكون سالب", rows=[["Cedar",1500]], last=null;
 const R={">=0":v=>v>=0,">0":v=>v>0,"<=100000":v=>v<=100000,"(بلا شرط)":()=>true};
 function draw(){
  root.innerHTML=`<div class="l5-grid"><div><div class="l5-step">1 خصائص حقل Balance (عملة)</div>
   <div class="lab-row"><span class="l5-lbl">Validation Rule:</span><select data-r>${Object.keys(R).map(k=>`<option ${k===rule?"selected":""}>${esc(k)}</option>`).join("")}</select></div>
   <div class="lab-row"><span class="l5-lbl">Validation Text:</span><input class="l5-in" data-t value="${esc(text)}"></div></div>
   <div><div class="l5-step">2 جرّب تدخل رصيد</div><div class="lab-row"><input class="l5-in" dir="ltr" data-v inputmode="numeric" placeholder="مثلاً -50" style="width:120px"><button class="lab-btn go" data-go>إدخال</button></div>
   <p class="lab-hint">🎯 تحدّي: دخّل −50 وشوف الرسالة، وبعدين غيّر نص الرسالة وجرّب مرة تانية.</p></div></div>
  ${table(["Name","Balance"],rows,{caption:"جدول العملاء"})}
  ${last?msg(last.t,last.k):""}`;
  $("[data-r]",root).onchange=e=>{rule=e.target.value;draw();};
  $("[data-t]",root).oninput=e=>{text=e.target.value;};
  $("[data-go]",root).onclick=async()=>{
   const raw=$("[data-v]",root).value.replace("−","-").trim(); const v=Number(raw);
   if(raw===""||isNaN(v)){last={t:"اكتب رقم (نوع الحقل عملة، فما بيقبل حروف).",k:"warn"};return draw();}
   if(!R[rule](v)){await dialog("Microsoft Access",text||"(ما كتبت Validation Text، فـAccess بيطلع رسالة عامة)",{cancel:false});last={t:`❌ القيمة ${v} خالفت الشرط ${esc(rule)} فما انقبلت، وطلعت رسالة الـValidation Text يلي كتبتها انت.`,k:"bad"};}
   else{rows.push(["Client "+rows.length,v]);last={t:`✅ ${v} بتحقق الشرط، فانضافت.`,k:"ok"};}
   draw();
  };
 }
 draw();
}

const LABS={"l5-param":labParam,"l5-builder":labBuilder,"l5-group":labGroup,"l5-sub":labSub,"l5-action":labAction,"l5-view":labView,"l5-ri":labRI,"l5-valid":labValid};
Object.keys(LABS).forEach(id=>{const el=document.getElementById(id); if(el) try{LABS[id](el);}catch(e){console.error(id,e);}});
})();
