/* GBS504 — مختبرات الفصل 1 (الحاسوب والحزم البرمجية) */
(function(){
"use strict";
const $=(s,r)=>(r||document).querySelector(s);
const $$=(s,r)=>Array.from((r||document).querySelectorAll(s));
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const msg=(t,kind)=>`<div class="l5-msg ${kind||""}">${t}</div>`;

/* أداة عامة: أسئلة «اختار الجواب» مع تصحيح فوري وسبب */
function quiz(root,Q,opts,ref){
 let ans={};
 function draw(){
  const done=Object.keys(ans).length, ok=Q.filter((q,i)=>ans[i]===q[1]).length;
  root.innerHTML=`<div class="l3-who">${Q.map((q,i)=>{const o=q[3]||opts;return `<div class="l3-wq ${ans[i]?(ans[i]===q[1]?"y":"n"):""}"><div>${q[0]}</div><div class="lab-row">${Object.keys(o).map(k=>`<button class="lab-btn ${ans[i]===k?"on":""}" data-i="${i}" data-k="${k}">${o[k]}</button>`).join("")}</div>${ans[i]?`<div class="l4-why">${ans[i]===q[1]?"✅ ":"❌ الصح: <b>"+o[q[1]]+"</b>. "}${q[2]||""}</div>`:""}</div>`;}).join("")}</div>
  ${done===Q.length?msg(`النتيجة: <b>${ok}</b> من ${Q.length}. ${ok===Q.length?"🎉 ممتاز!":"راجع فقرة «"+ref+"»."}`,ok===Q.length?"ok":"warn"):""}
  ${done?`<div class="lab-row"><button class="lab-btn" data-reset>↺ من الأول</button></div>`:""}`;
  $$("[data-i]",root).forEach(b=>b.onclick=()=>{ans[+b.dataset.i]=b.dataset.k;draw();});
  const r=$("[data-reset]",root); if(r) r.onclick=()=>{ans={};draw();};
 }
 draw();
}

/* =====================================================================
   1) رحلة الفاتورة جوّا الحاسوب (المكونات التلاتة + مصطلحات الجدول 1-1)
   ===================================================================== */
function labFlow(root){
 const S=[
  {u:"mem",p:"rom",term:"",t:"رامي شغّل جهاز الكاشير الصبح. التعليمات يلي بتشغّل الجهاز محفوظة بـ <b>ROM</b> (ذاكرة <b>للقراءة فقط</b>: منقرا منها وما منكتب فيها)."},
  {u:"io",p:"in",term:"دخل Input · بيانات Data",t:"الكاشير مرّر علبة شاي عالقارئ: <span class='mono' dir='ltr'>6291041</span>. هاد <b>دخل</b>، وهو <b>بيانات</b>: رقم لحالو ما إلو معنى."},
  {u:"mem",p:"ram",term:"",t:"الرقم انحط بـ <b>RAM</b> (ذاكرة الوصول العشوائي) مع الفاتورة المفتوحة هلّق. <b>وحدة الذاكرة</b> بتخزّن البيانات <b>قبل وأثناء وبعد</b> المعالجة."},
  {u:"cpu",p:"cu",term:"تعليمة Instruction",t:"<b>وحدة التحكم CU</b> بتجيب من الذاكرة <b>التعليمة</b> «دوّر عالسعر واجمعو عالفاتورة»، وبتفحصها، وبتعطي الأمر بالتنفيذ."},
  {u:"cpu",p:"alu",term:"معالجة Process",t:"<b>وحدة الحساب والمنطق ALU</b> بتجمع: <span class='mono' dir='ltr'>3,500 + 12,000 = 15,500</span>، وبتقارن (منطق): «المدفوع 20,000 ≥ المجموع؟» ← إي، الباقي 4,500. هي <b>المعالجة</b>."},
  {u:"io",p:"out",term:"خرج Output · معلومات Information",t:"المجموع طلع عالشاشة وانطبعت الفاتورة: «المجموع 15,500 ل.س، الباقي 4,500». هاد <b>خرج</b>، وصار <b>معلومات</b>: إلها معنى وقيمة للزبون."}
 ];
 let i=0;
 function part(id,label){const s=S[i];return `<div class="l1-part ${s.p===id?"hot":""}">${label}</div>`;}
 function unit(id,title,inner){return `<div class="l1-unit ${S[i].u===id?"hot":""}"><div class="l1-unit-h">${title}</div><div class="l1-parts">${inner}</div></div>`;}
 function draw(){
  const s=S[i];
  root.innerHTML=`<div class="l5-step">${S.map((x,k)=>`<button class="lab-btn ${k===i?"on":""}" data-s="${k}">${k+1}</button>`).join("")}</div>
  <div class="l1-pc">
   ${unit("io","⌨️ وحدة الإدخال/الإخراج I/O",part("in","قارئ الباركود (إدخال)")+part("out","الشاشة والطابعة (إخراج)"))}
   ${unit("cpu","🧠 وحدة المعالجة المركزية CPU",part("cu","وحدة التحكم CU")+part("alu","وحدة الحساب والمنطق ALU")+`<div class="l1-part dim">المسجلات · النواقل · الساعة</div>`)}
   ${unit("mem","🗃️ وحدة الذاكرة",part("rom","ROM")+part("ram","RAM")+`<div class="l1-part dim">CMOS</div>`)}
  </div>
  ${s.term?`<div class="l1-term">📘 مصطلح الكتاب: <b>${s.term}</b></div>`:""}
  ${msg(s.t,i===S.length-1?"ok":"")}
  <div class="lab-row"><button class="lab-btn" data-d="-1" ${i?"":"disabled"}>→ السابق</button><button class="lab-btn go" data-d="1" ${i<S.length-1?"":"disabled"}>التالي ←</button></div>
  ${i===S.length-1?`<p class="lab-hint">🎯 تحدّي: بأي خطوة كان عنا <b>بيانات</b> وبأي خطوة صار عنا <b>معلومات</b>؟ ومين يلي ما بيقدر يقرر لحالو «نعمل حسم عالشاي»؟ (عيب الحاسوب: عدم الذكاء)</p>`:""}`;
  $$("[data-s]",root).forEach(b=>b.onclick=()=>{i=+b.dataset.s;draw();});
  $$("[data-d]",root).forEach(b=>b.onclick=()=>{i=Math.max(0,Math.min(S.length-1,i+ +b.dataset.d));draw();});
 }
 draw();
}

/* =====================================================================
   2) صنّف الجهاز (النوع / الحجم / الغرض)
   ===================================================================== */
function labClass(root){
 const T={an:"تناظري",dg:"رقمي",mx:"مختلط"}, Z={sup:"عملاق",big:"كبير",min:"صغير",mic:"دقيق"}, G={gen:"عام الأغراض",spc:"خاص الأغراض"};
 quiz(root,[
  ["🫀 <b>النوع:</b> جهاز تخطيط القلب بالمستشفى","an","بيقيس تغيّرات ظاهرة طبيعية (دقات القلب) بشكل مستمر.",T],
  ["🛒 <b>النوع:</b> حاسوب الكاشير بـ«سلّة الحارة»","dg","الأكثر استخداماً: بينفّذ عمليات حسابية ومنطقية على أرقام.",T],
  ["🏥 <b>النوع:</b> جهاز العناية المشددة: بيستقبل النبض وبيعرضو أرقام","mx","بيجمع التناظري والرقمي (متل استخدامات الطب والفضاء).",T],
  ["🌦️ <b>الحجم:</b> حاسوب مركز التنبؤ بالطقس، من نوع Cray","sup","العملاقة Super، وأشهرها «كيري» Cray.",Z],
  ["🏦 <b>الحجم:</b> نظام مصرف بيخدم كل الفروع","big","الكبيرة: للمؤسسات الحكومية والجامعات والبنوك.",Z],
  ["💻 <b>الحجم:</b> اللابتوب يلي رامي بيعمل عليه الجرد","min","الصغيرة: متل الحاسوب الشخصي.",Z],
  ["📱 <b>الحجم:</b> حاسوب مبني على رقاقة سيليكون وحدة (المعالج الدقيق)","mic","الدقيقة Micro.",Z],
  ["🧾 <b>الغرض:</b> نفس اللابتوب بيعمل رواتب وفواتير وإيميلات","gen","عام الأغراض: بيشغّل مجموعة كبيرة من التطبيقات.",G],
  ["✈️ <b>الغرض:</b> حاسوب توجيه الطيارة","spc","خاص الأغراض: تطبيق واحد محدد.",G]
 ],{},"تصنيف الحواسيب");
}

/* =====================================================================
   3) الأدوار الحيوية التلاتة بـ«سلّة الحارة»
   ===================================================================== */
function labRoles(root){
 quiz(root,[
  ["الكاشير بيسجّل مشتريات الزبون وبينزل المخزون تلقائياً","op","تسجيل المشتريات وتتبّع المخزون = عمليات يومية."],
  ["النظام بيدفع رواتب الموظفين آخر الشهر","op","دفع الرواتب من أمثلة الكتاب عدعم العمليات."],
  ["رامي شاف تقرير إنو صنف ما عم ينباع، فقرر يوقّفو","dec","القرار (أي بضاعة نضيف أو نوقف) بعد تحليل النظام = دعم القرارات."],
  ["رامي عم يقارن بين فتح فرع تاني أو تكبير المستودع","dec","«أي استثمار يعمل» = دعم اتخاذ القرارات الإدارية."],
  ["ركّب شاشة لمس للطلب، وصار في طلب بالإنترنت، فإجوا زباين من عند المنافس","str","جذب عملاء جداد وسحبهم من المنافسين = الميزة التنافسية الاستراتيجية."],
  ["النظام بيتابع شو عم ينباع أكتر هالموسم (اتجاهات البيع)","op","تقييم اتجاهات البيع مذكور بالكتاب ضمن دعم العمليات التجارية."]
 ],{op:"دعم العمليات التجارية",dec:"دعم القرارات الإدارية",str:"دعم الميزة التنافسية"},"الحواسيب في إدارة الأعمال");
}
function labCareers(root){
 quiz(root,[
  ["بتصمم قاعدة بيانات المخزون وبتدوّر على طرق تحسّن استعمالها","cs","تصميم أنظمة الحاسوب = وظائف علوم الحاسوب."],
  ["بيدرس شو بدو قسم المحاسبة والمبيعات من معلومات، وبيخلّي الأقسام تتواصل صح","sd","تحليل احتياجات المنظمة = تطوير النظم (محلل الأنظمة)."],
  ["بيكتشف إنو كاشير عم يلغي فواتير بعد ما يقبض","edp","دقة ونزاهة النظام ومنع الاحتيال = تدقيق EDP (بدها حاسوب + محاسبة وتمويل)."],
  ["بينصح رامي أي برنامج نقاط بيع يشتري، وهو مو موظف عندو","con","مستشار مستقل أو مع شركة استشارية أو مورّد = وظائف استشارية."]
 ],{cs:"علوم الحاسوب",sd:"تطوير النظم",edp:"تدقيق EDP",con:"استشارية"},"المهن المتعلقة بالحاسوب");
}

/* =====================================================================
   4) أتمتة المكاتب: رحلة طلبية رامي بالوظائف الأربعة
   ===================================================================== */
function labOffice(root){
 const F=[
  ["create","✍️ إنشاء","رامي كتب طلبية للمورّد عالحاسوب وطبعها (آلات كاتبة، حواسيب، طابعات)."],
  ["process","🛠️ معالجة","عدّلها بمعالج النصوص وطلّع منها ملخص للمحاسب (معالج نصوص، نشر مكتبي)."],
  ["send","📤 توزيع","بعتها للمورّد بالفاكس أو إلكترونياً: حدد <b>الجهة والوسيلة</b> المناسبة."],
  ["arch","🗄️ أرشفة","حفظها بشكل منظّم ليرجعلها بعد سنة إذا صار خلاف عالسعر."]
 ];
 const mix=[2,0,3,1];
 let got=[], last=null;
 function draw(){
  root.innerHTML=`<div class="l1-pipe">${F.map((f,k)=>`<div class="l1-st ${k<got.length?"ok":""}"><b>${k+1}</b> ${k<got.length?f[1]:"؟"}</div>`).join('<span class="l5-ar">←</span>')}</div>
  <div class="lab-row"><span class="l5-lbl">شو الخطوة الجاية؟</span>${mix.map(k=>`<button class="lab-btn" data-k="${k}" ${got.includes(k)?"disabled":""}>${F[k][1]}</button>`).join("")}</div>
  ${last?msg(last.t,last.k):""}
  ${got.length===4?`${msg("🎉 هي الوظائف الأساسية لأتمتة أي مكتب بالترتيب: <b>إنشاء ← معالجة ← توزيع ← أرشفة</b>. والهدف: تكلفة إدارية أقل، كفاءة أعلى، خدمة أحسن للعملاء، معلومات دقيقة للإدارة، واتصال أسرع.","ok")}<div class="lab-row"><button class="lab-btn" data-reset>↺ من الأول</button></div>`:""}`;
  $$("[data-k]",root).forEach(b=>b.onclick=()=>{const k=+b.dataset.k;
   if(k===got.length){got.push(k);last={t:"✅ "+F[k][2],k:"ok"};}
   else last={t:`❌ لسا بكير على «${F[k][1]}». فكّر: شو لازم يصير للمستند ${got.length?"بعد «"+F[got.length-1][1]+"»":"أول شي"}؟`,k:"bad"};
   draw();});
  const r=$("[data-reset]",root); if(r) r.onclick=()=>{got=[];last=null;draw();};
 }
 draw();
}
function labOfficeSys(root){
 quiz(root,[
  ["برنامج بيحفظ الفواتير والطلبيات وبيوزّعها عالأقسام","doc",""],
  ["الإيميل وواتساب الشغل بين رامي والمورّدين","com",""],
  ["اجتماع فيديو بين رامي ومدير الفرع التاني","conf",""],
  ["تطبيق مهام مشترك لفريق المستودع","sup","أنظمة الدعم لمجموعات العمل."]
 ],{doc:"إدارة المستندات",com:"الاتصالات",conf:"المؤتمرات عن بعد",sup:"أنظمة الدعم"},"أتمتة المكاتب");
}

/* =====================================================================
   5) نظام التشغيل: منظّم المرور + الأوامر
   ===================================================================== */
function labOS(root){
 let os=true, files=["INVOICE.TXT","PRICES.TXT"], log=[], printed=null;
 const A=["فاتورة 1: شاي 3,500","فاتورة 1: سكر 12,000","فاتورة 1: المجموع 15,500"], B=["فاتورة 2: زيت 25,000","فاتورة 2: رز 9,000","فاتورة 2: المجموع 34,000"];
 function draw(){
  root.innerHTML=`<div class="l3-two">
   <div class="l3-file"><div class="l3-file-h">🚦 كاشيرين بيطبعوا بنفس اللحظة</div>
    <div class="lab-row"><button class="lab-btn ${os?"on":""}" data-os="1">مع نظام التشغيل</button><button class="lab-btn ${!os?"on":""}" data-os="0">تخيّل بلاه</button></div>
    <div class="lab-row"><button class="lab-btn go" data-print>🖨️ اطبعوا سوا</button></div>
    ${printed?`<div class="l1-paper">${printed.map(x=>`<div>${x}</div>`).join("")}</div>`:""}
    ${printed?msg(os?"✅ نظام التشغيل متل <b>منظم المرور</b>: خلّى الفاتورة 1 تخلص وبعدين الـ2، فالبرامج والمستخدمين ما تداخلوا.":"❌ بلا منظّم، السطور اختلطت ببعض والورقة ما بتنفع. هيك منفهم ليش نظام التشغيل <b>واجهة</b> بين المستخدم والأجهزة.",os?"ok":"bad"):""}
   </div>
   <div class="l3-file"><div class="l3-file-h">⌨️ أوامر متل DOS</div>
    <div class="l1-files">${files.map(f=>`<span class="mono" dir="ltr">📄 ${f}</span>`).join("")}</div>
    <div class="lab-row"><input class="l5-in" dir="ltr" data-cmd placeholder="COPY INVOICE.TXT BACKUP.TXT" style="flex:1;min-width:0"><button class="lab-btn go" data-run>نفّذ</button></div>
    <div class="lab-row">${["COPY INVOICE.TXT BACKUP.TXT","RENAME PRICES.TXT PRICES2026.TXT"].map(c=>`<button class="lab-btn" data-ex="${c}"><span dir="ltr">${c.split(" ")[0]}</span></button>`).join("")}</div>
    ${log.length?`<div class="fn-syntax l1-con" dir="ltr">${log.map(esc).join("<br>")}</div>`:""}
    <p class="lab-hint">الأوامر بيستقبلها <b>معالج الأوامر</b> (مفسّر سطر الأوامر). وبالواجهة الرسومية بتعمل نفس الشي بالتأشير والنقر.</p>
   </div></div>`;
  $$("[data-os]",root).forEach(b=>b.onclick=()=>{os=b.dataset.os==="1";printed=null;draw();});
  $("[data-print]",root).onclick=()=>{printed=os?A.concat(B):[A[0],B[0],A[1],B[1],B[2],A[2]];draw();};
  $$("[data-ex]",root).forEach(b=>b.onclick=()=>{$("[data-cmd]",root).value=b.dataset.ex;});
  $("[data-run]",root).onclick=()=>{
   const raw=$("[data-cmd]",root).value.trim(), p=raw.toUpperCase().split(/\s+/);
   log.push("C:\\> "+raw);
   if(p[0]==="COPY"&&p.length===3){ if(!files.includes(p[1])) log.push("File not found"); else if(files.includes(p[2])) log.push("File exists"); else {files.push(p[2]);log.push("1 file(s) copied");} }
   else if((p[0]==="RENAME"||p[0]==="REN")&&p.length===3){ const k=files.indexOf(p[1]); if(k<0) log.push("File not found"); else {files[k]=p[2];log.push("OK");} }
   else if(p[0]==="DIR") log.push(files.join("  "));
   else log.push("Bad command or file name");
   log=log.slice(-6); draw();
  };
 }
 draw();
}

/* =====================================================================
   6) المفسّر ولا المترجم؟
   ===================================================================== */
function labTrans(root){
 const L=["اقرأ السعر","اقرأ الكمية","المجموع = السعر × الكمية","اطبع المجموع"];
 let bug=true, src=true, obj=false, runs=0, out=null;
 function code(){return `<div class="fn-syntax l1-code">${L.map((l,k)=>`<div class="${out&&out.hl&&out.hl[k]?"l1-"+out.hl[k]:""}"><span class="l1-ln">${k+1}</span> ${k===2&&bug?"المجموع = السعر × <u>الكميه؟</u>":l}</div>`).join("")}</div>`;}
 function draw(){
  root.innerHTML=`<div class="lab-row"><label class="l5-chk"><input type="checkbox" data-bug ${bug?"checked":""}> في غلط بالسطر 3</label>
   <span class="l1-badge">📄 الشفرة المصدر: <b>${src?"موجودة":"انحذفت"}</b></span><span class="l1-badge">⚙️ البرنامج الكائن: <b>${obj?"program.exe ✔":"ما في"}</b></span></div>
  ${src?code():`<div class="l1-gone">📄 (الشفرة المصدر انحذفت)</div>`}
  <div class="lab-row">
   <button class="lab-btn go" data-int ${src?"":"disabled"}>🗣️ شغّل بالمفسّر</button>
   <button class="lab-btn go" data-comp ${src?"":"disabled"}>📚 ترجم بالمترجم</button>
   <button class="lab-btn" data-obj ${obj?"":"disabled"}>▶️ شغّل البرنامج الكائن</button>
   <button class="lab-btn" data-del ${src?"":"disabled"}>🗑️ احذف الشفرة المصدر</button>
   <button class="lab-btn" data-reset>↺</button></div>
  ${out?msg(out.t,out.k):""}
  <p class="lab-hint">🎯 تحدّي: احذف الشفرة المصدر وجرّب كل زر. مين بيضل قادر يشتغل؟ وليش؟</p>`;
  $("[data-bug]",root).onchange=e=>{bug=e.target.checked;obj=false;out=null;draw();};
  $("[data-reset]",root).onclick=()=>{bug=true;src=true;obj=false;runs=0;out=null;draw();};
  const i=$("[data-int]",root); if(i) i.onclick=()=>{runs++;
   out=bug?{hl:{0:"ok",1:"ok",2:"bad"},t:`🗣️ المفسّر ترجم ونفّذ <b>تعليمة تلو تعليمة</b>: السطر 1 ✔، السطر 2 ✔، وبالسطر 3 لقى غلط <b>فوقف</b> وما كمّل للسطر 4. ولا طلع <b>برنامج كائن</b>.`,k:"bad"}
    :{hl:{0:"ok",1:"ok",2:"ok",3:"ok"},t:`🗣️ المفسّر نفّذ السطور الأربعة تعليمة تعليمة، وطبع المجموع. هاد التشغيل رقم <b>${runs}</b>: بكل مرة بيرجع يترجم من جديد، و<b>بدو الشفرة المصدر</b> كل مرة، وما بيطلع برنامج كائن.`,k:"ok"};
   draw();};
  const c=$("[data-comp]",root); if(c) c.onclick=()=>{
   if(bug){obj=false;out={hl:{2:"bad"},t:"📚 المترجم قرا البرنامج <b>كلو دفعة وحدة</b> قبل ما ينفّذ ولا سطر، ولقى غلط بالسطر 3 ← ما طلع برنامج كائن. صلّح الغلط (شيل علامة ✔ عن «في غلط») وترجم مرة تانية.",k:"bad"};}
   else {obj=true;out={hl:{0:"ok",1:"ok",2:"ok",3:"ok"},t:"📚 المترجم ترجم البرنامج <b>كلو مرة وحدة</b> وطلّع برنامج جديد اسمو <b>البرنامج الكائن</b> <span class='mono' dir='ltr'>program.exe</span>. هلّق شغّلو، وجرّب كمان تحذف الشفرة المصدر.",k:"ok"};}
   draw();};
  const o=$("[data-obj]",root); if(o) o.onclick=()=>{out={t:`▶️ البرنامج الكائن اشتغل مباشرة وطبع المجموع${src?"":"، <b>ولو الشفرة المصدر انحذفت</b>"}: «بمجرد ترجمة البرنامج المصدر ما عاد في حاجة إلو». (ولكل لغة عالية المستوى مترجم خاص فيها)`,k:"ok"};draw();};
  const d=$("[data-del]",root); if(d) d.onclick=()=>{src=false;out={t:obj?"الشفرة المصدر انحذفت. المفسّر ما عاد يقدر يشتغل، بس البرنامج الكائن لسا موجود. جرّبو!":"الشفرة المصدر انحذفت وما في برنامج كائن: ولا شي بيقدر يشتغل! (اكبس ↺ وترجم قبل ما تحذف)",k:obj?"":"warn"};draw();};
 }
 draw();
}

const LABS={"l1-flow":labFlow,"l1-class":labClass,"l1-roles":labRoles,"l1-careers":labCareers,"l1-office":labOffice,"l1-offsys":labOfficeSys,"l1-os":labOS,"l1-trans":labTrans};
Object.keys(LABS).forEach(id=>{const el=document.getElementById(id); if(el) try{LABS[id](el);}catch(e){console.error(id,e);}});
})();
