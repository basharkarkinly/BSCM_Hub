/* ============================================================
   BMN502 — مكوّنات تفاعلية إضافية (فرز، حالة عملية، ترتيب، مختبر التكاليف، خريطة التعادل). تعتمد على app.js (shuffle, launchConfetti)
   ============================================================ */

function xFmt(n){ return Number(n).toLocaleString("en-US"); }

/* ---------- لعبة التصنيف: اضغط على الفئة الصحيحة لكل بطاقة ----------
   cfg = { buckets:[{key,label}], items:[{text, bucket, why}] } */
function renderSortGame(containerId, cfg){
  const root = document.getElementById(containerId);
  const buckets = cfg.buckets;
  let queue, idx, mistakes, placed, locked;

  function start(){
    queue = shuffle(cfg.items);
    idx = 0; mistakes = 0; locked = false;
    placed = {}; buckets.forEach(b => placed[b.key] = []);
    draw();
  }

  function draw(){
    if(idx >= queue.length){ return finish(); }
    const cur = queue[idx];
    root.innerHTML = `
      <div class="x-sort">
        <div class="x-sort-top">
          <span>بطاقة <b>${idx + 1}</b> من <b>${queue.length}</b></span>
          <div class="x-sort-bar"><div style="width:${(idx / queue.length) * 100}%"></div></div>
          <span>أخطاء: <b>${mistakes}</b></span>
        </div>
        <div class="x-sort-card" id="${containerId}-card">${cur.text}</div>
        <div class="x-sort-btns">
          ${buckets.map(b => `<button data-k="${b.key}">${b.label}</button>`).join("")}
        </div>
        <div class="x-sort-hint" id="${containerId}-hint">${cfg.hint || "لوين بتنتمي هالبطاقة؟"}</div>
      </div>`;
    const card = document.getElementById(`${containerId}-card`);
    const hint = document.getElementById(`${containerId}-hint`);
    root.querySelectorAll(".x-sort-btns button").forEach(btn => {
      btn.addEventListener("click", () => {
        if(locked) return;
        if(btn.dataset.k === cur.bucket){
          locked = true;
          card.classList.add("ok");
          hint.innerHTML = `✓ <b>صح!</b> ${cur.why || ""}`;
          placed[cur.bucket].push(cur.text);
          root.querySelectorAll(".x-sort-btns button").forEach(b => b.disabled = true);
          setTimeout(() => { idx++; locked = false; draw(); }, 1400);
        } else {
          mistakes++;
          card.classList.remove("no"); void card.offsetWidth; card.classList.add("no");
          btn.disabled = true;
          hint.innerHTML = `✕ لا، جرّب فئة تانية.`;
          root.querySelector(".x-sort-top b:last-of-type").textContent = mistakes;
        }
      });
    });
  }

  function finish(){
    const total = queue.length;
    const msg = mistakes === 0 ? "ولا غلطة! 🔥" : mistakes <= 2 ? "ممتاز، قريب كتير 👏" : "كمّل تدريب وبتصير أحسن 💪";
    root.innerHTML = `
      <div class="x-sort"><div class="x-sort-done">
        <div class="big">${total - Math.min(mistakes, total)} / ${total}</div>
        <p>${msg} — عدد الأخطاء: ${mistakes}</p>
        <div class="x-sort-buckets">
          ${buckets.map(b => `<div><h5>${b.label}</h5><ul>${placed[b.key].map(t => `<li>${t}</li>`).join("")}</ul></div>`).join("")}
        </div>
        <button class="btn btn-teal" style="margin-top:14px;" id="${containerId}-again">🔄 العب من جديد</button>
      </div></div>`;
    document.getElementById(`${containerId}-again`).addEventListener("click", start);
    if(mistakes <= 1 && typeof launchConfetti === "function") launchConfetti();
  }

  start();
}



function renderCaseStudy(containerId, caseObj){
  const container = document.getElementById(containerId);
  container.innerHTML = `
    <div class="case-card">
      <span class="case-tag">📌 حالة عملية</span>
      <h4>${caseObj.title}</h4>
      <p class="case-scenario">${caseObj.scenario}</p>
      <p class="case-question"><b>${caseObj.question}</b></p>
      <div class="opt-list" id="${containerId}-opts"></div>
      <div class="feedback" id="${containerId}-fb"></div>
    </div>
  `;
  const optsEl = document.getElementById(`${containerId}-opts`);
  const fb = document.getElementById(`${containerId}-fb`);
  const shuffledOptions = shuffle(caseObj.options.map((opt,i)=>({opt, isCorrect: i===caseObj.answerIndex})));
  shuffledOptions.forEach((o) => {
    const el = document.createElement("label");
    el.className = "opt";
    el.innerHTML = `<input type="radio" name="${containerId}-case"> <span>${o.opt}</span>`;
    el.addEventListener("click", () => {
      if(el.classList.contains("locked-answer")) return;
      Array.from(optsEl.children).forEach(c => c.classList.add("locked-answer"));
      el.classList.add("selected", o.isCorrect ? "correct" : "wrong");
      if(!o.isCorrect){
        const correctEl = Array.from(optsEl.children).find((c,i2)=> shuffledOptions[i2].isCorrect);
        if(correctEl) correctEl.classList.add("correct");
      }
      showFeedback(fb, o.isCorrect, caseObj.explanation, null, null);
    });
    optsEl.appendChild(el);
  });
  const resetBtn = document.createElement("button");
  resetBtn.className = "btn btn-ghost btn-reset";
  resetBtn.style.marginTop = "14px";
  resetBtn.textContent = "🔄 جرّب الحالة من جديد";
  resetBtn.addEventListener("click", () => renderCaseStudy(containerId, caseObj));
  container.querySelector(".case-card").appendChild(resetBtn);
}


/* ============================================================
   🔢 رتّب الخطوات — اضغط على الخطوات بالترتيب الصحيح
   cfg = { title, hint, steps:["…","…"], finish }
   ============================================================ */
function renderOrderGame(containerId, cfg){
  const root = document.getElementById(containerId);
  let done, pool, mistakes;
  function reset(){ done = []; mistakes = 0; pool = shuffle(cfg.steps.map((t, i) => ({ t, i }))); draw(); }
  function draw(){
    const fin = done.length === cfg.steps.length;
    root.innerHTML = `
      <div class="eqs og">
        <div class="eqs-head"><span class="gp-tag">🔢 رتّب</span><h4>${cfg.title}</h4></div>
        <ol class="og-done">${done.map(i => `<li>${cfg.steps[i]}</li>`).join("")}${fin ? "" : `<li class="og-next">؟</li>`}</ol>
        ${fin ? `<div class="eqs-msg ok">✅ <b>رتّبتها كلها!</b> عدد الأخطاء: ${mistakes}. ${cfg.finish || ""}</div><button type="button" class="btn btn-teal og-again">🔁 عيد</button>`
              : `<p class="eqs-hint">${cfg.hint || "اضغط على الخطوة الجاية بالترتيب."}</p><div class="eqs-tray">${pool.filter(p => !done.includes(p.i)).map(p => `<button type="button" class="eqs-chip og-chip" data-i="${p.i}">${p.t}</button>`).join("")}</div><div class="eqs-msg" id="${containerId}-msg"></div>`}
      </div>`;
    root.querySelectorAll(".og-chip").forEach(b => b.addEventListener("click", () => {
      const i = +b.dataset.i;
      if(i === done.length){ done.push(i); if(done.length === cfg.steps.length && typeof launchConfetti === "function") launchConfetti(); draw(); }
      else { mistakes++; b.classList.remove("shake"); void b.offsetWidth; b.classList.add("shake");
        const m = document.getElementById(`${containerId}-msg`); m.className = "eqs-msg bad"; m.innerHTML = "❌ مو هي الخطوة الجاية، فكّر شو لازم يصير قبلها."; }
    }));
    const a = root.querySelector(".og-again"); if(a) a.addEventListener("click", reset);
  }
  reset();
}

/* ============================================================
   📈 خريطة التعادل التفاعلية — غيّر السعر والمتغيرة والثابتة وشوف نقطة التعادل
   cfg = { title, price, vc, fixed, qty, max }
   ============================================================ */


/* ============================================================
   BMN502 — أدوات جديدة: مين بيدفع الدين؟ · الميزانية يلي بتتحرّك · كمّل الخطوة
   ============================================================ */

/* ⚖️ مين بيدفع الدين؟ — حسب الشكل القانوني (حالة المقرر 6-1) */


/* 🧾 الميزانية يلي بتتحرّك — صافي رأس المال العامل بأنواعه + الحاجة + الخزينة */


/* ✍️ كمّل الخطوة — مسألة دورة بأرقام جديدة، كل خطوة بتنفتح بس تكون اللي قبلها صح */


/* ===== مسطرة الدورة النقدية: تخزين + تحصيل − سداد ===== */


/* ===== مختبر EOQ: حرّك حجم الطلبية وشوف التكاليف ===== */


/* ===== ⏳ خط الزمن: قيمة حالية / مستقبلية لتدفقات ===== */


/* BMN502 interactive labs — سامي الحدق */
function labOut(c){return c.querySelector('.lab-out');}
function sliderLab(id,title,intro,label,min,max,step,val,draw){
  const c=document.getElementById(id); if(!c) return;
  c.innerHTML='<div class="lab"><b>'+title+'</b><p>'+intro+'</p><label>'+label+': <b class="v"></b></label><input type="range" min="'+min+'" max="'+max+'" step="'+step+'" value="'+val+'"><div class="lab-out"></div></div>';
  const r=c.querySelector('input'),v=c.querySelector('.v'),o=labOut(c);
  function go(){draw(+r.value,v,o);} r.addEventListener('input',go); go();
}
function fmt(x){return Math.round(x).toLocaleString('en-US');}







/* ---------- قاموس المادة وورقة ليلة الامتحان ---------- */



/* BMN502: English questions/options; separate clicks translate question vs options */
(function(){
  function pools(){var out=[];for(var i=1;i<=11;i++){var p=window['CH'+i+'_POOL'];if(p)out=out.concat(p);}return out;}
  function label(kind,shown){return kind==='q'?(shown?'🌐 أخفِ ترجمة السؤال':'🌐 ترجم السؤال'):(shown?'🌐 أخفِ ترجمة الأجوبة':'🌐 ترجم الأجوبة');}
  function sync(quiz,kind,shown){
    quiz.querySelectorAll('.ar-'+kind+'-translation').forEach(function(el){el.classList.toggle('show',shown);});
    quiz.querySelectorAll('.lang-btn[data-kind="'+kind+'"]').forEach(function(b){b.textContent=label(kind,shown);b.setAttribute('aria-expanded',shown?'true':'false');});
  }
  function enhance(){
    var quiz=document.getElementById('quiz-container'); if(!quiz||quiz.dataset.langReady)return;
    var map={}; pools().forEach(function(q){map[q.question]=q;});
    if(!Object.keys(map).length)return;
    quiz.dataset.langReady='1';
    var bar=document.createElement('div');bar.className='lang-bar';
    bar.innerHTML='<b>🌐 الترجمة العربية بكبستين منفصلتين</b><p>السؤال والخيارات بالإنكليزي متل الامتحان. كبسة لترجمة السؤال، وكبسة تانية لترجمة الأجوبة بأسئلة الاختيار بس؛ الصح والغلط ترجمة سؤال بس.</p>';
    ['q','opts'].forEach(function(kind){
      var btn=document.createElement('button');btn.type='button';btn.className='lang-btn '+(kind==='q'?'q':'opts');
      btn.dataset.kind=kind;btn.setAttribute('aria-expanded','false');
      btn.textContent=kind==='q'?'🌐 ترجم كل الأسئلة':'🌐 ترجم كل الأجوبة';
      var shown=false;
      btn.onclick=function(){shown=!shown;sync(quiz,kind,shown);
        btn.textContent=kind==='q'?(shown?'🌐 أخفِ ترجمة كل الأسئلة':'🌐 ترجم كل الأسئلة'):(shown?'🌐 أخفِ ترجمة كل الأجوبة':'🌐 ترجم كل الأجوبة');};
      bar.appendChild(btn);
    });
    quiz.parentNode.insertBefore(bar,quiz);
    function makeBtn(kind,target){
      var b=document.createElement('button');b.type='button';b.className='lang-btn '+(kind==='q'?'q':'opts');
      b.dataset.kind=kind;b.setAttribute('aria-expanded','false');b.textContent=label(kind,false);
      b.onclick=function(){var shown=!target.classList.contains('show');target.classList.toggle('show',shown);
        b.textContent=label(kind,shown);b.setAttribute('aria-expanded',shown?'true':'false');};
      return b;
    }
    new MutationObserver(function(){
      quiz.querySelectorAll('*').forEach(function(el){
        if(el.children.length||el.dataset.langDone)return;
        var q=map[(el.textContent||'').trim()]; if(!q)return;
        el.dataset.langDone='1';
        if(q.examLikely){var bd=document.createElement('span');bd.className='exam-badge';
          bd.textContent='⭐ احتمال تجي بالفحص'; el.parentNode.insertBefore(bd,el);}
        var qTr=document.createElement('div');qTr.className='ar-translation ar-q-translation';qTr.textContent=q.question_ar;
        var oTr=document.createElement('div');oTr.className='ar-translation ar-opts-translation';
        (q.options_ar||[]).forEach(function(o,i){var line=document.createElement('p');
          var letter=document.createElement('bdi');letter.dir='ltr';letter.textContent='ABCDEFG'[i]+'. ';
          line.appendChild(letter);line.appendChild(document.createTextNode(o));oTr.appendChild(line);});
        var qBtn=makeBtn('q',qTr);
        var ref=el.nextSibling;
        var nodes=[qBtn,qTr];
        if(q.type!=='tf'){var oBtn=makeBtn('opts',oTr);nodes.push(oBtn,oTr);}
        nodes.forEach(function(node){el.parentNode.insertBefore(node,ref);});
      });
    }).observe(quiz,{childList:true,subtree:true});
  }
  document.addEventListener('DOMContentLoaded',enhance); enhance();
})();

/* Sami infographic lightbox */
(function(){
  function init(){
    var cards=document.querySelectorAll('[data-sami-info]');
    if(!cards.length||document.querySelector('.sami-modal'))return;
    var modal=document.createElement('div');modal.className='sami-modal';modal.setAttribute('aria-hidden','true');
    modal.innerHTML='<div class="sami-bar"><span>🖼️ إنفوغرافيك سامي الحدق</span><span><button type="button" data-z="in">➕ تكبير</button> <button type="button" data-z="out">➖ تصغير</button> <button type="button" data-z="close">✕ إغلاق</button></span></div><div class="sami-zoom"></div>';
    document.body.appendChild(modal);
    var zw=modal.querySelector('.sami-zoom'),scale=1;
    function open(card){zw.innerHTML='';var c=card.cloneNode(true);c.removeAttribute('data-sami-info');c.style.cursor='default';zw.appendChild(c);scale=1;zw.style.transform='scale(1)';modal.classList.add('open');modal.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';}
    function close(){modal.classList.remove('open');modal.setAttribute('aria-hidden','true');document.body.style.overflow='';}
    cards.forEach(function(card){card.addEventListener('click',function(){open(card);});
      card.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();open(card);}});});
    modal.addEventListener('click',function(e){if(e.target===modal)close();
      var z=e.target.getAttribute&&e.target.getAttribute('data-z');if(!z)return;
      if(z==='close')close();else{scale=Math.min(2.2,Math.max(.6,scale+(z==='in'?.2:-.2)));zw.style.transform='scale('+scale+')';}});
    document.addEventListener('keydown',function(e){if(e.key==='Escape')close();});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
