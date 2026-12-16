/* GMA402 — ويدجتات إضافية: حالة عملية، فرز، ترتيب، «حلها معي»/مثال شامل، ومختبرات الإحصاء */
function xFmt(n){ return Number(n).toLocaleString("en-US"); }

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

function renderMathProblem(containerId, cfg){
  const root = document.getElementById(containerId);
  let idx, clean;
  function start(){ idx = 0; clean = 0; draw(); }
  function draw(){
    root.innerHTML = `
      <div class="gp">
        <div class="gp-head"><span class="gp-tag">${cfg.tag || "🧩 حلها معي"}</span><h4>${cfg.title}</h4></div>
        <div class="gp-scenario">${cfg.scenario}</div>
        <div class="gp-board" id="${containerId}-board"></div>
        <div class="gp-step" id="${containerId}-step"></div>
      </div>`;
    drawStep();
  }
  function drawStep(){
    if(idx >= cfg.steps.length) return finish();
    const s = cfg.steps[idx], total = cfg.steps.length;
    const box = document.getElementById(`${containerId}-step`);
    let wrong = false, done = false, picked = -1;
    box.innerHTML = `
      <div class="gp-prog"><span>الخطوة <b>${idx + 1}</b> من <b>${total}</b></span><div class="x-sort-bar"><div style="width:${(idx / total) * 100}%"></div></div></div>
      <div class="gp-q">${s.q}</div>
      <div class="gp-input"></div>
      <div class="gp-msg"></div>
      <div class="gp-actions">
        <button class="btn btn-teal" data-a="check">تحقق ✓</button>
        <button class="btn btn-ghost" data-a="hint">💡 تلميح</button>
        <button class="btn btn-ghost" data-a="show">👁️ ورجيني الحل</button>
      </div>`;
    const inEl = box.querySelector(".gp-input"), msg = box.querySelector(".gp-msg");
    const btn = a => box.querySelector(`[data-a="${a}"]`);
    let inp;
    if(s.type === "num"){
      inEl.innerHTML = `<input type="text" inputmode="decimal" class="gp-num" placeholder="اكتب الناتج (مثلاً 3 أو 3/4)" autocomplete="off">`;
      inp = inEl.querySelector("input");
      inp.addEventListener("keydown", e => { if(e.key === "Enter") btn("check").click(); });
    } else {
      inEl.innerHTML = `<div class="gp-opts">${s.options.map((o, i) => `<button type="button" class="gp-opt" data-i="${i}">${o}</button>`).join("")}</div>`;
      inEl.querySelectorAll(".gp-opt").forEach(b => b.addEventListener("click", () => {
        if(done) return;
        picked = Number(b.dataset.i);
        inEl.querySelectorAll(".gp-opt").forEach(x => x.classList.toggle("sel", x === b));
      }));
    }
    const isRight = () => s.type === "num"
      ? Math.abs(xParseMath(inp.value) - s.answer) <= (s.tol ?? 1e-6)
      : picked === s.answer;
    function complete(usedHelp){
      done = true;
      if(!usedHelp && !wrong) clean++;
      if(s.type === "num"){ inp.disabled = true; if(usedHelp) inp.value = s.shown ?? String(s.answer); }
      else inEl.querySelectorAll(".gp-opt").forEach((x, i) => { x.disabled = true; x.classList.toggle("right", i === s.answer); });
      ["check","hint","show"].forEach(a => btn(a).style.display = "none");
      msg.className = "gp-msg ok";
      msg.innerHTML = (usedHelp ? "👁️ هيك الحل:" : wrong ? "✓ صح بالنهاية!" : "✓ صح!") + `<div class="gp-explain">${xSolLines(s.explain)}</div>`;
      const val = s.result.value ?? (s.shown ?? String(s.answer));
      document.getElementById(`${containerId}-board`).insertAdjacentHTML("beforeend",
        `<div class="gp-chip"><b>${s.result.label}</b><span>${val}</span></div>`);
      const a = document.createElement("div");
      a.className = "gp-actions";
      a.innerHTML = `<button class="btn btn-primary">${idx + 1 >= total ? "شوف النتيجة 🎯" : "الخطوة التالية ←"}</button>`;
      a.querySelector("button").addEventListener("click", () => { idx++; drawStep(); });
      box.appendChild(a);
    }
    btn("check").addEventListener("click", () => {
      if(done) return;
      if(isRight()) return complete(false);
      wrong = true;
      msg.className = "gp-msg no";
      msg.innerHTML = s.wrongMsg || "مو تمام، جرّب تاني أو اطلب تلميح.";
    });
    btn("hint").addEventListener("click", () => { msg.className = "gp-msg hint"; msg.innerHTML = "💡 " + (s.hint || "راجع القاعدة بالدرس."); });
    btn("show").addEventListener("click", () => { if(!done) complete(true); });
  }
  function finish(){
    const total = cfg.steps.length;
    document.getElementById(`${containerId}-step`).innerHTML = `
      <div class="gp-final">
        <div class="big">${clean} / ${total}</div>
        <p>${clean === total ? "ممتاز! حليتها كلها من أول محاولة بلا مساعدة 🔥" : clean >= total - 1 ? "قريب كتير! 👏" : "شفت الحل خطوة خطوة؛ أعد المسألة وجرّب لحالك 💪"}</p>
        ${cfg.finish || ""}
        <button class="btn btn-ghost" id="${containerId}-again">🔄 أعد المسألة</button>
      </div>`;
    document.getElementById(`${containerId}-again`).addEventListener("click", start);
    if(clean === total && typeof launchConfetti === "function") launchConfetti();
  }
  start();
}

function xParseMath(s){
  const ar = "٠١٢٣٤٥٦٧٨٩";
  let t = String(s).trim().replace(/[٠-٩]/g, d => ar.indexOf(d)).replace(/[−–]/g, "-").replace(/[٫,]/g, ".").replace(/\s+/g, "");
  const m = t.match(/^(-?\d+(?:\.\d+)?)\/(-?\d+(?:\.\d+)?)$/);
  if(m) return Number(m[1]) / Number(m[2]);
  return /^-?\d+(?:\.\d+)?$/.test(t) ? Number(t) : NaN;
}
/* نفس قاعدة بنك الأسئلة: كل خطوة بسطر، والسهم ← بالنص بيصير سطر جديد مع ⬇ بين السطور */

function xSolLines(html){
  const parts = String(html).split("←").map(p => p.trim()).filter(Boolean);
  if(parts.length < 2) return html;
  const mathOnly = p => /^\\\(/.test(p) && !/[\u0600-\u06FF]/.test(p.replace(/\\\(.*?\\\)/g, ""));
  return `<div class="sol">${parts.map((p, i) =>
    (i ? `<div class="sol-arrow">⬇</div>` : "") + `<div class="sol-step${mathOnly(p) ? " m" : ""}">${p}</div>`).join("")}</div>`;
}

/* ---------- مختبر سحب العينات: منتظمة (فترة السحب k) + طبقية (نسبة كل طبقة) ----------
   cfg = { N, n, s, strata:[{name, size}], sn } */
function renderSampleLab(containerId, cfg){
  const root = document.getElementById(containerId);
  const fx = v => Number.isInteger(v) ? xFmt(v) : xFmt(Math.round(v * 100) / 100);
  root.innerHTML = `
  <div class="lab">
    <div class="lab-head"><span class="lab-tag">🧪 مختبر العينات</span><b>${cfg.title || "جرّب بإيدك: كيف بتطلع العينة؟"}</b></div>
    <div class="lab-tabs"><button class="on" data-t="sys">📏 المنتظمة</button><button data-t="str">🧱 الطبقية</button></div>
    <div class="lab-pane" data-p="sys">
      <div class="lab-row">
        <label>حجم المجتمع N <input type="number" min="2" max="100000" value="${cfg.N}" data-k="N"></label>
        <label>حجم العينة n <input type="number" min="1" value="${cfg.n}" data-k="n"></label>
        <label>وحدة البدء s <input type="number" min="1" value="${cfg.s}" data-k="s"></label>
      </div>
      <div class="lab-out" data-o="sys"></div>
    </div>
    <div class="lab-pane" data-p="str" hidden>
      <div class="lab-row" data-o="strin"></div>
      <div class="lab-row"><label>حجم العينة n <input type="number" min="1" value="${cfg.sn}" data-k="sn"></label></div>
      <div class="lab-out" data-o="str"></div>
    </div>
  </div>`;
  const $ = s => root.querySelector(s);
  root.querySelectorAll(".lab-tabs button").forEach(b => b.addEventListener("click", () => {
    root.querySelectorAll(".lab-tabs button").forEach(x => x.classList.toggle("on", x === b));
    root.querySelectorAll(".lab-pane").forEach(p => p.hidden = p.dataset.p !== b.dataset.t);
  }));
  $('[data-o="strin"]').innerHTML = cfg.strata.map((s, i) =>
    `<label>${s.name} <input type="number" min="0" value="${s.size}" data-st="${i}"></label>`).join("");
  function sys(){
    const N = +$('[data-k="N"]').value, n = +$('[data-k="n"]').value, s = +$('[data-k="s"]').value;
    const o = $('[data-o="sys"]');
    if(!(N > 0 && n > 0 && n <= N)) { o.innerHTML = "⚠️ لازم يكون n أصغر من N أو بيساويه."; return; }
    const k = N / n;
    if(!Number.isInteger(k)) { o.innerHTML = `فترة السحب <b class="ltr">k = ${xFmt(N)} ÷ ${xFmt(n)} = ${fx(k)}</b> مو عدد صحيح. بالكتاب الأمثلة دايماً بتقسم تمام، فجرّب أرقام بتقسم.`; return; }
    if(s < 1 || s > k) { o.innerHTML = `⚠️ وحدة البدء لازم تنختار عشوائياً من <b>أول فترة سحب</b>، يعني من 1 لـ ${xFmt(k)}.`; return; }
    const list = []; for(let i = 0; i < n; i++) list.push(s + i * k);
    const show = list.length > 12 ? list.slice(0, 6).map(xFmt).join("، ") + "، …، " + list.slice(-2).map(xFmt).join("، ") : list.map(xFmt).join("، ");
    let grid = "";
    if(N <= 200){
      grid = `<div class="lab-grid">${Array.from({length:N}, (_, i) => `<span class="${list.includes(i + 1) ? "pick" : ""}${(i + 1) <= k ? " first" : ""}">${i + 1}</span>`).join("")}</div><div class="lab-note">🟨 أول فترة سحب (منها منختار s عشوائياً) · 🟩 مفردات العينة</div>`;
    }
    o.innerHTML = `<div class="calc-lbl">① فترة السحب</div><div class="m calc">k = N ÷ n = ${xFmt(N)} ÷ ${xFmt(n)} = ${xFmt(k)}</div>
      <div class="calc-lbl">② المفردة التانية</div><div class="m calc">s + k = ${xFmt(s)} + ${xFmt(k)} = ${xFmt(s + k)}</div>
      <div class="calc-lbl">③ آخر مفردة</div><div class="m calc">s + (n − 1)k = ${xFmt(s)} + ${xFmt(n - 1)} × ${xFmt(k)} = ${xFmt(s + (n - 1) * k)}</div>
      <div class="lab-list">🟩 العينة: <b class="ltr">${show}</b></div>${grid}`;
  }
  function str(){
    const sizes = cfg.strata.map((_, i) => +root.querySelector(`[data-st="${i}"]`).value);
    const N = sizes.reduce((a, b) => a + b, 0), n = +$('[data-k="sn"]').value;
    const o = $('[data-o="str"]');
    if(!(N > 0 && n > 0 && n <= N)) { o.innerHTML = "⚠️ لازم يكون n أصغر من N أو بيساويه."; return; }
    let h = `<div class="calc-lbl">① حجم المجتمع = مجموع الطبقات</div><div class="m calc">N = ${sizes.map(xFmt).join(" + ")} = ${xFmt(N)}</div><div class="calc-lbl">② حصة كل طبقة: nᵢ = n × Nᵢ ÷ N</div>`;
    let tot = 0;
    cfg.strata.forEach((s, i) => { const v = n * sizes[i] / N; tot += v; h += `<div class="m calc">${s.name}: ${xFmt(n)} × ${xFmt(sizes[i])} ÷ ${xFmt(N)} = ${fx(v)}</div>`; });
    h += `<div class="lab-list">✅ المجموع = <b class="ltr">${fx(tot)}</b> = n (تأكيد إنو الحساب صح)</div>`;
    o.innerHTML = h;
  }
  root.querySelectorAll("input").forEach(i => i.addEventListener("input", () => { sys(); str(); }));
  sys(); str();
}
