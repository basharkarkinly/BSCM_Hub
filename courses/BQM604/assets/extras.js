/* ============================================================
   BQM604 — مكوّنات تفاعلية إضافية. تعتمد على app.js (shuffle, showFeedback)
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
  const row = document.createElement("div"); row.className = "q-tools";
  row.appendChild(btn);
  row.appendChild(bmkSpeakBtn(() => q.question.replace(/<[^>]+>/g, " ") + ". " + (q.type === "mcq" ? q.options.join(". ") : ""), "🔊 اسمع السؤال"));
  qt.insertAdjacentElement("afterend", row);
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
  bmkPop.querySelector(".term-en").appendChild(bmkSpeakBtn(g.en));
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
    list.querySelectorAll(".gl-card").forEach(c => { const g = items.find(x => x.id === c.id); if(g) c.querySelector(".gl-en").appendChild(bmkSpeakBtn(g.en)); });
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

/* ============================================================
   ألعاب BQM604 (بتشتغل بكل الفصول، والداتا بـ chN-games.js)
   ============================================================ */
function bmkEsc(s){ return String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c])); }
function bmkNorm(w){ return String(w).toLowerCase().replace(/[^a-z0-9%$\-']/g, ""); }

/* 🔊 لفظ إنكليزي من المتصفح نفسو */
function bmkSpeak(text){
  try{
    if(!("speechSynthesis" in window)) return false;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(String(text).replace(/<[^>]+>/g, " ").replace(/_{2,}/g, "blank"));
    u.lang = "en-US"; u.rate = 0.9;
    const v = speechSynthesis.getVoices().find(v => /^en(-|_)/i.test(v.lang));
    if(v) u.voice = v;
    speechSynthesis.speak(u); return true;
  }catch(e){ return false; }
}
function bmkSpeakBtn(text, label){
  const b = document.createElement("button");
  b.type = "button"; b.className = "speak-btn"; b.innerHTML = label || "🔊";
  b.title = "اسمع اللفظ";
  b.addEventListener("click", e => { e.preventDefault(); e.stopPropagation(); bmkSpeak(typeof text === "function" ? text() : text); });
  return b;
}

/* ---------- 1) لاقي الكلمة الغلط ---------- */
function renderWrongWord(id, cfg){
  const root = document.getElementById(id); if(!root) return;
  const items = shuffle(cfg.items.slice());
  let i = 0, score = 0;
  const box = document.createElement("div"); box.className = "g-box"; root.innerHTML = ""; root.appendChild(box);
  const draw = () => {
    if(i >= items.length){
      box.innerHTML = `<div class="g-done"><div class="big">${score} / ${items.length}</div><p>${score === items.length ? "ولا فخ مرق عليك 👏" : "الفخاخ هي نفسها بالامتحان، عيد اللعبة لتثبت."}</p><button class="btn btn-teal" type="button">🔄 العب من جديد</button></div>`;
      box.querySelector("button").onclick = () => renderWrongWord(id, cfg); return;
    }
    const it = items[i];
    const words = it.s.split(/\s+/);
    box.innerHTML = `<div class="g-top"><span>جملة <b>${i + 1}</b> من ${items.length}</span><span>✅ ${score}</span></div>
      <p class="g-hint">${cfg.hint || "اكبس عالكلمة الغلط بالجملة، أو «الجملة صح» إذا ما في غلط:"}</p>
      <div class="g-sent" dir="ltr" lang="en"></div>
      <div class="g-row"><button type="button" class="g-ok">الجملة صح كلها ✅</button></div>
      <div class="g-fb"></div>`;
    const sent = box.querySelector(".g-sent"), fb = box.querySelector(".g-fb");
    sent.appendChild(bmkSpeakBtn(it.s));
    let done = false, tries = 0;
    const finish = (ok) => {
      done = true; if(ok && tries === 0) score++;
      const right = it.wrong ? `الكلمة الغلط: <b dir="ltr">${bmkEsc(it.wrong)}</b> ← الصح <b dir="ltr">${bmkEsc(it.right)}</b>.` : "الجملة صح متل ما هي بالكتاب.";
      fb.className = "g-fb show " + (ok ? "ok" : "no");
      fb.innerHTML = `${ok ? "✔️ برافو!" : "✖️ لا."} ${right} ${it.why || ""} ${it.page ? `<span class="g-pg">📖 ص ${it.page}</span>` : ""}<br><button type="button" class="btn btn-primary g-next">التالي ⬅</button>`;
      fb.querySelector(".g-next").onclick = () => { i++; draw(); };
      if(it.wrong) sent.querySelectorAll(".g-w").forEach(w => { if(bmkNorm(w.textContent) === bmkNorm(it.wrong)){ w.classList.add("bad"); w.insertAdjacentHTML("afterend", `<span class="g-fix">${bmkEsc(it.right)}</span>`); } });
    };
    words.forEach(w => {
      const s = document.createElement("span"); s.className = "g-w"; s.textContent = w;
      s.onclick = () => {
        if(done) return;
        if(it.wrong && bmkNorm(w) === bmkNorm(it.wrong)) finish(true);
        else { tries++; s.classList.add("miss"); setTimeout(() => s.classList.remove("miss"), 500); if(tries >= 2) finish(false); }
      };
      sent.appendChild(s); sent.appendChild(document.createTextNode(" "));
    });
    box.querySelector(".g-ok").onclick = () => { if(done) return; if(!it.wrong) finish(true); else { tries++; finish(false); } };
  };
  draw();
}

/* ---------- 2) صياد الكلمات المفتاح ---------- */
function renderKeywordHunt(id, cfg){
  const root = document.getElementById(id); if(!root) return;
  const items = shuffle(cfg.items.slice());
  let i = 0, score = 0;
  const box = document.createElement("div"); box.className = "g-box"; root.innerHTML = ""; root.appendChild(box);
  const draw = () => {
    if(i >= items.length){
      box.innerHTML = `<div class="g-done"><div class="big">${score} / ${items.length}</div><p>صار عندك عين بتلقط الكلمة اللي بتفضح الجواب 🔑</p><button class="btn btn-teal" type="button">🔄 العب من جديد</button></div>`;
      box.querySelector("button").onclick = () => renderKeywordHunt(id, cfg); return;
    }
    const it = items[i];
    const toks = it.s.split(/\s+/);
    // كل كلمة بتنتمي لأي عبارة مفتاح؟
    const keyOf = new Array(toks.length).fill(-1);
    it.keys.forEach((k, ki) => {
      const kt = k.split(/\s+/).map(bmkNorm);
      for(let a = 0; a + kt.length <= toks.length; a++){
        if(kt.every((w, j) => bmkNorm(toks[a + j]) === w)){ for(let j = 0; j < kt.length; j++) keyOf[a + j] = ki; break; }
      }
    });
    const found = new Set(); let miss = 0;
    box.innerHTML = `<div class="g-top"><span>سؤال <b>${i + 1}</b> من ${items.length}</span><span>✅ ${score}</span></div>
      <p class="g-hint">١) اكبس عالكلمات اللي بتفضح الجواب (<b>${it.keys.length}</b>)، ٢) اختار الجواب:</p>
      <div class="g-sent" dir="ltr" lang="en"></div><div class="g-opts"></div><div class="g-fb"></div>`;
    const sent = box.querySelector(".g-sent"), opts = box.querySelector(".g-opts"), fb = box.querySelector(".g-fb");
    sent.appendChild(bmkSpeakBtn(it.s));
    const spans = toks.map((w, ti) => {
      const s = document.createElement("span"); s.className = "g-w"; s.textContent = w;
      s.onclick = () => {
        if(found.size === it.keys.length) return;
        const k = keyOf[ti];
        if(k < 0){ miss++; s.classList.add("miss"); setTimeout(() => s.classList.remove("miss"), 500); return; }
        found.add(k); spans.forEach((x, xi) => { if(keyOf[xi] === k) x.classList.add("key"); });
        if(found.size === it.keys.length) showOpts();
      };
      sent.appendChild(s); sent.appendChild(document.createTextNode(" ")); return s;
    });
    const showOpts = () => {
      opts.innerHTML = it.options.map((o, oi) => `<button type="button" data-i="${oi}" dir="ltr">${bmkEsc(o)}</button>`).join("");
      opts.querySelectorAll("button").forEach(b => b.onclick = () => {
        const ok = +b.dataset.i === it.answer;
        opts.querySelectorAll("button").forEach(x => { x.disabled = true; if(+x.dataset.i === it.answer) x.classList.add("ok"); });
        if(!ok) b.classList.add("no");
        if(ok && miss <= 1) score++;
        fb.className = "g-fb show " + (ok ? "ok" : "no");
        fb.innerHTML = `${ok ? "✔️ صح!" : "✖️ لا."} <b dir="ltr">${bmkEsc(it.keys.join(" + "))}</b> ← <b dir="ltr">${bmkEsc(it.options[it.answer])}</b>. ${it.why || ""}<br><button type="button" class="btn btn-primary g-next">التالي ⬅</button>`;
        fb.querySelector(".g-next").onclick = () => { i++; draw(); };
      });
    };
  };
  draw();
}

/* ---------- 3) شات: مين حكى هالحكي؟ ---------- */
function renderChatGuess(id, cfg){
  const root = document.getElementById(id); if(!root) return;
  let i = 0, score = 0;
  root.innerHTML = `<div class="chat"><div class="chat-head">${cfg.title}</div><div class="chat-body"></div><div class="chat-ask"></div></div>`;
  const body = root.querySelector(".chat-body"), ask = root.querySelector(".chat-ask");
  if(cfg.intro) body.insertAdjacentHTML("beforeend", `<div class="chat-sys">${cfg.intro}</div>`);
  const next = () => {
    if(i >= cfg.msgs.length){
      ask.innerHTML = `<div class="g-done"><div class="big">${score} / ${cfg.msgs.length}</div><button class="btn btn-teal" type="button">🔄 عيد الاجتماع</button></div>`;
      ask.querySelector("button").onclick = () => renderChatGuess(id, cfg); return;
    }
    const m = cfg.msgs[i];
    body.insertAdjacentHTML("beforeend", `<div class="chat-msg"><span class="av">${m.av || "👤"}</span><div class="bub"><b>${m.who}</b><p>${m.text}</p></div></div>`);
    body.scrollTop = body.scrollHeight;
    ask.innerHTML = `<p class="g-hint">${cfg.ask || "هاد الحكي بيعكس أي توجه؟"}</p><div class="g-opts">${cfg.options.map((o, oi) => `<button type="button" data-i="${oi}" dir="ltr">${bmkEsc(o)}</button>`).join("")}</div><div class="g-fb"></div>`;
    ask.querySelectorAll(".g-opts button").forEach(b => b.onclick = () => {
      const ok = +b.dataset.i === m.answer; if(ok) score++;
      ask.querySelectorAll(".g-opts button").forEach(x => { x.disabled = true; if(+x.dataset.i === m.answer) x.classList.add("ok"); });
      if(!ok) b.classList.add("no");
      const fb = ask.querySelector(".g-fb"); fb.className = "g-fb show " + (ok ? "ok" : "no");
      fb.innerHTML = `${ok ? "✔️" : "✖️"} <b dir="ltr">${bmkEsc(cfg.options[m.answer])}</b>: ${m.why} <br><button type="button" class="btn btn-primary g-next">${i + 1 < cfg.msgs.length ? "الرسالة الجاية ⬅" : "النتيجة"}</button>`;
      body.lastElementChild.insertAdjacentHTML("beforeend", `<span class="chat-tag" dir="ltr">${bmkEsc(cfg.options[m.answer])}</span>`);
      fb.querySelector(".g-next").onclick = () => { i++; next(); };
    });
  };
  next();
}

/* ---------- 4) ركّب التعريف ---------- */
function renderBuildDef(id, cfg){
  const root = document.getElementById(id); if(!root) return;
  const defs = cfg.items;
  let d = 0;
  const draw = () => {
    const it = defs[d];
    let pos = 0, miss = 0;
    root.innerHTML = `<div class="g-box"><div class="g-top"><span>${bmkEsc(it.title)}</span><span>${d + 1} / ${defs.length}</span></div>
      <p class="g-hint">اكبس القطع بالترتيب الصح لتركّب الجملة متل ما هي بالكتاب:</p>
      <div class="bd-out" dir="ltr" lang="en"></div><div class="bd-pool" dir="ltr"></div><div class="g-fb"></div></div>`;
    const out = root.querySelector(".bd-out"), pool = root.querySelector(".bd-pool"), fb = root.querySelector(".g-fb");
    shuffle(it.chunks.map((c, ci) => ({c, ci}))).forEach(o => {
      const b = document.createElement("button"); b.type = "button"; b.textContent = o.c;
      b.onclick = () => {
        if(o.ci === pos){ b.remove(); out.insertAdjacentHTML("beforeend", `<span class="bd-c">${bmkEsc(o.c)}</span> `); pos++;
          if(pos === it.chunks.length){
            fb.className = "g-fb show ok";
            fb.innerHTML = `✔️ ${miss === 0 ? "ولا غلطة! 👏" : `خلصت بـ${miss} غلطات.`} ${it.page ? `<span class="g-pg">📖 ص ${it.page}</span>` : ""} ${it.ar ? `<div style="margin-top:6px">${it.ar}</div>` : ""}<br>`;
            fb.prepend(bmkSpeakBtn(it.chunks.join(" "), "🔊 اسمعها"));
            const nb = document.createElement("button"); nb.className = "btn btn-primary g-next"; nb.type = "button";
            nb.textContent = d + 1 < defs.length ? "التعريف الجاي ⬅" : "🔄 من الأول";
            nb.onclick = () => { d = (d + 1) % defs.length; draw(); }; fb.appendChild(nb);
          }
        } else { miss++; b.classList.add("miss"); setTimeout(() => b.classList.remove("miss"), 450); }
      };
      pool.appendChild(b);
    });
  };
  draw();
}

/* ---------- 6) قبل ما تبلّش: كلمات لازم تعرفها + اختبار 30 ثانية ---------- */
function renderWarmup(id, words){
  const root = document.getElementById(id); if(!root) return;
  root.innerHTML = `<div class="wu-list">${words.map((w, i) => `<div class="wu-w"><span class="en" dir="ltr" lang="en">${bmkEsc(w.en)}</span><span class="ar">${bmkEsc(w.ar)}</span></div>`).join("")}</div>
    <div class="g-row"><button type="button" class="btn btn-primary wu-go">⏱ اختبرني (30 ثانية)</button></div><div class="wu-q"></div>`;
  root.querySelectorAll(".wu-w").forEach((el, i) => el.prepend(bmkSpeakBtn(words[i].en)));
  root.querySelector(".wu-go").onclick = () => {
    const q = root.querySelector(".wu-q"); const order = shuffle(words.slice());
    let k = 0, score = 0, left = 30;
    const timer = setInterval(() => { left--; const t = q.querySelector(".wu-t"); if(t) t.textContent = left; if(left <= 0){ clearInterval(timer); end(); } }, 1000);
    const end = () => { clearInterval(timer); q.innerHTML = `<div class="g-done"><div class="big">${score} / ${order.length}</div><p>${score === order.length ? "جاهز للدرس 💪" : "رجاع ألقي نظرة عالكلمات وجرّب كمان مرة."}</p></div>`; };
    const ask = () => {
      if(k >= order.length) return end();
      const w = order[k];
      const opts = shuffle([w.ar].concat(shuffle(words.filter(x => x !== w)).slice(0, 3).map(x => x.ar)));
      q.innerHTML = `<div class="g-top"><span>⏱ <b class="wu-t">${left}</b> ثانية</span><span>✅ ${score}</span></div><div class="wu-big" dir="ltr" lang="en">${bmkEsc(w.en)}</div><div class="g-opts">${opts.map(o => `<button type="button">${bmkEsc(o)}</button>`).join("")}</div>`;
      q.querySelectorAll(".g-opts button").forEach(b => b.onclick = () => {
        const ok = b.textContent === w.ar; if(ok) score++;
        b.classList.add(ok ? "ok" : "no"); q.querySelectorAll(".g-opts button").forEach(x => x.disabled = true);
        setTimeout(() => { k++; ask(); }, ok ? 350 : 900);
      });
    };
    ask();
  };
}

/* ---------- ورقة ليلة الامتحان ---------- */
function renderCheatSheet(id, sheets){
  const root = document.getElementById(id); if(!root) return;
  root.innerHTML = sheets.map(sh => `
    <div class="block cs-ch" id="cs-${sh.ch}"><h2><span class="idx">${sh.ch}</span> ${sh.title}</h2>
      <table class="cmp cs"><tr><th>إذا شفت بالسؤال…</th><th>الجواب</th></tr>
      ${sh.rows.map(r => `<tr><td dir="ltr" lang="en">${r.k}</td><td dir="ltr" lang="en"><b>${r.a}</b>${r.note ? `<div class="cs-note" dir="rtl">${r.note}</div>` : ""}</td></tr>`).join("")}
      </table>
      ${sh.traps && sh.traps.length ? `<div class="example"><span class="tag">⚠️ فخاخ الصح والغلط</span><ul>${sh.traps.map(t => `<li>${t}</li>`).join("")}</ul></div>` : ""}
    </div>`).join("");
}


/* BQM604 games: concept map, whoami, spot-the-error (mobile-first, big tap targets) */
function renderConceptMap(id, nodes){
  const c=document.getElementById(id); if(!c) return;
  c.innerHTML='<div class="cmap">'+nodes.map((n,i)=>`<button type="button" data-i="${i}">${n.node}</button>`).join('')+'</div><div class="cmap-out">👆 اضغط أي مفهوم لتشوف كيف مربوط بباقي الفصل.</div>';
  const out=c.querySelector('.cmap-out');
  c.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{
    c.querySelectorAll('button').forEach(x=>x.classList.remove('on')); b.classList.add('on');
    const n=nodes[+b.dataset.i]; out.innerHTML=`<b>${n.node}</b><br>${n.link}`;
  }));
}
function renderWhoAmI(id, items){
  const c=document.getElementById(id); if(!c) return; let i=0,h=0;
  function draw(){
    if(i>=items.length){c.innerHTML='<div class="game-card">🎉 خلصت «مين أنا؟» كلها!</div>';return;}
    const it=items[i];
    c.innerHTML=`<div class="game-card"><b>🕵️ مين أنا؟ (${i+1}/${items.length})</b><ul>${it.hints.slice(0,h+1).map(x=>`<li>${x}</li>`).join('')}</ul>
    ${h<it.hints.length-1?'<button class="btn btn-ghost" data-a="hint">تلميح تاني 💡</button>':''}
    <button class="btn btn-primary" data-a="show">اكشف الجواب 👀</button><div class="who-out"></div></div>`;
    const hint=c.querySelector('[data-a=hint]'); if(hint)hint.onclick=()=>{h++;draw();};
    c.querySelector('[data-a=show]').onclick=e=>{c.querySelector('.who-out').innerHTML=`<p>✅ أنا: <b>${it.answer}</b></p><button class="btn btn-teal">التالي ←</button>`;
      c.querySelector('.who-out button').onclick=()=>{i++;h=0;draw();}; e.target.remove();};
  } draw();
}
function renderCheatSheet(id, sheets){
  const root=document.getElementById(id); if(!root) return;
  root.innerHTML=sheets.map(sh=>`<div class="block"><h2><span class="idx">${sh.ch}</span> ${sh.title}</h2><ul>${sh.rows.map(r=>`<li>${r.a}</li>`).join('')}</ul></div>`).join('');
}
function renderSpotError(id, items){
  const c=document.getElementById(id); if(!c) return;
  c.innerHTML=items.map((it,i)=>`<div class="game-card"><b>🔍 صيّد الغلط (${i+1}/${items.length})</b><p>${it.statement}</p><button class="btn btn-ghost">شوف التصحيح</button><div class="spot-out" hidden>✅ ${it.fix}</div></div>`).join('');
  c.querySelectorAll('.game-card').forEach(card=>{const b=card.querySelector('button'),o=card.querySelector('.spot-out');
    b.onclick=()=>{o.hidden=!o.hidden;b.textContent=o.hidden?'شوف التصحيح':'خفي التصحيح';};});
}

/* BQM604 interactive labs */
function labOut(c){return c.querySelector('.lab-out');}
function renderOutlierLab(id){
  const c=document.getElementById(id); if(!c) return;
  const base=[3,4,4,5,3,4,5,4,3,4]; // رضا 10 زبائن عند ماريا
  c.innerHTML='<div class="lab"><b>🧪 مختبر القيمة الشاذة</b><p>رضا 10 زبائن عند ماريا (من 5). حرّك المنزلق وضيف زبوناً واحداً غاضباً أو مبسوطاً على الآخر، وشوف مين بيتحرك أكثر: الوسط أم الوسيط؟</p>'+
  '<label>قيمة الزبون الإضافي: <b class="v">4</b></label><input type="range" min="-20" max="30" step="1" value="4"><div class="lab-out"></div></div>';
  const r=c.querySelector('input'),v=c.querySelector('.v'),o=labOut(c);
  function draw(){const x=+r.value; v.textContent=x; const a=[...base,x].sort((p,q)=>p-q);
    const mean=a.reduce((s,n)=>s+n,0)/a.length, med=a[5];
    o.innerHTML='الوسط الحسابي: <bdi dir="ltr">'+mean.toFixed(2)+'</bdi> · الوسيط: <bdi dir="ltr">'+med+'</bdi><br>'+
    (Math.abs(x-4)>6?'لاحظت؟ الوسط هرب ورا القيمة الشاذة، والوسيط ضل ثابت تقريباً. مشان هيك الوسيط أأمن مع القيم الشاذة. 🎯':'جرّب تودّي المنزلق للآخر (-20 أو 30) وشوف الفرق.');}
  r.addEventListener('input',draw); draw();
}
function renderSigLab(id){
  const c=document.getElementById(id); if(!c) return;
  c.innerHTML='<div class="lab"><b>🧪 منزلق sig — قرّر بنفسك</b><p>ماريا اختبرت فرضية، وطلعت قيمة <bdi dir="ltr">sig</bdi> بالمخرجات. حرّكها وقارنها بمستوى الدلالة <bdi dir="ltr">0.05</bdi>:</p>'+
  '<label><bdi dir="ltr">sig</bdi> = <b class="v">0.030</b></label><input type="range" min="0" max="200" step="1" value="30"><div class="lab-out"></div></div>';
  const r=c.querySelector('input'),v=c.querySelector('.v'),o=labOut(c);
  function draw(){const s=+r.value/1000; v.textContent=s.toFixed(3);
    o.innerHTML=s<0.05?'✅ <bdi dir="ltr">sig &lt; 0.05</bdi>: منرفض فرضية العدم ومنقبل البديلة — في فرق معنوي.':'🟡 <bdi dir="ltr">sig ≥ 0.05</bdi>: ما منرفض فرضية العدم — ما في دليل كافي على فرق معنوي.';}
  r.addEventListener('input',draw); draw();
}
function renderScatterLab(id){
  const c=document.getElementById(id); if(!c) return;
  let pts=[[1,2],[2,3],[3,3],[4,5],[5,6],[6,7],[7,8],[8,9]];
  c.innerHTML='<div class="lab"><b>🧪 اسحب النقاط وشوف r</b><p>كل نقطة زبون عند ماريا: أفقياً رضاه، وعمودياً إنفاقه. اسحب أي نقطة بإصبعك ولاحظ معامل الارتباط <bdi dir="ltr">r</bdi> كيف بيتحرك.</p><div class="pts"></div><div class="lab-out"></div></div>';
  const box=c.querySelector('.pts'),o=labOut(c);
  function rval(){const n=pts.length,mx=pts.reduce((s,p)=>s+p[0],0)/n,my=pts.reduce((s,p)=>s+p[1],0)/n;
    let num=0,dx=0,dy=0; pts.forEach(p=>{num+=(p[0]-mx)*(p[1]-my);dx+=(p[0]-mx)**2;dy+=(p[1]-my)**2;});
    return dx&&dy?num/Math.sqrt(dx*dy):0;}
  function draw(){box.innerHTML=pts.map((p,i)=>'<div class="pt" data-i="'+i+'" style="left:'+(p[0]/10*100)+'%;bottom:'+(p[1]/11*100)+'%"></div>').join('');
    const r=rval(); o.innerHTML='<bdi dir="ltr">r = '+r.toFixed(2)+'</bdi> — '+(r>0.7?'علاقة طردية قوية 💪':r>0.3?'علاقة طردية متوسطة':r>-0.3?'علاقة ضعيفة جداً أو معدومة':r>-0.7?'علاقة عكسية متوسطة':'علاقة عكسية قوية 🔄');
    box.querySelectorAll('.pt').forEach(el=>{el.addEventListener('pointerdown',e=>{e.preventDefault();const i=+el.dataset.i;
      const move=ev=>{const b=box.getBoundingClientRect();
        pts[i][0]=Math.min(10,Math.max(0,(ev.clientX-b.left)/b.width*10));
        pts[i][1]=Math.min(11,Math.max(0,(1-(ev.clientY-b.top)/b.height)*11)); draw();};
      const up=()=>{removeEventListener('pointermove',move);removeEventListener('pointerup',up);};
      addEventListener('pointermove',move); addEventListener('pointerup',up);});});}
  draw();
}
function renderRegLab(id){
  const c=document.getElementById(id); if(!c) return;
  c.innerHTML='<div class="lab"><b>🧪 خط الانحدار بإيدك</b><p>ماريا بدها تتنبأ بإنفاق الزبون من رضاه. حرّك الميل <bdi dir="ltr">b1</bdi> والحد الثابت <bdi dir="ltr">b0</bdi> وشوف التنبؤ عند رضا = 4:</p>'+
  '<label>الميل <bdi dir="ltr">b1</bdi>: <b class="v1">20</b></label><input class="r1" type="range" min="-40" max="60" step="5" value="20">'+
  '<label>الحد الثابت <bdi dir="ltr">b0</bdi>: <b class="v0">10</b></label><input class="r0" type="range" min="-20" max="60" step="5" value="10"><div class="lab-out"></div></div>';
  const r1=c.querySelector('.r1'),r0=c.querySelector('.r0'),o=labOut(c);
  function draw(){c.querySelector('.v1').textContent=r1.value;c.querySelector('.v0').textContent=r0.value;
    const y=+r0.value+ +r1.value*4;
    o.innerHTML='المعادلة: <bdi dir="ltr">y = '+r0.value+' + '+r1.value+'x</bdi><br>عند رضا 4: الإنفاق المتوقع = <bdi dir="ltr">'+y+'</bdi> — '+(+r1.value>0?'كل درجة رضا زيادة بترفع الإنفاق المتوقع بمقدار الميل.':+r1.value<0?'الميل سالب: رضا أعلى، إنفاق متوقع أقل.':'ميل صفر: الرضا ما بيغيّر التنبؤ.');}
  r1.addEventListener('input',draw);r0.addEventListener('input',draw);draw();
}
function renderTestChooser(id, items){
  const c=document.getElementById(id); if(!c) return; let i=0,score=0;
  function draw(){
    if(i>=items.length){c.innerHTML='<div class="lab"><b>🎉 خلصت شجرة القرار!</b><p>نتيجتك: '+score+' من '+items.length+'. القاعدة الذهبية: نوع المتغير وعدد المجموعات وشكل التوزيع بيحددوا الاختبار.</p></div>';return;}
    const it=items[i];
    c.innerHTML='<div class="lab"><b>🌳 أي اختبار أختار؟ ('+(i+1)+'/'+items.length+')</b><p>'+it.q+'</p>'+
      it.options.map((op,j)=>'<button class="btn btn-ghost" data-j="'+j+'">'+op+'</button>').join('')+'<div class="lab-out" hidden></div></div>';
    c.querySelectorAll('button').forEach(b=>b.onclick=()=>{const j=+b.dataset.j,o=labOut(c);o.hidden=false;
      if(j===it.answer)score++;
      o.innerHTML=(j===it.answer?'✅ صح! ':'❌ مو هيك. ')+it.why+'<br><button class="btn btn-teal">التالي ←</button>';
      o.querySelector('button').onclick=()=>{i++;draw();};
      c.querySelectorAll('.lab>button').forEach(x=>x.disabled=true);});
  } draw();
}
