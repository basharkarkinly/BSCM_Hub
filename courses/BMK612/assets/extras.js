/* ============================================================
   BMK612 — مكوّنات تفاعلية إضافية. تعتمد على app.js (shuffle, showFeedback)
   + زر «عربي» تحت كل سؤال، وبطاقات المصطلحات (قاموس المادة)
   ============================================================ */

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
        <div class="x-sort-hint" id="${containerId}-hint">${cfg.hint || "هاي الخاصية لأي نوع شركة؟"}</div>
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


/* ---------- حالة عملية  ---------- */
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



/* ---------- زر «عربي» تحت كل سؤال إنكليزي (بيقلب السؤال والخيارات للعربي وبيرجعهم) ---------- */
function bmkAddArabicToggle(card, q){
  const qt = card.querySelector(".q-text");
  if(!qt || !q.ar) return;
  const enHTML = q.question;
  bmkLinkTerms(qt);
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "ar-toggle";
  btn.innerHTML = "🌐 عربي";
  qt.insertAdjacentElement("afterend", btn);
  let ar = false;
  btn.addEventListener("click", ev => {
    ev.preventDefault(); ev.stopPropagation();
    ar = !ar;
    if(ar){ qt.innerHTML = q.ar.q; qt.dir = "rtl"; qt.lang = "ar"; qt.classList.remove("en"); }
    else { qt.innerHTML = enHTML; qt.dir = "ltr"; qt.lang = "en"; qt.classList.add("en"); bmkLinkTerms(qt); }
    card.querySelectorAll(".opt-list > .opt > span").forEach((sp, i) => {
      if(sp.dataset.en === undefined) sp.dataset.en = sp.textContent;
      const e = sp.dataset.en;
      let t = e;
      if(ar){
        if(q.type === "tf") t = e === "True" ? "صح" : "خطأ";
        else t = (q.ar.o && q.ar.o[e]) || e;
      }
      sp.textContent = t;
      sp.dir = ar ? "rtl" : "ltr"; sp.lang = ar ? "ar" : "en";
    });
    btn.innerHTML = ar ? "🌐 English" : "🌐 عربي";
    btn.classList.toggle("on", ar);
  });
}

/* ---------- قاموس المادة: بطاقة المصطلح (تعريف إنكليزي + معناه بالعربي) ---------- */
function bmkGloss(){ return (typeof GLOSSARY !== "undefined" && Array.isArray(GLOSSARY)) ? GLOSSARY : []; }
function bmkGlossById(id){ return bmkGloss().find(g => g.id === id); }

let bmkPop = null;
function bmkShowTerm(id, anchor){
  const g = bmkGlossById(id);
  if(!g) return;
  if(!bmkPop){
    bmkPop = document.createElement("div");
    bmkPop.className = "term-pop";
    bmkPop.setAttribute("role", "dialog");
    document.body.appendChild(bmkPop);
    document.addEventListener("click", e => {
      if(bmkPop.classList.contains("show") && !bmkPop.contains(e.target) && !e.target.closest(".term")) bmkPop.classList.remove("show");
    });
    document.addEventListener("keydown", e => { if(e.key === "Escape") bmkPop.classList.remove("show"); });
  }
  const pre = (window.SITE_PREFIX || "");
  bmkPop.innerHTML = `
    <button class="term-x" type="button" aria-label="سكّر">✕</button>
    <div class="term-en" dir="ltr" lang="en">${g.en}</div>
    <div class="term-ar">${g.ar}</div>
    <div class="term-def" dir="ltr" lang="en">${g.def}</div>
    ${g.defAr ? `<div class="term-defar">${g.defAr}</div>` : ""}
    <a class="term-more" href="${pre}pages/glossary.html#${g.id}">📚 قاموس المادة</a>`;
  bmkPop.querySelector(".term-x").addEventListener("click", () => bmkPop.classList.remove("show"));
  bmkPop.classList.add("show");
  // مكان البطاقة: تحت الكلمة، وعالموبايل بتطلع من تحت الشاشة (CSS)
  const r = anchor.getBoundingClientRect();
  if(window.innerWidth > 640){
    const w = Math.min(360, window.innerWidth - 24);
    let left = r.left + r.width / 2 - w / 2;
    left = Math.max(12, Math.min(left, window.innerWidth - w - 12));
    bmkPop.style.left = left + "px";
    bmkPop.style.top = (window.scrollY + r.bottom + 8) + "px";
  } else { bmkPop.style.left = ""; bmkPop.style.top = ""; }
}

document.addEventListener("click", e => {
  const t = e.target.closest(".term");
  if(!t || !t.dataset.g) return;
  e.preventDefault(); e.stopPropagation();
  bmkShowTerm(t.dataset.g, t);
}, true);

/* بيربط المصطلحات تلقائياً بنص السؤال الإنكليزي (أطول تطابق أولاً) */
function bmkLinkTerms(el){
  const list = [];
  bmkGloss().forEach(g => [g.en].concat(g.aka || []).forEach(k => list.push({k, id:g.id})));
  if(!list.length || el.querySelector(".term")) return;
  list.sort((a, b) => b.k.length - a.k.length);
  const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const re = new RegExp("\\b(" + list.map(o => esc(o.k)).join("|") + ")\\b", "gi");
  const used = new Set();
  const walk = node => {
    if(node.nodeType === 3){
      const txt = node.nodeValue; re.lastIndex = 0;
      if(!re.test(txt)) return;
      re.lastIndex = 0;
      const frag = document.createDocumentFragment();
      let last = 0, m;
      while((m = re.exec(txt))){
        const hit = list.find(o => o.k.toLowerCase() === m[1].toLowerCase());
        if(!hit || used.has(hit.id)) continue;
        used.add(hit.id);
        frag.appendChild(document.createTextNode(txt.slice(last, m.index)));
        const sp = document.createElement("span");
        sp.className = "term"; sp.dataset.g = hit.id; sp.textContent = m[1];
        frag.appendChild(sp);
        last = m.index + m[1].length;
      }
      if(last === 0) return;
      frag.appendChild(document.createTextNode(txt.slice(last)));
      node.parentNode.replaceChild(frag, node);
    } else if(node.nodeType === 1 && !node.classList.contains("term")){
      Array.from(node.childNodes).forEach(walk);
    }
  };
  walk(el);
}

/* ---------- صفحة «قاموس المادة» ---------- */
function renderGlossary(containerId){
  const root = document.getElementById(containerId);
  if(!root) return;
  const items = bmkGloss().slice();
  const chs = (typeof COURSE_CHAPTERS !== "undefined" ? COURSE_CHAPTERS : []).filter(c => items.some(g => g.ch === c.num));
  root.innerHTML = `
    <div class="gl-tools">
      <input type="search" class="gl-search" placeholder="🔎 دوّر بالإنكليزي أو بالعربي… (مثلاً leverage أو الرافعة)" dir="auto">
      <div class="gl-chips"><button type="button" class="keyword-chip on" data-ch="all">الكل · ${items.length}</button>${chs.map(c => `<button type="button" class="keyword-chip" data-ch="${c.num}">الفصل ${c.num} · ${items.filter(g => g.ch === c.num).length}</button>`).join("")}</div>
    </div>
    <div class="gl-list"></div>
    <p class="gl-empty" hidden>ما لقينا هالمصطلح. جرّب كلمة تانية.</p>`;
  const list = root.querySelector(".gl-list");
  const norm = s => String(s).toLowerCase().replace(/[ً-ْ]/g, "").replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي");
  let ch = "all", q = "";
  const draw = () => {
    const sel = items.filter(g => (ch === "all" || String(g.ch) === ch) && (!q || norm([g.en, g.ar, g.def, g.defAr || ""].concat(g.aka || []).join(" ")).includes(norm(q))));
    sel.sort((a, b) => a.ch - b.ch || a.en.localeCompare(b.en));
    list.innerHTML = sel.map(g => `
      <div class="gl-card" id="${g.id}">
        <div class="gl-top"><span class="gl-en" dir="ltr" lang="en">${g.en}</span><span class="gl-ch">الفصل ${g.ch}</span></div>
        <div class="gl-ar">${g.ar}</div>
        <div class="gl-def" dir="ltr" lang="en">${g.def}</div>
        ${g.defAr ? `<div class="gl-defar">${g.defAr}</div>` : ""}
        ${g.ref ? `<a class="gl-ref" href="${(window.SITE_PREFIX || "") + g.ref}">↩ شوفو بالدرس</a>` : ""}
      </div>`).join("");
    root.querySelector(".gl-empty").hidden = sel.length > 0;
  };
  root.querySelector(".gl-search").addEventListener("input", e => { q = e.target.value.trim(); draw(); });
  root.querySelectorAll(".gl-chips button").forEach(b => b.addEventListener("click", () => {
    root.querySelectorAll(".gl-chips button").forEach(x => x.classList.remove("on"));
    b.classList.add("on"); ch = b.dataset.ch; draw();
  }));
  draw();
  if(location.hash){
    const t = document.getElementById(location.hash.slice(1));
    if(t){ t.classList.add("gl-hit"); setTimeout(() => t.scrollIntoView({block:"center"}), 60); }
  }
}
