/* GBS504 — مختبرات الفصل 2 (Excel): أمثلة الكتاب (قاعدة بيانات الموظفين، المحوري، خط الاتجاه، Solver، هورويز) */
(function(){
"use strict";
const $=(s,r)=>(r||document).querySelector(s);
const $$=(s,r)=>Array.from((r||document).querySelectorAll(s));
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const nf=n=>Number(n).toLocaleString("en-US",{maximumFractionDigits:2});
const msg=(t,kind)=>`<div class="l5-msg ${kind||""}">${t}</div>`;
const sql=s=>`<div class="fn-syntax l5-sql">${s}</div>`;
const AR=(a,b)=>String(a).localeCompare(String(b),"ar");

/* ---------- جدول موظفي الكتاب (الشكل 12-3) ---------- */
const COLS=["التسلسل","الاسم","الكنية","الجنس","تاريخ الميلاد","سنوات الدراسة","الوظيفة","مجال الوظيفة","الراتب عند التعيين","سنة التعيين"];
const EMP0=[
 [1,"أحمد","صباغ","ذكر","02/03/1962",15,"مدير","إنتاج",34250,2008],
 [2,"عامر","مصري","ذكر","23/05/1968",16,"مندوب","تسويق",30050,2008],
 [3,"آية","سليمان","أنثى","24/04/1948",12,"مندوب","تسويق",27500,2005],
 [4,"محمد","علواني","ذكر","06/07/1957",12,"أمين صندوق","مشتريات",27687,2004],
 [5,"رعد","المحمد","ذكر","16/09/1968",15,"عامل","إنتاج",28700,2004],
 [6,"آمنة","سعدات","أنثى","23/01/1972",16,"كاتب","مشتريات",28700,2003],
 [7,"سمية","محمد","أنثى","25/05/1971",16,"مندوب","تسويق",32750,2003],
 [8,"فاطمة","الكحيل","أنثى","03/12/1978",12,"عامل","إنتاج",26075,2003],
 [9,"جمال","عثمان","ذكر","02/10/1972",19,"مدير","مشتريات",38125,2002],
 [10,"سامر","علواني","ذكر","26/06/1981",19,"مدير","تسويق",37187,2010]
];
const C={id:0,name:1,sur:2,sex:3,dob:4,yrs:5,job:6,dept:7,sal:8,year:9};
const LET="ABCDEFGHIJ";
function empTable(rows,opt){
 opt=opt||{};
 const cols=opt.cols||COLS.map((_,i)=>i);
 const head=`<tr class="xl-cols"><th></th>${cols.map(i=>`<th>${LET[i]}</th>`).join("")}</tr><tr><th class="l2-rn">1</th>${cols.map(i=>`<th>${COLS[i]}</th>`).join("")}</tr>`;
 const body=rows.length?rows.map((r,k)=>{
  const cls=opt.rowClass?opt.rowClass(r,k):"";
  const rn=opt.rowNum?opt.rowNum(r,k):(k+2);
  return `<tr class="${cls}"><th class="l2-rn">${rn}</th>${cols.map(i=>`<td class="${typeof r[i]==="number"&&i!==0?"l2-num":""}">${typeof r[i]==="number"&&i===C.sal?nf(r[i]):esc(r[i])}</td>`).join("")}</tr>`;}).join("")
  :`<tr><td colspan="${cols.length+1}" class="l5-empty">(ولا سجل بيطابق)</td></tr>`;
 return `<div class="xl-wrap"><table class="xl l5t l2t">${opt.caption?`<caption>${opt.caption}</caption>`:""}${head}${body}</table></div>`;
}

/* ---------- نافذة حوار متل Excel ---------- */
function dialog(title,text,buttons,opt){
 opt=opt||{};
 return new Promise(res=>{
  const ov=document.createElement("div");ov.className="l5-ov";
  ov.innerHTML=`<div class="l5-dlg l2-dlg ${opt.kind||""}" role="dialog" aria-modal="true"><div class="l5-dlg-t">${esc(title)}<span data-x>✕</span></div><div class="l5-dlg-b"><div class="l5-dlg-p">${opt.icon?`<span class="l2-ic">${opt.icon}</span>`:""}${esc(text)}</div></div><div class="l5-dlg-f">${buttons.map((b,i)=>`<button class="lab-btn ${i===0?"go":""}" data-i="${i}">${esc(b)}</button>`).join("")}</div></div>`;
  document.body.appendChild(ov);
  const done=v=>{ov.remove();res(v);};
  $$("[data-i]",ov).forEach(b=>b.onclick=()=>done(+b.dataset.i));
  $("[data-x]",ov).onclick=()=>done(-1);
 });
}

/* ---------- مطابقة نص مع * و ? ---------- */
function wild(p){
 const re="^"+String(p).trim().split("").map(ch=>ch==="*"?".*":(ch==="?"||ch==="؟")?".":ch.replace(/[.+^${}()|[\]\\]/g,"\\$&")).join("")+"$";
 return new RegExp(re);
}
/* شرط بخلية معايير: نص (مع * ?) أو مقارنة رقمية */
function crit(cell,val){
 const s=String(cell).trim().replace("≥",">=").replace("≤","<=");
 if(!s) return true;
 const m=/^(>=|<=|<>|>|<|=)?\s*(.*)$/.exec(s);
 const op=m[1]||"=", v=m[2];
 if(v!=="" && !isNaN(Number(v)) && typeof val==="number"){
  const n=Number(v);
  return {">":val>n,"<":val<n,">=":val>=n,"<=":val<=n,"=":val===n,"<>":val!==n}[op];
 }
 if(op==="<>") return !wild(v).test(String(val));
 if(op!=="=") return false;
 // بالتصفية المتقدمة النص بيطابق يلي «بيبدأ» فيه، فمنضيف * بالآخر
 return wild(/[*?؟]$/.test(v)?v:v+"*").test(String(val));
}

/* =====================================================================
   1) التحقق من صحة البيانات + القائمة المنسدلة
   ===================================================================== */
function labValid(root){
 let min=25000, style="stop", eTitle="خطأ في الراتب", eMsg="الراتب غير صالح",
     showIn=true, iTitle="الحد الأدنى للراتب", iMsg="يبدأ الراتب عند التعيين من 25000",
     src="إنتاج;تسويق;مشتريات", tab="set";
 const rows=EMP0.slice(0,3).map(r=>r.slice());
 let last=null;
 function draw(){
  const tabs=[["set","إعدادات"],["in","رسالة إدخال"],["err","تنبيه إلى الخطأ"]];
  const items=src.split(/[;؛,،]/).map(s=>s.trim()).filter(Boolean);
  root.innerHTML=`<div class="l2-win"><div class="l2-win-t">تحقق من صحة البيانات</div>
   <div class="l2-tabs">${tabs.map(t=>`<button class="${tab===t[0]?"on":""}" data-tab="${t[0]}">${t[1]}</button>`).join("")}</div>
   <div class="l2-win-b">${
    tab==="set"?`<div class="lab-row"><span class="l5-lbl">السماح:</span><b>مخصص</b><span class="l5-lbl">الصيغة:</span><span class="mono" dir="ltr">=I2&gt;=</span><input class="l5-in" dir="ltr" type="number" step="500" value="${min}" data-min style="width:110px"></div>
     <div class="lab-row"><span class="l5-lbl">وعلى عمود «مجال الوظيفة»: السماح = <b>قائمة</b>، المصدر:</span><input class="l5-in" value="${esc(src)}" data-src style="width:200px"></div>`
    :tab==="in"?`<label class="l5-chk"><input type="checkbox" ${showIn?"checked":""} data-show> إظهار رسالة الإدخال عند تحديد الخلية</label>
     <div class="lab-row"><span class="l5-lbl">العنوان:</span><input class="l5-in" value="${esc(iTitle)}" data-it></div>
     <div class="lab-row"><span class="l5-lbl">رسالة الإدخال:</span><input class="l5-in" value="${esc(iMsg)}" data-im style="width:260px"></div>`
    :`<div class="lab-row"><span class="l5-lbl">النمط:</span><button class="lab-btn ${style==="stop"?"on":""}" data-st="stop">⛔ إيقاف</button><button class="lab-btn ${style==="warn"?"on":""}" data-st="warn">⚠️ تحذير</button></div>
     <div class="lab-row"><span class="l5-lbl">العنوان:</span><input class="l5-in" value="${esc(eTitle)}" data-et></div>
     <div class="lab-row"><span class="l5-lbl">رسالة خطأ:</span><input class="l5-in" value="${esc(eMsg)}" data-em></div>
     <p class="lab-hint">${style==="stop"?"إيقاف = منع مطلق: القيمة الغلط ما بتفوت أبداً.":"تحذير = بينبّهك وبيخلّيك تختار: تفوّت القيمة أو لأ."}</p>`
   }</div></div>
   <div class="l5-step">جرّب تدخّل موظف جديد بالسطر ${rows.length+2}:</div>
   <div class="lab-row l2-entry">
    <span class="l2-cellbox"><span class="l5-lbl">H${rows.length+2} مجال الوظيفة</span><select class="l5-in" data-dept>${items.map(i=>`<option>${esc(i)}</option>`).join("")}</select></span>
    <span class="l2-cellbox" style="position:relative"><span class="l5-lbl">I${rows.length+2} الراتب عند التعيين</span><input class="l5-in" dir="ltr" inputmode="numeric" data-sal placeholder="مثلاً 24000" style="width:130px">
     <span class="l2-tip" data-tip hidden><b>${esc(iTitle)}</b><br>${esc(iMsg)}</span></span>
    <button class="lab-btn go" data-go>Enter ↵</button>
   </div>
   <p class="lab-hint">🎯 تحدّي: دخّل 24000 مرة بنمط «إيقاف» ومرة بنمط «تحذير» وشوف الفرق. وبتبويب «إعدادات» زيد «إدارة» عالمصدر وشوف القائمة.</p>
   ${empTable(rows,{cols:[1,2,7,8],rowClass:(r,k)=>r.isNew?(r.bad?"l5-orph":"l5-new"):""})}
   ${last?msg(last.t,last.k):""}`;
  $$("[data-tab]",root).forEach(b=>b.onclick=()=>{tab=b.dataset.tab;draw();});
  $$("[data-st]",root).forEach(b=>b.onclick=()=>{style=b.dataset.st;draw();});
  const bind=(sel,fn)=>{const e=$(sel,root); if(e) e.oninput=()=>fn(e);};
  bind("[data-min]",e=>{min=Number(e.value)||0;});
  bind("[data-src]",e=>{src=e.value; const it=src.split(/[;؛,،]/).map(s=>s.trim()).filter(Boolean); $("[data-dept]",root).innerHTML=it.map(i=>`<option>${esc(i)}</option>`).join("");});
  bind("[data-it]",e=>{iTitle=e.value;}); bind("[data-im]",e=>{iMsg=e.value;});
  bind("[data-et]",e=>{eTitle=e.value;}); bind("[data-em]",e=>{eMsg=e.value;});
  const sh=$("[data-show]",root); if(sh) sh.onchange=()=>{showIn=sh.checked;};
  const sal=$("[data-sal]",root), tip=$("[data-tip]",root);
  sal.onfocus=()=>{tip.hidden=!showIn;}; sal.onblur=()=>setTimeout(()=>{tip.hidden=true;},150);
  sal.onkeydown=e=>{if(e.key==="Enter") go();};
  $("[data-go]",root).onclick=go;
  async function go(){
   const raw=sal.value.trim(), v=Number(raw), dept=$("[data-dept]",root).value;
   if(raw===""||isNaN(v)){last={t:"اكتب رقم بخلية الراتب.",k:"warn"};return draw();}
   const add=bad=>{const r=[rows.length+1,"موظف","جديد","","",0,"",dept,v,2024];r.isNew=true;r.bad=bad;rows.push(r);};
   if(v>=min){add(false);last={t:`✅ ${nf(v)} ≥ ${nf(min)} ← الشرط =I${rows.length+1}&gt;=${min} صحيح (TRUE)، فالقيمة انقبلت.`,k:"ok"};return draw();}
   if(style==="stop"){
    const b=await dialog(eTitle||"Microsoft Excel",eMsg||"القيمة غير صالحة",["إعادة المحاولة","إلغاء"],{kind:"xl",icon:"⛔"});
    last={t:`⛔ نمط <b>إيقاف</b>: ${nf(v)} أصغر من ${nf(min)} فـExcel <b>منعها نهائياً</b>${b===0?" ورجّعك تعيد المحاولة":""}. ما في زر «نعم» أصلاً.`,k:"bad"};
   }else{
    const b=await dialog(eTitle||"Microsoft Excel",(eMsg||"القيمة غير صالحة")+"\nهل تريد المتابعة؟",["نعم","لا","إلغاء"],{kind:"xl warn",icon:"⚠️"});
    if(b===0){add(true);last={t:`⚠️ نمط <b>تحذير</b>: اخترت «نعم» فـ${nf(v)} <b>فاتت</b> رغم إنها مخالفة (السطر الأحمر). التحذير بيخيّر المستخدم.`,k:"warn"};}
    else last={t:"⚠️ نمط <b>تحذير</b>: اخترت «لا» فرجعت تعدّل القيمة.",k:"warn"};
   }
   draw();
  }
 }
 draw();
}

/* =====================================================================
   2) نافذة النموذج Form + الأعمدة المحسوبة
   ===================================================================== */
function labForm(root){
 let rows=EMP0.map(r=>r.slice()), i=0, mode="view", crit0={}, edit=null, last=null;
 const F=[1,2,3,4,5,6,7,8,9];
 function draw(){
  const r=mode==="crit"?null:(edit||rows[i]);
  const counter=mode==="crit"?"Criteria":(mode==="new"?"سجل جديد":`${i+1} من ${rows.length}`);
  root.innerHTML=`<div class="l2-form"><div class="l2-win-t">ورقة1</div><div class="l2-form-b">
   <div class="l2-form-f">${F.map(k=>`<label><span>${COLS[k]}:</span><input class="l5-in" data-f="${k}" value="${mode==="crit"?esc(crit0[k]||""):esc(r?r[k]:"")}" ${k===C.yrs||k===C.sal||k===C.year?'dir="ltr" inputmode="numeric"':""}></label>`).join("")}</div>
   <div class="l2-form-btns"><div class="l2-cnt">${counter}</div>
    ${mode==="crit"
     ?`<button class="lab-btn" data-a="prev">بحث عن السابق</button><button class="lab-btn go" data-a="next">بحث عن التالي</button><button class="lab-btn" data-a="clear">مسح</button><button class="lab-btn" data-a="form">نموذج</button>`
     :`<button class="lab-btn" data-a="new">جديد</button><button class="lab-btn" data-a="del">حذف</button><button class="lab-btn" data-a="undo" ${edit?"":"disabled"}>استعادة</button><button class="lab-btn" data-a="prev">بحث عن السابق</button><button class="lab-btn" data-a="next">بحث عن التالي</button><button class="lab-btn" data-a="crit">معيار</button>`}
   </div></div></div>
   ${empTable(rows,{cols:[0,1,2,7,8],rowClass:(x,k)=>k===i&&mode!=="crit"?"l5-hit":""})}
   ${last?msg(last.t,last.k):msg("كل سطر بالجدول = <b>سجل</b>، والنموذج بيعرضلك سجل واحد بكل مرة. عدّل أي حقل وشوف زر «استعادة» كيف بيرجّعو، أو جرّب «معيار» للبحث.","")}`;
  $$("[data-f]",root).forEach(inp=>inp.oninput=()=>{
   const k=+inp.dataset.f, v=(k===C.yrs||k===C.sal||k===C.year)&&inp.value!==""&&!isNaN(+inp.value)?+inp.value:inp.value;
   if(mode==="crit"){crit0[k]=inp.value;return;}
   if(!edit){edit=rows[i].slice();}
   edit[k]=v; $("[data-a=undo]",root).disabled=false;
  });
  $$("[data-a]",root).forEach(b=>b.onclick=()=>act(b.dataset.a));
 }
 function commit(){ if(edit){ if(mode==="new"){rows.push(edit);i=rows.length-1;last={t:"✅ انضاف السجل الجديد بآخر قاعدة البيانات.",k:"ok"};} else rows[i]=edit; edit=null; } mode=mode==="new"?"view":mode; }
 const match=r=>Object.keys(crit0).every(k=>!String(crit0[k]).trim()||crit(crit0[k],r[k]));
 async function act(a){
  if(a==="undo"){edit=null; if(mode==="new"){mode="view";} last={t:"↩ «استعادة» رجّعت القيم القديمة لأنك ما سكّرت ولا انتقلت لسجل تاني.",k:"ok"}; return draw();}
  if(a==="new"){commit(); mode="new"; edit=[rows.length+1,"","","","",0,"","",0,""]; last={t:"«جديد» فتحلك سجل فاضي. عبّيه وبعدين اكبس «بحث عن التالي» أو «جديد» ليتسجّل.",k:""}; return draw();}
  if(a==="del"){
   const b=await dialog("Microsoft Excel","سيتم حذف السجل المعروض نهائياً.",["موافق","إلغاء"],{kind:"xl warn",icon:"⚠️"});
   if(b===0){const nm=rows[i][1]+" "+rows[i][2]; rows.splice(i,1); edit=null; i=Math.min(i,rows.length-1); last={t:`🗑️ انحذف سجل ${esc(nm)} (والسجلات يلي تحتو طلعت لفوق).`,k:"bad"};}
   return draw();
  }
  if(a==="crit"){commit(); mode="crit"; last={t:"وضع <b>معيار</b>: اكتب الشرط بالحقول (متل الاسم = محمد، مجال الوظيفة = مشتريات) وبعدين «بحث عن التالي».",k:""}; return draw();}
  if(a==="clear"){crit0={}; return draw();}
  if(a==="form"){mode="view"; last=null; return draw();}
  if(a==="next"||a==="prev"){
   const d=a==="next"?1:-1;
   if(mode==="crit"){
    const any=Object.values(crit0).some(v=>String(v).trim());
    for(let s=1;s<=rows.length;s++){const j=(i+d*s+rows.length*2)%rows.length; if(match(rows[j])){i=j;mode="view";last={t:`🔎 لقيت: <b>${esc(rows[j][1]+" "+rows[j][2])}</b> (السجل ${j+1}). اكبس «معيار» ثم «بحث عن التالي» لتكمّل.`,k:"ok"};return draw();}}
    last={t:any?"ما في ولا سجل بيطابق المعيار.":"اكتب معيار بحقل واحد عالأقل.",k:"warn"}; return draw();
   }
   commit(); i=Math.max(0,Math.min(rows.length-1,i+d)); last=null; return draw();
  }
 }
 draw();
}

function labCalc(root){
 let k=3, today=new Date();
 const ser=d=>Math.floor((d-new Date(1899,11,31))/864e5)+ (d>new Date(1900,1,28)?1:0); // رقم التاريخ بـ Excel
 function draw(){
  const r=EMP0[k], p=r[C.dob].split("/").map(Number), dob=new Date(p[2],p[1]-1,p[0]);
  const sd=ser(dob), st=ser(today), days=st-sd, yrs=days/365.25;
  root.innerHTML=`<div class="lab-row"><span class="l5-lbl">اختار موظف (سطر):</span><select class="l5-in" data-k>${EMP0.map((e,j)=>`<option value="${j}" ${j===k?"selected":""}>${j+2}: ${esc(e[1]+" "+e[2])}</option>`).join("")}</select></div>
  <div class="l5-grid">
   <div><div class="l5-step">① الاسم الكامل (الوصل)</div>
    ${sql(`=CONCATENATE(B${k+2};" ";C${k+2})`)}
    <div class="l2-ev"><span>B${k+2} = «${esc(r[1])}»</span><span>" " = فراغ</span><span>C${k+2} = «${esc(r[2])}»</span></div>
    <div class="l2-res">= «${esc(r[1]+" "+r[2])}»</div>
    <p class="lab-hint">ونفس الشي بـ <span class="mono" dir="ltr">=B${k+2}&amp;" "&amp;C${k+2}</span>. جرّب بلا الفراغ: «${esc(r[1]+r[2])}» — لازقين ببعض!</p></div>
   <div><div class="l5-step">② العمر بالسنوات</div>
    ${sql(`=INT((TODAY()-E${k+2})/365.25)`)}
    <ol class="l2-steps"><li><b>TODAY()</b> = ${today.toLocaleDateString("en-GB")} ← بـExcel رقمو <b>${nf(st)}</b> (عدد الأيام من 1/1/1900)</li>
     <li><b>E${k+2}</b> = ${esc(r[C.dob])} ← رقمو <b>${nf(sd)}</b></li>
     <li>الطرح = <b>${nf(days)}</b> يوم</li>
     <li>÷ 365.25 = <b>${yrs.toFixed(2)}</b></li>
     <li><b>INT</b> بتشيل الكسور ← <b>${Math.floor(yrs)}</b> سنة</li></ol></div>
  </div>`;
  $("[data-k]",root).onchange=e=>{k=+e.target.value;draw();};
 }
 draw();
}

/* =====================================================================
   3) التصفية التلقائية + المخصصة + الرموز الشاملة
   ===================================================================== */
function labFilter(root){
 let dept="الكل", nameP="", op1=">", v1="", join="and", op2="<", v2="";
 const OPS=[[">","أكبر من"],["<","أصغر من"],[">=","أكبر من أو يساوي"],["<=","أصغر من أو يساوي"],["=","يساوي"]];
 const T=(op,v,x)=>v===""||isNaN(+v)?null:{">":x>+v,"<":x<+v,">=":x>=+v,"<=":x<=+v,"=":x===+v}[op];
 function draw(){
  const ok=r=>{
   if(dept!=="الكل"&&r[C.dept]!==dept) return false;
   if(nameP.trim()&&!wild(nameP).test(r[C.name])) return false;
   const a=T(op1,v1,r[C.sal]), b=T(op2,v2,r[C.sal]);
   if(a===null&&b===null) return true;
   if(a===null) return b; if(b===null) return a;
   return join==="and"?a&&b:a||b;
  };
  const shown=EMP0.filter(ok);
  const sel=(v,d)=>OPS.map(o=>`<option value="${o[0]}" ${o[0]===v?"selected":""}>${o[1]}</option>`).join("");
  root.innerHTML=`<div class="l5-grid">
   <div><div class="l5-step">▼ مجال الوظيفة</div><div class="lab-row">${["الكل","إنتاج","تسويق","مشتريات"].map(d=>`<button class="lab-btn ${d===dept?"on":""}" data-d="${d}">${d==="الكل"?"(الكل)":d}</button>`).join("")}</div></div>
   <div><div class="l5-step">▼ الاسم: يساوي</div><div class="lab-row"><input class="l5-in" data-n value="${esc(nameP)}" placeholder="مثلاً: سا*" style="width:130px">${["سا*","?مر","آ*","م*"].map(p=>`<button class="lab-btn" data-p="${p}">${p}</button>`).join("")}</div></div>
  </div>
  <div class="l5-step">▼ الراتب عند التعيين: تصفية مخصصة (معيارين لعمود واحد)</div>
  <div class="lab-row"><select class="l5-in" data-o1>${sel(op1)}</select><input class="l5-in" dir="ltr" data-v1 value="${esc(v1)}" inputmode="numeric" style="width:100px">
   <button class="lab-btn ${join==="and"?"on":""}" data-j="and">و AND</button><button class="lab-btn ${join==="or"?"on":""}" data-j="or">أو OR</button>
   <select class="l5-in" data-o2>${sel(op2)}</select><input class="l5-in" dir="ltr" data-v2 value="${esc(v2)}" inputmode="numeric" style="width:100px">
   <button class="lab-btn" data-book>مثال الكتاب: &gt;30000 و &lt;35000</button><button class="lab-btn" data-clr>↺ إظهار الكل</button></div>
  ${nameP.trim()?`<div class="l2-wild">${EMP0.map(r=>`<span class="${wild(nameP).test(r[C.name])?"y":"n"}">${esc(r[C.name])}</span>`).join("")}<em>${esc(nameP)}: <b>*</b> = أي عدد أحرف، <b>?</b> = حرف واحد بالضبط</em></div>`:""}
  ${msg(`تم العثور على <b>${shown.length}</b> من <b>${EMP0.length}</b> سجلات. الباقي <b>مخفي</b> مو محذوف: «(الكل)» بيرجّعهن.`,shown.length?"ok":"warn")}
  ${empTable(shown,{cols:[0,1,2,7,8],rowNum:r=>r[0]+1})}`;
  $$("[data-d]",root).forEach(b=>b.onclick=()=>{dept=b.dataset.d;draw();});
  const n=$("[data-n]",root); n.onchange=()=>{nameP=n.value;draw();}; n.onkeydown=e=>{if(e.key==="Enter"){nameP=n.value;draw();}};
  $$("[data-p]",root).forEach(b=>b.onclick=()=>{nameP=b.dataset.p;draw();});
  $("[data-o1]",root).onchange=e=>{op1=e.target.value;draw();}; $("[data-o2]",root).onchange=e=>{op2=e.target.value;draw();};
  $("[data-v1]",root).onchange=e=>{v1=e.target.value;draw();}; $("[data-v2]",root).onchange=e=>{v2=e.target.value;draw();};
  $$("[data-j]",root).forEach(b=>b.onclick=()=>{join=b.dataset.j;draw();});
  $("[data-book]",root).onclick=()=>{op1=">";v1="30000";join="and";op2="<";v2="35000";draw();};
  $("[data-clr]",root).onclick=()=>{dept="الكل";nameP="";v1="";v2="";draw();};
 }
 draw();
}

/* =====================================================================
   4) التصفية المتقدمة: نطاق المعايير (AND بنفس السطر / OR بسطر تاني)
   ===================================================================== */
function labAdv(root){
 const CC=[[C.name,"الاسم"],[C.sur,"الكنية"],[C.yrs,"سنوات الدراسة"],[C.sal,"الراتب عند التعيين"],[C.sal,"الراتب عند التعيين"]];
 let g=[["محمد","","","",""],["سمية","","","",""],["","","","",""]], formula=false;
 const P={
  "محمد أو سمية":[["محمد","","","",""],["سمية","","","",""]],
  "الاسم محمد أو الكنية علواني":[["محمد","","","",""],["","علواني","","",""]],
  "محمد و دراستو أكتر من 10":[["محمد","",">10","",""]],
  "(محمد أو سامر) و دراسة أكتر من 10":[["محمد","",">10","",""],["سامر","",">10","",""]],
  "راتب بين 37000 و40000، أو 27000 وأقل":[["","","",">37000","<40000"],["","","","<=27000",""]]
 };
 function draw(){
  const avg=EMP0.reduce((s,r)=>s+r[C.sal],0)/EMP0.length;
  const used=g.map(row=>row.some(c=>String(c).trim()));
  const hit=r=>{
   if(formula) return r[C.sal]>avg?[0]:[];
   const out=[]; g.forEach((row,k)=>{ if(used[k]&&row.every((c,j)=>crit(c,r[CC[j][0]]))) out.push(k);}); return out;
  };
  const res=EMP0.map(r=>[r,hit(r)]).filter(x=>x[1].length);
  const desc=formula?`الراتب &gt; المتوسط (${nf(Math.round(avg))})`:g.map((row,k)=>used[k]?"("+row.map((c,j)=>String(c).trim()?`${CC[j][1]} <bdi dir="ltr">${/^[<>=]/.test(c.trim())?esc(c):"= "+esc(c)}</bdi>`:"").filter(Boolean).join(" <b>و</b> ")+")":"").filter(Boolean).join(" <b>أو</b> ");
  root.innerHTML=`<div class="lab-row"><span class="l5-lbl">أمثلة الكتاب:</span>${Object.keys(P).map(k=>`<button class="lab-btn" data-p="${esc(k)}">${esc(k)}</button>`).join("")}<button class="lab-btn ${formula?"on":""}" data-f>معيار بصيغة: أكبر من المتوسط</button></div>
  <div class="l2-crit-wrap"><div class="xl-wrap"><table class="xl l2-crit"><caption>نطاق المعايير (بورقة العمل، بعيد عن الجدول)</caption>
   ${formula?`<tr><th>الرواتب الأكبر من المتوسط</th></tr><tr><td dir="ltr" class="mono">=I2&gt;AVERAGE($I$2:$I$11)</td></tr>`
   :`<tr><th></th>${CC.map(c=>`<th>${c[1]}</th>`).join("")}</tr>${g.map((row,k)=>`<tr class="${used[k]?"l2-r"+k:""}"><th class="l2-rn">${used[k]?`<span class="l2-dot d${k}"></span>`:""}${k+2}</th>${row.map((c,j)=>`<td><input class="l2-ci" data-c="${k},${j}" value="${esc(c)}" ${j>=2?'dir="ltr"':""}></td>`).join("")}</tr>`).join("")}`}
  </table></div>
  <div class="l2-rule"><div><b>نفس السطر</b> = و AND</div><div><b>سطر تاني</b> = أو OR</div></div></div>
  <p class="l5-ar">💬 يعني: ${desc||"(ما في معايير ← كل السجلات)"}</p>
  ${formula?msg("بالمعيار بصيغة: <b>العنوان</b> لازم يكون فاضي أو اسم <b>مو</b> اسم عمود، و<b>I2</b> نسبي (أول سجل)، و<b>$I$2:$I$11</b> مطلق (خارج السجل). الصيغة بترجع TRUE أو FALSE لكل سجل.",""):""}
  <div class="l5-step">النتيجة (نسخ إلى موقع آخر): ${res.length} سجل</div>
  ${empTable(res.map(x=>x[0]),{cols:[1,2,5,8],rowNum:r=>r[0]+1,rowClass:r=>{const h=hit(r);return "l2-r"+h[0];}})}
  <p class="lab-hint">🎯 تحدّي: طلّعلي يلي دراستهم 16 سنة أو أكتر <b>و</b> راتبهم أقل من 30000، <b>أو</b> كنيتهم علواني. (لميح: بتحتاج سطرين.) العمود الأخير مكرر قصداً متل الكتاب: لحتى تكتب شرطين عالراتب بنفس السطر.</p>`;
  $$("[data-c]",root).forEach(inp=>inp.onchange=()=>{const [k,j]=inp.dataset.c.split(",").map(Number); g[k][j]=inp.value; draw();});
  $$("[data-c]",root).forEach(inp=>inp.onkeydown=e=>{if(e.key==="Enter") inp.onchange();});
  $$("[data-p]",root).forEach(b=>b.onclick=()=>{const p=P[b.dataset.p]; g=[0,1,2].map(k=>(p[k]||["","","","",""]).slice()); formula=false; draw();});
  $("[data-f]",root).onclick=()=>{formula=!formula;draw();};
 }
 draw();
}

/* =====================================================================
   5) الفرز بمستويات
   ===================================================================== */
function labSort(root){
 const SC=[C.id,C.name,C.sur,C.sex,C.yrs,C.job,C.dept,C.sal,C.year];
 let lv=[[C.dept,1],[C.job,1],[C.sex,1],[C.id,1]], n=4;
 function draw(){
  const L=lv.slice(0,n);
  const rows=EMP0.slice().sort((a,b)=>{for(const [c,d] of L){const x=a[c],y=b[c];const r=typeof x==="number"?x-y:AR(x,y);if(r) return r*d;}return 0;});
  // تلوين: مجموعات المستوى الأول
  const first=L[0]?L[0][0]:null; const keys=[...new Set(rows.map(r=>r[first]))];
  root.innerHTML=`<div class="l2-sortbox">${L.map((l,k)=>`<div class="lab-row"><span class="l5-lbl" style="min-width:70px">${k===0?"فرز حسب":"ثم حسب"}</span>
    <select class="l5-in" data-c="${k}">${SC.map(c=>`<option value="${c}" ${c===l[0]?"selected":""}>${COLS[c]}</option>`).join("")}</select>
    <button class="lab-btn ${l[1]===1?"on":""}" data-d="${k},1">تصاعدي ↑</button><button class="lab-btn ${l[1]===-1?"on":""}" data-d="${k},-1">تنازلي ↓</button></div>`).join("")}
   <div class="lab-row"><button class="lab-btn" data-add ${n>=4?"disabled":""}>+ إضافة مستوى</button><button class="lab-btn" data-rm ${n<=1?"disabled":""}>− حذف مستوى</button><button class="lab-btn" data-book>مثال الكتاب (المجال ← الوظيفة ← الجنس ← التسلسل)</button></div></div>
  ${msg(`Excel بيرتّب حسب <b>${COLS[L[0][0]]}</b> أول. ${n>1?`وبس يتساوى سجلين فيه، بيحتكم لـ<b>${COLS[L[1][0]]}</b>${n>2?`، وبعدين <b>${COLS[L[2][0]]}</b>`:""}${n>3?`، وبعدين <b>${COLS[L[3][0]]}</b>`:""}.`:"جرّب «إضافة مستوى» لتشوف شو بيصير بس يتساوى سجلين."}`,"")}
  ${empTable(rows,{cols:[0,1,2,3,6,7,8],rowClass:r=>"g"+(keys.indexOf(r[first])%4+1)})}
  <p class="lab-hint">🎯 تحدّي: رتّب حسب «الراتب عند التعيين» تنازلي. لاحظ آمنة ورعد (28,700 تنينهن): مين بيطلع أول؟ وشو لازم تضيف لتقلبهن؟</p>`;
  $$("[data-c]",root).forEach(s=>s.onchange=()=>{lv[+s.dataset.c][0]=+s.value;draw();});
  $$("[data-d]",root).forEach(b=>b.onclick=()=>{const [k,d]=b.dataset.d.split(",").map(Number);lv[k][1]=d;draw();});
  $("[data-add]",root).onclick=()=>{n=Math.min(4,n+1);draw();};
  $("[data-rm]",root).onclick=()=>{n=Math.max(1,n-1);draw();};
  $("[data-book]",root).onclick=()=>{lv=[[C.dept,1],[C.job,1],[C.sex,1],[C.id,1]];n=4;draw();};
 }
 n=1; lv=[[C.dept,1],[C.job,1],[C.sex,1],[C.id,1]];
 draw();
}

/* =====================================================================
   6) الإجمالي الفرعي SUBTOTAL
   ===================================================================== */
function labSubtotal(root){
 const FN=[[9,"مجموع","SUM"],[1,"متوسط","AVERAGE"],[2,"عدد الأرقام","COUNT"],[3,"عدد","COUNTA"],[4,"الحد الأقصى","MAX"],[5,"الحد الأدنى","MIN"]];
 const calc={1:a=>a.reduce((x,y)=>x+y,0)/a.length,2:a=>a.length,3:a=>a.length,4:a=>Math.max(...a),5:a=>Math.min(...a),9:a=>a.reduce((x,y)=>x+y,0)};
 let by=C.dept, fn=9, field=C.sal, sorted=true, level=3, hide=new Set(), plus100=false, on=true;
 function draw(){
  let rows=EMP0.slice(); if(sorted) rows.sort((a,b)=>AR(a[by],b[by])||a[0]-b[0]);
  const cols=[0,1,2,by,field].filter((c,i,a)=>a.indexOf(c)===i);
  const code=fn+(plus100?100:0);
  const out=[]; let rn=2, start=2, grp=[]; const all=[];
  const val=list=>{const L=list.filter(x=>!(plus100&&hide.has(x[0]))).map(x=>x[field]); return L.length?calc[fn](L):0;};
  rows.forEach((r,k)=>{
   grp.push(r); all.push(r); out.push({t:"r",r,rn:rn++});
   const nx=rows[k+1];
   if(on&&(!nx||nx[by]!==r[by])){ out.push({t:"s",name:r[by],v:val(grp),f:`=SUBTOTAL(${code};${LET[field]}${start}:${LET[field]}${rn-1})`,rn:rn++}); start=rn; grp=[]; }
  });
  if(on) out.push({t:"g",v:val(all),f:`=SUBTOTAL(${code};${LET[field]}2:${LET[field]}${rn-1})`,rn:rn++});
  const nGroups=out.filter(o=>o.t==="s").length;
  const fnm=FN.find(f=>f[0]===fn);
  const fmt=v=>nf(Math.round(v*100)/100);
  const vis=o=>o.t==="g"||(o.t==="s"&&level>=2)||(o.t==="r"&&level>=3);
  root.innerHTML=`<div class="l2-win"><div class="l2-win-t">الإجمالي الفرعي</div><div class="l2-win-b">
   <div class="lab-row"><span class="l5-lbl">عند كل تغيير في:</span><select class="l5-in" data-by>${[C.dept,C.job,C.sex].map(c=>`<option value="${c}" ${c===by?"selected":""}>${COLS[c]}</option>`).join("")}</select>
    <span class="l5-lbl">استخدام دالة:</span><select class="l5-in" data-fn>${FN.map(f=>`<option value="${f[0]}" ${f[0]===fn?"selected":""}>${f[1]}</option>`).join("")}</select>
    <span class="l5-lbl">إضافة إجمالي فرعي إلى:</span><select class="l5-in" data-fd>${[C.sal,C.yrs].map(c=>`<option value="${c}" ${c===field?"selected":""}>${COLS[c]}</option>`).join("")}</select></div>
   <div class="lab-row"><label class="l5-chk"><input type="checkbox" ${sorted?"checked":""} data-sorted> فرزت أول حسب «${COLS[by]}»</label>
    <button class="lab-btn ${on?"go":""}" data-on>${on?"إزالة الكل":"موافق (أضف المجاميع)"}</button></div></div></div>
  ${on?`<div class="lab-row"><span class="l5-lbl">المستويات:</span>${[1,2,3].map(l=>`<button class="lab-btn ${level===l?"on":""}" data-l="${l}">${l}</button>`).join("")}<span class="lab-hint" style="margin:0">١ = الإجمالي الكلي بس · ٢ = + المجاميع الفرعية · ٣ = كل التفاصيل (متل إشارات − و + بـExcel)</span></div>`:""}
  ${!sorted&&on?msg(`⚠️ ما فرزت! Excel بيعمل إجمالي <b>عند كل تغيير</b> بالعمود، فطلعلك <b>${nGroups}</b> مجموعة مقطّعة بدل 3. هيك لازم نفرز أول (الخطوة 1 بالكتاب).`,"bad"):""}
  <div class="xl-wrap"><table class="xl l5t l2t"><tr class="xl-cols"><th></th>${cols.map(c=>`<th>${COLS[c]}</th>`).join("")}<th class="l2-hcol">خبّي</th></tr>
   ${out.filter(vis).map(o=>o.t==="r"
    ?`<tr class="${hide.has(o.r[0])?"l2-hid":""}"><th class="l2-rn">${o.rn}</th>${cols.map(c=>`<td class="${c===field?"l2-num":""}">${c===C.sal?nf(o.r[c]):esc(o.r[c])}</td>`).join("")}<td><input type="checkbox" data-h="${o.r[0]}" ${hide.has(o.r[0])?"checked":""}></td></tr>`
    :`<tr class="${o.t==="g"?"l2-gt":"l2-st"}"><th class="l2-rn">${o.rn}</th><td colspan="${cols.length-1}"><b>${o.t==="g"?"الإجمالي الكلي":"إجمالي "+esc(o.name)}</b> <span class="mono l2-f" dir="ltr">${o.f}</span></td><td class="l2-num"><b>${fmt(o.v)}</b></td><td></td></tr>`).join("")}
  </table></div>
  ${on?`<div class="lab-row"><label class="l5-chk"><input type="checkbox" ${plus100?"checked":""} data-p100> بدّل رقم الدالة ${fn} ← ${fn+100} (تجاهل المخفي)</label></div>
  ${msg(hide.size?(plus100?`✅ بالرقم <b>${code}</b> السطور المخفية <b>ما انحسبت</b>، فتغيّرت المجاميع.`:`السطور المخفية لسا <b>محسوبة</b> لأنو الرقم <b>${code}</b> (من 1 لـ 11) بيشمل المخفي. فعّل «${fn+100}» لتتجاهلها.`):`رقم الدالة <b>${code}</b> = ${fnm[2]}. جرّب «خبّي» على أي موظف وشوف الفرق بين ${fn} و${fn+100}.`,hide.size&&plus100?"ok":"")}`:""}`;
  $("[data-by]",root).onchange=e=>{by=+e.target.value;draw();};
  $("[data-fn]",root).onchange=e=>{fn=+e.target.value;draw();};
  $("[data-fd]",root).onchange=e=>{field=+e.target.value;draw();};
  $("[data-sorted]",root).onchange=e=>{sorted=e.target.checked;draw();};
  $("[data-on]",root).onclick=()=>{on=!on;level=3;draw();};
  $$("[data-l]",root).forEach(b=>b.onclick=()=>{level=+b.dataset.l;draw();});
  $$("[data-h]",root).forEach(b=>b.onchange=()=>{const id=+b.dataset.h; b.checked?hide.add(id):hide.delete(id); draw();});
  const p=$("[data-p100]",root); if(p) p.onchange=()=>{plus100=p.checked;draw();};
 }
 draw();
}

/* =====================================================================
   7) الجدول المحوري PivotTable (بيانات الشكل 33-3، المجاميع متل الشكلين 36-3 و37-3)
   ===================================================================== */
const SALES=[ // [تصنيف العميل، المبيعات، المنطقة، الصناعة]
 ["منتظم",3787,"غربية","حكومية"],["منتظم",1734,"جنوبية","تجارية"],["مفضل",2126,"غربية","حكومية"],["مفضل",2459,"غربية","تجارية"],
 ["مفضل",1587,"شمالية","حكومية"],["منتظم",1000,"غربية","أكاديمية"],["مفضل",1838,"جنوبية","حكومية"],["منتظم",1847,"غربية","حكومية"],
 ["منتظم",1714,"شرقية","أكاديمية"],["مفضل",1718,"جنوبية","أكاديمية"],["مفضل",4388,"غربية","حكومية"],["مفضل",3155,"شمالية","تجارية"],
 ["مفضل",3834,"غربية","حكومية"],["مفضل",2291,"شمالية","تجارية"],["مفضل",4140,"جنوبية","تجارية"],["مفضل",2194,"جنوبية","أكاديمية"],
 ["مفضل",2938,"جنوبية","حكومية"],["منتظم",3313,"شرقية","تجارية"],["مفضل",3327,"شرقية","أكاديمية"],["منتظم",1449,"شرقية","حكومية"]
];
function labPivot(root){
 const FL={cls:[0,"تصنيف العميل"],reg:[2,"المنطقة"],ind:[3,"الصناعة"]};
 const AG={sum:["مجموع",a=>a.reduce((x,y)=>x+y,0)],avg:["متوسط",a=>a.reduce((x,y)=>x+y,0)/a.length],cnt:["عدد",a=>a.length],max:["الحد الأقصى",a=>Math.max(...a)],min:["الحد الأدنى",a=>Math.min(...a)]};
 let st={filter:"reg",fv:"(الكل)",rows:"cls",cols:"ind",ag:"sum",pct:false}, det=null;
 function draw(){
  const fi=st.filter?FL[st.filter][0]:null;
  const data=SALES.filter(r=>!st.filter||st.fv==="(الكل)"||r[fi]===st.fv);
  const ri=FL[st.rows][0], ci=st.cols?FL[st.cols][0]:null;
  const rk=[...new Set(SALES.map(r=>r[ri]))].sort(AR), ck=ci===null?[]:[...new Set(SALES.map(r=>r[ci]))].sort(AR);
  const pick=(rv,cv)=>data.filter(r=>(rv===null||r[ri]===rv)&&(cv===null||r[ci]===cv));
  const grand=AG.sum[1](data.map(r=>r[1]));
  const cell=(rv,cv)=>{const L=pick(rv,cv).map(r=>r[1]); if(!L.length) return ""; let v=AG[st.ag][1](L); if(st.pct&&st.ag==="sum") return (v/grand*100).toFixed(2)+"%"; return nf(Math.round(v*100)/100);};
  const fvals=st.filter?["(الكل)",...new Set(SALES.map(r=>r[fi]))]:[];
  const area=(k,lbl,allowNone)=>`<label class="l2-area"><span>${lbl}</span><select class="l5-in" data-a="${k}">${allowNone?'<option value="">—</option>':""}${Object.keys(FL).map(f=>`<option value="${f}" ${st[k]===f?"selected":""}>${FL[f][1]}</option>`).join("")}</select></label>`;
  root.innerHTML=`<div class="l2-pv-areas">${area("filter","🔽 عوامل التصفية",true)}${area("cols","⬌ الأعمدة",true)}${area("rows","⬍ الصفوف",false)}
   <label class="l2-area"><span>Σ القيم (المبيعات)</span><select class="l5-in" data-ag>${Object.keys(AG).map(a=>`<option value="${a}" ${a===st.ag?"selected":""}>${AG[a][0]} من المبيعات</option>`).join("")}</select></label></div>
  <div class="lab-row"><span class="l5-lbl">أمثلة الكتاب:</span><button class="lab-btn" data-p="36">الشكل 36-3</button><button class="lab-btn" data-p="37">الشكل 37-3 (بدّلنا المنطقة والصناعة)</button>
   <label class="l5-chk"><input type="checkbox" data-pct ${st.pct?"checked":""} ${st.ag==="sum"?"":"disabled"}> إظهار القيم كـ % من الإجمالي الكلي</label></div>
  ${st.filter?`<div class="lab-row"><b>${FL[st.filter][1]}</b><select class="l5-in" data-fv>${fvals.map(v=>`<option ${v===st.fv?"selected":""}>${v}</option>`).join("")}</select></div>`:""}
  <div class="xl-wrap"><table class="xl l2-pv"><tr><th>${AG[st.ag][0]} من المبيعات</th>${ci!==null?`<th colspan="${ck.length+1}">تسميات الأعمدة: ${FL[st.cols][1]}</th>`:"<th></th>"}</tr>
   <tr><th>تسميات الصفوف ▾</th>${ck.map(c=>`<th>${c}</th>`).join("")}<th>الإجمالي الكلي</th></tr>
   ${rk.map(r=>`<tr><th>${r}</th>${ck.map(c=>`<td data-r="${r}" data-c="${c}">${cell(r,c)}</td>`).join("")}<td class="l2-tot" data-r="${r}" data-c="">${cell(r,null)}</td></tr>`).join("")}
   <tr class="l2-gt"><th>الإجمالي الكلي</th>${ck.map(c=>`<td data-r="" data-c="${c}">${cell(null,c)}</td>`).join("")}<td data-r="" data-c=""><b>${cell(null,null)}</b></td></tr></table></div>
  <p class="lab-hint">👆 اكبس على أي رقم (متل النقر المزدوج بـExcel) ليطلعلك السجلات يلي ورا.</p>
  ${det?`<div class="l5-step">تفاصيل: ${esc(det.t)} (${det.rows.length} سجل)</div><div class="xl-wrap"><table class="xl l5t"><tr class="xl-cols"><th>تصنيف العميل</th><th>المبيعات</th><th>المنطقة</th><th>الصناعة</th></tr>${det.rows.map(r=>`<tr><td>${r[0]}</td><td class="l2-num">${nf(r[1])}</td><td>${r[2]}</td><td>${r[3]}</td></tr>`).join("")}</table></div>`:""}
  <details class="l2-src"><summary>بيانات المصدر (20 عملية بيع، الشكل 33-3)</summary><div class="xl-wrap"><table class="xl l5t"><tr class="xl-cols"><th>#</th><th>تصنيف العميل</th><th>المبيعات</th><th>المنطقة</th><th>الصناعة</th></tr>${SALES.map((r,k)=>`<tr><th class="l2-rn">${k+1}</th><td>${r[0]}</td><td class="l2-num">${nf(r[1])}</td><td>${r[2]}</td><td>${r[3]}</td></tr>`).join("")}</table></div></details>
  <p class="lab-hint">🎯 تحدّي: قديش مبيعات العملاء المفضّلين بالمنطقة الشمالية؟ وأي صناعة جابت أكبر نسبة من الإجمالي؟</p>`;
  $$("[data-a]",root).forEach(s=>s.onchange=()=>{
   const k=s.dataset.a, v=s.value||null;
   // الحقل ما بينحط بمنطقتين: إذا انحط بمنطقة تانية منشيلو منها
   ["filter","rows","cols"].forEach(o=>{if(o!==k&&st[o]===v){ if(o==="rows") st.rows=st[k]||Object.keys(FL).find(f=>f!==v&&f!==st.cols&&f!==st.filter); else st[o]=null; }});
   st[k]=v; if(k==="filter") st.fv="(الكل)"; det=null; draw();});
  $("[data-ag]",root).onchange=e=>{st.ag=e.target.value; if(st.ag!=="sum") st.pct=false; det=null; draw();};
  const fv=$("[data-fv]",root); if(fv) fv.onchange=()=>{st.fv=fv.value;det=null;draw();};
  $("[data-pct]",root).onchange=e=>{st.pct=e.target.checked;draw();};
  $$("[data-p]",root).forEach(b=>b.onclick=()=>{st=b.dataset.p==="36"?{filter:"reg",fv:"(الكل)",rows:"cls",cols:"ind",ag:"sum",pct:false}:{filter:"ind",fv:"(الكل)",rows:"cls",cols:"reg",ag:"sum",pct:false};det=null;draw();});
  $$("td[data-r]",root).forEach(td=>td.onclick=()=>{
   const rv=td.dataset.r||null, cv=td.dataset.c||null;
   det={t:[rv,cv].filter(Boolean).join(" × ")||"الإجمالي الكلي",rows:pick(rv,cv)}; draw();});
 }
 draw();
}

/* =====================================================================
   8) مخطط الانتشار وخط الاتجاه (الشكل 40-3)
   ===================================================================== */
function labTrend(root){
 const X=[2011,2012,2013,2014,2015,2016,2017,2018,2019,2020], Y=[30000,60000,120000,160000,170000,180000,190000,199000,207000,212000];
 function polyfit(xs,ys,d){ // مربعات صغرى
  const n=d+1, A=[...Array(n)].map(()=>Array(n+1).fill(0));
  xs.forEach((x,i)=>{for(let r=0;r<n;r++){for(let c=0;c<n;c++)A[r][c]+=x**(r+c);A[r][n]+=ys[i]*x**r;}});
  for(let i=0;i<n;i++){let p=i;for(let k=i+1;k<n;k++)if(Math.abs(A[k][i])>Math.abs(A[p][i]))p=k;[A[i],A[p]]=[A[p],A[i]];
   for(let k=0;k<n;k++)if(k!==i){const f=A[k][i]/A[i][i];for(let j=i;j<=n;j++)A[k][j]-=f*A[i][j];}}
  return A.map((r,i)=>r[n]/r[i]);
 }
 const T=X.map(x=>x-2010);
 const fit={1:polyfit(T,Y,1),3:polyfit(T,Y,3)};
 const f=(d,t)=>fit[d].reduce((s,c,i)=>s+c*t**i,0);
 const r2=d=>{const m=Y.reduce((a,b)=>a+b)/Y.length;return 1-Y.reduce((s,y,i)=>s+(y-f(d,T[i]))**2,0)/Y.reduce((s,y)=>s+(y-m)**2,0);};
 let deg=0, fwd=0;
 function draw(){
  const W=560,H=300,pl=62,pr=14,pt=14,pb=34, xmax=2020+fwd+0.5, xmin=2010;
  const yv=deg?[...Y,...[...Array(fwd)].map((_,k)=>f(deg,11+k))]:Y; const ymax=Math.max(250000,Math.ceil(Math.max(...yv)/50000)*50000);
  const sx=x=>pl+(x-xmin)/(xmax-xmin)*(W-pl-pr), sy=y=>H-pb-(y/ymax)*(H-pt-pb);
  let grid=""; for(let y=0;y<=ymax;y+=50000) grid+=`<line x1="${pl}" x2="${W-pr}" y1="${sy(y)}" y2="${sy(y)}" class="g"/><text x="${pl-6}" y="${sy(y)+4}" text-anchor="end">${nf(y)}</text>`;
  for(let x=2010;x<=Math.floor(xmax);x+=2) grid+=`<text x="${sx(x)}" y="${H-pb+18}" text-anchor="middle">${x}</text>`;
  let line=""; if(deg){const pts=[];for(let t=0.5;t<=10+fwd;t+=0.1)pts.push(`${sx(2010+t).toFixed(1)},${sy(f(deg,t)).toFixed(1)}`);line=`<polyline points="${pts.join(" ")}" class="tl"/>`;}
  const fc=deg&&fwd?[...Array(fwd)].map((_,k)=>`<circle cx="${sx(2021+k)}" cy="${sy(f(deg,11+k))}" r="5" class="fc"/>`).join(""):"";
  const eq=deg===1?`y = ${nf(fit[1][1].toFixed(2))}x + ${nf(fit[1][0].toFixed(0))}`:deg===3?`y = ${fit[3][3].toFixed(2)}x³ ${fit[3][2]<0?"−":"+"} ${nf(Math.abs(fit[3][2]).toFixed(2))}x² + ${nf(fit[3][1].toFixed(2))}x ${fit[3][0]<0?"−":"+"} ${nf(Math.abs(fit[3][0]).toFixed(0))}`:"";
  root.innerHTML=`<div class="lab-row"><span class="l5-lbl">نوع خط الاتجاه:</span><button class="lab-btn ${deg===0?"on":""}" data-d="0">بلا خط (انتشار بس)</button><button class="lab-btn ${deg===1?"on":""}" data-d="1">خطي</button><button class="lab-btn ${deg===3?"on":""}" data-d="3">كثير حدود (درجة 3)</button></div>
  <div class="lab-row"><span class="l5-lbl">التنبؤ للأمام:</span><input type="range" min="0" max="5" value="${fwd}" data-f ${deg?"":"disabled"}><b data-fv>${fwd}</b> <span class="l5-lbl">سنين</span></div>
  <div class="l2-chart"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="مخطط انتشار مبيعات الشركة">${grid}<line x1="${pl}" x2="${pl}" y1="${pt}" y2="${H-pb}" class="ax"/><line x1="${pl}" x2="${W-pr}" y1="${H-pb}" y2="${H-pb}" class="ax"/>${line}${X.map((x,i)=>`<circle cx="${sx(x)}" cy="${sy(Y[i])}" r="5" class="pt"/>`).join("")}${fc}</svg>
  ${deg?`<div class="l2-eq" dir="ltr">${eq}<br><b>R² = ${r2(deg).toFixed(4)}</b></div>`:""}</div>
  ${deg?`<div class="l2-r2"><div class="l2-r2-bar"><span style="width:${(r2(deg)*100).toFixed(1)}%"></span></div><div>R² = <b>${r2(deg).toFixed(4)}</b> ← الزمن بيفسّر <b>${(r2(deg)*100).toFixed(2)}%</b> من تغيّرات المبيعات. ${deg===1?"منيح، بس جرّب كثير الحدود…":"أقرب للواحد ← هاد الأنسب، وهو يلي اختارو الكتاب."}</div></div>`:msg("هاد <b>مخطط الانتشار</b>: كل نقطة = سنة (س) ومبيعاتها (ص). شايف كيف النقاط طالعة بس عم تتباطأ؟ أضف خط اتجاه.","")}
  ${deg&&fwd?`<div class="xl-wrap"><table class="xl l5t"><tr class="xl-cols"><th>السنة</th>${[...Array(fwd)].map((_,k)=>`<th>${2021+k}</th>`).join("")}</tr><tr><th>التوقع</th>${[...Array(fwd)].map((_,k)=>`<td class="l2-num">${nf(Math.round(f(deg,11+k)))}</td>`).join("")}</tr></table></div>`:""}
  <p class="lab-hint">🎯 تحدّي: قارن توقّع 2025 بالخطي وبكثير الحدود. أي واحد بتصدّقو أكتر؟ وليش؟ (لميح: R²)</p>`;
  $$("[data-d]",root).forEach(b=>b.onclick=()=>{deg=+b.dataset.d;if(!deg)fwd=0;draw();});
  const s=$("[data-f]",root); s.onchange=()=>{fwd=+s.value;draw();}; s.oninput=()=>{$("[data-fv]",root).textContent=s.value;};
 }
 draw();
}

/* =====================================================================
   9) Solver: المزيج الإنتاجي (الشكل 46-3)
   ===================================================================== */
function labSolver(root){
 const P=["سمنة نوع أول","سمنة نوع ثاني","زيت"], PR=[10,8,9];
 const RAW=[["أولين أصلي",[0.25,0.35,0.12],250],["أولين عادي",[0.5,0.4,0.13],300],["ذرة",[0.12,0.12,0.25],300],["صويا",[0.18,0.13,0.5],450]];
 const OPT={"0.95":[178.048468,279.378575,763.26412],"1":[92.2181818,385.6,766.5454545]};
 let x=[1,1,1], ex="0.95", solved=false;
 function draw(){
  root.innerHTML=`<div class="lab-row"><span class="l5-lbl">أس تخفيض الربح (G15):</span><button class="lab-btn ${ex==="0.95"?"on":""}" data-e="0.95">0.95 (الكتاب)</button><button class="lab-btn ${ex==="1"?"on":""}" data-e="1">1 (ماذا-لو؟ نموذج خطي)</button></div>
  <div class="l2-solver">
   <div><div class="l5-step">① الخلايا المتغيرة B10:D10 (كم طن؟)</div>
    ${P.map((p,i)=>`<div class="l2-sl"><span>${p}</span><input type="range" min="0" max="1200" step="1" value="${Math.round(x[i])}" data-x="${i}"><b dir="ltr" data-xv="${i}"></b></div>`).join("")}
   </div>
   <div><div class="l5-step">② خلية الهدف B17 (تعظيم Max)</div><div data-goal></div></div>
  </div>
  <div class="l5-step">③ القيود: المستخدم E12:E15 ≤ المخزون F12:F15</div>
  <div data-out></div>
  <div class="lab-row"><button class="lab-btn go" data-solve>▶ حل (Solver)</button><button class="lab-btn" data-reset>↺ رجّع القيم الأصلية</button></div>
  <div data-msg></div>
  <details class="l2-src"><summary>معلمات القيود (الشكل 46-3): كم طن خام بيلزم لطن من كل منتج</summary><div class="xl-wrap"><table class="xl l5t"><tr class="xl-cols"><th>الزيت الخام</th>${P.map(p=>`<th>${p}</th>`).join("")}<th>المخزون</th></tr>${RAW.map(r=>`<tr><td>${r[0]}</td>${r[1].map(c=>`<td class="l2-num">${c}</td>`).join("")}<td class="l2-num">${r[2]}</td></tr>`).join("")}<tr><td><b>ربح الطن (بالآلاف)</b></td>${PR.map(c=>`<td class="l2-num"><b>${c}</b></td>`).join("")}<td></td></tr></table></div>
  <p class="lab-hint">ملاحظة: هي أرقام جدول الكتاب (ومنها طلعت نتيجة 7,989.8 بالضبط). نص الكتاب بيقول طن الزيت بدو ¼ أولين أصلي + ¼ ذرة + ½ صويا، بس الجدول نفسو فيه 0.12 و0.13 و0.25 و0.5.</p></details>`;
  $$("[data-x]",root).forEach(s=>s.oninput=()=>{x[+s.dataset.x]=+s.value;solved=false;upd();});
  $$("[data-e]",root).forEach(b=>b.onclick=()=>{ex=b.dataset.e;solved=false;draw();});
  $("[data-solve]",root).onclick=()=>{x=OPT[ex].slice();solved=true;draw();};
  $("[data-reset]",root).onclick=()=>{x=[1,1,1];solved=false;draw();};
  upd();
 }
 function upd(){
  const prof=x.map((q,i)=>PR[i]*Math.pow(q,+ex)), tot=prof.reduce((a,b)=>a+b,0);
  const use=RAW.map(r=>r[1].reduce((s,c,i)=>s+c*x[i],0));
  const bad=use.some((u,k)=>u>RAW[k][2]+1e-6);
  x.forEach((q,i)=>{$(`[data-xv="${i}"]`,root).textContent=nf(q.toFixed(1));});
  $("[data-goal]",root).innerHTML=`<div class="l2-goal ${bad?"bad":""}">${nf(tot.toFixed(1))}</div><div class="lab-hint" style="margin:0" dir="ltr">= ${prof.map((v,i)=>`${PR[i]}×${nf(x[i].toFixed(1))}<sup>${ex}</sup>`).join(" + ")}</div>`;
  $("[data-out]",root).innerHTML=RAW.map((r,k)=>{const p=Math.min(100,use[k]/r[2]*100), over=use[k]>r[2]+1e-6, bind=Math.abs(use[k]-r[2])<0.5;
   return `<div class="l2-cons"><span>${r[0]}</span><div class="l2-bar ${over?"over":bind?"bind":""}"><span style="width:${p}%"></span></div><b dir="ltr">${nf(use[k].toFixed(1))} / ${r[2]}</b>${solved?`<em>${bind?"مقيّد Binding":"غير مقيّد · الفائض "+nf((r[2]-use[k]).toFixed(1))}</em>`:over?"<em>❌ تجاوز المخزون!</em>":""}</div>`;}).join("");
  $("[data-msg]",root).innerHTML=solved?msg(`✅ Solver وجد حلاً يحقق جميع القيود وشروط الأمثلية. الربح الأمثل = <b>${nf(tot.toFixed(1))}</b>${ex==="0.95"?" (متل الشكل 49-3).":" (متل تقرير الإجابة بالكتاب: كان 7,989.8 بالأس 0.95)."} لاحظ أي زيوت خلصت (مقيّد) وأي واحد ضل منو (فائض).`,"ok")
   :bad?msg("❌ هالمزيج <b>بيخالف القيود</b>: عم تستعمل زيت أكتر من المخزون. Solver ما بيقبل هيك حل.","bad")
   :msg("🎯 تحدّي: حرّك الأشرطة وحاول توصل لأعلى ربح بلا ما يصير ولا شريط أحمر. بعدين اكبس «حل» وشوف قديش قرّبت من Solver.","");
 }
 draw();
}

/* =====================================================================
   10) معيار الواقعية (هورويز)
   ===================================================================== */
function labHurwicz(root){
 const A=[["مصنع كبير",2500000,-500000],["مصنع صغير",1000000,500000],["ولا مصنع",0,0]];
 let a=0.7;
 root.innerHTML=`<div class="lab-row"><span class="l5-lbl">معامل التفاؤل α:</span><input type="range" min="0" max="1" step="0.05" value="${a}" data-a style="flex:1;max-width:320px"><b dir="ltr" data-av></b><span class="l5-lbl" data-who></span></div><div data-out></div>
  <p class="lab-hint">🎯 تحدّي: نزّل α شوي شوي. عند أي قيمة بيصير «المصنع الصغير» أحسن من الكبير؟ (يعني الإدارة صارت متشائمة كفاية.)</p>`;
 function upd(){
  const v=A.map(r=>a*Math.max(r[1],r[2])+(1-a)*Math.min(r[1],r[2]));
  const best=v.indexOf(Math.max(...v));
  const who=a===0?"متشائم 100%":a===1?"متفائل 100%":a<0.5?"أميل للتشاؤم":a>0.5?"أميل للتفاؤل":"بالنص";
  $("[data-av]",root).textContent=a.toFixed(2); $("[data-who]",root).textContent="("+who+")";
  $("[data-out]",root).innerHTML=`<div class="xl-wrap"><table class="xl l5t"><tr class="xl-cols"><th>البديل</th><th>طلب جيد</th><th>طلب سيئ</th><th>المتوسط المرجّح</th></tr>
   ${A.map((r,i)=>`<tr class="${i===best?"l5-new":""}"><td>${r[0]}${i===best?" ✅":""}</td><td class="l2-num">${nf(r[1])}</td><td class="l2-num">${nf(r[2])}</td><td class="l2-num"><span dir="ltr">${a.toFixed(2)}×${nf(Math.max(r[1],r[2]))} + ${(1-a).toFixed(2)}×${nf(Math.min(r[1],r[2]))} = <b>${nf(Math.round(v[i]))}</b></span></td></tr>`).join("")}</table></div>
  ${msg(`الأفضل عند α = ${a.toFixed(2)}: <b>${A[best][0]}</b> (${nf(Math.round(v[best]))}).${Math.abs(a-0.7)<1e-9?" هاد مثال الكتاب.":""}`,"ok")}`;
 }
 $("[data-a]",root).oninput=e=>{a=+e.target.value;upd();};
 upd();
}

const LABS={"l2-valid":labValid,"l2-form":labForm,"l2-calc":labCalc,"l2-filter":labFilter,"l2-adv":labAdv,"l2-sort":labSort,"l2-sub":labSubtotal,"l2-pivot":labPivot,"l2-trend":labTrend,"l2-solver":labSolver,"l2-hurwicz":labHurwicz};
Object.keys(LABS).forEach(id=>{const el=document.getElementById(id); if(el) try{LABS[id](el);}catch(e){console.error(id,e);}});
})();
