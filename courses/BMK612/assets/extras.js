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
   ألعاب BMK612 (بتشتغل بكل الفصول، والداتا بـ chN-games.js)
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

/* ---------- الفصل 2: مختبر هوفستيد (تبويب لكل بعد + لعبة تصنيف الدول حسب أمثلة الكتاب) ---------- */
function renderHofstedeLab(id){
  const root = document.getElementById(id); if(!root) return;
  const D = [
    {k:"pd", t:"Power distance", ar:"مسافة السلطة", def:"The degree of inequality among people that is viewed as being acceptable.", hi:"High", lo:"Low",
     items:[["Malaysia","hi"],["Russia","hi"],["Mexico","hi"],["India","hi"],["China","hi"],["Germany","lo"],["UK","lo"]]},
    {k:"ind", t:"Individualism / Collectivism", ar:"الفردية / الجماعية", def:"The degree to which individuals in a society are integrated into groups.", hi:"Individualist", lo:"Collectivist",
     items:[["US","hi"],["Europe","hi"],["Japan","lo"],["Other Asian countries","lo"]]},
    {k:"ua", t:"Uncertainty avoidance", ar:"تجنّب عدم التأكد", def:"Some cultures try to control the future; others feel less threatened by ambiguity and let the future happen.", hi:"High", lo:"Low",
     items:[["Poland","hi"],["Russia","hi"],["Argentina","hi"],["China","lo"],["Malaysia","lo"]]},
    {k:"mas", t:"Masculinity", ar:"الذكورية / الأنثوية", def:"'Male' values (assertiveness, status, success) vs 'female' values (solidarity, environment, quality of life).", hi:"Masculine", lo:"Feminine",
     items:[["Hungary","hi"],["Australia","hi"],["Spain","lo"],["Taiwan","lo"],["The Netherlands","lo"],["Scandinavian countries","lo"]]},
    {k:"lto", t:"Long-term orientation", ar:"طويل / قصير الأمد", def:"Long-term: present and future, preparing for it. Short-term: values of the past, traditions, low saving.", hi:"Long-term", lo:"Short-term",
     items:[["Japanese companies: R&D even in tough times","hi"],["Focus on quarterly profits","lo"],["Time-honored traditions, wary of change","lo"],["Market share as a long-term metric","hi"]]},
  ];
  root.innerHTML = `<div class="hof-lab"><h3 style="margin:14px 0 8px">🧪 مختبر هوفستيد: صنّف أمثلة الكتاب</h3>
    <div class="hof-tabs">${D.map((d, i) => `<button type="button" data-i="${i}" dir="ltr">${d.t}</button>`).join("")}</div>
    <div class="hof-body"></div></div>`;
  const body = root.querySelector(".hof-body");
  const show = i => {
    root.querySelectorAll(".hof-tabs button").forEach((b, j) => b.classList.toggle("on", i === j));
    const d = D[i];
    body.innerHTML = `<div class="hof-def"><b>${d.ar}</b><span dir="ltr" lang="en">${d.def}</span></div><div id="${id}-sort"></div>`;
    body.querySelector(".hof-def b").appendChild(bmkSpeakBtn(d.t + ". " + d.def));
    renderSortGame(`${id}-sort`, {
      hint: "وين بيجي هالمثال حسب الكتاب؟",
      buckets: [{key:"hi", label:d.hi}, {key:"lo", label:d.lo}],
      items: d.items.map(([n, b]) => ({text: n, bucket: b, why: `${n} ← ${b === "hi" ? d.hi : d.lo} (${d.t})`}))
    });
  };
  root.querySelectorAll(".hof-tabs button").forEach(b => b.onclick = () => show(+b.dataset.i));
  show(0);
}

/* ---------- الفصل 2: خريطة الألوان ---------- */
function renderColorMap(id, colors){
  const root = document.getElementById(id); if(!root) return;
  let score = 0, done = 0;
  root.innerHTML = `<p class="g-hint">اكبس عكل لون وجاوب: شو بيعني حسب الكتاب؟</p><div class="cm-sw"></div><div class="cm-q"></div><div class="cm-score"></div>`;
  const sw = root.querySelector(".cm-sw"), q = root.querySelector(".cm-q"), sc = root.querySelector(".cm-score");
  colors.forEach((c, i) => {
    const b = document.createElement("button"); b.type = "button"; b.className = "cm-c";
    b.innerHTML = `<span style="background:${c.color}"></span><b dir="ltr">${c.name}</b>`;
    b.onclick = () => {
      if(b.classList.contains("done")) return;
      sw.querySelectorAll(".cm-c").forEach(x => x.classList.remove("on")); b.classList.add("on");
      q.innerHTML = `<div class="g-box"><b>${c.q}</b><div class="g-opts">${c.options.map((o, oi) => `<button type="button" data-i="${oi}">${bmkEsc(o)}</button>`).join("")}</div><div class="g-fb"></div></div>`;
      q.querySelectorAll(".g-opts button").forEach(ob => ob.onclick = () => {
        const ok = +ob.dataset.i === c.answer; if(ok) score++; done++;
        q.querySelectorAll(".g-opts button").forEach(x => { x.disabled = true; if(+x.dataset.i === c.answer) x.classList.add("ok"); });
        if(!ok) ob.classList.add("no");
        const fb = q.querySelector(".g-fb"); fb.className = "g-fb show " + (ok ? "ok" : "no");
        fb.innerHTML = `${ok ? "✔️" : "✖️"} <span dir="ltr">${c.why}</span>`;
        b.classList.add("done", ok ? "good" : "bad");
        sc.innerHTML = done === colors.length ? `<div class="g-done"><div class="big">${score} / ${colors.length}</div><button class="btn btn-teal" type="button">🔄 من جديد</button></div>` : `جاوبت ${done} من ${colors.length}`;
        const rb = sc.querySelector("button"); if(rb) rb.onclick = () => renderColorMap(id, colors);
      });
    };
    sw.appendChild(b);
  });
}

/* ---------- الفصل 6: ميزان مخاطرة طرق الدفع (مين بيتحمّل الخطر؟) ---------- */
function renderPaymentMeter(id){
  const root = document.getElementById(id); if(!root) return;
  const M = [
    {k:"Cash in advance", ex:5, im:95, when:"لما مخاطر الائتمان عالية، أو قيود الصرف بتأخّر المصاري، أو المصدّر ما بدو يبيع بالدين.", note:"المستورد بيدفع قبل الشحن، فالخطر كلو عليه."},
    {k:"Letter of credit (L/C)", ex:20, im:45, bank:35, when:"شاري جديد أو خطر عالي، والطرفين بدهن ضمان.", note:"البنك بيحط جدارتو الائتمانية مكان المستورد، وبيدفع لما المستندات تطابق الـL/C."},
    {k:"Draft (documentary collection)", ex:75, im:25, when:"صفقات قيمتها قليلة لأنو رسوم البنك أقل من L/C.", note:"كل خطر عدم الدفع على المصدّر، والبنوك وسطاء بلا خطر (sight / arrival / date draft)."},
    {k:"Open account", ex:95, im:5, when:"رقابة الصرف قليلة والعلاقة قديمة (متل البيع لفروع الشركة).", note:"الدفع بعد التسليم، وما في التزام ملموس، فالخطر الأكبر عالمصدّر."},
  ];
  root.innerHTML = `<div class="pm"><h3 style="margin:16px 0 6px">⚖️ ميزان المخاطرة: مين بيتحمّل الخطر بكل طريقة؟</h3>
    <p class="g-hint">حرّك المؤشر بين طرق الدفع وشوف خطر المصدّر («هاديا») مقابل خطر المستورد.</p>
    <input type="range" min="0" max="3" step="1" value="0" class="pm-range" aria-label="طريقة الدفع">
    <div class="pm-ticks" dir="ltr">${M.map(m => `<span>${m.k.split(" (")[0]}</span>`).join("")}</div>
    <div class="pm-card"></div>
    <div class="pm-quiz"></div></div>`;
  const card = root.querySelector(".pm-card"), range = root.querySelector(".pm-range");
  const draw = i => {
    const m = M[i];
    card.innerHTML = `<div class="pm-name" dir="ltr">${m.k}</div>
      <div class="pm-bar"><span class="ex" style="width:${m.ex}%">${m.ex >= 15 ? "خطر المصدّر " + m.ex + "%" : ""}</span>${m.bank ? `<span class="bk" style="width:${m.bank}%">البنك</span>` : ""}<span class="im" style="width:${m.im}%">${m.im >= 15 ? "خطر المستورد " + m.im + "%" : ""}</span></div>
      <p><b>إمتى؟</b> ${m.when}</p><p><b>ليش؟</b> ${m.note}</p>
      <p class="g-pg">النسب للتوضيح بس، مو من الكتاب. المطلوب تعرف مين عليه الخطر.</p>`;
  };
  range.oninput = () => draw(+range.value); draw(0);
  // اختبار صغير
  const Q = [
    {q:"الطريقة اللي بتنقل كل خطر عدم الدفع عالمصدّر؟", a:2},
    {q:"الطريقة اللي البنك فيها بيحط جدارتو مكان المستورد؟", a:1},
    {q:"الطريقة الأنسب لما قيود الصرف بتأخّر المصاري؟", a:0},
    {q:"الطريقة اللي أكبر عيب فيها «absence of tangible obligation»؟", a:3},
  ];
  let k = 0, sc = 0;
  const qz = root.querySelector(".pm-quiz");
  const ask = () => {
    if(k >= Q.length){ qz.innerHTML = `<div class="g-done"><div class="big">${sc} / ${Q.length}</div><button class="btn btn-teal" type="button">🔄 من جديد</button></div>`; qz.querySelector("button").onclick = () => { k = 0; sc = 0; ask(); }; return; }
    qz.innerHTML = `<div class="g-box"><b>${Q[k].q}</b><div class="g-opts">${M.map((m, i) => `<button type="button" data-i="${i}" dir="ltr">${m.k}</button>`).join("")}</div><div class="g-fb"></div></div>`;
    qz.querySelectorAll(".g-opts button").forEach(b => b.onclick = () => {
      const ok = +b.dataset.i === Q[k].a; if(ok) sc++;
      qz.querySelectorAll(".g-opts button").forEach(x => { x.disabled = true; if(+x.dataset.i === Q[k].a) x.classList.add("ok"); });
      if(!ok) b.classList.add("no");
      range.value = Q[k].a; draw(Q[k].a);
      const fb = qz.querySelector(".g-fb"); fb.className = "g-fb show " + (ok ? "ok" : "no");
      fb.innerHTML = `${ok ? "✔️ صح" : "✖️ لا"}: <b dir="ltr">${M[Q[k].a].k}</b><br><button type="button" class="btn btn-primary g-next">التالي ⬅</button>`;
      fb.querySelector(".g-next").onclick = () => { k++; ask(); };
    });
  };
  ask();
}

/* ---------- الفصل 7: سلّم الدخول (التزام الموارد ← التحكم والخطر والمرونة) + اختار لهاديا ---------- */
function renderEntryLadder(id){
  const root = document.getElementById(id); if(!root) return;
  const L = [
    {k:"Indirect exporting", c:1, ctl:"قليل أو معدوم", flex:"عالية", note:"وسيط ببلدك، والتزام موارد قليل كتير."},
    {k:"Direct exporting", c:2, ctl:"أكتر من غير المباشر", flex:"عالية", note:"بتبيع مباشرة، وfeedback أكتر من السوق."},
    {k:"Licensing / Contract manufacturing", c:3, ctl:"قليل (لازم تراقب الجودة)", flex:"متوسطة", note:"طريقة وسطية (intermediate)، والمتجنّب للمخاطرة بيحبها."},
    {k:"Franchising", c:3, ctl:"مو كامل على الفروع", flex:"متوسطة", note:"توسع بأقل استثمار، وخطر سياسي محدود."},
    {k:"Joint venture", c:4, ctl:"محدود، وممكن خلافات", flex:"قليلة", note:"بيقسم الخطر والكلفة مع شريك."},
    {k:"Wholly owned subsidiary (FDI)", c:5, ctl:"الأعلى", flex:"الأقل (الأغلى والأصعب تتغير)", note:"أوسع شكل للدخول، وأكبر التزام وتعرّض للمخاطر."},
  ];
  const S = [
    {s:"المدير متجنّب للمخاطرة وبدو التزام موارد قليل كتير.", ok:[0,1,2]},
    {s:"خطر البلد عالي جداً والطلب مش مضمون.", ok:[0,1]},
    {s:"السوق كبير وعم يكبر و«هاديا» بدها أكبر تحكم ممكن ومستعدة تصرف.", ok:[5]},
    {s:"المسافة الثقافية كبيرة، وبدها تقسم الخطر مع شريك محلي بيعرف السوق.", ok:[4]},
    {s:"بدها تتوسع بسرعة بكافيهات بأقل استثمار من عندها.", ok:[3]},
  ];
  root.innerHTML = `<div class="ld"><h3 style="margin:16px 0 6px">🪜 سلّم الدخول: كل ما طلعت درجة، زاد التزام الموارد</h3>
    <p class="g-hint">اكبس عالدرجة لتشوف التحكم والمرونة، وبعدين جرّب «اختار لهاديا».</p>
    <div class="ld-steps">${L.map((l, i) => `<button type="button" class="ld-step" data-i="${i}" style="--lv:${l.c}"><span class="lv">${"▮".repeat(l.c)}</span><b dir="ltr">${l.k}</b></button>`).join("")}</div>
    <div class="ld-info"></div><div class="ld-game"></div></div>`;
  const info = root.querySelector(".ld-info");
  const showStep = i => {
    root.querySelectorAll(".ld-step").forEach((b, j) => b.classList.toggle("on", i === j));
    const l = L[i];
    info.innerHTML = `<div class="g-box"><b dir="ltr">${l.k}</b><p>🔒 <b>التحكم:</b> ${l.ctl} · 🔁 <b>المرونة:</b> ${l.flex}</p><p>${l.note}</p></div>`;
  };
  root.querySelectorAll(".ld-step").forEach(b => b.onclick = () => showStep(+b.dataset.i));
  showStep(0);
  const g = root.querySelector(".ld-game");
  let k = 0, sc = 0;
  const ask = () => {
    if(k >= S.length){ g.innerHTML = `<div class="g-done"><div class="big">${sc} / ${S.length}</div><button class="btn btn-teal" type="button">🔄 من جديد</button></div>`; g.querySelector("button").onclick = () => { k = 0; sc = 0; ask(); }; return; }
    g.innerHTML = `<div class="g-box"><b>☕ اختار لهاديا (${k + 1}/${S.length}):</b><p>${S[k].s}</p><p class="g-hint">اكبس عالدرجة المناسبة بالسلّم فوق.</p><div class="g-fb"></div></div>`;
    root.querySelectorAll(".ld-step").forEach(b => b.onclick = () => {
      const i = +b.dataset.i; showStep(i);
      const ok = S[k].ok.includes(i); if(ok) sc++;
      const fb = g.querySelector(".g-fb"); fb.className = "g-fb show " + (ok ? "ok" : "no");
      fb.innerHTML = `${ok ? "✔️ مناسبة" : "✖️ مو الأنسب"}. الأنسب حسب الكتاب: <b dir="ltr">${S[k].ok.map(j => L[j].k).join(" / ")}</b><br><button type="button" class="btn btn-primary g-next">التالي ⬅</button>`;
      fb.querySelector(".g-next").onclick = () => { k++; root.querySelectorAll(".ld-step").forEach(x => x.onclick = () => showStep(+x.dataset.i)); ask(); };
      root.querySelectorAll(".ld-step").forEach(x => x.onclick = () => showStep(+x.dataset.i));
    });
  };
  ask();
}

/* ---------- الفصل 8: شبكة المنتج × الترويج (2×2) + حط حالات هاديا ---------- */
function renderProductGrid(id){
  const root = document.getElementById(id); if(!root) return;
  const C = {
    ee:{n:"Dual extension", ex:"Apple iPhone · CPC (فشل الشوربات الناشفة)", d:"نفس المنتج + نفس الإعلان: رخيصة بس خطرة."},
    ea:{n:"Product extension / Communication adaptation", ex:"LUX (UK موحّد، الهند لمسة محلية)", d:"المنتج نفسو، الترويج بيتعدّل."},
    ae:{n:"Product adaptation / Communication extension", ex:"الأجهزة الكهربائية والفولتاج", d:"المنتج بيتعدّل، الإعلان أو الاسم نفسو."},
    aa:{n:"Dual adaptation", ex:"Nike بالصين (إعلان + تسعير)", d:"المنتج والترويج بيتعدّلوا."},
  };
  const cases = [
    {t:"نفس كيس «هاديا» ونفس إعلان الضيافة بالكويت", k:"ee"},
    {t:"نفس القهوة ببرلين، والإعلان عن «دفا الشتا»", k:"ea"},
    {t:"كبسولات للألمان، ونفس الشعار والإعلان", k:"ae"},
    {t:"عبوات صغيرة بنكهة أخف لليابان، وإعلان جديد كلياً", k:"aa"},
  ];
  root.innerHTML = `<div class="pg"><h3 style="margin:10px 0 6px">🔲 شبكة المنتج × الترويج</h3><p class="g-hint">اكبس عالمربع لتشوف الاستراتيجية ومثال الكتاب، وبعدين حط حالة «هاديا» بمربعها.</p>
    <div class="pg-wrap"><div class="pg-axis-y">المنتج</div>
    <div class="pg-grid">
      <div class="pg-h"></div><div class="pg-h">الترويج: نفسو<br><small dir="ltr">Extension</small></div><div class="pg-h">الترويج: متعدّل<br><small dir="ltr">Adaptation</small></div>
      <div class="pg-h">نفسو<br><small dir="ltr">Extension</small></div><button type="button" class="pg-c" data-k="ee"></button><button type="button" class="pg-c" data-k="ea"></button>
      <div class="pg-h">متعدّل<br><small dir="ltr">Adaptation</small></div><button type="button" class="pg-c" data-k="ae"></button><button type="button" class="pg-c" data-k="aa"></button>
    </div></div>
    <p class="g-pg">+ الاستراتيجية الخامسة <b dir="ltr">Innovation</b>: منتج جديد لأسواق كبيرة بالدول الأقل تطوراً.</p>
    <div class="pg-task g-box"></div></div>`;
  root.querySelectorAll(".pg-c").forEach(b => { const c = C[b.dataset.k]; b.innerHTML = `<b dir="ltr">${c.n}</b><span>${c.d}</span><small>📖 ${c.ex}</small>`; });
  const task = root.querySelector(".pg-task");
  let i = 0, sc = 0;
  const ask = () => {
    root.querySelectorAll(".pg-c").forEach(x => x.classList.remove("ok", "no"));
    if(i >= cases.length){ task.innerHTML = `<div class="g-done"><div class="big">${sc} / ${cases.length}</div><button class="btn btn-teal" type="button">🔄 من جديد</button></div>`; task.querySelector("button").onclick = () => { i = 0; sc = 0; ask(); }; return; }
    task.innerHTML = `<b>☕ حالة ${i + 1}/${cases.length}:</b> ${cases[i].t}<div class="g-fb"></div>`;
  };
  root.querySelectorAll(".pg-c").forEach(b => b.onclick = () => {
    if(i >= cases.length) return;
    const fb = task.querySelector(".g-fb"); if(!fb || fb.classList.contains("show")) return;
    const ok = b.dataset.k === cases[i].k; if(ok) sc++;
    b.classList.add(ok ? "ok" : "no"); root.querySelector(`.pg-c[data-k="${cases[i].k}"]`).classList.add("ok");
    fb.className = "g-fb show " + (ok ? "ok" : "no");
    fb.innerHTML = `${ok ? "✔️ صح" : "✖️ لا"}: <b dir="ltr">${C[cases[i].k].n}</b><br><button type="button" class="btn btn-primary g-next">التالي ⬅</button>`;
    fb.querySelector(".g-next").onclick = () => { i++; ask(); };
  });
  ask();
}

/* ---------- عام (الفصول 5، 10، 12): بطاقات خيارات + «اختار لهاديا» ---------- */
function renderPicker(id, cfg){
  const root = document.getElementById(id); if(!root || !cfg) return;
  const O = cfg.options, C = cfg.cases;
  root.innerHTML = `<div class="pk"><h3 style="margin:16px 0 6px">${cfg.title}</h3><p class="g-hint">${cfg.hint || ""}</p>
    <div class="pk-opts">${O.map((o, i) => `<button type="button" class="pk-o" data-i="${i}"><span class="ic">${o.icon || "▫️"}</span><b dir="ltr">${o.k}</b></button>`).join("")}</div>
    <div class="pk-info"></div><div class="pk-game"></div></div>`;
  const info = root.querySelector(".pk-info"), btns = root.querySelectorAll(".pk-o");
  const show = i => { btns.forEach((b, j) => b.classList.toggle("on", i === j)); info.innerHTML = `<div class="g-box"><b dir="ltr">${O[i].k}</b><p style="margin:6px 0 0">${O[i].d}</p></div>`; };
  const browse = () => btns.forEach(b => b.onclick = () => show(+b.dataset.i));
  browse(); show(0);
  const g = root.querySelector(".pk-game");
  let k = 0, sc = 0;
  const ask = () => {
    browse();
    if(k >= C.length){ g.innerHTML = `<div class="g-done"><div class="big">${sc} / ${C.length}</div><button class="btn btn-teal" type="button">🔄 من جديد</button></div>`; g.querySelector("button").onclick = () => { k = 0; sc = 0; ask(); }; return; }
    g.innerHTML = `<div class="g-box"><b>☕ اختار لهاديا (${k + 1}/${C.length}):</b><p>${C[k].s}</p><p class="g-hint">اكبس عالخيار المناسب فوق.</p><div class="g-fb"></div></div>`;
    btns.forEach(b => b.onclick = () => {
      const i = +b.dataset.i; show(i);
      const ok = i === C[k].a; if(ok) sc++;
      const fb = g.querySelector(".g-fb"); fb.className = "g-fb show " + (ok ? "ok" : "no");
      fb.innerHTML = `${ok ? "✔️ صح" : "✖️ لا"}: <b dir="ltr">${O[C[k].a].k}</b><br>${C[k].why || ""}<br><button type="button" class="btn btn-primary g-next">التالي ⬅</button>`;
      fb.querySelector(".g-next").onclick = () => { k++; ask(); };
      browse();
    });
  };
  ask();
}

/* ---------- الفصل 9: حاسبة تصاعد السعر (Price escalation) + طرق المواجهة ---------- */
function renderPriceEscalation(id){
  const root = document.getElementById(id); if(!root) return;
  const base = 10;   // سعر الكيس من المحمصة بدمشق ($)
  const steps = [
    {k:"Shipping + insurance + packing", ar:"شحن وتأمين وتغليف", type:"add", v:2},
    {k:"Tariff (25% on landed value)", ar:"رسوم جمركية 25%", type:"pct", v:25},
    {k:"Importer margin (20%)", ar:"هامش المستورد 20%", type:"pct", v:20, mid:true},
    {k:"Wholesaler margin (20%)", ar:"هامش تاجر الجملة 20%", type:"pct", v:20, mid:true},
    {k:"Retailer margin (40%)", ar:"هامش بائع المفرق 40%", type:"pct", v:40, mid:true},
  ];
  const fixes = [
    {k:"Rationalizing the distribution process", ar:"نقلّل حلقات التوزيع: منشيل تاجر الجملة", f:s => { s.skip = 3; }},
    {k:"Lowering the export price from the factory", ar:"منخفّض سعر المحمصة من 10$ لـ8$، فبيقلّ أثر المضاعفة بكل الهوامش", f:s => { s.base = 8; }},
    {k:"Establishing local production", ar:"منحمّص محلياً بالسوق: مافي شحن دولي ولا جمرك عالمنتج النهائي", f:s => { s.local = true; }},
    {k:"Pressurizing channel members", ar:"منضغط عالوسطاء ليقبلوا هامش أقل (كل هامش بينزل للنص)", f:s => { s.half = true; }},
  ];
  root.innerHTML = `<div class="pe"><h3 style="margin:16px 0 6px">📈 حاسبة تصاعد السعر: كيس «هاديا» من دمشق لرف ببرلين</h3>
    <p class="g-hint">شوف كيف كل تكلفة وهامش بيكبّروا السعر، وبعدين جرّب طرق المواجهة الأربعة من الكتاب (اكبس أكتر من وحدة).</p>
    <div class="pe-fix">${fixes.map((f, i) => `<button type="button" class="pe-b" data-i="${i}" dir="ltr">${f.k}</button>`).join("")}</div>
    <div class="pe-out"></div><p class="g-pg">الأرقام للتوضيح بس، مو من الكتاب. المطلوب تفهم إنو الهوامش بتتضاعف فوق بعض (multiplier effect).</p></div>`;
  const on = new Set();
  const calc = () => {
    const s = {base, skip:-1, local:false, half:false};
    on.forEach(i => fixes[i].f(s));
    let p = s.base, rows = [`<tr><td>سعر المحمصة <small dir="ltr">ex-factory</small></td><td></td><td><bdi dir="ltr">$${p.toFixed(2)}</bdi></td></tr>`];
    steps.forEach((st, i) => {
      let note = "";
      if(s.local && i < 2){ rows.push(`<tr class="off"><td>${st.ar}</td><td>🏭 إنتاج محلي</td><td dir="ltr">—</td></tr>`); return; }
      if(i === s.skip){ rows.push(`<tr class="off"><td>${st.ar}</td><td>✂️ انشالت الحلقة</td><td dir="ltr">—</td></tr>`); return; }
      let v = st.v; if(s.half && st.mid){ v = v / 2; note = "هامش أقل"; }
      const add = st.type === "add" ? v : p * v / 100; p += add;
      rows.push(`<tr><td>${st.ar}${note ? ` <small>(${note})</small>` : ""}</td><td><bdi dir="ltr">+$${add.toFixed(2)}</bdi></td><td><bdi dir="ltr">$${p.toFixed(2)}</bdi></td></tr>`);
    });
    const x = p / base;
    root.querySelector(".pe-out").innerHTML = `<table class="cmp pe-t">${rows.join("")}</table>
      <div class="pe-res">السعر عالرف: <b dir="ltr">$${p.toFixed(2)}</b> · يعني <b>${x.toFixed(1)}×</b> سعر المحمصة الأصلي</div>
      ${on.size ? `<div class="g-fb show ok">${[...on].map(i => "✔️ " + fixes[i].ar).join("<br>")}</div>` : ""}`;
  };
  root.querySelectorAll(".pe-b").forEach(b => b.onclick = () => { const i = +b.dataset.i; on.has(i) ? on.delete(i) : on.add(i); b.classList.toggle("on", on.has(i)); calc(); });
  calc();
}
