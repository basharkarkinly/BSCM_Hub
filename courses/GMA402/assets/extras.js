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
      ? Math.abs(xParseMath(inp.value, s.answer) - s.answer) <= (s.tol ?? 1e-6)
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

function xParseMath(s, target){
  const ar = "٠١٢٣٤٥٦٧٨٩";
  let t = String(s).trim().replace(/[٠-٩]/g, d => ar.indexOf(d)).replace(/[−–]/g, "-").replace(/٫/g, ".").replace(/[\s٬]+/g, "");
  const pct = /[%٪]$/.test(t);
  if(pct) t = t.slice(0, -1);
  const val = x => {
    const m = x.match(/^(-?\d+(?:\.\d+)?)\/(-?\d+(?:\.\d+)?)$/);
    if(m) return Number(m[1]) / Number(m[2]);
    return /^-?\d+(?:\.\d+)?$/.test(x) ? Number(x) : NaN;
  };
  // الفاصلة ممكن تكون عشرية (3,5) أو فاصلة آلاف (2,950)، و25% ممكن تنكتب 0.25: مناخد القراءة الأقرب للجواب
  const reads = [val(t.replace(/,/g, "."))];
  if(/^-?[1-9]\d{0,2}(,\d{3})+(\.\d+)?$/.test(t)) reads.unshift(val(t.replace(/,/g, "")));
  if(pct) reads.push(...reads.map(v => v / 100));
  const ok = reads.filter(v => !isNaN(v));
  if(!ok.length) return NaN;
  return target === undefined ? ok[0] : ok.reduce((a, b) => Math.abs(b - target) < Math.abs(a - target) ? b : a);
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

/* ---------- مختبر عرض البيانات النوعية: تكرار نسبي ومئوي + زاوية القطاع + أعمدة ودائرة ----------
   cfg = { title, unit, items:[{name, value}] } */
const X_COLORS = ["#0E7490", "#F59E0B", "#7C3AED", "#16A34A", "#DC2626", "#2563EB", "#DB2777"];
function xR(v, d){ const p = Math.pow(10, d ?? 2); return Math.round(v * p) / p; }
function renderChartLab(containerId, cfg){
  const root = document.getElementById(containerId);
  root.innerHTML = `
  <div class="lab">
    <div class="lab-head"><span class="lab-tag">🧪 مختبر الرسوم</span><b>${cfg.title}</b></div>
    <div class="lab-row">${cfg.items.map((it, i) => `<label>${it.name} <input type="number" min="0" value="${it.value}" data-i="${i}"></label>`).join("")}</div>
    <div class="lab-out" data-o="t"></div>
    <div class="ch-wrap"><div class="ch-box" data-o="bar"></div><div class="ch-box" data-o="pie"></div></div>
  </div>`;
  const $ = s => root.querySelector(s);
  function run(){
    const v = cfg.items.map((_, i) => Math.max(0, +root.querySelector(`[data-i="${i}"]`).value || 0));
    const S = v.reduce((a, b) => a + b, 0);
    if(!S){ $('[data-o="t"]').innerHTML = "⚠️ لازم يكون في قيمة وحدة على الأقل."; return; }
    let rows = cfg.items.map((it, i) => `<tr><td><span class="ch-dot" style="background:${X_COLORS[i % 7]}"></span>${it.name}</td><td class="ltr">${xFmt(v[i])}</td><td class="ltr">${xR(v[i] / S, 3)}</td><td class="ltr">${xR(v[i] / S * 100)}%</td><td class="ltr">${xR(v[i] / S * 360)}°</td></tr>`).join("");
    rows += `<tr class="tot"><td>المجموع</td><td class="ltr">${xFmt(S)}</td><td class="ltr">1</td><td class="ltr">100%</td><td class="ltr">360°</td></tr>`;
    const i0 = 0;
    $('[data-o="t"]').innerHTML = `<div class="tbl-wrap"><table class="cmp lab-t"><tr><th>الصنف</th><th>التكرار f</th><th>النسبي f ÷ Σf</th><th>المئوي</th><th>زاوية القطاع</th></tr>${rows}</table></div>
      <div class="calc-lbl">مثلاً زاوية «${cfg.items[i0].name}»: (التكرار ÷ المجموع) × 360</div>
      <div class="m calc">${xFmt(v[i0])} ÷ ${xFmt(S)} × 360 = ${xR(v[i0] / S * 360)}°</div>`;
    // bars
    const W = 300, H = 190, mx = Math.max(...v), n = v.length, bw = 200 / n * 0.6, gap = 200 / n;
    let b = `<svg viewBox="0 0 ${W} ${H}" class="ch-svg" role="img" aria-label="أعمدة بيانية"><line x1="40" y1="160" x2="290" y2="160" stroke="#94a3b8"/><line x1="40" y1="10" x2="40" y2="160" stroke="#94a3b8"/><text x="34" y="164" text-anchor="end" font-size="10">0</text><text x="34" y="24" text-anchor="end" font-size="10">${xFmt(mx)}</text>`;
    v.forEach((x, i) => { const h = mx ? x / mx * 140 : 0, X = 55 + i * gap * 1.15; b += `<rect x="${X}" y="${160 - h}" width="${bw * 1.15}" height="${h}" fill="${X_COLORS[i % 7]}" rx="3"/><text x="${X + bw * .57}" y="${155 - h}" text-anchor="middle" font-size="10" font-weight="700">${xFmt(x)}</text><text x="${X + bw * .57}" y="176" text-anchor="middle" font-size="10">${cfg.items[i].name}</text>`; });
    $('[data-o="bar"]').innerHTML = `<div class="ch-cap">📊 أعمدة بسيطة (المحور من الصفر، والأعمدة متباعدة)</div>` + b + "</svg>";
    // pie
    let a0 = -Math.PI / 2, p = `<svg viewBox="0 0 200 200" class="ch-svg pie" role="img" aria-label="رسم دائري">`;
    v.forEach((x, i) => { if(!x) return; const a = x / S * 2 * Math.PI, a1 = a0 + a;
      if(x === S){ p += `<circle cx="100" cy="100" r="80" fill="${X_COLORS[i % 7]}"/>`; }
      else p += `<path d="M100 100 L${100 + 80 * Math.cos(a0)} ${100 + 80 * Math.sin(a0)} A80 80 0 ${a > Math.PI ? 1 : 0} 1 ${100 + 80 * Math.cos(a1)} ${100 + 80 * Math.sin(a1)} Z" fill="${X_COLORS[i % 7]}" stroke="#fff" stroke-width="2"/>`;
      const m = a0 + a / 2; p += `<text x="${100 + 52 * Math.cos(m)}" y="${104 + 52 * Math.sin(m)}" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">${xR(x / S * 100, 1)}%</text>`;
      a0 = a1; });
    $('[data-o="pie"]').innerHTML = `<div class="ch-cap">🥧 قطاعات دائرية (الدائرة = 360°)</div>` + p + "</svg>";
  }
  root.querySelectorAll("input").forEach(i => i.addEventListener("input", run));
  run();
}

/* ---------- مختبر الجدول التكراري للبيانات المستمرة: المدى + سترجس + التفريغ + المتجمع + المدرج والمضلع ----------
   cfg = { title, data:[...], unit } */
function renderFreqLab(containerId, cfg){
  const root = document.getElementById(containerId);
  root.innerHTML = `
  <div class="lab">
    <div class="lab-head"><span class="lab-tag">🧪 مختبر الجدول التكراري</span><b>${cfg.title}</b></div>
    <label class="fl-data">البيانات الخام (${cfg.unit || ""}) — عدّلها إذا بدك:<textarea rows="3" data-k="d">${cfg.data.join(" ")}</textarea></label>
    <div class="lab-row"><label>طول الفئة C <input type="number" min="0.1" step="0.5" data-k="c"></label><label>بداية أول فئة <input type="number" step="0.5" data-k="s"></label>
      <button type="button" class="btn btn-ghost fl-reset">↺ رجّع سترجس</button></div>
    <div class="lab-out" data-o="o"></div>
    <div class="lab-tabs fl-tabs"><button class="on" data-g="h">📊 المدرج التكراري</button><button data-g="p">📈 المضلع التكراري</button><button data-g="b">الاتنين سوا</button></div>
    <div class="ch-box wide" data-o="g"></div>
  </div>`;
  const $ = s => root.querySelector(s);
  let mode = "h", auto = true;
  const fx = x => xFmt(xR(x, 3));
  function parse(){ return $('[data-k="d"]').value.replace(/[٠-٩]/g, d => "٠١٢٣٤٥٦٧٨٩".indexOf(d)).replace(/[،,]/g, " ").split(/\s+/).filter(Boolean).map(Number).filter(x => !isNaN(x)); }
  function run(){
    const d = parse().sort((a, b) => a - b), n = d.length, o = $('[data-o="o"]');
    if(n < 3){ o.innerHTML = "⚠️ حط 3 قيم على الأقل."; $('[data-o="g"]').innerHTML = ""; return; }
    const mn = d[0], mx = d[n - 1], R = mx - mn, den = 1 + 3.32 * Math.log10(n), cs = R / den, cu = Math.max(1, Math.ceil(cs - 1e-9));
    if(auto){ $('[data-k="c"]').value = cu; $('[data-k="s"]').value = mn; }
    const C = +$('[data-k="c"]').value || cu, s0 = +$('[data-k="s"]').value;
    if(s0 > mn){ o.innerHTML = "⚠️ بداية أول فئة لازم تكون أصغر من أصغر قيمة أو بتساويها."; return; }
    const k = Math.floor((mx - s0) / C + 1e-9) + 1;
    if(k > 25){ o.innerHTML = "⚠️ طلعوا أكتر من 25 فئة، كبّر طول الفئة."; return; }
    const f = Array(k).fill(0); d.forEach(x => { f[Math.min(k - 1, Math.floor((x - s0) / C + 1e-9))]++; });
    let asc = 0, rows = "";
    f.forEach((x, i) => { const a = xR(s0 + i * C, 3), b = xR(a + C, 3); asc += x; const desc = n - asc + x;
      rows += `<tr><td><bdi dir="ltr">${fx(a)} – ${fx(b)}</bdi></td><td class="ltr">${fx((a + b) / 2)}</td><td class="ltr"><b>${x}</b></td><td class="ltr">${xR(x / n, 3)}</td><td class="ltr">${xR(x / n * 100)}%</td><td class="ltr">${asc}</td><td class="ltr">${desc}</td></tr>`; });
    o.innerHTML = `<div class="calc-lbl">① منرتّب ومنحسب المدى</div><div class="m calc">Range = Max − Min = ${fx(mx)} − ${fx(mn)} = ${fx(R)}</div>
      <div class="calc-lbl">② طول الفئة بعلاقة سترجس (n = ${n})</div><div class="m calc">C = ${fx(R)} ÷ (1 + 3.32 × log ${n}) = ${fx(R)} ÷ ${xR(den, 3)} = ${xR(cs, 3)}</div>
      <div class="calc-lbl">③ منقرّب دايماً للأعلى</div><div class="m calc">C ≈ ${cu}</div>
      ${C !== cu ? `<div class="lab-note">✏️ إنت مختار C = ${fx(C)} بدل ${cu}.</div>` : ""}
      <div class="calc-lbl">④ الجدول (كل فئة من حدّها الأدنى ولأقل من حدّها الأعلى)</div>
      <div class="tbl-wrap"><table class="cmp lab-t"><tr><th>الفئة</th><th>مركزها</th><th>f</th><th>النسبي</th><th>المئوي</th><th>متجمع صاعد</th><th>متجمع هابط</th></tr>${rows}<tr class="tot"><td>المجموع</td><td></td><td class="ltr">${n}</td><td class="ltr">1</td><td class="ltr">100%</td><td></td><td></td></tr></table></div>
      <div class="lab-note">الصاعد = عدد القيم <b>أقل من الحد الأعلى</b> لكل فئة · الهابط = عدد القيم <b>أكبر أو تساوي الحد الأدنى</b>.</div>`;
    // graph
    const W = 560, H = 230, L = 40, B = 195, w = (W - L - 20) / (k + 2), m = Math.max(...f);
    const y = v => B - v / m * 165, X = i => L + (i + 1) * w;
    let g = `<svg viewBox="0 0 ${W} ${H}" class="ch-svg" role="img" aria-label="مدرج ومضلع تكراري"><line x1="${L}" y1="${B}" x2="${W - 10}" y2="${B}" stroke="#94a3b8"/><line x1="${L}" y1="15" x2="${L}" y2="${B}" stroke="#94a3b8"/><text x="${L - 6}" y="${B + 4}" text-anchor="end" font-size="14">0</text><text x="${L - 6}" y="${y(m) + 4}" text-anchor="end" font-size="14">${m}</text>`;
    if(mode !== "p") f.forEach((x, i) => { g += `<rect x="${X(i)}" y="${y(x)}" width="${w}" height="${B - y(x)}" fill="#0E7490" fill-opacity=".8" stroke="#fff"/><text x="${X(i) + w / 2}" y="${y(x) - 4}" text-anchor="middle" font-size="15" font-weight="700">${x}</text>`; });
    for(let i = 0; i <= k; i++) g += `<text x="${X(i)}" y="${B + 15}" text-anchor="middle" font-size="15">${fx(s0 + i * C)}</text>`;
    if(mode !== "h"){ const pts = [[X(-1) + w / 2, B]].concat(f.map((x, i) => [X(i) + w / 2, y(x)]), [[X(k) + w / 2, B]]);
      g += `<polyline points="${pts.map(p => p.join(",")).join(" ")}" fill="none" stroke="#F59E0B" stroke-width="3"/>` + pts.map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="4" fill="#F59E0B"/>`).join("");
      g += `<text x="${X(-1) + w / 2}" y="${B - 8}" text-anchor="middle" font-size="12" fill="#b45309">فئة وهمية</text><text x="${X(k) + w / 2}" y="${B - 8}" text-anchor="middle" font-size="12" fill="#b45309">فئة وهمية</text>`; }
    $('[data-o="g"]').innerHTML = g + "</svg>" + `<div class="lab-note">${mode === "h" ? "المدرج: الأعمدة <b>متلاصقة</b> لأن الفئات إلها حدود مشتركة (بالأعمدة البيانية بتكون متباعدة)." : "المضلع: منوصل نقاط (مركز الفئة، تكرارها)، ومنضيف <b>فئتين وهميتين تكرارهن صفر</b> قبل أول فئة وبعد آخر فئة لنسكّر الشكل."}</div>`;
  }
  $('[data-k="d"]').addEventListener("input", () => { auto = true; run(); });
  root.querySelectorAll('[data-k="c"],[data-k="s"]').forEach(i => i.addEventListener("input", () => { auto = false; run(); }));
  root.querySelector(".fl-reset").addEventListener("click", () => { auto = true; run(); });
  root.querySelectorAll(".fl-tabs button").forEach(b => b.addEventListener("click", () => {
    mode = b.dataset.g; root.querySelectorAll(".fl-tabs button").forEach(x => x.classList.toggle("on", x === b)); run(); }));
  run();
}

/* ---------- مختبر مقاييس النزعة لجدول فئات: الوسط + الوسيط + المنوال + الربيعيات + شكل التوزيع ----------
   cfg = { title, start, width, f:[...], unit } */
function xSkew(mean, med, mode){
  const e = Math.max(Math.abs(mean), 1) * 0.005;
  if(Math.abs(mean - med) < e && Math.abs(med - mode) < e) return "الوسط = الوسيط = المنوال ← التوزيع <b>طبيعي (متناظر)</b>";
  if(mean > med && med > mode) return "المنوال &lt; الوسيط &lt; الوسط ← <b>ملتوي نحو اليمين</b>";
  if(mean < med && med < mode) return "الوسط &lt; الوسيط &lt; المنوال ← <b>ملتوي نحو اليسار</b>";
  return "الترتيب مو واضح، فما منحكم على الشكل من هالمقاييس.";
}
function renderGroupedLab(containerId, cfg){
  const root = document.getElementById(containerId);
  const k = cfg.f.length, C = cfg.width, s0 = cfg.start, fx = v => xFmt(xR(v, 3));
  const lim = i => `${fx(s0 + i * C)} – ${fx(s0 + (i + 1) * C)}`;
  root.innerHTML = `
  <div class="lab">
    <div class="lab-head"><span class="lab-tag">🧪 مختبر المقاييس</span><b>${cfg.title}</b></div>
    <div class="lab-note">غيّر التكرارات وشوف كيف بيتغيّر الوسط والوسيط والمنوال وشكل التوزيع:</div>
    <div class="lab-row">${cfg.f.map((v, i) => `<label><bdi dir="ltr">${lim(i)}</bdi> <input type="number" min="0" value="${v}" data-i="${i}"></label>`).join("")}</div>
    <div class="lab-tabs gl-tabs"><button class="on" data-t="mean">الوسط الحسابي</button><button data-t="med">الوسيط والربيعيات</button><button data-t="mode">المنوال</button><button data-t="shape">شكل التوزيع</button></div>
    <div class="lab-out" data-o="o"></div>
  </div>`;
  let tab = "mean";
  root.querySelectorAll(".gl-tabs button").forEach(b => b.addEventListener("click", () => {
    tab = b.dataset.t; root.querySelectorAll(".gl-tabs button").forEach(x => x.classList.toggle("on", x === b)); run(); }));
  function posCalc(name, loc, f, cf){
    const i = cf.findIndex(c => c >= loc - 1e-9), before = i ? cf[i - 1] : 0, L = s0 + i * C;
    const v = L + (loc - before) / f[i] * C;
    return { i, v, html: `<div class="calc-lbl">${name}: الموقع ${fx(loc)} ← أول متجمع صاعد ≥ ${fx(loc)} هو ${cf[i]} ← الفئة <bdi dir="ltr">${lim(i)}</bdi></div>
      <div class="m calc">${fx(L)} + (${fx(loc)} − ${before}) ÷ ${f[i]} × ${fx(C)} = ${fx(v)}</div>` };
  }
  function run(){
    const f = cfg.f.map((_, i) => Math.max(0, Math.round(+root.querySelector(`[data-i="${i}"]`).value || 0)));
    const N = f.reduce((a, b) => a + b, 0), o = root.querySelector('[data-o="o"]');
    if(!N){ o.innerHTML = "⚠️ لازم يكون في تكرار."; return; }
    const x = f.map((_, i) => s0 + (i + .5) * C), sfx = f.reduce((a, v, i) => a + v * x[i], 0), mean = sfx / N;
    const cf = []; f.reduce((a, v, i) => (cf[i] = a + v), 0);
    if(f.some(v => v === 0) && cf.some((c, i) => c === N / 2 && i < k - 1 && f[i + 1] === 0)){ /* edge, fine */ }
    const med = posCalc("الوسيط", N / 2, f, cf), q1 = posCalc("الربيع الأول Q1", N / 4, f, cf), q3 = posCalc("الربيع الثالث Q3", 3 * N / 4, f, cf);
    const m = f.indexOf(Math.max(...f)), d1 = f[m] - (m ? f[m - 1] : 0), d2 = f[m] - (m < k - 1 ? f[m + 1] : 0), Lm = s0 + m * C;
    const mode = d1 + d2 ? Lm + d1 / (d1 + d2) * C : Lm + C / 2;
    let h = "";
    if(tab === "mean"){
      h = `<div class="tbl-wrap"><table class="cmp lab-t"><tr><th>الفئة</th><th>المركز x</th><th>f</th><th>f × x</th></tr>${f.map((v, i) => `<tr><td><bdi dir="ltr">${lim(i)}</bdi></td><td class="ltr">${fx(x[i])}</td><td class="ltr">${v}</td><td class="ltr">${fx(v * x[i])}</td></tr>`).join("")}<tr class="tot"><td>المجموع</td><td></td><td class="ltr">${N}</td><td class="ltr">${fx(sfx)}</td></tr></table></div>
        <div class="calc-lbl">الوسط = <bdi dir="ltr">Σfx ÷ Σf</bdi></div><div class="m calc">${fx(sfx)} ÷ ${N} = ${fx(mean)}</div>`;
    } else if(tab === "med"){
      h = `<div class="lab-list">المتجمع الصاعد: <b><bdi dir="ltr">${cf.join(" , ")}</bdi></b></div>` + med.html + q1.html + q3.html +
        `<div class="lab-note">القانون: L + (الموقع − المتجمع الصاعد قبل الفئة) ÷ تكرار الفئة × طولها · مواقع: الوسيط Σf ÷ 2، Q1 = Σf ÷ 4، Q3 = 3Σf ÷ 4.</div>`;
    } else if(tab === "mode"){
      h = `<div class="calc-lbl">الفئة المنوالية = الفئة صاحبة أكبر تكرار (${f[m]}) ← <bdi dir="ltr">${lim(m)}</bdi></div>
        <div class="m calc">Δ1 = ${f[m]} − ${m ? f[m - 1] : 0} = ${d1}</div><div class="m calc">Δ2 = ${f[m]} − ${m < k - 1 ? f[m + 1] : 0} = ${d2}</div>
        <div class="calc-lbl">المنوال = <bdi dir="ltr">L + Δ1 ÷ (Δ1 + Δ2) × C</bdi></div><div class="m calc">${fx(Lm)} + ${d1} ÷ ${d1 + d2} × ${fx(C)} = ${fx(mode)}</div>`;
    } else {
      h = `<div class="m calc">x̄ = ${fx(mean)} · Med = ${fx(med.v)} · Mod = ${fx(mode)}</div><div class="lab-list">${xSkew(mean, med.v, mode)}</div>
        <div class="lab-note">إذا الوسط أكبر من الوسيط والمنوال، يعني القيم الكبيرة سحبته لليمين (ذيل يمين). وبالعكس.</div>`;
    }
    o.innerHTML = h;
  }
  root.querySelectorAll("input").forEach(i => i.addEventListener("input", run));
  run();
}

/* ---------- مختبر المفردات (بيانات غير مبوبة): الوسط والوسيط والمنوال والربيعيات والهندسي والتوافقي + الصندوق ----------
   cfg = { title, data:[...] } */
function renderRawLab(containerId, cfg){
  const root = document.getElementById(containerId);
  root.innerHTML = `
  <div class="lab">
    <div class="lab-head"><span class="lab-tag">🧪 مختبر المفردات</span><b>${cfg.title}</b></div>
    <label class="fl-data">القيم (افصل بينها بمسافة) — عدّلها وجرّب:<textarea rows="2" data-k="d">${cfg.data.join(" ")}</textarea></label>
    <div class="lab-out" data-o="o"></div>
    <div class="ch-box wide" data-o="g"></div>
  </div>`;
  const fx = v => xFmt(xR(v, 3));
  function at(d, loc){ // book rule: non-integer position -> mean of the two neighbours
    if(Math.abs(loc - Math.round(loc)) < 1e-9) return { v: d[Math.round(loc) - 1], t: `x${Math.round(loc)}` };
    const a = Math.floor(loc), b = Math.ceil(loc); return { v: (d[a - 1] + d[b - 1]) / 2, t: `(${fx(d[a - 1])} + ${fx(d[b - 1])}) ÷ 2` };
  }
  function run(){
    const d = root.querySelector('[data-k="d"]').value.replace(/[٠-٩]/g, c => "٠١٢٣٤٥٦٧٨٩".indexOf(c)).replace(/[،,]/g, " ").split(/\s+/).filter(Boolean).map(Number).filter(v => !isNaN(v)).sort((a, b) => a - b);
    const n = d.length, o = root.querySelector('[data-o="o"]'), g = root.querySelector('[data-o="g"]');
    if(n < 3){ o.innerHTML = "⚠️ حط 3 قيم على الأقل."; g.innerHTML = ""; return; }
    const S = d.reduce((a, b) => a + b, 0), mean = S / n;
    const cnt = {}; d.forEach(v => cnt[v] = (cnt[v] || 0) + 1); const mx = Math.max(...Object.values(cnt));
    const modes = mx > 1 ? Object.keys(cnt).filter(k => cnt[k] === mx).map(Number) : [];
    const lm = (n + 1) / 2, med = at(d, lm), lq1 = (n + 1) / 4, q1 = at(d, lq1), lq3 = 3 * (n + 1) / 4, q3 = at(d, lq3);
    const pos = d.every(v => v > 0);
    const lg = pos ? d.reduce((a, v) => a + Math.log10(v), 0) / n : NaN, G = Math.pow(10, lg), H = pos ? n / d.reduce((a, v) => a + 1 / v, 0) : NaN;
    o.innerHTML = `<div class="lab-list">مرتّبة (n = ${n}): <b><bdi dir="ltr">${d.map(fx).join("  ")}</bdi></b></div>
      <div class="calc-lbl">① الوسط الحسابي = مجموع القيم ÷ عددها</div><div class="m calc">${fx(S)} ÷ ${n} = ${fx(mean)}</div>
      <div class="calc-lbl">② الوسيط: موقعه <bdi dir="ltr">(n + 1) ÷ 2 = ${fx(lm)}</bdi> ← <bdi dir="ltr">${med.t}</bdi></div><div class="m calc">Med = ${fx(med.v)}</div>
      <div class="calc-lbl">③ المنوال (الأكتر تكراراً)</div><div class="m calc">${modes.length ? "Mod = " + modes.map(fx).join(" , ") + (modes.length > 1 ? "  (أكتر من منوال)" : "") : "ما في منوال (ما في قيمة متكررة)"}</div>
      <div class="calc-lbl">④ الربيع الأول: موقعه <bdi dir="ltr">(n + 1) ÷ 4 = ${fx(lq1)}</bdi> ← <bdi dir="ltr">${q1.t}</bdi></div><div class="m calc">Q1 = ${fx(q1.v)}</div>
      <div class="calc-lbl">⑤ الربيع الثالث: موقعه <bdi dir="ltr">3(n + 1) ÷ 4 = ${fx(lq3)}</bdi> ← <bdi dir="ltr">${q3.t}</bdi></div><div class="m calc">Q3 = ${fx(q3.v)}</div>
      ${pos ? `<div class="calc-lbl">⑥ الوسط الهندسي: <bdi dir="ltr">log G = Σlog x ÷ n</bdi></div><div class="m calc">log G = ${xR(lg, 4)} ← G = ${fx(G)}</div>
      <div class="calc-lbl">⑦ الوسط التوافقي: <bdi dir="ltr">H = n ÷ Σ(1/x)</bdi></div><div class="m calc">H = ${n} ÷ ${xR(n / H, 4)} = ${fx(H)}</div>
      <div class="lab-note">لاحظ دايماً: <bdi dir="ltr">H ≤ G ≤ x̄</bdi></div>` : `<div class="lab-note">⚠️ الهندسي والتوافقي ما بينحسبوا إذا في قيمة صفر أو سالبة.</div>`}`;
    const W = 560, lo = d[0], hi = d[n - 1], X = v => 30 + (hi === lo ? 250 : (v - lo) / (hi - lo) * 500);
    let s = `<svg viewBox="0 0 ${W} 120" class="ch-svg" role="img" aria-label="الصندوق والأذرع">
      <line x1="${X(lo)}" y1="50" x2="${X(q1.v)}" y2="50" stroke="#334155" stroke-width="2"/><line x1="${X(q3.v)}" y1="50" x2="${X(hi)}" y2="50" stroke="#334155" stroke-width="2"/>
      <rect x="${X(q1.v)}" y="25" width="${Math.max(1, X(q3.v) - X(q1.v))}" height="50" fill="#CCFBF1" stroke="#0E7490" stroke-width="2"/>
      <line x1="${X(med.v)}" y1="25" x2="${X(med.v)}" y2="75" stroke="#DC2626" stroke-width="3"/>
      ${[lo, hi].map(v => `<line x1="${X(v)}" y1="38" x2="${X(v)}" y2="62" stroke="#334155" stroke-width="2"/>`).join("")}
      ${[["Min", lo], ["Q1", q1.v], ["Med", med.v], ["Q3", q3.v], ["Max", hi]].map(([t, v], i) => `<text x="${X(v)}" y="${i % 2 ? 105 : 15}" text-anchor="middle" font-size="13" font-weight="700" fill="${t === "Med" ? "#DC2626" : "#334155"}">${t} ${fx(v)}</text>`).join("")}</svg>`;
    const left = med.v - q1.v, right = q3.v - med.v, wl = q1.v - lo, wr = hi - q3.v;
    const verdict = Math.abs(left - right) < 1e-9 && Math.abs(wl - wr) < 1e-9 ? "الصندوق بالنص وخط الوسيط بنص الصندوق ← <b>طبيعي</b>"
      : (wr > wl && right >= left) ? "الذراع الطويل لليمين وخط الوسيط أقرب لـQ1 ← <b>ملتوي نحو اليمين</b>"
      : (wl > wr && left >= right) ? "الذراع الطويل لليسار وخط الوسيط أقرب لـQ3 ← <b>ملتوي نحو اليسار</b>" : "الشكل مو واضح تماماً.";
    g.innerHTML = `<div class="ch-cap">📦 الصندوق والأذرع (Box and Whisker)</div>${s}<div class="lab-note">${verdict}</div>`;
  }
  root.querySelector("textarea").addEventListener("input", run);
  run();
}

/* ---------- مختبر التشتت: مجموعتين بيانات ← المدى، الانحراف الربيعي، المتوسط، التباين، المعياري، معامل الاختلاف ----------
   cfg = { title, sets:[{name, unit, data:[...]}] } */
function renderDispLab(containerId, cfg){
  const root = document.getElementById(containerId);
  const fx = v => xFmt(xR(v, 3)), B = x => `<bdi dir="ltr">${x}</bdi>`;
  root.innerHTML = `
  <div class="lab">
    <div class="lab-head"><span class="lab-tag">🧪 مختبر التشتت</span><b>${cfg.title}</b></div>
    ${cfg.sets.map((s, i) => `<label class="fl-data">${s.name} (${s.unit}):<textarea rows="1" data-s="${i}">${s.data.join(" ")}</textarea></label>`).join("")}
    <div class="lab-tabs dl-tabs">${cfg.sets.map((s, i) => `<button class="${i ? "" : "on"}" data-i="${i}">خطوات ${s.name}</button>`).join("")}<button data-i="c">⚖️ المقارنة</button></div>
    <div class="lab-out" data-o="o"></div>
  </div>`;
  let tab = "0";
  root.querySelectorAll(".dl-tabs button").forEach(b => b.addEventListener("click", () => {
    tab = b.dataset.i; root.querySelectorAll(".dl-tabs button").forEach(x => x.classList.toggle("on", x === b)); run(); }));
  function at(d, loc){ if(Math.abs(loc - Math.round(loc)) < 1e-9) return d[Math.round(loc) - 1]; const a = Math.floor(loc); return (d[a - 1] + d[a]) / 2; }
  function stats(d){
    d = d.slice().sort((a, b) => a - b); const n = d.length, S = d.reduce((a, b) => a + b, 0), m = S / n;
    const R = d[n - 1] - d[0], med = at(d, (n + 1) / 2), q1 = at(d, (n + 1) / 4), q3 = at(d, 3 * (n + 1) / 4);
    const md = d.reduce((a, v) => a + Math.abs(v - med), 0) / n, ss = d.reduce((a, v) => a + (v - m) ** 2, 0), dv = n < 30 ? n - 1 : n;
    const v = ss / dv, s = Math.sqrt(v);
    return { d, n, S, m, R, med, q1, q3, qd: (q3 - q1) / 2, md, ss, dv, v, s, cv: s / m * 100, pr: R / m * 100 };
  }
  function run(){
    const st = cfg.sets.map((_, i) => stats(root.querySelector(`[data-s="${i}"]`).value.replace(/[،,]/g, " ").split(/\s+/).filter(Boolean).map(Number).filter(v => !isNaN(v))));
    const o = root.querySelector('[data-o="o"]');
    if(st.some(x => x.n < 3)){ o.innerHTML = "⚠️ حط 3 قيم على الأقل بكل مجموعة."; return; }
    if(tab === "c"){
      const rows = [["الوسط x̄", "m"], ["المدى R", "R"], ["المدى النسبي %", "pr"], ["الانحراف الربيعي QD", "qd"], ["الانحراف المتوسط MD", "md"], ["التباين S²", "v"], ["الانحراف المعياري S", "s"], ["معامل الاختلاف C.V %", "cv"]];
      const hi = st[0].cv > st[1].cv ? 0 : 1;
      o.innerHTML = `<div class="tbl-wrap"><table class="cmp lab-t"><tr><th>المقياس</th>${cfg.sets.map(s => `<th>${s.name}</th>`).join("")}</tr>${rows.map(([l, k]) => `<tr><td>${l}</td>${st.map(x => `<td class="ltr">${fx(x[k])}</td>`).join("")}</tr>`).join("")}</table></div>
        <div class="lab-list">⚖️ ${cfg.sets[0].unit !== cfg.sets[1].unit ? "الوحدات مختلفة، فمنقارن بـ<b>معامل الاختلاف</b> مو بالانحراف المعياري: " : "منقارن بمعامل الاختلاف: "}${cfg.sets[hi].name} <b>أكتر تشتتاً</b> (${fx(st[hi].cv)}%)، و${cfg.sets[1 - hi].name} أكتر تجانساً.</div>`;
      return;
    }
    const x = st[+tab];
    o.innerHTML = `<div class="lab-list">مرتّبة (n = ${x.n}): <b>${B(x.d.map(fx).join("  "))}</b></div>
      <div class="calc-lbl">① المدى والمدى النسبي</div><div class="m calc">R = ${fx(x.d[x.n - 1])} − ${fx(x.d[0])} = ${fx(x.R)}</div><div class="m calc">PR = ${fx(x.R)} ÷ ${fx(x.m)} × 100 = ${fx(x.pr)}%</div>
      <div class="calc-lbl">② الانحراف الربيعي: ${B("QD = (Q3 − Q1) ÷ 2")}</div><div class="m calc">(${fx(x.q3)} − ${fx(x.q1)}) ÷ 2 = ${fx(x.qd)}</div>
      <div class="calc-lbl">③ الانحراف المتوسط عن الوسيط (${B("Med = " + fx(x.med))}): ${B("MD = Σ|x − Med| ÷ n")}</div><div class="m calc">MD = ${fx(x.md * x.n)} ÷ ${x.n} = ${fx(x.md)}</div>
      <div class="calc-lbl">④ التباين: ${x.n < 30 ? B("Σ(x − x̄)² ÷ (n − 1)") + " لأن العينة صغيرة " + B("(n &lt; 30)") : B("Σ(x − x̄)² ÷ n") + " لأن العينة كبيرة " + B("(n ≥ 30)")}</div>
      <div class="m calc">S² = ${fx(x.ss)} ÷ ${x.dv} = ${fx(x.v)}</div>
      <div class="calc-lbl">⑤ الانحراف المعياري = جذر التباين</div><div class="m calc">S = √${fx(x.v)} = ${fx(x.s)}</div>
      <div class="calc-lbl">⑥ معامل الاختلاف</div><div class="m calc">C.V = ${fx(x.s)} ÷ ${fx(x.m)} × 100 = ${fx(x.cv)}%</div>`;
  }
  root.querySelectorAll("textarea").forEach(t => t.addEventListener("input", run));
  run();
}

/* ---------- ف5: مختبر الحوادث (اجتماع/تقاطع/فرق/متمم) ---------- */
function renderEventLab(containerId, cfg){
  const root = document.getElementById(containerId);
  const om = cfg.omega, A = new Set(cfg.A || []), B = new Set(cfg.B || []);
  const B_ = x => `<bdi dir="ltr">${x}</bdi>`, set = s => B_("{" + om.filter(x => s.has(x)).join(", ") + "}"), emp = s => s.size ? set(s) : B_("Φ");
  root.innerHTML = `
  <div class="lab">
    <div class="lab-head"><span class="lab-tag">🧪 مختبر الحوادث</span><b>${cfg.title}</b></div>
    <p class="lab-list">${cfg.note || ""} فضاء العينة ${B_("Ω = {" + om.join(", ") + "}")}. اكبس على العناصر لتحطها بالحادث A أو B:</p>
    <div class="ev-row"><span class="ev-l">A</span>${om.map(x => `<button class="ev-b" data-e="A" data-x="${x}">${x}</button>`).join("")}</div>
    <div class="ev-row"><span class="ev-l">B</span>${om.map(x => `<button class="ev-b" data-e="B" data-x="${x}">${x}</button>`).join("")}</div>
    <div class="lab-out" data-o="o"></div>
  </div>`;
  root.querySelectorAll(".ev-b").forEach(b => b.addEventListener("click", () => {
    const S = b.dataset.e === "A" ? A : B, x = om.find(v => String(v) === b.dataset.x);
    S.has(x) ? S.delete(x) : S.add(x); run(); }));
  function run(){
    root.querySelectorAll(".ev-b").forEach(b => { const S = b.dataset.e === "A" ? A : B; b.classList.toggle("on", S.has(om.find(v => String(v) === b.dataset.x))); });
    const U = new Set(om.filter(x => A.has(x) || B.has(x))), I = new Set(om.filter(x => A.has(x) && B.has(x)));
    const AmB = new Set(om.filter(x => A.has(x) && !B.has(x))), BmA = new Set(om.filter(x => B.has(x) && !A.has(x))), Ac = new Set(om.filter(x => !A.has(x)));
    const excl = I.size === 0, comp = excl && U.size === om.length;
    const row = (k, v, w) => `<tr><td>${B_(k)}</td><td>${v}</td><td>${w}</td></tr>`;
    root.querySelector('[data-o="o"]').innerHTML = `<div class="tbl-wrap"><table class="cmp lab-t ev-t"><tr><th>العملية</th><th>النتيجة</th><th>بتقع إيمتى؟</th></tr>
      ${row("A", emp(A), "")}${row("B", emp(B), "")}
      ${row("A ∪ B", emp(U), "إذا وقع واحد منهن <b>على الأقل</b>")}
      ${row("A ∩ B", emp(I), "إذا وقعوا <b>سوا</b>")}
      ${row("A − B", emp(AmB), "إذا وقع A <b>وما وقع</b> B")}
      ${row("B − A", emp(BmA), "إذا وقع B وما وقع A")}
      ${row("Ā", emp(Ac), "إذا <b>ما وقع</b> A")}</table></div>
      <div class="lab-list">${excl ? "✅ A وB <b>متنافيين</b> لأن " + B_("A ∩ B = Φ") : "❌ A وB <b>مو متنافيين</b> لأن بيناتهن عناصر مشتركة"}${comp ? "، وكمان <b>متتامين</b> لأن " + B_("A ∪ B = Ω") + " (يعني B = Ā)" : (excl ? "، بس <b>مو متتامين</b> لأن اجتماعهن ما بيعطي كل Ω" : "")}.</div>`;
  }
  run();
}

/* ---------- ف6: مختبرات الاحتمال ---------- */
function xGcd(a, b){ a = Math.abs(a); b = Math.abs(b); while(b){ [a, b] = [b, a % b]; } return a || 1; }
function xFr(n, d){ const g = xGcd(n, d); return `<bdi dir="ltr">${n / g}/${d / g}</bdi>`; }
function xF4(v){ return String(Math.round(v * 10000) / 10000).replace("-", "−"); }
function xP(v){ return `<bdi dir="ltr">${xF4(v)}</bdi>`; }
/* اجتماع حادثين: P(A), P(B), P(A∩B) */
function renderUnionLab(containerId, cfg){
  const root = document.getElementById(containerId), B = x => `<bdi dir="ltr">${x}</bdi>`;
  root.innerHTML = `<div class="lab"><div class="lab-head"><span class="lab-tag">🧪 مختبر الاجتماع</span><b>${cfg.title}</b></div>
    <p class="lab-list">${cfg.note || ""}</p>
    <div class="pl-in">${[["a", "P(A)", cfg.a], ["b", "P(B)", cfg.b], ["ab", "P(A ∩ B)", cfg.ab]].map(([k, l, v]) => `<label>${B(l)}<input type="number" step="0.01" min="0" max="1" data-k="${k}" value="${v}"></label>`).join("")}</div>
    <div class="lab-out" data-o="o"></div></div>`;
  const run = () => {
    const g = k => +root.querySelector(`[data-k="${k}"]`).value, a = g("a"), b = g("b"), ab = g("ab"), o = root.querySelector('[data-o="o"]');
    if([a, b, ab].some(v => isNaN(v) || v < 0 || v > 1) || ab > Math.min(a, b) || a + b - ab > 1 + 1e-9){ o.innerHTML = "⚠️ الأرقام مو منطقية: كل احتمال بين 0 و1، والتقاطع ما بيزيد عن أصغرهن، والاجتماع ما بيزيد عن 1."; return; }
    const u = a + b - ab;
    o.innerHTML = `<div class="calc-lbl">① الاجتماع (واحد على الأقل)</div><div class="m calc">P(A ∪ B) = ${xFmt(a)} + ${xFmt(b)} − ${xFmt(ab)} = ${xFmt(xR(u, 4))}</div>
      <div class="calc-lbl">② ولا واحد منهن</div><div class="m calc">1 − ${xFmt(xR(u, 4))} = ${xFmt(xR(1 - u, 4))}</div>
      <div class="calc-lbl">③ A بس (A وما B)</div><div class="m calc">P(A − B) = ${xFmt(a)} − ${xFmt(ab)} = ${xFmt(xR(a - ab, 4))}</div>
      <div class="calc-lbl">④ المتمم</div><div class="m calc">P(Ā) = 1 − ${xFmt(a)} = ${xFmt(xR(1 - a, 4))}</div>
      <div class="lab-list">${ab === 0 ? "✅ التقاطع صفر ← A وB <b>متنافيين</b> والاجتماع صار مجرد جمع." : Math.abs(ab - a * b) < 1e-9 ? "✅ " + B("P(A ∩ B) = P(A) × P(B)") + " ← A وB <b>مستقلين</b>." : "ℹ️ مو متنافيين ومو مستقلين."}</div>`;
  };
  root.querySelectorAll("input").forEach(i => i.addEventListener("input", run)); run();
}
/* سحب مرتين مع/بدون إعادة */
function renderDrawLab(containerId, cfg){
  const root = document.getElementById(containerId), B = x => `<bdi dir="ltr">${x}</bdi>`;
  root.innerHTML = `<div class="lab"><div class="lab-head"><span class="lab-tag">🧪 مختبر السحب</span><b>${cfg.title}</b></div>
    <div class="pl-in"><label>${cfg.a}<input type="number" min="1" max="99" data-k="a" value="${cfg.na}"></label><label>${cfg.b}<input type="number" min="1" max="99" data-k="b" value="${cfg.nb}"></label></div>
    <div class="lab-tabs dr-tabs"><button class="on" data-m="w">بدون إعادة</button><button data-m="r">مع إعادة</button></div>
    <div class="lab-out" data-o="o"></div></div>`;
  let mode = "w";
  root.querySelectorAll(".dr-tabs button").forEach(b => b.addEventListener("click", () => { mode = b.dataset.m; root.querySelectorAll(".dr-tabs button").forEach(x => x.classList.toggle("on", x === b)); run(); }));
  function run(){
    const a = Math.round(+root.querySelector('[data-k="a"]').value), b = Math.round(+root.querySelector('[data-k="b"]').value), n = a + b, o = root.querySelector('[data-o="o"]');
    if(!(a >= 1 && b >= 1)){ o.innerHTML = "⚠️ حط عدد ≥ 1 لكل نوع."; return; }
    const w = mode === "w", d2 = w ? n - 1 : n;
    const rows = [[cfg.a + " ثم " + cfg.a, a, n, w ? a - 1 : a, d2], [cfg.a + " ثم " + cfg.b, a, n, b, d2], [cfg.b + " ثم " + cfg.a, b, n, a, d2], [cfg.b + " ثم " + cfg.b, b, n, w ? b - 1 : b, d2]];
    o.innerHTML = `<div class="lab-list">${w ? "بدون إعادة ← الحادثين <b>شرطيين</b>: " + B("P(A ∩ B) = P(A) × P(B|A)") + "، والمقام التاني بيقل 1." : "مع إعادة ← الحادثين <b>مستقلين</b>: " + B("P(A ∩ B) = P(A) × P(B)") + "، والصندوق ما بيتغيّر."}</div>
      <div class="tbl-wrap"><table class="cmp lab-t ev-t"><tr><th>النتيجة</th><th>الحساب</th><th>الاحتمال</th></tr>${rows.map(([l, p1, q1, p2, q2]) => `<tr><td>${l}</td><td>${B(`${p1}/${q1} × ${p2}/${q2}`)}</td><td>${B(xFr(p1 * p2, q1 * q2).replace(/<\/?bdi[^>]*>/g, "") + " ≈ " + xFmt(xR(p1 * p2 / (q1 * q2), 4)))}</td></tr>`).join("")}</table></div>
      <div class="lab-list">✔ مجموع الأربعة = 1 لأنها تجزيء لفضاء العينة. و«واحد من كل نوع» = مجموع السطرين بالنص = ${xP((rows[1][1] * rows[1][3] + rows[2][1] * rows[2][3]) / (n * d2))}.</div>`;
  }
  root.querySelectorAll("input").forEach(i => i.addEventListener("input", run)); run();
}
/* الاحتمال الكلي وبايز */
function renderBayesLab(containerId, cfg){
  const root = document.getElementById(containerId), B = x => `<bdi dir="ltr">${x}</bdi>`;
  root.innerHTML = `<div class="lab"><div class="lab-head"><span class="lab-tag">🧪 مختبر الاحتمال الكلي وبايز</span><b>${cfg.title}</b></div>
    <p class="lab-list">${cfg.note || ""}</p>
    <div class="tbl-wrap"><table class="cmp lab-t"><tr><th>المصدر</th><th>${B("P(Bᵢ)")}</th><th>${B("P(A|Bᵢ)")}</th></tr>${cfg.src.map((s, i) => `<tr><td>${s.name}</td><td><input class="by-i" type="number" step="0.01" data-k="p${i}" value="${s.p}"></td><td><input class="by-i" type="number" step="0.01" data-k="q${i}" value="${s.q}"></td></tr>`).join("")}</table></div>
    <div class="lab-out" data-o="o"></div></div>`;
  function run(){
    const g = k => +root.querySelector(`[data-k="${k}"]`).value, o = root.querySelector('[data-o="o"]');
    const s = cfg.src.map((x, i) => ({ name: x.name, p: g("p" + i), q: g("q" + i) }));
    const sp = s.reduce((a, x) => a + x.p, 0);
    if(Math.abs(sp - 1) > 1e-6){ o.innerHTML = `⚠️ مجموع ${B("P(Bᵢ)")} لازم يكون 1 (هلأ ${xFmt(xR(sp, 4))}) لأنو المصادر تجزيء.`; return; }
    const pr = s.map(x => x.p * x.q), tot = pr.reduce((a, b) => a + b, 0);
    o.innerHTML = `<div class="calc-lbl">① الاحتمال الكلي: ${B("P(A) = Σ P(Bᵢ) × P(A|Bᵢ)")}</div>
      ${s.map((x, i) => `<div class="m calc">${xFmt(x.p)} × ${xFmt(x.q)} = ${xFmt(xR(pr[i], 5))}</div>`).join("")}
      <div class="m calc">P(A) = ${pr.map(v => xFmt(xR(v, 5))).join(" + ")} = ${xFmt(xR(tot, 5))}</div>
      <div class="calc-lbl">② احتمال السبب (بايز): ${B("P(Bᵢ|A) = P(Bᵢ) × P(A|Bᵢ) ÷ P(A)")}</div>
      ${tot > 0 ? s.map((x, i) => `<div class="calc-lbl">${x.name}</div><div class="m calc">${xFmt(xR(pr[i], 5))} ÷ ${xFmt(xR(tot, 5))} = ${xFmt(xR(pr[i] / tot, 4))}</div>`).join("") : ""}
      <div class="lab-list">✔ مجموع احتمالات السبب = 1. والمصدر يلي احتمال سببه أكبر هو «المتهم الأول».</div>`;
  }
  root.querySelectorAll("input").forEach(i => i.addEventListener("input", run)); run();
}

/* ---------- ف7: مختبرات المتغير العشوائي والتوزيعات ---------- */
function xPhi(z){ // CDF of standard normal (Abramowitz-Stegun 7.1.26 via erf)
  const t = 1 / (1 + 0.3275911 * Math.abs(z) / Math.SQRT2), a = [0.254829592, -0.284496736, 1.421413741, -1.453152027, 1.061405429];
  const erf = 1 - (((((a[4] * t + a[3]) * t) + a[2]) * t + a[1]) * t + a[0]) * t * Math.exp(-z * z / 2);
  return z >= 0 ? 0.5 * (1 + erf) : 0.5 * (1 - erf);
}
function xTab(z){ return Math.round(xPhi(Math.round(z * 100) / 100) * 10000) / 10000; }
function xComb(n, k){ let r = 1; for(let i = 1; i <= k; i++) r = r * (n - k + i) / i; return Math.round(r); }
/* جدول توزيع منقطع: التوقع والتباين */
function renderDistLab(containerId, cfg){
  const root = document.getElementById(containerId), B = x => `<bdi dir="ltr">${x}</bdi>`;
  root.innerHTML = `<div class="lab"><div class="lab-head"><span class="lab-tag">🧪 مختبر التوقع والتباين</span><b>${cfg.title}</b></div>
    <p class="lab-list">${cfg.note || ""}</p>
    <label class="fl-data">قيم ${B("x")} (افصل بمسافة):<textarea rows="1" data-k="x">${cfg.x.join(" ")}</textarea></label>
    <label class="fl-data">الاحتمالات ${B("P")} (بتقبل كسور متل 1/4):<textarea rows="1" data-k="p">${cfg.p.join(" ")}</textarea></label>
    <div class="lab-out" data-o="o"></div></div>`;
  const num = s => { s = s.trim(); if(s.includes("/")){ const [a, b] = s.split("/").map(Number); return a / b; } return Number(s); };
  function run(){
    const x = root.querySelector('[data-k="x"]').value.split(/\s+/).filter(Boolean).map(Number), p = root.querySelector('[data-k="p"]').value.split(/\s+/).filter(Boolean).map(num), o = root.querySelector('[data-o="o"]');
    if(x.length !== p.length || !x.length || x.some(isNaN) || p.some(isNaN)){ o.innerHTML = "⚠️ لازم عدد القيم = عدد الاحتمالات."; return; }
    const sp = p.reduce((a, b) => a + b, 0);
    if(p.some(v => v < 0) || Math.abs(sp - 1) > 1e-6){ o.innerHTML = `⚠️ مو قانون توزيع: لازم كل ${B("P ≥ 0")} ومجموعها 1 (هلأ ${xFmt(xR(sp, 4))}).`; return; }
    const E = x.reduce((a, v, i) => a + v * p[i], 0), E2 = x.reduce((a, v, i) => a + v * v * p[i], 0), V = E2 - E * E;
    let F = 0;
    o.innerHTML = `<div class="tbl-wrap"><table class="cmp lab-t"><tr><th>${B("x")}</th><th>${B("P")}</th><th>${B("x × P")}</th><th>${B("x² × P")}</th><th>${B("F(x) = P(X ≤ x)")}</th></tr>${x.map((v, i) => { F += p[i]; return `<tr><td>${B(xFmt(v))}</td><td>${xP(p[i])}</td><td>${xP(v * p[i])}</td><td>${xP(v * v * p[i])}</td><td>${xP(F)}</td></tr>`; }).join("")}</table></div>
      <div class="calc-lbl">① التوقع ${B("E(X) = Σ x × P")}</div><div class="m calc">E(X) = ${xFmt(xR(E, 4))}</div>
      <div class="calc-lbl">② ${B("E(X²) = Σ x² × P")}</div><div class="m calc">E(X²) = ${xFmt(xR(E2, 4))}</div>
      <div class="calc-lbl">③ التباين ${B("σ² = E(X²) − [E(X)]²")}</div><div class="m calc">σ² = ${xFmt(xR(E2, 4))} − ${xFmt(xR(E, 4))}² = ${xFmt(xR(V, 4))}</div>
      <div class="calc-lbl">④ الانحراف المعياري</div><div class="m calc">σ = √${xFmt(xR(V, 4))} = ${xFmt(xR(Math.sqrt(Math.max(V, 0)), 4))}</div>`;
  }
  root.querySelectorAll("textarea").forEach(t => t.addEventListener("input", run)); run();
}
/* التوزيع الثنائي */
function renderBinomLab(containerId, cfg){
  const root = document.getElementById(containerId), B = x => `<bdi dir="ltr">${x}</bdi>`;
  root.innerHTML = `<div class="lab"><div class="lab-head"><span class="lab-tag">🧪 مختبر التوزيع الثنائي</span><b>${cfg.title}</b></div>
    <p class="lab-list">${cfg.note || ""}</p>
    <div class="pl-in"><label>${B("n")} (عدد المحاولات)<input type="number" min="1" max="20" data-k="n" value="${cfg.n}"></label><label>${B("p")} (احتمال النجاح)<input type="number" step="0.01" min="0" max="1" data-k="p" value="${cfg.p}"></label></div>
    <div class="lab-out" data-o="o"></div></div>`;
  function run(){
    const n = Math.round(+root.querySelector('[data-k="n"]').value), p = +root.querySelector('[data-k="p"]').value, q = 1 - p, o = root.querySelector('[data-o="o"]');
    if(!(n >= 1 && n <= 20 && p >= 0 && p <= 1)){ o.innerHTML = "⚠️ n من 1 لـ 20، وp بين 0 و1."; return; }
    const P = [...Array(n + 1)].map((_, x) => xComb(n, x) * p ** x * q ** (n - x)), mx = Math.max(...P);
    let cum = 0;
    const W = 320, H = 120, bw = W / (n + 1);
    o.innerHTML = `<div class="calc-lbl">القانون: ${B("P(X = x) = Cₙˣ pˣ q⁽ⁿ⁻ˣ⁾")} و ${B("q = 1 − p = " + xFmt(xR(q, 4)))}</div>
      <svg class="ch-svg" viewBox="0 0 ${W} ${H + 18}">${P.map((v, x) => `<rect x="${x * bw + 2}" y="${H - v / mx * (H - 6)}" width="${bw - 4}" height="${v / mx * (H - 6)}" fill="#0f766e" rx="2"></rect><text x="${x * bw + bw / 2}" y="${H + 14}" text-anchor="middle" font-size="11">${x}</text>`).join("")}</svg>
      <div class="tbl-wrap"><table class="cmp lab-t"><tr><th>${B("x")}</th><th>${B("Cₙˣ")}</th><th>${B("P(X = x)")}</th><th>${B("P(X ≤ x)")}</th></tr>${P.map((v, x) => { cum += v; return `<tr><td>${x}</td><td>${xComb(n, x)}</td><td>${xP(v)}</td><td>${xP(cum)}</td></tr>`; }).join("")}</table></div>
      <div class="calc-lbl">القيم المميزة</div><div class="m calc">E(X) = np = ${n} × ${xFmt(p)} = ${xFmt(xR(n * p, 4))}</div><div class="m calc">σ² = npq = ${xFmt(xR(n * p * q, 4))}</div><div class="m calc">σ = √${xFmt(xR(n * p * q, 4))} = ${xFmt(xR(Math.sqrt(n * p * q), 4))}</div>
      <div class="lab-list">💡 «على الأقل وحدة»: ${B("1 − P(X = 0) = " + xF4(1 - P[0]))}</div>`;
  }
  root.querySelectorAll("input").forEach(i => i.addEventListener("input", run)); run();
}
/* التوزيع الطبيعي وجدول Z */
function renderZLab(containerId, cfg){
  const root = document.getElementById(containerId), B = x => `<bdi dir="ltr">${x}</bdi>`;
  root.innerHTML = `<div class="lab"><div class="lab-head"><span class="lab-tag">🧪 مختبر التوزيع الطبيعي</span><b>${cfg.title}</b></div>
    <p class="lab-list">${cfg.note || ""}</p>
    <div class="pl-in"><label>${B("μ")}<input type="number" step="any" data-k="m" value="${cfg.mu}"></label><label>${B("σ")}<input type="number" step="any" data-k="s" value="${cfg.sigma}"></label></div>
    <div class="lab-tabs z-tabs"><button class="on" data-t="lt">أقل من</button><button data-t="gt">أكبر من</button><button data-t="bt">بين</button></div>
    <div class="pl-in"><label>${B("a")}<input type="number" step="any" data-k="a" value="${cfg.a}"></label><label class="z-b">${B("b")}<input type="number" step="any" data-k="b" value="${cfg.b}"></label></div>
    <div class="lab-out" data-o="o"></div></div>`;
  let t = "lt";
  root.querySelectorAll(".z-tabs button").forEach(b => b.addEventListener("click", () => { t = b.dataset.t; root.querySelectorAll(".z-tabs button").forEach(x => x.classList.toggle("on", x === b)); run(); }));
  function curve(z1, z2){
    const W = 320, H = 130, X = z => (z + 3.6) / 7.2 * W, Y = z => H - 4 - Math.exp(-z * z / 2) * (H - 14);
    let path = "", fill = "";
    for(let z = -3.6; z <= 3.6001; z += 0.05) path += (path ? "L" : "M") + X(z).toFixed(1) + " " + Y(z).toFixed(1);
    const lo = Math.max(z1, -3.6), hi = Math.min(z2, 3.6);
    if(hi > lo){ fill = `M${X(lo).toFixed(1)} ${H - 4}`; for(let z = lo; z <= hi + 1e-9; z += 0.05) fill += `L${X(z).toFixed(1)} ${Y(z).toFixed(1)}`; fill += `L${X(hi).toFixed(1)} ${Y(hi).toFixed(1)}L${X(hi).toFixed(1)} ${H - 4}Z`; }
    return `<svg class="ch-svg" viewBox="0 0 ${W} ${H + 16}"><path d="${fill}" fill="#99f6e4"></path><path d="${path}" fill="none" stroke="#0f766e" stroke-width="2"></path><line x1="0" y1="${H - 4}" x2="${W}" y2="${H - 4}" stroke="#64748b"></line>${[-3, -2, -1, 0, 1, 2, 3].map(z => `<text x="${X(z)}" y="${H + 12}" text-anchor="middle" font-size="11">${z}</text>`).join("")}</svg>`;
  }
  function run(){
    root.querySelector(".z-b").style.display = t === "bt" ? "" : "none";
    const g = k => +root.querySelector(`[data-k="${k}"]`).value, m = g("m"), s = g("s"), a = g("a"), b = g("b"), o = root.querySelector('[data-o="o"]');
    if(!(s > 0) || isNaN(m) || isNaN(a) || (t === "bt" && (isNaN(b) || b <= a))){ o.innerHTML = "⚠️ لازم σ أكبر من صفر، وبحالة «بين» لازم b أكبر من a."; return; }
    const r2 = v => Math.round(v * 100) / 100, za = r2((a - m) / s), zb = r2((b - m) / s), fa = xTab(za), fb = xTab(zb);
    const zl = (x, z) => `<div class="m calc">z = (${xF4(x)} − ${xF4(m)}) ÷ ${xF4(s)} = ${xF4(z)}</div>`;
    const look = (z, f) => `<div class="m calc">${z < 0 ? `Φ(${xF4(z)}) = 1 − Φ(${xF4(-z)}) = 1 − ${xF4(1 - f)} = ${xF4(f)}` : `Φ(${xF4(z)}) = ${xF4(f)}`}</div>`;
    let h = "", ans, z1, z2;
    if(t === "lt"){ h = `<div class="calc-lbl">① منحوّل لـ z</div>${zl(a, za)}<div class="calc-lbl">② من الجدول (المساحة قبل z)</div>${look(za, fa)}`; ans = fa; z1 = -9; z2 = za;
      h += `<div class="m calc">P(X &lt; ${xF4(a)}) = ${xF4(fa)}</div>`; }
    else if(t === "gt"){ h = `<div class="calc-lbl">① منحوّل لـ z</div>${zl(a, za)}<div class="calc-lbl">② من الجدول</div>${look(za, fa)}<div class="calc-lbl">③ «أكبر من» = 1 − «أقل من»</div><div class="m calc">P(X &gt; ${xF4(a)}) = 1 − ${xF4(fa)} = ${xF4(1 - fa)}</div>`; ans = 1 - fa; z1 = za; z2 = 9; }
    else { h = `<div class="calc-lbl">① منحوّل الحدّين لـ z</div>${zl(a, za)}${zl(b, zb)}<div class="calc-lbl">② من الجدول</div>${look(za, fa)}${look(zb, fb)}<div class="calc-lbl">③ «بين» = الكبير − الصغير</div><div class="m calc">P(${xF4(a)} &lt; X &lt; ${xF4(b)}) = ${xF4(fb)} − ${xF4(fa)} = ${xF4(fb - fa)}</div>`; ans = fb - fa; z1 = za; z2 = zb; }
    o.innerHTML = curve(z1, z2) + h + `<div class="lab-list">✅ الاحتمال = المساحة الملوّنة ≈ <b>${xP(ans)}</b></div>`;
  }
  root.querySelectorAll("input").forEach(i => i.addEventListener("input", run)); run();
}

/* ---------- ف8: مختبر الارتباط والانحدار ---------- */
function xRanks(a){ const idx = a.map((v, i) => [v, i]).sort((p, q) => p[0] - q[0]), r = Array(a.length); let i = 0;
  while(i < idx.length){ let j = i; while(j + 1 < idx.length && idx[j + 1][0] === idx[i][0]) j++; const avg = (i + j + 2) / 2; for(let k = i; k <= j; k++) r[idx[k][1]] = avg; i = j + 1; } return r; }
function renderCorrLab(containerId, cfg){
  const root = document.getElementById(containerId), B = x => `<bdi dir="ltr">${x}</bdi>`, F = xF4;
  root.innerHTML = `<div class="lab"><div class="lab-head"><span class="lab-tag">🧪 مختبر الارتباط والانحدار</span><b>${cfg.title}</b></div>
    <p class="lab-list">${cfg.note || ""}</p>
    <label class="fl-data"><span>${cfg.xl} ${B("x")}:</span><textarea rows="1" data-k="x">${cfg.x.join(" ")}</textarea></label>
    <label class="fl-data"><span>${cfg.yl} ${B("y")}:</span><textarea rows="1" data-k="y">${cfg.y.join(" ")}</textarea></label>
    <div class="lab-tabs cr-tabs"><button class="on" data-t="p">بيرسون والانحدار</button><button data-t="s">سبيرمان (الرتب)</button></div>
    <div class="lab-out" data-o="o"></div></div>`;
  let t = "p";
  root.querySelectorAll(".cr-tabs button").forEach(b => b.addEventListener("click", () => { t = b.dataset.t; root.querySelectorAll(".cr-tabs button").forEach(x => x.classList.toggle("on", x === b)); run(); }));
  const verdict = r => { const a = Math.abs(r); return (a >= 0.999 ? "تامة" : a >= 0.7 ? "قوية" : a >= 0.3 ? "متوسطة" : a > 0.001 ? "ضعيفة" : "معدومة") + (a > 0.001 ? (r > 0 ? " طردية (موجبة)" : " عكسية (سالبة)") : ""); };
  function run(){
    const g = k => root.querySelector(`[data-k="${k}"]`).value.replace(/[،,]/g, " ").split(/\s+/).filter(Boolean).map(Number), x = g("x"), y = g("y"), n = x.length, o = root.querySelector('[data-o="o"]');
    if(n < 3 || y.length !== n || x.some(isNaN) || y.some(isNaN)){ o.innerHTML = "⚠️ لازم عدد قيم x = عدد قيم y، و3 أزواج على الأقل."; return; }
    if(t === "s"){
      const rx = xRanks(x), ry = xRanks(y), d2 = rx.map((v, i) => (v - ry[i]) ** 2), S = d2.reduce((a, b) => a + b, 0), rs = 1 - 6 * S / (n * (n * n - 1));
      o.innerHTML = `<div class="tbl-wrap"><table class="cmp lab-t"><tr><th>${B("x")}</th><th>رتبة x</th><th>${B("y")}</th><th>رتبة y</th><th>${B("d²")}</th></tr>${x.map((v, i) => `<tr><td>${B(F(v))}</td><td>${B(F(rx[i]))}</td><td>${B(F(y[i]))}</td><td>${B(F(ry[i]))}</td><td>${B(F(d2[i]))}</td></tr>`).join("")}</table></div>
        <div class="lab-list">💡 القيم المكررة بتاخد <b>متوسط تسلسلها</b>.</div>
        <div class="calc-lbl">${B("rs = 1 − 6Σd² ÷ n(n² − 1)")}</div><div class="m calc">rs = 1 − 6 × ${F(S)} ÷ (${n} × ${n * n - 1}) = ${F(rs)}</div>
        <div class="lab-list">✅ العلاقة <b>${verdict(rs)}</b>.</div>`;
      return;
    }
    const Sx = x.reduce((a, b) => a + b, 0), Sy = y.reduce((a, b) => a + b, 0), Sxy = x.reduce((a, v, i) => a + v * y[i], 0), Sx2 = x.reduce((a, v) => a + v * v, 0), Sy2 = y.reduce((a, v) => a + v * v, 0);
    const num = Sxy - Sx * Sy / n, dx = Sx2 - Sx * Sx / n, dy = Sy2 - Sy * Sy / n;
    if(dx <= 0 || dy <= 0){ o.innerHTML = "⚠️ لازم القيم تتغيّر (مو كلها متساوية)."; return; }
    const R = num / Math.sqrt(dx * dy), b = num / dx, a = Sy / n - b * Sx / n;
    const W = 320, H = 170, mnx = Math.min(...x), mxx = Math.max(...x), mny = Math.min(...y, a + b * mnx, a + b * mxx), mxy = Math.max(...y, a + b * mnx, a + b * mxx);
    const X = v => 24 + (v - mnx) / ((mxx - mnx) || 1) * (W - 40), Y = v => H - 18 - (v - mny) / ((mxy - mny) || 1) * (H - 34);
    o.innerHTML = `<svg class="ch-svg" style="max-width:440px;display:block;margin:0 auto" viewBox="0 0 ${W} ${H}"><line x1="20" y1="${H - 14}" x2="${W - 6}" y2="${H - 14}" stroke="#94a3b8"></line><line x1="20" y1="6" x2="20" y2="${H - 14}" stroke="#94a3b8"></line>
      <line x1="${X(mnx)}" y1="${Y(a + b * mnx)}" x2="${X(mxx)}" y2="${Y(a + b * mxx)}" stroke="#f59e0b" stroke-width="2" stroke-dasharray="5 4"></line>${x.map((v, i) => `<circle cx="${X(v)}" cy="${Y(y[i])}" r="5" fill="#0f766e"></circle>`).join("")}</svg>
      <div class="calc-lbl">① المجاميع (${B("n = " + n)})</div><div class="m calc">Σx = ${F(Sx)} ، Σy = ${F(Sy)} ، Σxy = ${F(Sxy)}</div><div class="m calc">Σx² = ${F(Sx2)} ، Σy² = ${F(Sy2)}</div>
      <div class="calc-lbl">② معامل بيرسون</div><div class="m calc">${F(Sxy)} − ${F(Sx)} × ${F(Sy)} ÷ ${n} = ${F(num)}</div><div class="m calc">√(${F(Sx2)} − ${F(Sx)}² ÷ ${n}) × √(${F(Sy2)} − ${F(Sy)}² ÷ ${n}) = ${F(Math.sqrt(dx * dy))}</div><div class="m calc">R = ${F(num)} ÷ ${F(Math.sqrt(dx * dy))} = ${F(R)}</div>
      <div class="calc-lbl">③ معامل التحديد</div><div class="m calc">R² = ${F(R)}² = ${F(R * R)}</div>
      <div class="calc-lbl">④ خط الانحدار ${B("ŷ = a + bx")}</div><div class="m calc">b = ${F(num)} ÷ ${F(dx)} = ${F(b)}</div><div class="m calc">a = ${F(Sy / n)} − ${F(b)} × ${F(Sx / n)} = ${F(a)}</div><div class="m calc">ŷ = ${F(a)} + ${F(b)}x</div>
      <div class="lab-list">✅ العلاقة <b>${verdict(R)}</b>، والنموذج بيفسّر حوالي <b>${xR(R * R * 100, 1)}%</b> من التغيّر.</div>`;
  }
  root.querySelectorAll("textarea").forEach(t => t.addEventListener("input", run)); run();
}

/* ===== GMA402 ف9: مختبر الاتجاه العام (المربعات الصغرى) ===== */
function renderTrendLab(containerId, cfg){
  const root = document.getElementById(containerId), B = x => `<bdi dir="ltr">${x}</bdi>`, F = xF4;
  root.innerHTML = `<div class="lab"><div class="lab-head"><span class="lab-tag">🧪 مختبر الاتجاه العام</span><b>${cfg.title}</b></div>
    <p class="lab-list">${cfg.note || ""}</p>
    <div class="pl-in"><label>أول سنة <input type="number" data-k="y0" value="${cfg.start}"></label><label>سنة الأساس (t = 0) <input type="number" data-k="base" value="${cfg.base}"></label><label>سنة التنبؤ <input type="number" data-k="fy" value="${cfg.forecast}"></label></div>
    <label class="fl-data"><span>${cfg.yl}:</span><textarea rows="1" data-k="y">${cfg.y.join(" ")}</textarea></label>
    <div class="lab-out" data-o="o"></div></div>`;
  function run(){
    const v = k => +root.querySelector(`[data-k="${k}"]`).value, y = root.querySelector('[data-k="y"]').value.replace(/[،,]/g, " ").split(/\s+/).filter(Boolean).map(Number), o = root.querySelector('[data-o="o"]');
    const y0 = v("y0"), base = v("base"), fy = v("fy"), n = y.length;
    if(n < 3 || y.some(isNaN)){ o.innerHTML = "⚠️ اكتب 3 قيم على الأقل."; return; }
    const t = y.map((_, i) => y0 + i - base), St = t.reduce((a, b) => a + b, 0), Sy = y.reduce((a, b) => a + b, 0), Sty = t.reduce((a, s, i) => a + s * y[i], 0), St2 = t.reduce((a, s) => a + s * s, 0);
    const tb = St / n, yb = Sy / n, den = St2 - tb * St; if(den === 0){ o.innerHTML = "⚠️"; return; }
    const b = (Sty - tb * Sy) / den, a = yb - b * tb, tf = fy - base, yf = a + b * tf;
    const W = 320, H = 160, T = t.map(s => a + b * s), lo = Math.min(...y, ...T), hi = Math.max(...y, ...T);
    const X = i => 24 + i / ((n - 1) || 1) * (W - 40), Yp = q => H - 18 - (q - lo) / ((hi - lo) || 1) * (H - 34);
    o.innerHTML = `<svg class="ch-svg" style="max-width:440px;display:block;margin:0 auto" viewBox="0 0 ${W} ${H}"><line x1="20" y1="${H - 14}" x2="${W - 6}" y2="${H - 14}" stroke="#94a3b8"></line><line x1="20" y1="6" x2="20" y2="${H - 14}" stroke="#94a3b8"></line>
      <polyline fill="none" stroke="#0f766e" stroke-width="2" points="${y.map((q, i) => X(i) + "," + Yp(q)).join(" ")}"></polyline>${y.map((q, i) => `<circle cx="${X(i)}" cy="${Yp(q)}" r="4" fill="#0f766e"></circle>`).join("")}
      <line x1="${X(0)}" y1="${Yp(T[0])}" x2="${X(n - 1)}" y2="${Yp(T[n - 1])}" stroke="#f59e0b" stroke-width="2" stroke-dasharray="5 4"></line></svg>
      <div class="lab-list">🟢 الخط المنكسر = منحني السلسلة · 🟠 المتقطع = خط الاتجاه العام</div>
      <div class="tbl-wrap"><table class="cmp lab-t lab-tight"><tr><th>السنة</th><th>${B("t")}</th><th>${B("y")}</th><th>${B("t × y")}</th><th>${B("t²")}</th><th>${B("T")}</th></tr>${y.map((q, i) => `<tr><td>${y0 + i}</td><td>${B(t[i])}</td><td>${B(F(q))}</td><td>${B(F(t[i] * q))}</td><td>${B(t[i] * t[i])}</td><td>${B(F(T[i]))}</td></tr>`).join("")}
      <tr><th>المجموع</th><th>${B(St)}</th><th>${B(F(Sy))}</th><th>${B(F(Sty))}</th><th>${B(St2)}</th><th></th></tr></table></div>
      <div class="calc-lbl">① الأوساط</div><div class="m calc">t̄ = ${St} ÷ ${n} = ${F(tb)}</div><div class="m calc">ȳ = ${F(Sy)} ÷ ${n} = ${F(yb)}</div>
      <div class="calc-lbl">② الميل b (متوسط التغيّر السنوي)</div><div class="m calc">b = (${F(Sty)} − ${F(tb)} × ${F(Sy)}) ÷ (${St2} − ${F(tb)} × ${St}) = ${F(b)}</div>
      <div class="calc-lbl">③ الثابت a (قيمة سنة الأساس)</div><div class="m calc">a = ${F(yb)} − ${F(b)} × ${F(tb)} = ${F(a)}</div>
      <div class="calc-lbl">④ معادلة الاتجاه العام</div><div class="m calc">ŷ = ${F(a)} + ${F(b)}t</div>
      <div class="calc-lbl">⑤ التنبؤ لسنة ${fy} (${B("t = " + tf)})</div><div class="m calc">ŷ = ${F(a)} + ${F(b)} × ${tf} = ${F(yf)}</div>
      <div class="lab-list">✅ الاتجاه العام <b>${b > 0 ? "متزايد ↗" : b < 0 ? "متناقص ↘" : "ثابت"}</b>، وبيتغيّر بالمتوسط ${B(F(b))} كل سنة.</div>`;
  }
  root.querySelectorAll("textarea, input").forEach(t => t.addEventListener("input", run)); run();
}

/* ===== GMA402 ف9: مختبر الرقم القياسي الموسمي (النسب إلى المتوسط العام) ===== */
function renderSeasonLab(containerId, cfg){
  const root = document.getElementById(containerId), B = x => `<bdi dir="ltr">${x}</bdi>`, F = v => xF4(xR(v, 2));
  const Q = ["الأول", "التاني", "التالت", "الرابع"];
  root.innerHTML = `<div class="lab"><div class="lab-head"><span class="lab-tag">🧪 مختبر الرقم القياسي الموسمي</span><b>${cfg.title}</b></div>
    <p class="lab-list">${cfg.note || ""}</p>
    <label class="fl-data"><span>كل سطر = سنة، و4 أرقام = الفصول الأربعة:</span><textarea rows="${cfg.rows.length}" data-k="d">${cfg.rows.map(r => r.join(" ")).join("\n")}</textarea></label>
    <div class="lab-out" data-o="o"></div></div>`;
  function run(){
    const o = root.querySelector('[data-o="o"]'), rows = root.querySelector('[data-k="d"]').value.split("\n").map(l => l.replace(/[،,]/g, " ").split(/\s+/).filter(Boolean).map(Number)).filter(r => r.length);
    if(rows.length < 2 || rows.some(r => r.length !== 4 || r.some(isNaN))){ o.innerHTML = "⚠️ كل سطر لازم يكون فيه 4 أرقام، وسنتين على الأقل."; return; }
    const n = rows.length, sums = [0, 1, 2, 3].map(q => rows.reduce((a, r) => a + r[q], 0)), tot = sums.reduce((a, b) => a + b, 0), avg = sums.map(s => s / n), gm = tot / (4 * n), S = avg.map(m => m / gm * 100);
    o.innerHTML = `<div class="tbl-wrap"><table class="cmp lab-t lab-tight"><tr><th>الفصل</th><th>المتوسط</th><th>${B("S %")}</th><th>الأثر</th></tr>${S.map((s, q) => `<tr><td>${Q[q]}</td><td>${B(F(sums[q]) + " ÷ " + n + " = " + F(avg[q]))}</td><td>${B(F(s))}</td><td>${Math.abs(s - 100) < 0.005 ? "ما في" : s > 100 ? "⬆ موجب" : "⬇ سالب"}</td></tr>`).join("")}</table></div>
      <div class="calc-lbl">① المتوسط العام</div><div class="m calc">${F(tot)} ÷ ${4 * n} = ${F(gm)}</div>
      <div class="calc-lbl">② الرقم الموسمي للفصل الأول</div><div class="m calc">S = ${F(avg[0])} ÷ ${F(gm)} × 100 = ${F(S[0])}%</div>
      <div class="lab-list">💡 مجموع الأرقام الموسمية للفصول الأربعة لازم يطلع <b>400</b> (هون: ${B(F(S.reduce((a, b) => a + b, 0)))}).</div>`;
  }
  root.querySelector("textarea").addEventListener("input", run); run();
}

/* ===== GMA402 ف10: مختبر الأرقام القياسية (تجميعي، مناسيب، لاسبير، باش، فيشر، مارشال) ===== */
function renderIndexLab(containerId, cfg){
  const root = document.getElementById(containerId), B = x => `<bdi dir="ltr">${x}</bdi>`, F = v => xF4(xR(v, 2));
  root.innerHTML = `<div class="lab"><div class="lab-head"><span class="lab-tag">🧪 مختبر الأرقام القياسية</span><b>${cfg.title}</b></div>
    <p class="lab-list">${cfg.note || ""}</p>
    <label class="fl-data"><span>كل سطر = سلعة: ${B("p₀ q₀ p₁ q₁")} (سعر وكمية الأساس، بعدين سعر وكمية المقارنة):</span><textarea rows="${cfg.rows.length}" data-k="d">${cfg.rows.map(r => r.join(" ")).join("\n")}</textarea></label>
    <div class="lab-tabs ix-tabs"><button class="on" data-t="s">بسيطة</button><button data-t="w">مرجّحة بالكميات</button></div>
    <div class="lab-out" data-o="o"></div></div>`;
  let tab = "s";
  root.querySelectorAll(".ix-tabs button").forEach(b => b.addEventListener("click", () => { tab = b.dataset.t; root.querySelectorAll(".ix-tabs button").forEach(x => x.classList.toggle("on", x === b)); run(); }));
  const verdict = I => Math.abs(I - 100) < 0.005 ? "ما تغيّرت" : I > 100 ? `ارتفعت بنسبة <b>${F(I - 100)}%</b>` : `انخفضت بنسبة <b>${F(100 - I)}%</b>`;
  function run(){
    const o = root.querySelector('[data-o="o"]'), R = root.querySelector('[data-k="d"]').value.split("\n").map(l => l.replace(/[،,]/g, " ").split(/\s+/).filter(Boolean).map(Number)).filter(r => r.length);
    if(!R.length || R.some(r => r.length !== 4 || r.some(isNaN) || r[0] <= 0)){ o.innerHTML = "⚠️ كل سطر لازم يكون فيه 4 أرقام، وسعر الأساس أكبر من صفر."; return; }
    const S = f => R.reduce((a, r) => a + f(r[0], r[1], r[2], r[3]), 0), n = R.length;
    if(tab === "s"){
      const s0 = S(p => p), s1 = S((p, q, P) => P), rat = R.map(r => r[2] / r[0]), mean = rat.reduce((a, b) => a + b, 0) / n * 100, geo = Math.pow(rat.reduce((a, b) => a * b, 1), 1 / n) * 100;
      o.innerHTML = `<div class="tbl-wrap"><table class="cmp lab-t lab-tight"><tr><th>السلعة</th><th>${B("p₀")}</th><th>${B("p₁")}</th><th>المنسوب ${B("p₁ ÷ p₀")}</th></tr>${R.map((r, i) => `<tr><td>${i + 1}</td><td>${B(F(r[0]))}</td><td>${B(F(r[2]))}</td><td>${B(xF4(rat[i]))}</td></tr>`).join("")}</table></div>
        <div class="calc-lbl">① التجميعي البسيط</div><div class="m calc">${F(s1)} ÷ ${F(s0)} × 100 = ${F(s1 / s0 * 100)}%</div>
        <div class="calc-lbl">② الوسط الحسابي للمناسيب</div><div class="m calc">${xF4(rat.reduce((a, b) => a + b, 0))} ÷ ${n} × 100 = ${F(mean)}%</div>
        <div class="calc-lbl">③ الوسط الهندسي للمناسيب</div><div class="m calc">ⁿ√(جداء المناسيب) × 100 = ${F(geo)}%</div>
        <div class="lab-list">✅ حسب التجميعي البسيط الأسعار ${verdict(s1 / s0 * 100)}.</div>`;
      return;
    }
    const a = S((p, q, P) => P * q), b = S((p, q) => p * q), c = S((p, q, P, Q) => P * Q), d = S((p, q, P, Q) => p * Q), L = a / b * 100, P_ = c / d * 100, Fi = Math.sqrt(L * P_), M = (a + c) / (b + d) * 100;
    o.innerHTML = `<div class="m calc">Σp₁q₀ = ${F(a)} ، Σp₀q₀ = ${F(b)}</div><div class="m calc">Σp₁q₁ = ${F(c)} ، Σp₀q₁ = ${F(d)}</div>
      <div class="calc-lbl">① لاسبير (كميات الأساس)</div><div class="m calc">${F(a)} ÷ ${F(b)} × 100 = ${F(L)}%</div>
      <div class="calc-lbl">② باش (كميات المقارنة)</div><div class="m calc">${F(c)} ÷ ${F(d)} × 100 = ${F(P_)}%</div>
      <div class="calc-lbl">③ فيشر المثالي</div><div class="m calc">√(${F(L)} × ${F(P_)}) = ${F(Fi)}%</div>
      <div class="calc-lbl">④ مارشال–إدجورث</div><div class="m calc">(${F(a)} + ${F(c)}) ÷ (${F(b)} + ${F(d)}) × 100 = ${F(M)}%</div>
      <div class="lab-list">✅ حسب لاسبير الأسعار ${verdict(L)}، وفيشر دايماً بين لاسبير وباش.</div>`;
  }
  root.querySelector("textarea").addEventListener("input", run); run();
}

/* ===== GMA402 ف10: مختبر الدخل الحقيقي ===== */
function renderRealLab(containerId, cfg){
  const root = document.getElementById(containerId), B = x => `<bdi dir="ltr">${x}</bdi>`, F = v => xF4(xR(v, 2));
  root.innerHTML = `<div class="lab"><div class="lab-head"><span class="lab-tag">🧪 مختبر الدخل الحقيقي</span><b>${cfg.title}</b></div>
    <div class="pl-in"><label>الدخل بسنة الأساس <input type="number" data-k="y0" value="${cfg.y0}"></label><label>الدخل الاسمي هلأ <input type="number" data-k="y1" value="${cfg.y1}"></label><label>الرقم القياسي للأسعار <input type="number" data-k="i" value="${cfg.i}"></label></div>
    <div class="lab-out" data-o="o"></div></div>`;
  function run(){
    const v = k => +root.querySelector(`[data-k="${k}"]`).value, y0 = v("y0"), y1 = v("y1"), I = v("i"), o = root.querySelector('[data-o="o"]');
    if(!(I > 0)){ o.innerHTML = "⚠️ الرقم القياسي لازم يكون أكبر من صفر."; return; }
    const real = y1 / I * 100, inc = real - y0, need = y0 * I / 100;
    o.innerHTML = `<div class="calc-lbl">① الدخل الحقيقي (بأسعار الأساس)</div><div class="m calc">${F(y1)} ÷ ${F(I)} × 100 = ${F(real)}</div>
      <div class="calc-lbl">② الزيادة الظاهرية (الاسمية)</div><div class="m calc">${F(y1)} − ${F(y0)} = ${F(y1 - y0)}</div>
      <div class="calc-lbl">③ الزيادة الحقيقية</div><div class="m calc">${F(real)} − ${F(y0)} = ${F(inc)}</div>
      <div class="calc-lbl">④ الدخل يلي لازم ناخدو لنعيش متل سنة الأساس</div><div class="m calc">${F(y0)} × ${F(I)} ÷ 100 = ${F(need)}</div>
      <div class="lab-list">${inc >= 0 ? "✅ الدخل زاد <b>فعلياً</b>." : "⚠️ الزيادة <b>ظاهرية</b> بس: الدخل الحقيقي نقص."}</div>`;
  }
  root.querySelectorAll("input").forEach(t => t.addEventListener("input", run)); run();
}
