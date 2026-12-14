/* GBS504 — الفصل 2: مختبرات ترتيب العمليات والدوال الإحصائية */
(function(){
"use strict";
const $=(s,r)=>(r||document).querySelector(s);
const $$=(s,r)=>Array.from((r||document).querySelectorAll(s));
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const msg=(t,kind)=>`<div class="l5-msg ${kind||""}">${t}</div>`;
const fmt=n=>{if(!isFinite(n))return String(n);const r=Math.round(n*1e6)/1e6;return String(r);};

/* =====================================================================
   محرّك صيغ صغير بترتيب Excel، بيسجّل كل خطوة
   ===================================================================== */
function tokenize(s){
 s=s.trim().replace(/^=/,"").replace(/[×]/g,"*").replace(/[÷]/g,"/").replace(/[−–]/g,"-");
 const out=[]; let i=0;
 while(i<s.length){
  const c=s[i];
  if(/\s/.test(c)){i++;continue;}
  let m=s.slice(i).match(/^\d+(\.\d+)?/); if(m){out.push({t:"num",v:parseFloat(m[0])});i+=m[0].length;continue;}
  m=s.slice(i).match(/^(TRUE|FALSE)/i); if(m){out.push({t:"bool",v:m[0].toUpperCase()==="TRUE"});i+=m[0].length;continue;}
  if(c==='"'){const j=s.indexOf('"',i+1); if(j<0) throw "في علامة \" ناقصة"; out.push({t:"str",v:s.slice(i+1,j)}); i=j+1; continue;}
  m=s.slice(i).match(/^(<=|>=|<>|[-+*/^&=<>%()])/); if(m){out.push({t:"op",v:m[0]});i+=m[0].length;continue;}
  throw "ما فهمت الرمز «"+c+"»";
 }
 return out;
}
function parse(tokens){
 let p=0;
 const peek=()=>tokens[p], isOp=v=>peek()&&peek().t==="op"&&peek().v===v;
 function bin(next,ops){return function(){let a=next();while(peek()&&peek().t==="op"&&ops.includes(peek().v)){const op=tokens[p++].v;a={k:"bin",op,a,b:next()};}return a;};}
 function primary(){
  const t=tokens[p++]; if(!t) throw "الصيغة ناقصة";
  if(t.t==="num") return {k:"lit",v:t.v};
  if(t.t==="bool") return {k:"lit",v:t.v};
  if(t.t==="str") return {k:"lit",v:t.v,s:1};
  if(t.t==="op"&&t.v==="("){const e=cmp(); if(!isOp(")")) throw "في قوس ما انسكّر"; p++; return {k:"par",e};}
  throw "ما توقعت «"+t.v+"» هون";
 }
 function neg(){ if(isOp("-")){p++;return {k:"neg",e:neg()};} if(isOp("+")){p++;return neg();} return primary(); }
 function pct(){ let e=neg(); while(isOp("%")){p++;e={k:"pct",e};} return e; }
 const pow=bin(pct,["^"]), mul=bin(pow,["*","/"]), add=bin(mul,["+","-"]), cat=bin(add,["&"]), cmp=bin(cat,["=","<>","<",">","<=",">="]);
 const e=cmp(); if(p<tokens.length) throw "في شي زيادة بآخر الصيغة";
 return e;
}
const isLit=n=>n.k==="lit";
function show(v,isStr){ if(typeof v==="boolean") return v?"TRUE":"FALSE"; if(isStr||typeof v==="string") return '"'+v+'"'; return fmt(v); }
function num(v,notes){
 if(typeof v==="number") return v;
 if(typeof v==="boolean"){notes.push(`<b>${v?"TRUE":"FALSE"}</b> بالحساب = <b>${v?1:0}</b>`);return v?1:0;}
 if(v!==""&&!isNaN(Number(v))){notes.push(`النص "${esc(v)}" بيتحوّل لرقم <b>${Number(v)}</b>`);return Number(v);}
 throw "#VALUE!";
}
function str(v){ return typeof v==="boolean"?(v?"TRUE":"FALSE"):typeof v==="number"?fmt(v):v; }
const RULE={par:"① الأقواس أولاً",neg:"② الإشارة السالبة",pct:"③ النسبة المئوية %","^":"④ الرفع لقوة ^","*":"⑤ الضرب والقسمة (من اليسار)","/":"⑤ الضرب والقسمة (من اليسار)","+":"⑥ الجمع والطرح (من اليسار)","-":"⑥ الجمع والطرح (من اليسار)","&":"⑦ الضمّ &","cmp":"⑧ المقارنة"};
function compute(n){
 const notes=[];
 if(n.k==="neg"){const a=num(n.e.v,notes);return {v:-a,txt:`-(${show(n.e.v,n.e.s)}) = ${fmt(-a)}`,say:"السالب لاصق بالرقم، فبينحسب قبل القوة",rule:RULE.neg,notes};}
 if(n.k==="pct"){const a=num(n.e.v,notes);return {v:a/100,txt:`${fmt(a)}% = ${fmt(a)} ÷ 100 = ${fmt(a/100)}`,say:"",rule:RULE.pct,notes};}
 const A=n.a.v,B=n.b.v,op=n.op;
 if(op==="&"){
  if(typeof A==="number"||typeof B==="number") notes.push("الأرقام بتصير <b>نص</b> وبتنلزق جنب بعض");
  const r=str(A)+str(B); return {v:r,s:1,txt:`${show(A,n.a.s)} & ${show(B,n.b.s)} = "${r}"`,say:"لزقناهن جنب بعض",rule:RULE["&"],notes};
 }
 if(["=","<>","<",">","<=",">="].includes(op)){
  const rk=v=>typeof v==="number"?0:typeof v==="string"?1:2;
  let x=A,y=B,c;
  if(rk(x)!==rk(y)) c=rk(x)-rk(y);
  else if(typeof x==="string") c=x.toLowerCase()<y.toLowerCase()?-1:x.toLowerCase()>y.toLowerCase()?1:0;
  else c=(x===y)?0:(x<y?-1:1);
  const r={"=":c===0,"<>":c!==0,"<":c<0,">":c>0,"<=":c<=0,">=":c>=0}[op];
  const word={"=":"بيساوي","<>":"ما بيساوي","<":"أصغر من",">":"أكبر من","<=":"أصغر أو بيساوي",">=":"أكبر أو بيساوي"}[op];
  return {v:r,txt:`${show(A,n.a.s)} ${op} ${show(B,n.b.s)}  →  ${r?"TRUE":"FALSE"}`,say:`هل ${show(A,n.a.s)} ${word} ${show(B,n.b.s)}؟ ${r?"إي، صح":"لأ، غلط"}`,rule:RULE.cmp,notes};
 }
 const a=num(A,notes),b=num(B,notes); let r;
 if(op==="+")r=a+b; else if(op==="-")r=a-b; else if(op==="*")r=a*b; else if(op==="^")r=Math.pow(a,b);
 else {if(b===0) throw "#DIV/0!"; r=a/b;}
 const sym={"*":"×","/":"÷"}[op]||op;
 return {v:r,txt:`${fmt(a)} ${sym} ${fmt(b)} = ${fmt(r)}`,say:"",rule:RULE[op],notes};
}
function render(n,hl){
 const w=s=>n===hl?`<mark class="l2x-hl">${s}</mark>`:s;
 if(n.k==="lit") return w(esc(show(n.v,n.s)));
 if(n.k==="par") return w("("+render(n.e,hl)+")");
 if(n.k==="neg") return w("-"+render(n.e,hl));
 if(n.k==="pct") return w(render(n.e,hl)+"%");
 return w(render(n.a,hl)+esc(n.op)+render(n.b,hl));
}
const PREC=n=>n.k==="neg"?6:n.k==="pct"?5:({"^":4,"*":3,"/":3,"+":2,"-":2,"&":1}[n.op]??0);
function findNext(root){ // جوّا الأقواس أول، وبعدين الأعلى أولوية، والتعادل من اليسار
 const c=[];
 (function walk(n,d){
  if(n.k==="lit") return;
  if(n.k==="par"){ if(isLit(n.e)) c.push({n,d:99,p:9}); else walk(n.e,d+1); return; }
  if(n.k==="neg"||n.k==="pct"){ if(isLit(n.e)) c.push({n,d,p:PREC(n)}); else walk(n.e,d); return; }
  walk(n.a,d); walk(n.b,d);
  if(isLit(n.a)&&isLit(n.b)) c.push({n,d,p:PREC(n)});
 })(root,0);
 let best=c[0]; for(const x of c) if(x.d>best.d||(x.d===best.d&&x.p>best.p)) best=x;
 return best.n;
}
function solve(src){
 let root=parse(tokenize(src)); const steps=[];
 for(let guard=0;guard<200&&!isLit(root);guard++){
  const n=findNext(root);
  if(n.k==="par"){ // القوس خلص: منشيلو
   Object.assign(n,{k:"lit",v:n.e.v,s:n.e.s}); delete n.e;
   const last=steps[steps.length-1]; if(last){ last.say=(last.say?last.say+"، ":"")+"وشلنا القوسين لأنو صار جوّاتن قيمة وحدة"; if(!/الأقواس/.test(last.rule)) last.rule=RULE.par+" · "+last.rule; }
   continue;
  }
  const before=render(root,n); const r=compute(n);
  for(const k of ["a","b","e","op"]) delete n[k];
  Object.assign(n,{k:"lit",v:r.v,s:r.s});
  steps.push({before,txt:r.txt,say:r.say,rule:r.rule,notes:r.notes,after:render(root)});
 }
 return {steps,val:root.v,isStr:!!root.s};
}

function labOps(root){
 const PRE=["=2+3*2^2","=24/4/2","=-3^2","=50%*8","=6=12/2","=(2*5=10)+4","=7>2*3","=TRUE+TRUE*3","=5&12*2","=2+3&10*2+1","=8+(2&4)/6*(5-2)","=3&(10+4&8/2&7)"];
 let f=PRE[0], out=null, guess="";
 function draw(){
  root.innerHTML=`<div class="lab-row l2x-pre">${PRE.map(p=>`<button class="lab-btn ${p===f?"on":""}" data-p="${esc(p)}"><span dir="ltr">${esc(p)}</span></button>`).join("")}</div>
  <div class="lab-row"><span class="l5-lbl">الصيغة:</span><input class="l5-in l2x-f" dir="ltr" data-f value="${esc(f)}"></div>
  <div class="lab-row"><span class="l5-lbl">حزّر الناتج:</span><input class="l5-in" dir="ltr" data-g value="${esc(guess)}" placeholder="رقم أو TRUE" style="width:150px"><button class="lab-btn go" data-check>تحقّق وحلّ</button><button class="lab-btn" data-solve>حلّ بلا تحزير</button></div>
  ${out||""}`;
  $$("[data-p]",root).forEach(b=>b.onclick=()=>{f=b.dataset.p;out=null;guess="";draw();});
  $("[data-f]",root).oninput=e=>{f=e.target.value;};
  $("[data-g]",root).oninput=e=>{guess=e.target.value;};
  $("[data-check]",root).onclick=()=>run(true);
  $("[data-solve]",root).onclick=()=>run(false);
 }
 function run(withGuess){
  try{
   const r=solve(f), final=typeof r.val==="boolean"?(r.val?"TRUE":"FALSE"):typeof r.val==="number"?fmt(r.val):r.val;
   let head="";
   if(withGuess){
    const g=guess.trim().replace(/^"|"$/g,"");
    if(!g) head=msg("اكتب تحزيرك أول، أو اكبس «حلّ بلا تحزير».","warn");
    else {const ok=g.toUpperCase()===String(final).toUpperCase()||(!isNaN(Number(g))&&!isNaN(Number(final))&&Math.abs(Number(g)-Number(final))<1e-6);
     head=msg(ok?`✅ صح! الناتج <b dir="ltr">${esc(final)}</b>`:`❌ تحزيرك <b dir="ltr">${esc(g)}</b>، بس الناتج <b dir="ltr">${esc(final)}</b>. شوف وين اختلف الحل:`,ok?"ok":"bad");}
   }
   out=head+`<ol class="l2x-steps">${r.steps.map(s=>`<li><div class="l2x-rule">${s.rule}</div><div class="l2x-ex" dir="ltr">${s.before}</div><div class="l2x-do" dir="ltr">${esc(s.txt)}</div>${s.say?`<div class="l2x-say">${esc(s.say)}</div>`:""}${s.notes.length?`<div class="l2x-note">💡 ${s.notes.join(" · ")}</div>`:""}</li>`).join("")}</ol>
   ${msg(`الناتج النهائي: <b dir="ltr">${esc(final)}</b>${r.isStr?" (نص، لأنو آخر عملية كانت ضمّ &)":typeof r.val==="boolean"?" (قيمة منطقية، لأنو آخر عملية كانت مقارنة)":""}`,"ok")}`;
  }catch(e){ out=msg("⚠️ "+esc(String(e)),"bad"); }
  draw();
 }
 draw();
}

/* =====================================================================
   مختبر «عمود A»: شو بتحسب كل دالة؟
   ===================================================================== */
function labFx(root){
 let cells=["أحمد","-5","20","25","TRUE","","TRUE","FALSE"], from=1, to=8, fn="SUM", extra="";
 const FN={SUM:"المجموع (أرقام النطاق بس)",COUNT:"عدد الخلايا يلي فيها <b>أرقام</b>",COUNTA:"عدد الخلايا <b>مو فاضية</b>",MIN:"أصغر <b>رقم</b>",MAX:"أكبر <b>رقم</b>",MINA:"أصغر قيمة، والنص 0 وTRUE 1 وFALSE 0",MAXA:"أكبر قيمة، والنص 0 وTRUE 1 وFALSE 0",AVERAGE:"متوسط <b>الأرقام</b> بس",AVERAGEA:"متوسط كل الخلايا مو فاضية: النص 0، TRUE 1، FALSE 0",PRODUCT:"حاصل ضرب <b>الأرقام</b>"};
 const A_FN=["COUNTA","MINA","MAXA","AVERAGEA"];
 function typ(s){s=String(s).trim(); if(s==="") return {t:"blank"}; if(/^(TRUE|FALSE)$/i.test(s)) return {t:"bool",v:s.toUpperCase()==="TRUE"}; if(!isNaN(Number(s))) return {t:"num",v:Number(s)}; return {t:"text",v:s};}
 function use(c){ // شو بتاخد الدالة من خلية بالنطاق
  if(fn==="COUNTA") return c.t==="blank"?null:{v:1,lab:"✔"};
  if(A_FN.includes(fn)){ if(c.t==="blank") return null; if(c.t==="num") return {v:c.v,lab:fmt(c.v)}; if(c.t==="bool") return {v:c.v?1:0,lab:(c.v?"TRUE":"FALSE")+"→"+(c.v?1:0)}; return {v:0,lab:"نص→0"}; }
  if(c.t==="num") return {v:c.v,lab:fmt(c.v)}; return null;
 }
 function draw(){
  const cs=cells.map(typ), used=[], marks=[];
  cs.forEach((c,i)=>{const inR=i+1>=from&&i+1<=to; const u=inR?use(c):null; marks.push(!inR?"out":u?"in":"skip"); if(u) used.push({i,...u});});
  // الوسيط الإضافي (بيتكتب مباشرة بالدالة: TRUE بينحسب 1)
  let ex=null; if(extra!==""){const c=typ(extra); if(c.t==="bool") ex={v:c.v?1:0,lab:(c.v?"TRUE":"FALSE")+"→"+(c.v?1:0)+" (مكتوب مباشرة)"}; else if(c.t==="num") ex={v:c.v,lab:fmt(c.v)+" (مكتوب مباشرة)"}; if(fn==="COUNTA"&&c.t!=="blank") ex={v:1,lab:"✔ (مكتوب مباشرة)"};}
  const vals=used.map(u=>u.v).concat(ex?[ex.v]:[]), labs=used.map(u=>`A${u.i+1}: ${u.lab}`).concat(ex?[ex.lab]:[]);
  const sum=vals.reduce((s,v)=>s+v,0); let res, how;
  if(fn==="SUM"){res=fmt(sum); how=vals.length?vals.map(fmt).join(" + ")+" = "+res:"ما في أرقام ← 0";}
  else if(fn==="COUNT"||fn==="COUNTA"){res=String(vals.length); how=`عدّينا ${vals.length} ${fn==="COUNT"?"قيمة رقمية":"خلية مو فاضية"}`;}
  else if(fn==="MIN"||fn==="MINA"){res=vals.length?fmt(Math.min(...vals)):"0"; how=vals.length?`أصغر وحدة بين: ${vals.map(fmt).join("، ")}`:"ما في قيم ← 0";}
  else if(fn==="MAX"||fn==="MAXA"){res=vals.length?fmt(Math.max(...vals)):"0"; how=vals.length?`أكبر وحدة بين: ${vals.map(fmt).join("، ")}`:"ما في قيم ← 0";}
  else if(fn==="PRODUCT"){res=vals.length?fmt(vals.reduce((s,v)=>s*v,1)):"0"; how=vals.length?vals.map(fmt).join(" × ")+" = "+res:"ما في أرقام ← 0";}
  else {res=vals.length?fmt(sum/vals.length):"#DIV/0!"; how=vals.length?`(${vals.map(fmt).join(" + ")}) ÷ ${vals.length} = ${fmt(sum)} ÷ ${vals.length} = ${res}`:"ما في ولا قيمة ← #DIV/0!";}
  const formula=`=${fn}(A${from}:A${to}${extra!==""?","+extra.toUpperCase():""})`;
  root.innerHTML=`<div class="xl-wrap"><table class="xl l5t l2x-col"><tr class="xl-cols"><th></th>${cells.map((_,i)=>`<th>A${i+1}</th>`).join("")}</tr>
   <tr><th>القيمة</th>${cells.map((v,i)=>`<td class="l2x-${marks[i]}"><input class="l2x-cell" dir="ltr" data-c="${i}" value="${esc(v)}" placeholder="فاضية"></td>`).join("")}</tr>
   <tr><th>شو انحسب</th>${cs.map((c,i)=>{const u=used.find(x=>x.i===i);return `<td class="l2x-${marks[i]} l2x-lab"><bdi>${marks[i]==="out"?"برّا النطاق":u?u.lab:(c.t==="blank"?"فاضية: تجاهل":"تجاهل")}</bdi></td>`;}).join("")}</tr></table></div>
  <div class="lab-row"><span class="l5-lbl">النطاق: من</span><select class="l5-in" data-from>${cells.map((_,i)=>`<option ${i+1===from?"selected":""}>${i+1}</option>`).join("")}</select><span class="l5-lbl">لـ</span><select class="l5-in" data-to>${cells.map((_,i)=>`<option ${i+1===to?"selected":""}>${i+1}</option>`).join("")}</select>
   <span class="l5-lbl">وسيط إضافي:</span><select class="l5-in" data-ex>${[["","بلا"],["TRUE","TRUE"],["FALSE","FALSE"],["60","60"]].map(([v,l])=>`<option value="${v}" ${v===extra?"selected":""}>${l}</option>`).join("")}</select></div>
  <div class="lab-row">${Object.keys(FN).map(k=>`<button class="lab-btn ${k===fn?"on":""}" data-fn="${k}">${k}</button>`).join("")}</div>
  <div class="fn-syntax l2x-formula" dir="ltr">${esc(formula)}</div>
  ${msg(`<b>${fn}</b>: ${FN[fn]}.<br>${labs.length?"الداخلين بالحساب: <bdi dir=\"ltr\">"+esc(labs.join(" · "))+"</bdi><br>":""}<b><bdi dir="ltr">${esc(how)}</bdi></b><br>النتيجة: <b><bdi dir="ltr">${esc(res)}</bdi></b>`,"ok")}
  <div class="lab-row"><button class="lab-btn" data-reset>↺ رجّع جدول الدورات</button></div>
  <p class="lab-hint">🎯 تحدّي: احسب بعقلك قبل ما تكبس: <bdi dir="ltr">=SUM(A1:A5,TRUE)</bdi> · <bdi dir="ltr">=MINA(A3:A8)</bdi> · <bdi dir="ltr">=AVERAGEA(A1:A8)</bdi> · <bdi dir="ltr">=COUNT(A1:A8)</bdi>. وبعدين جرّب تغيّر خلية لـ TRUE وشوف مين تأثر.</p>`;
  $$("[data-c]",root).forEach(inp=>inp.onchange=()=>{cells[+inp.dataset.c]=inp.value;draw();});
  $("[data-from]",root).onchange=e=>{from=+e.target.value;if(to<from)to=from;draw();};
  $("[data-to]",root).onchange=e=>{to=+e.target.value;if(from>to)from=to;draw();};
  $("[data-ex]",root).onchange=e=>{extra=e.target.value;draw();};
  $$("[data-fn]",root).forEach(b=>b.onclick=()=>{fn=b.dataset.fn;draw();});
  $("[data-reset]",root).onclick=()=>{cells=["أحمد","-5","20","25","TRUE","","TRUE","FALSE"];from=1;to=8;extra="";draw();};
 }
 draw();
}


/* لينك لفكرة جوّا صندوق مطوي: منفتح كل الصناديق يلي فوقها ومننزل عليها */
function openForHash(){
 const id=decodeURIComponent(location.hash.slice(1)); if(!id) return;
 const el=document.getElementById(id); if(!el) return;
 let d=el.closest("details"); let changed=false;
 while(d){ if(!d.open){d.open=true;changed=true;} d=d.parentElement&&d.parentElement.closest("details"); }
 if(el.tagName==="DETAILS"&&!el.open){el.open=true;changed=true;}
 if(changed) setTimeout(()=>el.scrollIntoView({block:"start"}),30);
}
window.addEventListener("hashchange",openForHash); openForHash();
window.GBS504_solve=solve; // للاختبار
const LABS={"l2-ops":labOps,"l2-fx":labFx};
Object.keys(LABS).forEach(id=>{const el=document.getElementById(id); if(el) try{LABS[id](el);}catch(e){console.error(id,e);}});
})();
