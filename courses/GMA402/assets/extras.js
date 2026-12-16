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
function xP(v){ return `<bdi dir="ltr">${xFmt(xR(v, 4))}</bdi>`; }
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
