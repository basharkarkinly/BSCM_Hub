/* ============================================================
   BQM607 — مكوّنات تفاعلية إضافية. تعتمد على app.js (shuffle, launchConfetti)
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



/* ---------- حالة عملية (من موقع BQM607 القديم) ---------- */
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


function xDragWire(root, onDrop, onTap){
  let drag = null;
  root.querySelectorAll(".x-chip").forEach(ch => {
    ch.addEventListener("pointerdown", e => {
      if(ch.disabled) return;
      e.preventDefault();
      const r = ch.getBoundingClientRect();
      drag = { id:ch.dataset.id, el:ch, sx:e.clientX, sy:e.clientY, moved:false, ghost:null, dx:e.clientX - r.left, dy:e.clientY - r.top };
      try{ ch.setPointerCapture(e.pointerId); }catch(_){}
    });
    ch.addEventListener("pointermove", e => {
      if(!drag || drag.el !== ch) return;
      if(!drag.moved && Math.hypot(e.clientX - drag.sx, e.clientY - drag.sy) < 6) return;
      if(!drag.moved){
        drag.moved = true;
        const g = ch.cloneNode(true); g.classList.add("eqs-ghost"); document.body.appendChild(g); drag.ghost = g;
        ch.classList.add("lifting");
      }
      drag.ghost.style.left = (e.clientX - drag.dx) + "px";
      drag.ghost.style.top = (e.clientY - drag.dy) + "px";
      root.querySelectorAll("[data-zone].over").forEach(x => x.classList.remove("over"));
      const t = document.elementFromPoint(e.clientX, e.clientY);
      const z = t && t.closest("[data-zone]"); if(z && root.contains(z)) z.classList.add("over");
    });
    const end = e => {
      if(!drag || drag.el !== ch) return;
      const d = drag; drag = null;
      if(d.ghost) d.ghost.remove();
      ch.classList.remove("lifting");
      root.querySelectorAll("[data-zone].over").forEach(x => x.classList.remove("over"));
      if(!d.moved){ onTap(d.id, ch); return; }
      if(e.type === "pointercancel") return;
      const t = document.elementFromPoint(e.clientX, e.clientY);
      const z = t && t.closest("[data-zone]");
      if(z && root.contains(z)) onDrop(d.id, z.dataset.zone);
    };
    ch.addEventListener("pointerup", end);
    ch.addEventListener("pointercancel", end);
  });
}

/* ============================================================
   🔺 مثلث القيود (الفصل 1): الزمن × التكلفة × النطاق، والجودة بالنص.
   القاعدة: النطاق × K = الزمن × التكلفة. أي تغيير بواحد لازم يتحمّلو واحد تاني مفتوح (غير مقفول)؛
   وإذا كل الباقي مقفول، الجودة هي اللي بتدفع الثمن.
   cfg = { title, K, vars:{time:{label,unit,min,max,val,step}, cost:{…}, scope:{…}}, locks:{time:true},
           scenarios:[{label, set:{time:8}, locks:{…}, note}] }
   ============================================================ */
function renderTriangle(containerId, cfg){
  const root = document.getElementById(containerId);
  const KEYS = ["time", "cost", "scope"];
  const ICON = { time:"⏱️", cost:"💰", scope:"📦" };
  const DIR = { time:[0,-1], cost:[-0.866,0.5], scope:[0.866,0.5] };   // الزمن فوق، التكلفة يسار، النطاق يمين
  let v, locks, msg;
  const V = cfg.vars;
  const clamp = (k, x) => Math.min(V[k].max, Math.max(V[k].min, x));
  const rnd = (k, x) => { const s = V[k].step || 1; return Math.round(x / s) * s; };
  const quality = () => Math.round(100 * Math.min(1, (v.time * v.cost) / (v.scope * cfg.K)));
  // unit: [جمع لـ 3–10, مفرد لغيرها] متل ["أسابيع","أسبوع"]
  const fmt = (k, x) => { const u = V[k].unit; const w = Array.isArray(u) ? ((x >= 3 && x <= 10) ? u[0] : u[1]) : u; return `${xFmt(x)} ${w}`; };
  const verb = (k, up) => V[k].fem ? (up ? "طلعت" : "نزلت") : (up ? "طلع" : "نزل");

  function reset(){ v = {}; KEYS.forEach(k => v[k] = V[k].val); locks = Object.assign({ time:false, cost:false, scope:false }, cfg.locks || {}); msg = null; draw(); }

  // غيّر k لقيمة x، ووازن بالمتغيرات المفتوحة
  function change(k, x){
    const before = Object.assign({}, v);
    v[k] = clamp(k, x);
    const others = KEYS.filter(o => o !== k && !locks[o]);
    const need = () => v.scope * cfg.K, cap = () => v.time * v.cost;
    if(k === "scope"){
      if(others.length === 2){ const f = Math.sqrt(need() / cap()); v.time = clamp("time", rnd("time", v.time * f)); v.cost = clamp("cost", rnd("cost", need() / v.time)); }
      else if(others.length === 1){ const o = others[0], p = o === "time" ? "cost" : "time"; v[o] = clamp(o, rnd(o, need() / v[p])); }
    } else {
      const p = k === "time" ? "cost" : "time";   // المورد التاني أولاً، وإذا مقفول منقص من النطاق
      if(!locks[p]) v[p] = clamp(p, rnd(p, need() / v[k]));
      else if(!locks.scope) v.scope = clamp("scope", rnd("scope", cap() / cfg.K));
    }
    const moved = KEYS.filter(o => o !== k && v[o] !== before[o]);
    const parts = moved.map(o => `${ICON[o]} ${V[o].label} ${verb(o, v[o] > before[o])} من <b>${fmt(o, before[o])}</b> لـ <b>${fmt(o, v[o])}</b>`);
    const q = quality();
    let text = `غيّرت ${ICON[k]} <b>${V[k].label}</b> لـ <b>${fmt(k, v[k])}</b>`;
    if(parts.length) text += " ← " + parts.join("، و");
    if(q < 100) text += `. ${parts.length ? "وما كفّى" : "وما في شي مفتوح يتحمّل التغيير"}، <b>فالجودة نزلت لـ ${q}%</b> ⚠️`;
    else if(!parts.length) text += ". المثلث بعدو متوازن.";
    msg = { text, bad: q < 100 };
    draw();
  }

  function svg(){
    const c = [150, 132], pts = {};
    KEYS.forEach(k => { const t = (v[k] - V[k].min) / (V[k].max - V[k].min); const r = 48 + 62 * t; pts[k] = [c[0] + DIR[k][0] * r, c[1] + DIR[k][1] * r]; });
    const q = quality(), col = q >= 100 ? "#0B7A57" : q >= 80 ? "#C77700" : "#B4402B";
    const LP = { time:[c[0], c[1] - 120], cost:[c[0] - 96, c[1] + 82], scope:[c[0] + 96, c[1] + 82] };
    const lab = k => { const [x, y] = LP[k]; return `<text x="${x}" y="${y}" text-anchor="middle" class="tri-lab">${locks[k] ? "🔒 " : ""}${ICON[k]} ${V[k].label}</text>`; };
    return `<svg viewBox="0 0 300 236" class="tri-svg" role="img" aria-label="مثلث القيود">
      <polygon points="${KEYS.map(k => [c[0] + DIR[k][0] * 110, c[1] + DIR[k][1] * 110].join(",")).join(" ")}" class="tri-max"/>
      <polygon points="${KEYS.map(k => pts[k].join(",")).join(" ")}" class="tri-now" style="stroke:${col}"/>
      ${KEYS.map(k => `<circle cx="${pts[k][0]}" cy="${pts[k][1]}" r="6" fill="${col}"/>`).join("")}
      <circle cx="${c[0]}" cy="${c[1]}" r="30" fill="#fff" stroke="${col}" stroke-width="3"/>
      <text x="${c[0]}" y="${c[1] - 3}" text-anchor="middle" class="tri-q" fill="${col}">${q}%</text>
      <text x="${c[0]}" y="${c[1] + 14}" text-anchor="middle" class="tri-ql">الجودة</text>
      ${KEYS.map(lab).join("")}
    </svg>`;
  }

  function draw(){
    root.innerHTML = `
      <div class="eqs tri">
        <div class="eqs-head"><span class="gp-tag">🔺 جرّب بإيدك</span><h4>${cfg.title}</h4></div>
        <div class="tri-grid">
          <div class="tri-fig">${svg()}</div>
          <div class="tri-ctrl">
            ${KEYS.map(k => `
              <div class="tri-row${locks[k] ? " locked" : ""}">
                <div class="tri-rh"><span>${ICON[k]} ${V[k].label}</span><b>${fmt(k, v[k])}</b>
                  <button type="button" class="tri-lock" data-k="${k}" aria-pressed="${locks[k]}" title="${locks[k] ? "فك القفل" : "اقفل (ثابت ما بيتغيّر)"}">${locks[k] ? "🔒" : "🔓"}</button></div>
                <input type="range" min="${V[k].min}" max="${V[k].max}" step="${V[k].step || 1}" value="${v[k]}" data-k="${k}" ${locks[k] ? "disabled" : ""} aria-label="${V[k].label}">
              </div>`).join("")}
            <p class="eqs-hint">🔒 = قيد ثابت ما بيتغيّر. حرّك أي سلايدر مفتوح وشوف مين بيتحمّل التغيير.</p>
          </div>
        </div>
        <div class="eqs-msg ${msg ? (msg.bad ? "bad" : "ok") : ""}" aria-live="polite">${msg ? msg.text : "المثلث متوازن: الزمن × التكلفة بيكفّوا النطاق المطلوب بجودة 100%."}</div>
        ${cfg.scenarios ? `<div class="tri-sc"><b>📣 مواقف من «أوفلاين»:</b>${cfg.scenarios.map((s, i) => `<button type="button" class="tri-sc-b" data-i="${i}">${s.label}</button>`).join("")}</div>` : ""}
        <div class="tri-note" id="${containerId}-note"></div>
        <button type="button" class="btn btn-teal tri-reset">🔁 رجّع المثلث لأولو</button>
      </div>`;
    root.querySelectorAll("input[type=range]").forEach(r => r.addEventListener("change", () => change(r.dataset.k, +r.value)));
    root.querySelectorAll("input[type=range]").forEach(r => r.addEventListener("input", () => { r.closest(".tri-row").querySelector("b").textContent = fmt(r.dataset.k, +r.value); }));
    root.querySelectorAll(".tri-lock").forEach(b => b.addEventListener("click", () => { locks[b.dataset.k] = !locks[b.dataset.k]; msg = null; draw(); }));
    root.querySelector(".tri-reset").addEventListener("click", reset);
    root.querySelectorAll(".tri-sc-b").forEach(b => b.addEventListener("click", () => {
      const s = cfg.scenarios[+b.dataset.i];
      KEYS.forEach(k => v[k] = V[k].val);
      locks = Object.assign({ time:false, cost:false, scope:false }, s.locks || {});
      const [k, x] = Object.entries(s.set)[0];
      change(k, x);
      const n = document.getElementById(`${containerId}-note`); n.innerHTML = `💡 ${s.note}`; n.classList.add("on");
    }));
  }
  reset();
}

/* ============================================================
   📈 منحنى دورة حياة المشروع (الفصل 2): حرّك الزمن وشوف:
   الجهد والتكلفة (بيطلع لذروة وبينزل)، احتمال النجاح (بيزيد)، قدرة أصحاب المصلحة عالتأثير (بتقل)، كلفة التغيير (بتزيد).
   cfg = { title, phases:[{from,to,name}], events:[{t, text}] }
   ============================================================ */
function renderLifeCurve(containerId, cfg){
  const root = document.getElementById(containerId);
  const W = 560, H = 230, PL = 14, PR = 14, PT = 16, PB = 40;
  const X = t => PL + (W - PL - PR) * t / 100, Y = v => PT + (H - PT - PB) * (1 - v / 100);
  const f = {
    effort:  t => 8 + 84 * Math.exp(-Math.pow((t - 58) / 24, 2)),
    success: t => 15 + 80 * (1 / (1 + Math.exp(-(t - 45) / 12))),
    infl:    t => 95 - 85 * (1 / (1 + Math.exp(-(t - 35) / 12))),
    change:  t => 5 + 90 * (1 / (1 + Math.exp(-(t - 55) / 13)))
  };
  const L = [
    {k:"effort", name:"الجهد والتكلفة وعدد العاملين", col:"#1D3557", w:4},
    {k:"success", name:"احتمال نجاح المشروع", col:"#0B7A57", w:2.5},
    {k:"infl", name:"قدرة أصحاب المصلحة عالتأثير", col:"#FF9F1C", w:2.5},
    {k:"change", name:"كلفة إدخال أي تغيير", col:"#B4402B", w:2.5}
  ];
  const path = fn => { let d = ""; for(let t = 0; t <= 100; t += 2) d += (t ? "L" : "M") + X(t).toFixed(1) + "," + Y(fn(t)).toFixed(1); return d; };
  const phaseAt = t => cfg.phases.find(p => t >= p.from && t <= p.to) || cfg.phases[cfg.phases.length - 1];
  const eventAt = t => { let e = null; cfg.events.forEach(x => { if(x.t <= t) e = x; }); return e; };
  root.innerHTML = `
    <div class="eqs lc">
      <div class="eqs-head"><span class="gp-tag">📈 حرّك الزمن</span><h4>${cfg.title}</h4></div>
      <svg viewBox="0 0 ${W} ${H}" class="lc-svg" role="img" aria-label="منحنى دورة حياة المشروع">
        ${cfg.phases.map((p, i) => `<rect x="${X(p.from)}" y="${PT}" width="${X(p.to) - X(p.from)}" height="${H - PT - PB}" fill="${i % 2 ? "#F5F7FB" : "#fff"}"/>
          <text x="${(X(p.from) + X(p.to)) / 2}" y="${H - 20}" text-anchor="middle" class="lc-ph">${p.name}</text>`).join("")}
        ${L.map(l => `<path d="${path(f[l.k])}" fill="none" stroke="${l.col}" stroke-width="${l.w}" stroke-linecap="round" ${l.k === "effort" ? "" : 'stroke-dasharray="6 5"'}/>`).join("")}
        <line class="lc-cur" x1="0" x2="0" y1="${PT}" y2="${H - PB}" stroke="#0F1C2E" stroke-width="2"/>
        <text x="${X(0) + 62}" y="${H - 4}" class="lc-ax" text-anchor="middle">← البداية (الضوء الأخضر)</text>
        <text x="${X(100) - 44}" y="${H - 4}" class="lc-ax" text-anchor="middle">التسليم للزبون →</text>
      </svg>
      <input type="range" min="0" max="100" value="5" class="lc-range" aria-label="الزمن على عمر المشروع" style="direction:ltr">
      <div class="lc-phase"></div>
      <div class="lc-meters">${L.map(l => `<div class="lc-m"><span class="lc-dot" style="background:${l.col}"></span><span>${l.name}</span><b data-k="${l.k}"></b><i><u data-k="${l.k}" style="background:${l.col}"></u></i></div>`).join("")}</div>
      <div class="eqs-msg ok lc-ev" aria-live="polite"></div>
    </div>`;
  const rng = root.querySelector(".lc-range"), cur = root.querySelector(".lc-cur");
  const lvl = v => v < 30 ? "منخفض" : v < 65 ? "متوسط" : "عالي";
  function upd(){
    const t = +rng.value; const x = X(t);
    cur.setAttribute("x1", x); cur.setAttribute("x2", x);
    const p = phaseAt(t);
    root.querySelector(".lc-phase").innerHTML = `📍 إنت هلأ بمرحلة <b>${p.name}</b>`;
    L.forEach(l => { const v = f[l.k](t); root.querySelector(`b[data-k=${l.k}]`).textContent = lvl(v); root.querySelector(`u[data-k=${l.k}]`).style.width = v.toFixed(0) + "%"; });
    const e = eventAt(t); root.querySelector(".lc-ev").innerHTML = e ? `☕ «أوفلاين»: ${e.text}` : "";
  }
  rng.addEventListener("input", upd); upd();
}

/* ============================================================
   ⚖️ مصفوفة القرار المرجح (الفصل 3): الأوزان بسلايدرات (بتتطبّع لـ 100%)،
   والنتيجة = Σ (تقييم البديل × وزن المعيار). بتشوف الترتيب عم يتغيّر (تحليل الحساسية).
   cfg = { title, alts:["أ","ب","ج"], criteria:[{name, w, scores:[..]}] }
   ============================================================ */
function renderDecisionMatrix(containerId, cfg){
  const root = document.getElementById(containerId);
  const init = cfg.criteria.map(c => c.w);
  let w = init.slice(), lastWinner = null;
  const COLS = ["#1D3557", "#FF9F1C", "#2EC4B6", "#B4402B"];
  function totals(){ const sum = w.reduce((a, b) => a + b, 0) || 1; return cfg.alts.map((_, j) => cfg.criteria.reduce((s, c, i) => s + c.scores[j] * w[i] / sum, 0)); }
  function draw(){
    const sum = w.reduce((a, b) => a + b, 0) || 1, T = totals(), max = Math.max(...T), win = T.indexOf(max);
    const changed = lastWinner !== null && win !== lastWinner;
    root.innerHTML = `
      <div class="eqs dm">
        <div class="eqs-head"><span class="gp-tag">⚖️ جرّب بإيدك</span><h4>${cfg.title}</h4></div>
        <div class="dm-scroll"><table class="cmp dm-t">
          <tr><th>المعيار</th><th>الوزن</th>${cfg.alts.map((a, j) => `<th style="color:${COLS[j]}">${a}</th>`).join("")}</tr>
          ${cfg.criteria.map((c, i) => `<tr><td>${c.name}</td>
            <td class="dm-w"><input type="range" min="0" max="50" value="${w[i]}" data-i="${i}" aria-label="وزن ${c.name}"><b>${Math.round(100 * w[i] / sum)}%</b></td>
            ${c.scores.map(s => `<td>${s}</td>`).join("")}</tr>`).join("")}
          <tr class="dm-tot"><td>النتيجة المرجّحة</td><td>100%</td>${T.map((t, j) => `<td style="color:${COLS[j]}">${xFmt(Math.round(t * 10) / 10)}${j === win ? " 🏆" : ""}</td>`).join("")}</tr>
        </table></div>
        <div class="dm-bars">${T.map((t, j) => `<div class="dm-bar"><span>${cfg.alts[j]}</span><i><u style="width:${t}%;background:${COLS[j]}"></u></i><b>${xFmt(Math.round(t * 10) / 10)}</b></div>`).join("")}</div>
        <div class="eqs-msg ${changed ? "bad" : "ok"}" aria-live="polite">${changed ? `🔄 تغيّر الترتيب! صار الأول <b>${cfg.alts[win]}</b>. هاد هو <b>تحليل الحساسية</b>: لأي حد لازم يتغيّر الوزن ليتغيّر القرار.` : `الأفضل حالياً: <b>${cfg.alts[win]}</b>. حرّك أوزان المعايير وشوف إيمتى بيتغيّر القرار.`}</div>
        <details class="accordion"><summary>🧮 كيف انحسبت نتيجة «${cfg.alts[win]}»؟</summary>
          <p style="direction:rtl">${cfg.criteria.map((c, i) => `(${c.scores[win]} × ${Math.round(100 * w[i] / sum)}%)`).join(" + ")} = <b>${xFmt(Math.round(max * 10) / 10)}</b></p></details>
        <button type="button" class="btn btn-teal dm-reset">🔁 رجّع الأوزان الأصلية</button>
      </div>`;
    lastWinner = win;
    root.querySelectorAll(".dm-w input").forEach(r => r.addEventListener("change", () => { w[+r.dataset.i] = +r.value; draw(); }));
    root.querySelectorAll(".dm-w input").forEach(r => r.addEventListener("input", () => { const t = w.slice(); t[+r.dataset.i] = +r.value; const s = t.reduce((a, b) => a + b, 0) || 1; root.querySelectorAll(".dm-w b").forEach((b, i) => b.textContent = Math.round(100 * t[i] / s) + "%"); }));
    root.querySelector(".dm-reset").addEventListener("click", () => { w = init.slice(); lastWinner = null; draw(); });
  }
  draw();
}

/* ============================================================
   💰 الحاسبة المالية (الفصل 3): NPV = I0 + Σ Ft/(1+k)^t ، ROI = (العوائد − التكاليف) ÷ التكاليف ،
   فترة الاسترداد = لحظة ما يصير التدفق التراكمي صفر (بالاستيفاء الخطي داخل السنة).
   cfg = { title, k, flows:[-I0, F1, F2, …], unit, presets:[{label, k, flows}] }
   ============================================================ */
function renderFinCalc(containerId, cfg){
  const root = document.getElementById(containerId);
  let k = cfg.k, flows = cfg.flows.slice(), unit = cfg.unit;
  const r2 = x => Math.round(x * 100) / 100;
  function calc(){
    const rows = []; let npv = 0, cum = 0, pay = null;
    flows.forEach((f, t) => {
      const fac = 1 / Math.pow(1 + k / 100, t), pv = f * fac; const prev = cum; cum += f; npv += pv;
      if(pay === null && t > 0 && prev < 0 && cum >= 0) pay = (t - 1) + (-prev) / f;
      rows.push({ t, f, fac, pv, cum });
    });
    const cost = -flows.filter(f => f < 0).reduce((a, b) => a + b, 0), ben = flows.filter(f => f > 0).reduce((a, b) => a + b, 0);
    return { rows, npv, pay, roi: cost ? (ben - cost) / cost : 0 };
  }
  function draw(){
    const c = calc(), u = unit;
    root.innerHTML = `
      <div class="eqs fc">
        <div class="eqs-head"><span class="gp-tag">💰 احسب بإيدك</span><h4>${cfg.title}</h4></div>
        <div class="fc-k"><label>معدل الخصم k: <b>${k}%</b></label><input type="range" min="0" max="30" value="${k}" class="fc-kr" aria-label="معدل الخصم"></div>
        <div class="dm-scroll"><table class="cmp fc-t">
          <tr><th>السنة t</th><th>صافي التدفق Ft (${u})</th><th>معامل الخصم 1÷(1+k)<sup>t</sup></th><th>القيمة الحالية</th><th>التراكمي (بدون خصم)</th></tr>
          ${c.rows.map(r => `<tr><td>${r.t}</td><td><input type="number" step="any" value="${r.f}" data-t="${r.t}" class="fc-in" aria-label="تدفق السنة ${r.t}"></td>
            <td>${r.fac.toFixed(3)}</td><td class="${r.pv < 0 ? "neg" : ""}">${xFmt(r2(r.pv))}</td><td class="${r.cum < 0 ? "neg" : ""}">${xFmt(r2(r.cum))}</td></tr>`).join("")}
        </table></div>
        <div class="fc-res">
          <div class="${c.npv >= 0 ? "ok" : "bad"}"><span>NPV القيمة الحالية الصافية</span><b>${xFmt(r2(c.npv))} ${u}</b><small>${c.npv > 0 ? "موجبة ← مجدي مالياً ✅" : c.npv < 0 ? "سالبة ← مو مجدي ❌" : "صفر ← متل الاستثمار البديل"}</small></div>
          <div><span>ROI العائد على الاستثمار</span><b>${Math.round(c.roi * 1000) / 10}%</b><small>(العوائد − التكاليف) ÷ التكاليف</small></div>
          <div><span>فترة الاسترداد</span><b>${c.pay === null ? "ما بيسترد" : xFmt(r2(c.pay)) + " سنة"}</b><small>لحظة ما التراكمي بيوصل للصفر</small></div>
        </div>
        ${cfg.presets ? `<div class="tri-sc"><b>📂 أمثلة:</b>${cfg.presets.map((p, i) => `<button type="button" class="tri-sc-b" data-i="${i}">${p.label}</button>`).join("")}</div>` : ""}
      </div>`;
    root.querySelector(".fc-kr").addEventListener("input", e => { k = +e.target.value; draw(); });
    root.querySelectorAll(".fc-in").forEach(inp => inp.addEventListener("change", () => { const v = parseFloat(inp.value); flows[+inp.dataset.t] = isNaN(v) ? 0 : v; draw(); }));
    root.querySelectorAll(".tri-sc-b").forEach(b => b.addEventListener("click", () => { const p = cfg.presets[+b.dataset.i]; k = p.k; flows = p.flows.slice(); unit = p.unit || cfg.unit; draw(); }));
  }
  draw();
}

/* ============================================================
   🌳 ابني هيكل تقسيم العمل WBS (الفصل 4): اسحب كل حزمة عمل لناتجها (أو «برّا النطاق»).
   كل حزمة بتاخد رمز WBS تلقائي (1.1، 1.2…)، ومؤشر «قاعدة 100%» بيوصل لـ100% لما كل العمل يكون موجود.
   cfg = { title, root, nodes:[{key, name}], items:[{id, text, node|"out", why}] }
   ============================================================ */
function renderWbsBuilder(containerId, cfg){
  const root = document.getElementById(containerId);
  let placed, sel, msg, wrong;
  const inScope = cfg.items.filter(i => i.node !== "out").length;
  function reset(){ placed = {}; sel = null; msg = null; wrong = 0; draw(); }
  function place(id, zone){
    const it = cfg.items.find(x => x.id === id); if(!it || placed[id]) return;
    if(it.node === zone){ placed[id] = zone; sel = null; msg = { ok:true, text:`✅ «${it.text}» ${zone === "out" ? "برّا النطاق" : "تحت " + cfg.nodes.find(n => n.key === zone).name}. ${it.why}` }; }
    else { wrong++; msg = { ok:false, text:`❌ «${it.text}» مو هون. ${zone === "out" ? "هاد من شغل المشروع، مو برّا النطاق." : it.node === "out" ? "هاد مو من نطاق «أوفلاين» أصلاً." : "فكّر: لأي ناتج بيساهم؟"}` }; }
    draw(); if(!msg.ok){ const c = root.querySelector(`.x-chip[data-id="${id}"]`); if(c){ c.classList.add("shake"); setTimeout(() => c.classList.remove("shake"), 450); } }
  }
  function draw(){
    const done = cfg.items.filter(i => i.node !== "out" && placed[i.id]).length, pct = Math.round(100 * done / inScope);
    const left = cfg.items.filter(i => !placed[i.id]);
    root.innerHTML = `
      <div class="eqs wbs">
        <div class="eqs-head"><span class="gp-tag">🌳 اسحب وفلت</span><h4>${cfg.title}</h4></div>
        <div class="wbs-root">0 ${cfg.root}</div>
        <div class="wbs-nodes">
          ${cfg.nodes.map((n, ni) => `<div class="wbs-node eqs-drop" data-zone="${n.key}" role="button" tabindex="0">
            <div class="wbs-nh">${ni + 1}.0 ${n.name}</div>
            <ul>${cfg.items.filter(i => placed[i.id] === n.key).map((i, k) => `<li><code>${ni + 1}.${k + 1}</code> ${i.text}</li>`).join("") || `<li class="wbs-empty">اسحب حزم العمل لهون</li>`}</ul>
          </div>`).join("")}
        </div>
        <div class="wbs-out eqs-drop" data-zone="out" role="button" tabindex="0">✋ برّا النطاق: ${cfg.items.filter(i => placed[i.id] === "out").map(i => `<span class="wbs-x">${i.text}</span>`).join("") || "<span class='wbs-empty'>اللي مو من شغل المشروع</span>"}</div>
        <div class="wbs-rule"><span>📏 قاعدة 100%: العمل المغطّى</span><i><u style="width:${pct}%"></u></i><b>${pct}%</b></div>
        <div class="eqs-tray">${left.map(i => `<button type="button" class="eqs-chip x-chip${sel === i.id ? " sel" : ""}" data-id="${i.id}">${i.text}</button>`).join("") || ""}</div>
        <div class="eqs-msg ${msg ? (msg.ok ? "ok" : "bad") : ""}" aria-live="polite">${!left.length ? `🎉 خلص الـ WBS! كل العمل (100%) موجود تحت النواتج، واللي برّا النطاق برّا. أخطاء: ${wrong}.` : msg ? msg.text : "اسحب كل حزمة عمل للناتج اللي بتنتمي إلو (أو اضغط عليها وبعدين عالناتج)."}</div>
        ${!left.length ? `<button type="button" class="btn btn-teal wbs-reset">🔁 عيد من الأول</button>` : ""}
      </div>`;
    xDragWire(root, place, (id) => { sel = sel === id ? null : id; draw(); });
    root.querySelectorAll("[data-zone]").forEach(z => z.addEventListener("click", () => { if(sel) place(sel, z.dataset.zone); }));
    const r = root.querySelector(".wbs-reset"); if(r) r.addEventListener("click", reset);
  }
  reset();
}

/* ============================================================
   👥 مصفوفة المسؤوليات (الفصل 4): اضغط عالخانة لتبدّل: — ← R (مسؤول) ← S (منفّذ/مساعد) ← —
   القاعدة: كل حزمة عمل إلها مسؤول (R) واحد بس، والشخص الواحد ممكن يكون مسؤول عن أكتر من حزمة.
   cfg = { title, people:[..], tasks:[..] }
   ============================================================ */
function renderRespMatrix(containerId, cfg){
  const root = document.getElementById(containerId);
  let m = cfg.tasks.map(() => cfg.people.map(() => ""));
  const next = { "":"R", "R":"S", "S":"" };
  function draw(){
    const issues = [];
    cfg.tasks.forEach((t, i) => { const r = m[i].filter(x => x === "R").length; if(r === 0) issues.push(`«${t}»: ما إلها مسؤول (R)`); if(r > 1) issues.push(`«${t}»: إلها ${r} مسؤولين، لازم واحد بس`); });
    const ok = !issues.length;
    root.innerHTML = `
      <div class="eqs rm">
        <div class="eqs-head"><span class="gp-tag">👥 وزّع المسؤوليات</span><h4>${cfg.title}</h4></div>
        <div class="dm-scroll"><table class="cmp rm-t">
          <tr><th>حزمة العمل</th>${cfg.people.map(p => `<th>${p}</th>`).join("")}</tr>
          ${cfg.tasks.map((t, i) => `<tr><td>${t}</td>${cfg.people.map((p, j) => `<td><button type="button" class="rm-c ${m[i][j] ? "v" + m[i][j] : ""}" data-i="${i}" data-j="${j}" aria-label="${t} — ${p}">${m[i][j] || "—"}</button></td>`).join("")}</tr>`).join("")}
        </table></div>
        <p class="eqs-hint"><b>R</b> = المسؤول اللي بينسّق الجهود وبيتأكد من الإنجاز · <b>S</b> = بينفّذ أو بيساعد المسؤول</p>
        <div class="eqs-msg ${ok ? "ok" : "bad"}" aria-live="polite">${ok ? "✅ ممتاز! كل حزمة إلها مسؤول واحد بالزبط. (ولاحظ: عادي الشخص الواحد يكون مسؤول عن أكتر من حزمة.)" : "⚠️ " + issues.slice(0, 3).join(" · ") + (issues.length > 3 ? ` · و${issues.length - 3} كمان` : "")}</div>
      </div>`;
    root.querySelectorAll(".rm-c").forEach(b => b.addEventListener("click", () => { const i = +b.dataset.i, j = +b.dataset.j; m[i][j] = next[m[i][j]]; draw(); }));
  }
  draw();
}

/* ============================================================
   🔗 علاقات التبعية (الفصل 5): اختار النوع (FS/SS/FF/SF) والتخلف/القيادة، وشوف الشريطين على محور الزمن.
   cfg = { title, a:{name, d}, b:{name, d}, examples:{FS:"…", SS:"…", FF:"…", SF:"…"} }
   ============================================================ */
function renderDepTypes(containerId, cfg){
  const root = document.getElementById(containerId);
  let type = "FS", lag = 0;
  const NAMES = { FS:"نهاية ← بداية", SS:"بداية ← بداية", FF:"نهاية ← نهاية", SF:"بداية ← نهاية" };
  function times(){
    const A = { s:0, f:cfg.a.d }, d = cfg.b.d; let s;
    if(type === "FS") s = A.f + lag; else if(type === "SS") s = A.s + lag; else if(type === "FF") s = A.f + lag - d; else s = A.s + lag - d;
    const off = Math.min(0, s); return { A:{ s:A.s - off, f:A.f - off }, B:{ s:s - off, f:s + d - off } };
  }
  function draw(){
    const t = times(), end = Math.max(t.A.f, t.B.f), start = Math.min(t.A.s, t.B.s), span = Math.max(end - start, 1);
    const W = 560, L = 20, Rr = 20, sc = (W - L - Rr) / span, X = v => L + (v - start) * sc;
    const link = type === "FS" ? [X(t.A.f), X(t.B.s)] : type === "SS" ? [X(t.A.s), X(t.B.s)] : type === "FF" ? [X(t.A.f), X(t.B.f)] : [X(t.A.s), X(t.B.f)];
    const lagTxt = lag > 0 ? `تخلّف (Lag) ${lag}` : lag < 0 ? `قيادة (Lead) ${-lag}` : "بدون تأخير";
    root.innerHTML = `
      <div class="eqs dep">
        <div class="eqs-head"><span class="gp-tag">🔗 جرّب العلاقة</span><h4>${cfg.title}</h4></div>
        <div class="dep-types">${Object.keys(NAMES).map(k => `<button type="button" class="dep-b${k === type ? " on" : ""}" data-k="${k}"><b>${k}</b><small>${NAMES[k]}</small></button>`).join("")}</div>
        <div class="fc-k"><label>${lagTxt} (أيام)</label><input type="range" min="-5" max="5" value="${lag}" class="dep-lag" aria-label="التخلف أو القيادة"></div>
        <svg viewBox="0 0 ${W} 120" class="dep-svg" style="direction:ltr" role="img" aria-label="النشاطين على محور الزمن">
          <rect x="${X(t.A.s)}" y="14" width="${(t.A.f - t.A.s) * sc}" height="30" rx="8" fill="#1D3557"/>
          <text x="${X(t.A.s) + 8}" y="34" class="dep-tx">A: ${cfg.a.name} (${cfg.a.d})</text>
          <rect x="${X(t.B.s)}" y="74" width="${(t.B.f - t.B.s) * sc}" height="30" rx="8" fill="#FF9F1C"/>
          <text x="${X(t.B.s) + 8}" y="94" class="dep-tx" fill="#1A1200">B: ${cfg.b.name} (${cfg.b.d})</text>
          <path d="M${link[0]},44 C${link[0]},60 ${link[1]},58 ${link[1]},74" fill="none" stroke="#B4402B" stroke-width="2.5" marker-end="url(#dep-ar)"/>
          <defs><marker id="dep-ar" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#B4402B"/></marker></defs>
        </svg>
        <div class="eqs-msg ok" aria-live="polite"><b>${type} (${NAMES[type]})</b>: ${cfg.examples[type]}<br>⏱️ المدة الإجمالية للنشاطين: <b>${end - start} يوم</b>${type === "FS" ? ` = ${cfg.a.d} + ${cfg.b.d}${lag ? (lag > 0 ? " + " + lag : " − " + (-lag)) : ""}` : ""}</div>
      </div>`;
    root.querySelectorAll(".dep-b").forEach(b => b.addEventListener("click", () => { type = b.dataset.k; draw(); }));
    root.querySelector(".dep-lag").addEventListener("input", e => { lag = +e.target.value; draw(); });
  }
  draw();
}

/* ============================================================
   🪜 جدول المستويات + المخطط الشبكي AON (الفصل 5): خطوة بخطوة متل طريقة الكتاب:
   الأنشطة بلا سابق ← المستوى 1، منشطبها من عمود «السابق»، ومنعيد… وبالآخر منرسم الشبكة على المستويات.
   cfg = { title, acts:[{id, name, pred:[..]}] }
   ============================================================ */
function renderNetLevels(containerId, cfg){
  const root = document.getElementById(containerId);
  let levels, step;
  function computeAll(){
    const lv = [], done = new Set(); let guard = 0;
    while(done.size < cfg.acts.length && guard++ < 50){
      const cur = cfg.acts.filter(a => !done.has(a.id) && a.pred.every(p => done.has(p))).map(a => a.id);
      if(!cur.length) break; lv.push(cur); cur.forEach(id => done.add(id));
    }
    return lv;
  }
  const ALL = computeAll();
  function reset(){ levels = []; step = 0; draw(); }
  function svg(){
    const W = 600, TOP = 40, H = Math.max(...ALL.map(l => l.length)) * 64 + 30 + TOP, colW = W / ALL.length, pos = {};
    ALL.forEach((l, i) => l.forEach((id, j) => { pos[id] = [colW * i + colW / 2, TOP + ((H - TOP) / (l.length + 1)) * (j + 1)]; }));
    const lvOf = {}; ALL.forEach((l, i) => l.forEach(id => lvOf[id] = i));
    const edges = []; cfg.acts.forEach(a => a.pred.forEach(p => { const [x1, y1] = pos[p], [x2, y2] = pos[a.id];
      const skip = lvOf[a.id] - lvOf[p] > 1;   // السهم اللي بيجتاز أكتر من مستوى بيلفّ من فوق حتى ما يمرق من ورا العقد
      const d = skip ? `M${x1 + 16},${y1 - 15} C${x1 + 60},${Math.min(y1, y2) - 70} ${x2 - 60},${Math.min(y1, y2) - 70} ${x2 - 16},${y2 - 15}`
                     : `M${x1 + 22},${y1} C${(x1 + x2) / 2},${y1} ${(x1 + x2) / 2},${y2} ${x2 - 24},${y2}`;
      edges.push(`<path d="${d}" fill="none" stroke="#5B6478" stroke-width="1.8" marker-end="url(#nl-ar-${containerId})"/>`); }));
    return `<svg viewBox="0 0 ${W} ${H}" class="nl-svg" style="direction:ltr" role="img" aria-label="المخطط الشبكي">
      <defs><marker id="nl-ar-${containerId}" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#5B6478"/></marker></defs>
      ${ALL.map((l, i) => `<text x="${colW * i + colW / 2}" y="14" text-anchor="middle" class="nl-lv">المستوى ${i + 1}</text>`).join("")}
      ${edges.join("")}
      ${cfg.acts.map(a => `<g><circle cx="${pos[a.id][0]}" cy="${pos[a.id][1]}" r="21" fill="#fff" stroke="#1D3557" stroke-width="2.5"/><text x="${pos[a.id][0]}" y="${pos[a.id][1] + 6}" text-anchor="middle" class="nl-id">${a.id}</text></g>`).join("")}
    </svg>`;
  }
  function draw(){
    const placed = new Set(levels.flat()), finished = levels.length === ALL.length;
    root.innerHTML = `
      <div class="eqs nl">
        <div class="eqs-head"><span class="gp-tag">🪜 خطوة بخطوة</span><h4>${cfg.title}</h4></div>
        <div class="dm-scroll"><table class="cmp nl-t">
          <tr><th>النشاط</th><th>السابق المتبقي</th>${ALL.map((_, i) => `<th>م${i + 1}</th>`).join("")}</tr>
          ${cfg.acts.map(a => `<tr class="${placed.has(a.id) ? "nl-done" : ""}"><td><b>${a.id}</b>${a.name ? " " + a.name : ""}</td>
            <td>${a.pred.length ? a.pred.map(p => `<span class="${placed.has(p) ? "nl-strike" : ""}">${p}</span>`).join("، ") : "—"}</td>
            ${ALL.map((_, i) => `<td>${levels[i] && levels[i].includes(a.id) ? "✅" : ""}</td>`).join("")}</tr>`).join("")}
        </table></div>
        <div class="eqs-msg ${finished ? "ok" : ""}" aria-live="polite">${!step ? "اضغط «الخطوة الجاية»: منلاقي الأنشطة اللي <b>ما إلها سابق</b> (أو كل سوابقها انشطبت)." : finished ? "🎉 خلصت المستويات! هلأ منرسم الشبكة: كل مستوى عمود، والأسهم من اليسار لليمين." : `المستوى ${levels.length}: <b>${levels[levels.length - 1].join("، ")}</b>. شطبناهن من عمود «السابق».`}</div>
        ${finished ? svg() : ""}
        <div class="nl-btns">${!finished ? `<button type="button" class="btn btn-primary nl-next">➡️ الخطوة الجاية</button>` : ""}<button type="button" class="btn btn-teal nl-reset">🔁 من الأول</button></div>
      </div>`;
    const n = root.querySelector(".nl-next"); if(n) n.addEventListener("click", () => { levels.push(ALL[levels.length]); step++; draw(); });
    root.querySelector(".nl-reset").addEventListener("click", reset);
  }
  reset();
}

/* ============================================================
   🎯 التقدير المكوّن من تلات نقاط (الفصل 6): (المتفائل + 4 × الواقعي + المتشائم) ÷ 6
   cfg = { title, o, m, p, unit }
   ============================================================ */
function renderPert(containerId, cfg){
  const root = document.getElementById(containerId);
  let o = cfg.o, m = cfg.m, p = cfg.p;
  function draw(){
    if(m < o) m = o; if(p < m) p = m;
    const e = (o + 4 * m + p) / 6, r = Math.round(e * 100) / 100;
    root.innerHTML = `
      <div class="eqs pert">
        <div class="eqs-head"><span class="gp-tag">🎯 قدّر بإيدك</span><h4>${cfg.title}</h4></div>
        ${[["o","😀 المتفائل (أفضل سيناريو)",o],["m","🙂 الواقعي (الأرجح)",m],["p","😟 المتشائم (أسوأ سيناريو)",p]].map(([k, l, v]) => `
          <div class="tri-row"><div class="tri-rh"><span>${l}</span><b>${v} ${cfg.unit}</b></div>
          <input type="range" min="1" max="40" value="${v}" data-k="${k}" aria-label="${l}"></div>`).join("")}
        <div class="pert-f">(${o} + 4 × ${m} + ${p}) ÷ 6 = <b>${xFmt(r)} ${cfg.unit}</b></div>
        <div class="eqs-msg ok">الواقعي إلو <b>وزن 4</b>، فالتقدير النهائي بيقرب منو، بس المتشائم بيشدّو لفوق شوي${p - m > m - o ? " (هون المتشائم بعيد، فالتقدير طلع أكبر من الواقعي)" : ""}.</div>
      </div>`;
    root.querySelectorAll("input").forEach(i => i.addEventListener("input", () => { const v = +i.value; if(i.dataset.k === "o") o = v; else if(i.dataset.k === "m") m = v; else p = v; draw(); }));
  }
  draw();
}

/* ============================================================
   🧭 طريقة المسار الحرج CPM خطوة بخطوة (الفصل 6): الذهاب للأمام (ES/EF) ← العودة من الخلف (LS/LF) ← العوم والمسار الحرج،
   وبالآخر عرضها كمخطط غانت.
   cfg = { title, unit, acts:[{id, d, pred:[..], name}] }
   ============================================================ */
function renderCpm(containerId, cfg){
  const root = document.getElementById(containerId);
  const A = cfg.acts, by = {}; A.forEach(a => by[a.id] = a);
  const succ = {}; A.forEach(a => succ[a.id] = []); A.forEach(a => a.pred.forEach(p => succ[p].push(a.id)));
  // ترتيب طوبولوجي + مستويات
  const lv = {}; let order = [], done = new Set(), g = 0;
  while(done.size < A.length && g++ < 60){ const cur = A.filter(a => !done.has(a.id) && a.pred.every(p => done.has(p))); cur.forEach(a => { lv[a.id] = Math.max(0, ...a.pred.map(p => lv[p] + 1)); }); cur.forEach(a => { done.add(a.id); order.push(a.id); }); }
  const ES = {}, EF = {}, LS = {}, LF = {};
  order.forEach(id => { const a = by[id]; ES[id] = a.pred.length ? Math.max(...a.pred.map(p => EF[p])) : 0; EF[id] = ES[id] + a.d; });
  const T = Math.max(...A.map(a => EF[a.id]));
  order.slice().reverse().forEach(id => { LF[id] = succ[id].length ? Math.min(...succ[id].map(s => LS[s])) : T; LS[id] = LF[id] - by[id].d; });
  const SL = {}; A.forEach(a => SL[a.id] = LS[a.id] - ES[a.id]);
  const crit = order.filter(id => SL[id] === 0);
  // خطوات العرض
  const steps = [];
  order.forEach(id => { const a = by[id]; steps.push({ ph:"f", id, txt: a.pred.length ? (a.pred.length > 1 ? `ES(${id}) = أكبر قيمة من EF للسابقين (${a.pred.map(p => `${p}=${EF[p]}`).join("، ")}) = <b>${ES[id]}</b>` : `ES(${id}) = EF(${a.pred[0]}) = <b>${ES[id]}</b>`) + ` ← EF = ${ES[id]} + ${a.d} = <b>${EF[id]}</b>` : `أول نشاط: ES(${id}) = <b>0</b> ← EF = 0 + ${a.d} = <b>${EF[id]}</b>` }); });
  order.slice().reverse().forEach(id => { steps.push({ ph:"b", id, txt: succ[id].length ? (succ[id].length > 1 ? `LF(${id}) = أصغر قيمة من LS للاحقين (${succ[id].map(s => `${s}=${LS[s]}`).join("، ")}) = <b>${LF[id]}</b>` : `LF(${id}) = LS(${succ[id][0]}) = <b>${LF[id]}</b>`) + ` ← LS = ${LF[id]} − ${by[id].d} = <b>${LS[id]}</b>` : `آخر نشاط: LF(${id}) = EF = <b>${LF[id]}</b> ← LS = ${LF[id]} − ${by[id].d} = <b>${LS[id]}</b>` }); });
  steps.push({ ph:"s", txt:`العوم = LS − ES. الأنشطة اللي عومها <b>صفر</b> حرجة، والمسار الحرج: <b>${crit.join(" – ")}</b> ومدة المشروع <b>${T} ${cfg.unit}</b>.` });
  let k = 0, view = "net";
  function shown(ph, id){ for(let i = 0; i < k; i++){ const s = steps[i]; if(s.ph === ph && (ph === "s" || s.id === id)) return true; } return false; }
  function net(){
    const nLv = Math.max(...Object.values(lv)) + 1, cols = {}; A.forEach(a => (cols[lv[a.id]] = cols[lv[a.id]] || []).push(a.id));
    const rows = Math.max(...Object.values(cols).map(c => c.length)), BW = 92, BH = 66, W = nLv * 128 + 20, H = rows * 92 + 20, pos = {};
    Object.keys(cols).forEach(c => cols[c].forEach((id, j) => { pos[id] = [20 + c * 128, 10 + (H - 20) * (j + 0.5) / cols[c].length - BH / 2]; }));
    const done = shown("s");
    const edges = A.flatMap(a => a.pred.map(p => { const [x1, y1] = pos[p], [x2, y2] = pos[a.id]; const c = done && SL[a.id] === 0 && SL[p] === 0 && EF[p] === ES[a.id];
      return `<path d="M${x1 + BW},${y1 + BH / 2} C${x1 + BW + 22},${y1 + BH / 2} ${x2 - 22},${y2 + BH / 2} ${x2},${y2 + BH / 2}" fill="none" stroke="${c ? "#B4402B" : "#8A93A6"}" stroke-width="${c ? 3 : 1.6}" marker-end="url(#cpm-ar-${containerId})"/>`; }));
    const box = id => { const [x, y] = pos[id], f = shown("f", id), b = shown("b", id), c = done && SL[id] === 0;
      return `<g><rect x="${x}" y="${y}" width="${BW}" height="${BH}" rx="9" fill="${c ? "#FDECEA" : "#fff"}" stroke="${c ? "#B4402B" : "#1D3557"}" stroke-width="${c ? 3 : 2}"/>
        <line x1="${x}" y1="${y + 20}" x2="${x + BW}" y2="${y + 20}" stroke="#E3E7F0"/><line x1="${x}" y1="${y + BH - 20}" x2="${x + BW}" y2="${y + BH - 20}" stroke="#E3E7F0"/>
        <text x="${x + 8}" y="${y + 15}" class="cpm-n">${f ? ES[id] : "ES"}</text><text x="${x + BW - 8}" y="${y + 15}" class="cpm-n" text-anchor="end">${f ? EF[id] : "EF"}</text>
        <text x="${x + BW / 2}" y="${y + 39}" class="cpm-id" text-anchor="middle">${id} <tspan class="cpm-d">(${by[id].d})</tspan></text>
        <text x="${x + 8}" y="${y + BH - 6}" class="cpm-n">${b ? LS[id] : "LS"}</text><text x="${x + BW - 8}" y="${y + BH - 6}" class="cpm-n" text-anchor="end">${b ? LF[id] : "LF"}</text>
        ${done ? `<text x="${x + BW / 2}" y="${y + BH + 13}" class="cpm-sl" text-anchor="middle" fill="${c ? "#B4402B" : "#0B7A57"}">عوم ${SL[id]}</text>` : ""}</g>`; };
    return `<svg viewBox="0 0 ${W} ${H + 8}" class="cpm-svg" style="direction:ltr" role="img" aria-label="شبكة المشروع">
      <defs><marker id="cpm-ar-${containerId}" markerWidth="9" markerHeight="9" refX="8" refY="4.5" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L9,4.5 L0,9 z" fill="#5B6478"/></marker></defs>
      ${edges.join("")}${A.map(a => box(a.id)).join("")}</svg>`;
  }
  function gantt(){
    const W = 600, L = 34, rowH = 26, H = A.length * rowH + 30, sc = (W - L - 10) / T;
    return `<svg viewBox="0 0 ${W} ${H}" class="cpm-svg" style="direction:ltr" role="img" aria-label="مخطط غانت">
      ${Array.from({ length: T + 1 }, (_, t) => t % Math.ceil(T / 10) === 0 ? `<line x1="${L + t * sc}" y1="0" x2="${L + t * sc}" y2="${H - 18}" stroke="#EEF1F7"/><text x="${L + t * sc}" y="${H - 4}" class="cpm-n" text-anchor="middle">${t}</text>` : "").join("")}
      ${order.map((id, i) => { const y = 6 + i * rowH, c = SL[id] === 0;
        return `<text x="4" y="${y + 15}" class="cpm-id" style="font-size:13px">${id}</text>
          <rect x="${L + ES[id] * sc}" y="${y}" width="${by[id].d * sc}" height="18" rx="5" fill="${c ? "#B4402B" : "#1D3557"}"/>
          ${SL[id] ? `<rect x="${L + EF[id] * sc}" y="${y + 6}" width="${SL[id] * sc}" height="6" rx="3" fill="#2EC4B6" opacity=".6"/>` : ""}`; }).join("")}
    </svg></div>
    <div><p class="eqs-hint">🟥 حرج · 🟦 غير حرج · ▬ الخط الفيروزي = فترة العوم (قديش بيقدر يتأخر بدون ما يأخّر المشروع)</p>`;
  }
  function draw(){
    const cur = k ? steps[k - 1] : null, ph = !cur ? "—" : cur.ph === "f" ? "① الذهاب للأمام (الأزمنة المبكرة)" : cur.ph === "b" ? "② العودة من الخلف (الأزمنة المتأخرة)" : "③ العوم والمسار الحرج";
    const end = k === steps.length;
    root.innerHTML = `
      <div class="eqs cpm">
        <div class="eqs-head"><span class="gp-tag">🧭 خطوة بخطوة</span><h4>${cfg.title}</h4></div>
        <div class="dm-scroll"><table class="cmp cpm-t"><tr><th>النشاط</th>${A.map(a => `<th>${a.id}</th>`).join("")}</tr>
          <tr><td>المدة</td>${A.map(a => `<td>${a.d}</td>`).join("")}</tr>
          <tr><td>السابق</td>${A.map(a => `<td>${a.pred.join("،") || "—"}</td>`).join("")}</tr></table></div>
        <div class="dm-scroll svg-scroll">${view === "net" ? net() : gantt()}</div>
        <div class="cpm-ph">${ph}</div>
        <div class="eqs-msg ${end ? "ok" : ""}" aria-live="polite">${cur ? cur.txt : "اضغط «الخطوة الجاية» لنبلّش بطريق الذهاب: ES لأول نشاط = 0."}</div>
        <div class="nl-btns">
          ${!end ? `<button type="button" class="btn btn-primary cpm-next">➡️ الخطوة الجاية</button><button type="button" class="btn btn-teal cpm-all">⏭️ كمّل للآخر</button>` : `<button type="button" class="btn btn-primary cpm-view">${view === "net" ? "📊 اعرضها كمخطط غانت" : "🕸️ رجّع الشبكة"}</button>`}
          <button type="button" class="btn btn-teal cpm-reset">🔁 من الأول</button></div>
      </div>`;
    const q = s => root.querySelector(s);
    if(q(".cpm-next")) q(".cpm-next").addEventListener("click", () => { k++; draw(); });
    if(q(".cpm-all")) q(".cpm-all").addEventListener("click", () => { k = steps.length; draw(); });
    if(q(".cpm-view")) q(".cpm-view").addEventListener("click", () => { view = view === "net" ? "gantt" : "net"; draw(); });
    q(".cpm-reset").addEventListener("click", () => { k = 0; view = "net"; draw(); });
  }
  draw();
}

/* ============================================================
   ⏩ محاكي ضغط الجدول الزمني (الفصل 6): كل ضغطة بتقصّر نشاط وحدة زمن وبتكلّف كلفة الضغط بالوحدة.
   مدة المشروع = أطول مسار. ضغط نشاط مو حرج = مصاري عالفاضي. والمسار الحرج ممكن يتغيّر!
   cfg = { title, unit, money, target, acts:[{id, name, d, min, cost}], paths:[[ids…]] }
   ============================================================ */
function renderCrash(containerId, cfg){
  const root = document.getElementById(containerId);
  let d, spent, log;
  // units: [جمع لـ 3–10, مفرد] متل ["أسابيع","أسبوع"]
  const U = n => { const u = cfg.units || [cfg.unit, cfg.unit]; return `${n} ${(n >= 3 && n <= 10) ? u[0] : u[1]}`; };
  const len = p => p.reduce((s, id) => s + d[id], 0);
  function state(){ const L = cfg.paths.map(len), T = Math.max(...L); const crit = new Set(); cfg.paths.forEach((p, i) => { if(L[i] === T) p.forEach(id => crit.add(id)); }); return { L, T, crit }; }
  function reset(){ d = {}; cfg.acts.forEach(a => d[a.id] = a.d); spent = 0; log = null; draw(); }
  function crash(id){
    const a = cfg.acts.find(x => x.id === id); if(d[id] <= a.min) return;
    const before = state(); d[id]--; spent += a.cost; const after = state();
    log = after.T < before.T ? { ok:true, t:`✅ ضغطنا «${a.name}» ${cfg.unit} ← المشروع صار <b>${after.T}</b> (+${xFmt(a.cost)} ${cfg.money}).` }
                            : { ok:false, t:`❌ ضغطنا «${a.name}» ودفعنا ${xFmt(a.cost)} ${cfg.money}، بس المشروع بعدو <b>${after.T}</b>! ${before.crit.has(id) ? "في مسار حرج تاني لازم ينضغط معو." : "هاد النشاط <b>مو حرج</b>، وتقصير الأنشطة غير الحرجة ما بيقصّر المشروع."}` };
    draw();
  }
  function draw(){
    const s = state(), hit = s.T <= cfg.target;
    root.innerHTML = `
      <div class="eqs crash">
        <div class="eqs-head"><span class="gp-tag">⏩ اضغط الجدول</span><h4>${cfg.title}</h4></div>
        <div class="crash-top"><div><span>مدة المشروع</span><b>${U(s.T)}</b><small>الهدف: ${cfg.target}</small></div><div><span>كلفة الضغط</span><b>${xFmt(spent)} ${cfg.money}</b></div></div>
        <div class="crash-paths">${cfg.paths.map((p, i) => `<div class="${s.L[i] === s.T ? "crit" : ""}">${s.L[i] === s.T ? "🔴" : "⚪"} المسار <bdi dir="ltr">${p.join("–")}</bdi>: <b>${s.L[i]}</b></div>`).join("")}</div>
        <div class="dm-scroll"><table class="cmp crash-t"><tr><th>النشاط</th><th>المدة</th><th>أقل مدة</th><th>كلفة ضغط ${cfg.unit} واحد</th><th></th></tr>
          ${cfg.acts.map(a => `<tr class="${s.crit.has(a.id) ? "crit" : ""}"><td><b>${a.id}</b> ${a.name}${s.crit.has(a.id) ? " 🔴" : ""}</td><td>${d[a.id]}</td><td>${a.min}</td><td>${xFmt(a.cost)}</td>
            <td><button type="button" class="btn-mini" data-id="${a.id}" ${d[a.id] <= a.min || hit ? "disabled" : ""}>اضغط −1</button></td></tr>`).join("")}
        </table></div>
        <div class="eqs-msg ${hit ? "ok" : log ? (log.ok ? "ok" : "bad") : ""}" aria-live="polite">${hit ? `🎉 وصلنا للهدف (${cfg.target}) بكلفة <b>${xFmt(spent)} ${cfg.money}</b>. ${spent <= cfg.best ? "وهاي أقل كلفة ممكنة 👏: كل مرة اخترت الأرخص من الأنشطة الحرجة." : `بس كان فيك توصل بـ <b>${xFmt(cfg.best)}</b> بس: اختار كل مرة <b>الأرخص بالوحدة من الأنشطة الحرجة</b>.`}` : log ? log.t : "القاعدة: منضغط <b>الأنشطة الحرجة</b> بس، وكل مرة <b>الأرخص كلفة بالوحدة</b>."}</div>
        <button type="button" class="btn btn-teal crash-reset">🔁 من الأول</button>
      </div>`;
    root.querySelectorAll(".btn-mini").forEach(b => b.addEventListener("click", () => crash(b.dataset.id)));
    root.querySelector(".crash-reset").addEventListener("click", reset);
  }
  reset();
}

/* --- مساعد: CPM بسيط (ES/EF/LS/LF/عوم) --- */
function xCpm(acts){
  const by = {}, succ = {}; acts.forEach(a => { by[a.id] = a; succ[a.id] = []; }); acts.forEach(a => a.pred.forEach(p => succ[p].push(a.id)));
  const order = [], done = new Set(); let g = 0;
  while(done.size < acts.length && g++ < 80) acts.filter(a => !done.has(a.id) && a.pred.every(p => done.has(p))).forEach(a => { done.add(a.id); order.push(a.id); });
  const ES = {}, EF = {}, LS = {}, LF = {};
  order.forEach(id => { ES[id] = by[id].pred.length ? Math.max(...by[id].pred.map(p => EF[p])) : 0; EF[id] = ES[id] + by[id].d; });
  const T = Math.max(...order.map(id => EF[id]));
  order.slice().reverse().forEach(id => { LF[id] = succ[id].length ? Math.min(...succ[id].map(s => LS[s])) : T; LS[id] = LF[id] - by[id].d; });
  return { by, succ, order, ES, EF, LS, LF, T };
}
/* --- مساعد: غانت + مخطط الموارد (هيستوغرام) --- */
function xResChart(acts, start, T, opt){
  const W = 620, L = 30, rowH = 24, gh = acts.length * rowH, hh = 110, sc = (W - L - 8) / T;
  const use = Array(T).fill(0); acts.forEach(a => { for(let t = start[a.id]; t < start[a.id] + a.d; t++) if(t < T) use[t] += a.r; });
  const peak = Math.max(...use), cap = opt.cap || 0, maxY = Math.max(peak, cap, 1), yS = (hh - 20) / maxY;
  const bars = acts.map((a, i) => { const y = 4 + i * rowH, c = opt.crit && opt.crit.has(a.id);
    return `<text x="4" y="${y + 15}" class="cpm-id" style="font-size:12px">${a.id}</text>
      ${opt.float && opt.float[a.id] ? `<rect x="${L + opt.es[a.id] * sc}" y="${y + 3}" width="${(a.d + opt.float[a.id]) * sc}" height="12" rx="4" fill="#2EC4B6" opacity=".18"/>` : ""}
      <rect x="${L + start[a.id] * sc}" y="${y}" width="${a.d * sc}" height="18" rx="5" fill="${c ? "#B4402B" : "#1D3557"}"/>
      <text x="${L + start[a.id] * sc + a.d * sc / 2}" y="${y + 13}" class="lv-r" text-anchor="middle">${a.r}w</text>`; }).join("");
  const hist = use.map((u, t) => `<rect x="${L + t * sc + 1}" y="${gh + 14 + (hh - 20) - u * yS}" width="${sc - 2}" height="${u * yS}" fill="${cap && u > cap ? "#B4402B" : u === peak ? "#FF9F1C" : "#8FA3C0"}"/>`).join("");
  const capLine = cap ? `<line x1="${L}" x2="${W - 8}" y1="${gh + 14 + (hh - 20) - cap * yS}" y2="${gh + 14 + (hh - 20) - cap * yS}" stroke="#B4402B" stroke-dasharray="5 4" stroke-width="2"/><text x="${W - 10}" y="${gh + 10 + (hh - 20) - cap * yS}" class="lv-r" text-anchor="end" style="fill:#B4402B">المتاح ${cap}</text>` : "";
  const ticks = Array.from({ length: T + 1 }, (_, t) => t % 2 === 0 ? `<text x="${L + t * sc}" y="${gh + hh + 8}" class="cpm-n" text-anchor="middle">${t}</text>` : "").join("");
  const yt = Array.from({ length: maxY + 1 }, (_, k) => `<text x="${L - 4}" y="${gh + 18 + (hh - 20) - k * yS}" class="cpm-n" text-anchor="end">${k}</text>`).join("");
  return { peak, use, svg: `<svg viewBox="0 0 ${W} ${gh + hh + 12}" class="cpm-svg lv-svg" role="img" aria-label="مخطط غانت ومخطط الموارد">${bars}<line x1="${L}" x2="${W - 8}" y1="${gh + 8}" y2="${gh + 8}" stroke="#C9D1E0"/>${hist}${capLine}${yt}${ticks}</svg>` };
}

/* ============================================================
   📊 تسوية الموارد بقيد زمني (الفصل 7): زيح الأنشطة غير الحرجة ضمن عومها وشوف ذروة العمال عم تنزل.
   cfg = { title, acts:[{id, name, d, pred, r}], target }
   ============================================================ */
function renderLeveling(containerId, cfg){
  const root = document.getElementById(containerId);
  const c = xCpm(cfg.acts), crit = new Set(c.order.filter(id => c.LS[id] === c.ES[id]));
  const float = {}; cfg.acts.forEach(a => float[a.id] = c.LS[a.id] - c.ES[a.id]);
  let shift; const peak0 = xResChart(cfg.acts, c.ES, c.T, {}).peak;
  function starts(){ const s = {}; c.order.forEach(id => { const a = c.by[id]; const minS = a.pred.length ? Math.max(...a.pred.map(p => s[p] + c.by[p].d)) : 0; s[id] = Math.max(minS, c.ES[id] + (shift[id] || 0)); }); return s; }
  function reset(){ shift = {}; draw(); }
  function draw(){
    const s = starts(), T = Math.max(...cfg.acts.map(a => s[a.id] + a.d)), ch = xResChart(cfg.acts, s, Math.max(T, c.T), { crit, float, es:c.ES });
    const ok = T === c.T, red = Math.round(100 * (peak0 - ch.peak) / peak0);
    root.innerHTML = `
      <div class="eqs lv">
        <div class="eqs-head"><span class="gp-tag">📊 زيح الأنشطة</span><h4>${cfg.title}</h4></div>
        <div class="crash-top"><div><span>ذروة العمال</span><b>${ch.peak} عمال</b><small>قبل التسوية: ${peak0}</small></div><div><span>مدة المشروع</span><b>${T} يوم</b><small>${ok ? "ما تغيّرت ✅ (قيد الزمن محترم)" : "⚠️ تأخر المشروع!"}</small></div></div>
        <div class="dm-scroll svg-scroll">${ch.svg}</div>
        <div class="lv-ctrl">${cfg.acts.filter(a => !crit.has(a.id)).map(a => `<div class="lv-row"><b>${a.id}</b> ${a.name} <small>(عوم ${float[a.id]})</small>
          <button type="button" class="btn-mini" data-id="${a.id}" data-v="-1" ${!(shift[a.id] > 0) ? "disabled" : ""}>◀ يوم</button>
          <span>إزاحة ${shift[a.id] || 0}</span>
          <button type="button" class="btn-mini" data-id="${a.id}" data-v="1" ${(shift[a.id] || 0) >= float[a.id] ? "disabled" : ""}>يوم ▶</button></div>`).join("")}</div>
        <p class="eqs-hint">🟥 حرج (ما بينزاح) · 🟦 غير حرج · الظل الفيروزي = المجال المسموح ضمن العوم · 🟧 عمود الذروة</p>
        <div class="eqs-msg ${ch.peak <= cfg.target && ok ? "ok" : ""}" aria-live="polite">${ch.peak <= cfg.target && ok ? `🎉 نزلت الذروة من ${peak0} لـ ${ch.peak} عمال (تخفيض ${red}%) بدون ما يتأخر المشروع. هيك بتشتغل التسوية بقيد زمني: منأخّر الأنشطة غير الحرجة <b>ضمن عومها</b>.` : `الذروة هلأ ${ch.peak}. الأنشطة الحرجة ثابتة؛ زيح غير الحرجة (ضمن عومها) لحد ما تنزل الذروة لـ ${cfg.target}.`}</div>
        <button type="button" class="btn btn-teal lv-reset">🔁 من الأول</button>
      </div>`;
    root.querySelectorAll(".lv-row .btn-mini").forEach(b => b.addEventListener("click", () => { const id = b.dataset.id; shift[id] = Math.min(float[id], Math.max(0, (shift[id] || 0) + +b.dataset.v)); draw(); }));
    root.querySelector(".lv-reset").addEventListener("click", reset);
  }
  reset();
}

/* ============================================================
   👷 تسوية الموارد بقيد موارد (الفصل 7): يوم بيوم، ولما ما بتكفّي الموارد منطبّق قواعد الأولوية:
   أصغر عوم ← الأقل مدة ← الأكبر موارد ← أصغر رمز. (النشاط ما بينقسم، ومستوى موارده ثابت.)
   cfg = { title, cap, acts:[{id, d, pred, r}] }
   ============================================================ */
function renderResSched(containerId, cfg){
  const root = document.getElementById(containerId);
  const c = xCpm(cfg.acts), by = c.by;
  // محاكاة كاملة مع سجل لكل يوم فيه قرار
  const start = {}, log = []; let t = 0, guard = 0;
  while(Object.keys(start).length < cfg.acts.length && guard++ < 200){
    const running = cfg.acts.filter(a => start[a.id] !== undefined && start[a.id] <= t && t < start[a.id] + a.d);
    let free = cfg.cap - running.reduce((s, a) => s + a.r, 0);
    const elig = cfg.acts.filter(a => start[a.id] === undefined && a.pred.every(p => start[p] !== undefined && start[p] + by[p].d <= t));
    if(elig.length){
      elig.sort((x, y) => (c.LS[x.id] - c.LS[y.id]) || (x.d - y.d) || (y.r - x.r) || (x.id < y.id ? -1 : 1));
      const took = [], waited = [];
      elig.forEach(a => { if(a.r <= free){ start[a.id] = t; free -= a.r; took.push(a.id); } else waited.push(a.id); });
      log.push({ t, elig:elig.map(a => { const f = c.LS[a.id] - t; return `${a.id} (${f >= 0 ? "عوم " + f : "متأخر ⚠️ أولوية قصوى"}، ${a.r}w)`; }), took, waited, free });
    }
    t++;
  }
  const T = Math.max(...cfg.acts.map(a => start[a.id] + a.d));
  let k = 0;
  function draw(){
    const shownStart = {}; cfg.acts.forEach(a => { if(log.slice(0, k).some(l => l.took.includes(a.id))) shownStart[a.id] = start[a.id]; });
    const actsShown = cfg.acts.filter(a => shownStart[a.id] !== undefined);
    const ch = actsShown.length ? xResChart(actsShown, shownStart, T, { cap:cfg.cap }) : null;
    const cur = k ? log[k - 1] : null, end = k === log.length;
    root.innerHTML = `
      <div class="eqs lv">
        <div class="eqs-head"><span class="gp-tag">👷 يوم بيوم</span><h4>${cfg.title}</h4></div>
        <div class="crash-top"><div><span>المتاح</span><b>${cfg.cap} عمال</b></div><div><span>المدة بدون قيد ← مع القيد</span><b>${c.T} ← ${end ? T : "؟"} يوم</b></div></div>
        ${ch ? `<div class="dm-scroll svg-scroll">${ch.svg}</div>` : ""}
        <div class="eqs-msg ${end ? "ok" : ""}" aria-live="polite">${!cur ? "اضغط «اليوم الجاي» لنبلّش التخصيص من أول يوم." : `📅 <b>اليوم ${cur.t + 1}</b>: المرشّحين ${cur.elig.join("، ")}. ← بدأ: <b>${cur.took.join("، ") || "ولا شي"}</b>${cur.waited.length ? ` · انزاح: <b>${cur.waited.join("، ")}</b> (ما ضل موارد كفاية)` : ""}.${end ? `<br>🎉 خلص التخصيص: المشروع صار <b>${T} يوم</b> بدل ${c.T}، وما تجاوزنا ${cfg.cap} عمال أبداً.` : ""}`}</div>
        <div class="nl-btns">${!end ? `<button type="button" class="btn btn-primary rs-next">➡️ اليوم الجاي</button><button type="button" class="btn btn-teal rs-all">⏭️ للآخر</button>` : ""}<button type="button" class="btn btn-teal rs-reset">🔁 من الأول</button></div>
      </div>`;
    const q = s => root.querySelector(s);
    if(q(".rs-next")) q(".rs-next").addEventListener("click", () => { k++; draw(); });
    if(q(".rs-all")) q(".rs-all").addEventListener("click", () => { k = log.length; draw(); });
    q(".rs-reset").addEventListener("click", () => { k = 0; draw(); });
  }
  draw();
}

/* ============================================================
   🚦 لوحة القيمة المكتسبة EVA (الفصل 8): BCWS (المخطط) · BCWP (القيمة المكتسبة) · ACWP (الفعلي)
   SV = BCWP − BCWS · CV = BCWP − ACWP · SPI = BCWP ÷ BCWS · CPI = BCWP ÷ ACWP · CSI = CPI × SPI
   cfg = { title, presets:[{label, rows:[{id, bcws, acwp, bcwp}], tac?}] }
   ============================================================ */
function renderEva(containerId, cfg){
  const root = document.getElementById(containerId);
  let pi = 0, rows = cfg.presets[0].rows.map(r => Object.assign({}, r)), tac = cfg.presets[0].tac;
  const r2 = x => Math.round(x * 100) / 100;
  const tag = (v, pos, neg, eq) => v > 0 ? `<span class="ev-g">${pos}</span>` : v < 0 ? `<span class="ev-b">${neg}</span>` : `<span class="ev-n">${eq}</span>`;
  function quad(list){
    const S = 220, c = S / 2, m = Math.max(1, ...list.map(r => Math.max(Math.abs(r.sv), Math.abs(r.cv)))), k = (c - 22) / m;
    return `<svg viewBox="0 0 ${S} ${S}" class="ev-q" style="direction:ltr" role="img" aria-label="مربعات الأداء">
      <rect x="${c}" y="0" width="${c}" height="${c}" fill="#EAF8F1"/><rect x="0" y="${c}" width="${c}" height="${c}" fill="#FDECEA"/>
      <rect x="0" y="0" width="${c}" height="${c}" fill="#FFF8EB"/><rect x="${c}" y="${c}" width="${c}" height="${c}" fill="#FFF8EB"/>
      <line x1="${c}" y1="0" x2="${c}" y2="${S}" stroke="#8A93A6"/><line x1="0" y1="${c}" x2="${S}" y2="${c}" stroke="#8A93A6"/>
      <text x="${S - 4}" y="12" text-anchor="end" class="ev-ql">متقدّم + توفير</text><text x="4" y="${S - 5}" class="ev-ql">متأخر + فوق الموازنة</text>
      <text x="4" y="12" class="ev-ql">متأخر + توفير</text><text x="${S - 4}" y="${S - 5}" text-anchor="end" class="ev-ql">متقدّم + فوق الموازنة</text>
      <text x="${S - 4}" y="${c - 4}" text-anchor="end" class="ev-ax">SV →</text><text x="${c + 4}" y="22" class="ev-ax">CV ↑</text>
      ${list.map(r => `<circle cx="${c + r.sv * k}" cy="${c - r.cv * k}" r="9" fill="${r.id === "Σ" ? "#0F1C2E" : "#1D3557"}" stroke="#fff" stroke-width="2"/><text x="${c + r.sv * k}" y="${c - r.cv * k + 4}" text-anchor="middle" class="ev-dot">${r.id}</text>`).join("")}
    </svg>`;
  }
  function draw(){
    const calc = rows.map(r => ({ id:r.id, sv:r.bcwp - r.bcws, cv:r.bcwp - r.acwp, spi:r.bcws ? r.bcwp / r.bcws : 0, cpi:r.acwp ? r.bcwp / r.acwp : 0 }));
    const T = rows.reduce((s, r) => ({ bcws:s.bcws + r.bcws, acwp:s.acwp + r.acwp, bcwp:s.bcwp + r.bcwp }), { bcws:0, acwp:0, bcwp:0 });
    const tot = { id:"Σ", sv:T.bcwp - T.bcws, cv:T.bcwp - T.acwp, spi:T.bcws ? T.bcwp / T.bcws : 0, cpi:T.acwp ? T.bcwp / T.acwp : 0 };
    const csi = tot.cpi * tot.spi, multi = rows.length > 1;
    const verdict = `${tot.sv > 0 ? "متقدّم عالجدول ⏩" : tot.sv < 0 ? "متأخر عن الجدول ⏳" : "ماشي عالجدول ✅"} و${tot.cv > 0 ? "عم يصرف أقل من الموازنة 💚" : tot.cv < 0 ? "عم يصرف أكتر من الموازنة 🔥" : "عم يصرف حسب الموازنة ✅"}`;
    root.innerHTML = `
      <div class="eqs ev">
        <div class="eqs-head"><span class="gp-tag">🚦 راقب بإيدك</span><h4>${cfg.title}</h4></div>
        <div class="tri-sc" style="margin-top:0"><b>📂 الحالات:</b>${cfg.presets.map((p, i) => `<button type="button" class="tri-sc-b${i === pi ? " on" : ""}" data-i="${i}">${p.label}</button>`).join("")}</div>
        <div class="dm-scroll"><table class="cmp ev-t">
          <tr><th>${multi ? "النشاط" : ""}</th><th>BCWS<br><small>المخطط</small></th><th>BCWP<br><small>المكتسبة</small></th><th>ACWP<br><small>الفعلي</small></th><th>SV</th><th>CV</th><th>SPI</th><th>CPI</th><th>الزمن</th><th>الكلفة</th></tr>
          ${rows.map((r, i) => { const c = calc[i]; return `<tr><td><b>${r.id}</b></td>
            ${["bcws","bcwp","acwp"].map(f => `<td><input type="number" class="fc-in ev-in" value="${r[f]}" data-i="${i}" data-f="${f}" aria-label="${f} ${r.id}"></td>`).join("")}
            <td>${xFmt(c.sv)}</td><td>${xFmt(c.cv)}</td><td>${r2(c.spi)}</td><td>${r2(c.cpi)}</td>
            <td>${tag(c.sv, "متقدّم", "متأخر", "حسب الخطة")}</td><td>${tag(c.cv, "توفير", "فوق الموازنة", "حسب الموازنة")}</td></tr>`; }).join("")}
          ${multi ? `<tr class="dm-tot"><td>المجموع</td><td>${xFmt(T.bcws)}</td><td>${xFmt(T.bcwp)}</td><td>${xFmt(T.acwp)}</td><td>${xFmt(tot.sv)}</td><td>${xFmt(tot.cv)}</td><td>${r2(tot.spi)}</td><td>${r2(tot.cpi)}</td><td>${tag(tot.sv, "متقدّم", "متأخر", "حسب الخطة")}</td><td>${tag(tot.cv, "توفير", "فوق", "حسب الموازنة")}</td></tr>` : ""}
        </table></div>
        <div class="ev-grid">
          ${quad(multi ? calc : [tot])}
          <div class="fc-res ev-res">
            <div class="${tot.spi >= 1 ? "ok" : "bad"}"><span>SPI = BCWP ÷ BCWS</span><b>${r2(tot.spi)}</b><small>${tot.spi > 1 ? "أسرع من الخطة" : tot.spi < 1 ? "أبطأ من الخطة" : "حسب الخطة"}</small></div>
            <div class="${tot.cpi >= 1 ? "ok" : "bad"}"><span>CPI = BCWP ÷ ACWP</span><b>${r2(tot.cpi)}</b><small>${tot.cpi > 1 ? "عم نصرف أقل من المخطط" : tot.cpi < 1 ? "عم نصرف أكتر من المخطط" : "حسب المخطط"}</small></div>
            <div class="${csi >= 1 ? "ok" : "bad"}"><span>CSI = CPI × SPI</span><b>${r2(csi)}</b><small>${csi > 1 ? "أداء جيد" : csi < 1 ? "أداء منخفض" : "بالأداء المطلوب"}</small></div>
            ${tac ? `<div><span>المدة المتوقعة بنفس الوتيرة</span><b>${Math.round(tac / tot.spi)} يوم</b><small>${tac} ÷ SPI ${r2(tot.spi)}</small></div>` : ""}
          </div>
        </div>
        <div class="eqs-msg ${tot.sv >= 0 && tot.cv >= 0 ? "ok" : "bad"}" aria-live="polite">📋 الخلاصة: المشروع <b>${verdict}</b>.</div>
      </div>`;
    root.querySelectorAll(".ev-in").forEach(inp => inp.addEventListener("change", () => { const v = parseFloat(inp.value); rows[+inp.dataset.i][inp.dataset.f] = isNaN(v) ? 0 : v; draw(); }));
    root.querySelectorAll(".tri-sc-b").forEach(b => b.addEventListener("click", () => { pi = +b.dataset.i; const p = cfg.presets[pi]; rows = p.rows.map(r => Object.assign({}, r)); tac = p.tac; draw(); }));
  }
  draw();
}

/* ============================================================
   🔥 مختبر المخاطر (الفصل 9): لكل خطر قيّم التأثير والاحتمال والكشف (1–5)،
   وشوف موقعو على مصفوفة الشدة (أحمر/أصفر/أخضر) وقيمة FMEA = التأثير × الاحتمال × الكشف، وسجل المخاطر مرتّب.
   cfg = { title, risks:[{id, name, i, p, d}] }
   ============================================================ */
function renderRiskLab(containerId, cfg){
  const root = document.getElementById(containerId);
  let R = cfg.risks.map(r => Object.assign({}, r)), sel = 0;
  const zone = (i, p) => (i * p >= 12 || (i === 5 && p >= 2)) ? "r" : (i * p >= 5 ? "y" : "g");
  const ZN = { r:"🟥 أحمر: أولوية أولى", y:"🟨 أصفر: متوسطة", g:"🟩 أخضر: صغيرة (غالباً منتجاهلها)" };
  function grid(){
    const C = 40, L = 34, T = 8, S = C * 5;
    let cells = "";
    for(let p = 5; p >= 1; p--) for(let i = 1; i <= 5; i++){ const z = zone(i, p); cells += `<rect x="${L + (i - 1) * C}" y="${T + (5 - p) * C}" width="${C}" height="${C}" fill="${z === "r" ? "#F6C9C1" : z === "y" ? "#FCE9B8" : "#CDEFDD"}" stroke="#fff" stroke-width="2"/>`; }
    const dots = R.map((r, k) => { const same = R.filter((q, j) => j < k && q.i === r.i && q.p === r.p).length;
      return `<g class="rl-dot" data-k="${k}" style="cursor:pointer"><circle cx="${L + (r.i - 0.5) * C + same * 9 - 6}" cy="${T + (5 - r.p + 0.5) * C}" r="11" fill="${k === sel ? "#FF9F1C" : "#1D3557"}" stroke="#fff" stroke-width="2"/><text x="${L + (r.i - 0.5) * C + same * 9 - 6}" y="${T + (5 - r.p + 0.5) * C + 4}" text-anchor="middle" class="ev-dot">${r.id}</text></g>`; }).join("");
    return `<svg viewBox="0 0 ${L + S + 6} ${T + S + 34}" class="rl-svg" style="direction:ltr" role="img" aria-label="مصفوفة تقييم المخاطر">${cells}${dots}
      ${[1,2,3,4,5].map(v => `<text x="${L + (v - 0.5) * C}" y="${T + S + 14}" text-anchor="middle" class="cpm-n">${v}</text><text x="${L - 8}" y="${T + (5 - v + 0.5) * C + 4}" text-anchor="end" class="cpm-n">${v}</text>`).join("")}
      <text x="${L + S / 2}" y="${T + S + 30}" text-anchor="middle" class="ev-ax">التأثير →</text>
      <text x="10" y="${T + S / 2}" text-anchor="middle" class="ev-ax" transform="rotate(-90 10 ${T + S / 2})">الاحتمال →</text></svg>`;
  }
  function reg(){
    const L = R.map((q, k) => ({ q, k, rv:q.i * q.p * q.d })).sort((a, b) => b.rv - a.rv);
    return `<table class="cmp rl-t"><tr><th>#</th><th>الخطر</th><th>التأثير</th><th>الاحتمال</th><th>الكشف</th><th>القيمة</th><th>المنطقة</th></tr>
      ${L.map((x, n) => `<tr${x.k === sel ? ' class="on"' : ""}><td>${n + 1}</td><td><b>${x.q.id}</b> ${x.q.name}</td><td>${x.q.i}</td><td>${x.q.p}</td><td>${x.q.d}</td><td><b>${x.rv}</b></td><td>${zone(x.q.i, x.q.p) === "r" ? "🟥" : zone(x.q.i, x.q.p) === "y" ? "🟨" : "🟩"}</td></tr>`).join("")}</table>`;
  }
  function out(){
    const r = R[sel], z = zone(r.i, r.p);
    return `<div class="rl-out rl-${z}"><span>${ZN[z]}</span><b>FMEA = ${r.i} × ${r.p} × ${r.d} = ${r.i * r.p * r.d}</b><small>من 125</small></div>`;
  }
  function bindDots(){
    root.querySelectorAll(".rl-dot").forEach(b => b.addEventListener("click", () => { sel = +b.dataset.k; draw(); }));
  }
  function upd(){
    root.querySelector(".rl-gw").innerHTML = grid();
    root.querySelector(".rl-ow").innerHTML = out();
    root.querySelector(".rl-tw").innerHTML = reg();
    root.querySelectorAll(".rl .tri-row").forEach(row => { const k = row.querySelector("input").dataset.f; row.querySelector(".tri-rh b").textContent = R[sel][k]; });
    bindDots();
  }
  function draw(){
    const r = R[sel];
    root.innerHTML = `
      <div class="eqs rl">
        <div class="eqs-head"><span class="gp-tag">🔥 قيّم بإيدك</span><h4>${cfg.title}</h4></div>
        <div class="rl-grid">
          <div><div class="rl-gw">${grid()}</div><p class="eqs-hint">اضغط على أي نقطة لتختار الخطر.</p></div>
          <div>
            <div class="rl-pick">${R.map((q, k) => `<button type="button" class="tri-sc-b${k === sel ? " on" : ""}" data-k="${k}">${q.id}. ${q.name}</button>`).join("")}</div>
            ${[["i","💥 التأثير"],["p","🎲 الاحتمال"],["d","🔍 صعوبة الكشف (1 = بيبيّن بسهولة، 5 = ما منكتشفو إلا بعد فوات الأوان)"]].map(([k, l]) => `
              <div class="tri-row"><div class="tri-rh"><span>${l}</span><b>${r[k]}</b></div>
              <input type="range" min="1" max="5" value="${r[k]}" data-f="${k}" aria-label="${l}"></div>`).join("")}
            <div class="rl-ow">${out()}</div>
          </div>
        </div>
        <h4 class="rl-h">📒 سجل المخاطر (مرتّب حسب قيمة FMEA)</h4>
        <div class="dm-scroll rl-tw">${reg()}</div>
      </div>`;
    root.querySelectorAll(".rl-pick .tri-sc-b").forEach(b => b.addEventListener("click", () => { sel = +b.dataset.k; draw(); }));
    root.querySelectorAll(".rl input").forEach(inp => inp.addEventListener("input", () => { R[sel][inp.dataset.f] = +inp.value; upd(); }));
    bindDots();
  }
  draw();
}

/* ===== الفصل 10: خريطة حل النزاعات (أهمية القضية × أهمية العلاقة) ===== */
function renderConflictGrid(containerId, cfg){
  const root = document.getElementById(containerId); if (!root) return;
  const C = cfg.cases || [], ST = {
    av:{n:"🙈 التجنّب", c:"#9AA3B2", t:"لا القضية مهمة ولا العلاقة على المحك… منترك الموضوع يهدى أو منأجّلو."},
    fo:{n:"✊ الإجبار", c:"#E63946", t:"القضية أهم من العلاقة: «اعمل هيك لأني قلتلك». بينجح لما بدنا حل سريع ومشاركة الأطراف بالقرار قليلة."},
    ac:{n:"🤲 الاستيعاب", c:"#2A9D8F", t:"العلاقة أهم من القضية: منتنازل ومنساير الطرف التاني (متل التكيّف مع العميل)."},
    co:{n:"🤝 التعاون", c:"#1D3557", t:"القضية والعلاقة مهمين التنين: منقعد سوا لنلاقي حل بيربّح الكل."},
    cm:{n:"⚖️ المساومة", c:"#FF9F1C", t:"نص بنص: كل طرف بيتنازل عن شي لنوصل لحل وسط."}
  };
  let i = 3, r = 3, sel = -1;
  const style = (i, r) => i >= 4 && r >= 4 ? "co" : i >= 4 && r <= 2 ? "fo" : i <= 2 && r >= 4 ? "ac" : i <= 2 && r <= 2 ? "av" : "cm";
  function svg(){
    const L = 40, T = 10, S = 220, c = S / 5;
    let cells = "";
    for (let x = 1; x <= 5; x++) for (let y = 1; y <= 5; y++){
      const s = style(x, y);
      cells += `<rect x="${L + (x - 1) * c}" y="${T + (5 - y) * c}" width="${c}" height="${c}" fill="${ST[s].c}" fill-opacity="${s === style(i, r) ? .35 : .12}" stroke="#fff"/>`;
    }
    const lab = [["av",1.5,1.5],["fo",4.5,1.5],["ac",1.5,4.5],["co",4.5,4.5],["cm",3,3]].map(([k, x, y]) =>
      `<text x="${L + (x - .5) * c + c / 2}" y="${T + (5 - y) * c + c / 2 + 4}" text-anchor="middle" class="cg-l">${ST[k].n.split(" ")[1]}</text>`).join("");
    return `<svg viewBox="0 0 ${L + S + 10} ${T + S + 40}" class="rl-svg">${cells}
      <circle cx="${L + (i - .5) * c}" cy="${T + (5 - r + .5) * c}" r="10" fill="${ST[style(i, r)].c}" stroke="#fff" stroke-width="3"/>${lab}
      <text x="${L + S / 2}" y="${T + S + 30}" text-anchor="middle" class="ev-ax">أهمية القضية →</text>
      <text x="12" y="${T + S / 2}" text-anchor="middle" class="ev-ax" transform="rotate(-90 12 ${T + S / 2})">أهمية العلاقة →</text></svg>`;
  }
  function res(){
    const s = ST[style(i, r)];
    return `<div class="cg-out" style="border-color:${s.c}"><b>${s.n}</b><span>${s.t}</span></div>`;
  }
  function upd(){
    root.querySelector(".cg-gw").innerHTML = svg();
    root.querySelector(".cg-ow").innerHTML = res();
    const v = root.querySelectorAll(".tri-rh b"); v[0].textContent = i; v[1].textContent = r;
  }
  function draw(){
    root.innerHTML = `
      <div class="eqs cg">
        <div class="eqs-head"><span class="gp-tag">🧭 جرّب بإيدك</span><h4>${cfg.title}</h4></div>
        ${C.length ? `<div class="rl-pick">${C.map((q, k) => `<button type="button" class="tri-sc-b${k === sel ? " on" : ""}" data-k="${k}">${q.name}</button>`).join("")}</div>
        ${sel >= 0 ? `<p class="cg-case">${C[sel].text}</p>` : ""}` : ""}
        <div class="rl-grid">
          <div class="svg-scroll cg-gw">${svg()}</div>
          <div>
            ${[["i","📌 قديش القضية مهمة؟", i],["r","💞 قديش العلاقة مهمة؟", r]].map(([k, l, v]) => `
              <div class="tri-row"><div class="tri-rh"><span>${l}</span><b>${v}</b></div>
              <input type="range" min="1" max="5" value="${v}" data-f="${k}" aria-label="${l}"></div>`).join("")}
            <div class="cg-ow">${res()}</div>
            <p class="eqs-hint">ما في أسلوب «صح دايماً»: الفعالية بتعتمد على الموقف.</p>
          </div>
        </div>
      </div>`;
    root.querySelectorAll(".rl-pick .tri-sc-b").forEach(b => b.addEventListener("click", () => { sel = +b.dataset.k; i = C[sel].issue; r = C[sel].rel; draw(); }));
    root.querySelectorAll(".cg input").forEach(inp => inp.addEventListener("input", () => { if (inp.dataset.f === "i") i = +inp.value; else r = +inp.value; upd(); }));
  }
  draw();
}

/* ===== الفصل 11: مِزلاج البنى التنظيمية (سلطة مدير المشروع) ===== */
function renderOrgSlider(containerId, cfg){
  const root = document.getElementById(containerId); if (!root) return;
  const S = [
    {n:"الوظيفية", pm:10, t:"المشروع جوّا قسم وظيفي، لكل موظف <b>رئيس مباشر واحد</b> (رئيس القسم). مدير المشروع تابع للقسم وسلطتو قليلة جداً.", rep:"رئيس القسم بس", team:"من نفس القسم، دوام جزئي"},
    {n:"مصفوفية ضعيفة", pm:30, t:"قريبة من الوظيفية: مدير المشروع أقرب <b>للمنسّق</b>، وميزان القوى <b>للمدير الوظيفي</b>.", rep:"تقارير مزدوجة (الثقل للوظيفي)", team:"من عدة أقسام، دوام جزئي"},
    {n:"مصفوفية متوسطة", pm:50, t:"بالنص بين التنتين: سلطة متقاربة بين مدير المشروع والمدير الوظيفي.", rep:"تقارير مزدوجة (متوازنة)", team:"من عدة أقسام"},
    {n:"مصفوفية قوية", pm:75, t:"قريبة من البنية بالمشاريع: مدير المشروع <b>مفرّغ كلياً</b> وسلطتو <b>أكبر</b> من المدير الوظيفي.", rep:"تقارير مزدوجة (الثقل لمدير المشروع)", team:"من عدة أقسام، أغلبهم متفرّغين"},
    {n:"بالمشاريع", pm:95, t:"المشروع <b>وحدة مستقلة</b> إلها مدير مستقل بسلطة كبيرة وفريق <b>متفرّغ</b>، وغالباً في <b>PMO</b> مركزي.", rep:"مدير المشروع", team:"متفرّغ للمشروع"}
  ];
  let k = cfg.start || 0;
  function chart(){
    const s = S[k], W = 300, H = 150, depts = ["تسويق", "مطبخ", "مالية"];
    const dx = i => 40 + i * 100;
    let g = `<rect x="110" y="6" width="80" height="26" rx="8" class="os-top"/><text x="150" y="24" text-anchor="middle" class="os-t">الإدارة</text>`;
    depts.forEach((d, i) => { g += `<line x1="150" y1="32" x2="${dx(i) + 10}" y2="58" class="os-ln"/><rect x="${dx(i) - 25}" y="58" width="70" height="24" rx="7" class="os-dep"/><text x="${dx(i) + 10}" y="74" text-anchor="middle" class="os-t">${d}</text>`; });
    if (k === 0){
      g += `<rect x="${dx(1) - 25}" y="100" width="70" height="26" rx="7" class="os-pm"/><text x="${dx(1) + 10}" y="117" text-anchor="middle" class="os-t w">مشروع</text><line x1="${dx(1) + 10}" y1="82" x2="${dx(1) + 10}" y2="100" class="os-ln"/>`;
    } else if (k === 4){
      g += `<path d="M190 19 H294 V100" class="os-ln b" style="stroke-width:3px"/><rect x="190" y="100" width="108" height="26" rx="7" class="os-pm"/><text x="244" y="117" text-anchor="middle" class="os-t w">مشروع مستقل</text>`;
    } else {
      const w = 1 + k * 1.2;
      g += `<rect x="6" y="100" width="292" height="26" rx="7" class="os-pm" fill-opacity="${.35 + k * .18}"/><text x="150" y="117" text-anchor="middle" class="os-t w">فريق المشروع (من كل الأقسام)</text>`;
      depts.forEach((d, i) => { g += `<line x1="${dx(i) + 10}" y1="82" x2="${dx(i) + 10}" y2="100" class="os-ln" stroke-dasharray="3 3"/>`; });
      g += `<path d="M190 19 H294 V100" class="os-ln b" style="stroke-width:${w}px"/><text x="244" y="13" text-anchor="middle" class="os-s">مدير المشروع</text>`;
    }
    return `<svg viewBox="0 0 ${W} ${H}" class="os-svg">${g}</svg>`;
  }
  function body(){
    const s = S[k];
    return `<div class="os-grid"><div class="svg-scroll">${chart()}</div>
      <div><h5 class="os-n">${s.n}</h5><p class="os-p">${s.t}</p>
        <div class="os-bar"><span>سلطة مدير المشروع</span><div><i style="width:${s.pm}%"></i></div></div>
        <div class="os-bar f"><span>سلطة المدير الوظيفي</span><div><i style="width:${100 - s.pm}%"></i></div></div>
        <table class="cmp os-t"><tr><td>الفريق بيرفع تقاريرو لـ</td><td>${s.rep}</td></tr><tr><td>الفريق</td><td>${s.team}</td></tr></table>
      </div></div>`;
  }
  root.innerHTML = `
    <div class="eqs os">
      <div class="eqs-head"><span class="gp-tag">🎚️ حرّك المزلاج</span><h4>${cfg.title}</h4></div>
      <div class="os-steps">${S.map((s, i) => `<button type="button" class="tri-sc-b${i === k ? " on" : ""}" data-k="${i}">${s.n}</button>`).join("")}</div>
      <input type="range" min="0" max="4" value="${k}" class="os-r" aria-label="البنية التنظيمية">
      <div class="os-body">${body()}</div>
      <p class="eqs-hint">كل ما رحنا من الوظيفية للبنية بالمشاريع، زادت سلطة مدير المشروع وقلّت سلطة المدير الوظيفي (الشكل 11.4).</p>
    </div>`;
  const set = v => { k = v; root.querySelector(".os-r").value = v; root.querySelectorAll(".os-steps .tri-sc-b").forEach((b, i) => b.classList.toggle("on", i === v)); root.querySelector(".os-body").innerHTML = body(); };
  root.querySelector(".os-r").addEventListener("input", e => set(+e.target.value));
  root.querySelectorAll(".os-steps .tri-sc-b").forEach(b => b.addEventListener("click", () => set(+b.dataset.k)));
}

/* ===== الفصل 12: قائمة تحقق الإغلاق (مع أنشطة دخيلة) ===== */
function renderClosureChecklist(containerId, cfg){
  const root = document.getElementById(containerId); if (!root) return;
  const G = cfg.groups || [];
  const all = []; G.forEach((g, gi) => g.items.forEach((it, ii) => all.push({ gi, ii, ...it })));
  const good = all.filter(x => !x.bad).length;
  const done = new Set(); let msg = "";
  function draw(){
    const n = all.filter(x => !x.bad && done.has(x.gi + "-" + x.ii)).length, pct = Math.round(n / good * 100);
    root.innerHTML = `
      <div class="eqs cl">
        <div class="eqs-head"><span class="gp-tag">✅ سكّر بإيدك</span><h4>${cfg.title}</h4></div>
        <p class="eqs-hint" style="margin:0 0 8px">${cfg.hint || "علّم على كل نشاط خلص. وانتبه: في أنشطة <b>دخيلة</b> مو من الإغلاق!"}</p>
        <div class="cl-bar"><i style="width:${pct}%"></i><span>${n} من ${good}</span></div>
        <div class="cl-grid">${G.map((g, gi) => `<div class="cl-g"><h5>${g.title}</h5>${g.items.map((it, ii) => {
          const k = gi + "-" + ii, on = done.has(k);
          return `<button type="button" class="cl-i${on ? " on" : ""}${on && it.bad ? " bad" : ""}" data-k="${k}"><span class="cl-b">${on ? (it.bad ? "✗" : "✓") : ""}</span><span>${it.text}</span></button>`;
        }).join("")}</div>`).join("")}</div>
        <div class="cl-msg${msg ? " show" : ""}">${msg}</div>
        ${n === good && !all.some(x => x.bad && done.has(x.gi + "-" + x.ii)) ? `<div class="cl-done">🎉 ${cfg.doneText || "المشروع انغلق رسمياً!"}</div>` : ""}
      </div>`;
    root.querySelectorAll(".cl-i").forEach(b => b.addEventListener("click", () => {
      const k = b.dataset.k, [gi, ii] = k.split("-").map(Number), it = G[gi].items[ii];
      if (done.has(k)) { done.delete(k); msg = ""; }
      else { done.add(k); msg = it.bad ? `⚠️ <b>دخيل!</b> ${it.why}` : (it.why ? `✅ ${it.why}` : ""); }
      draw();
    }));
  }
  draw();
}

/* ---------- رموز ومصطلحات المادة: الرمز وجنبو اسمو الكامل ----------
   مصدر واحد: صندوق «رموز هالفصل» بأعلى كل درس، وجدول المصطلحات الكامل
   بصفحة المراجعة (quick-reference). كل بند: [الرمز, الاسم الكامل, بالعربي, فصولو] */
const BQM607_GLOSSARY = [["PMI", "Project Management Institute", "معهد إدارة المشاريع", [1, 2]], ["PMP", "Project Management Professional", "شهادة محترف إدارة المشاريع", [2]], ["PMBOK", "Project Management Body of Knowledge", "دليل المعرفة في إدارة المشاريع", [2]], ["IPMA", "International Project Management Association", "الرابطة الدولية لإدارة المشاريع", [2]], ["PRINCE2", "Projects in Controlled Environments", "منهجية إدارة مشاريع بريطانية", [2]], ["ITIL", "Information Technology Infrastructure Library", "مكتبة البنية التحتية لتقنية المعلومات", [2]], ["ISO", "International Organization for Standardization", "المنظمة الدولية للتوحيد القياسي", [2]], ["SMARTE", "Specific · Measurable · Agreed · Realistic · Time-bound · Ethical", "محدد · قابل للقياس · متفق عليه · واقعي · محدد زمنياً · أخلاقي", [3]], ["NPV", "Net Present Value", "القيمة الحالية الصافية", [3]], ["ROI", "Return on Investment", "العائد على الاستثمار", [3]], ["SOW", "Statement of Work", "بيان العمل", [4, 5]], ["WBS", "Work Breakdown Structure", "هيكل تقسيم العمل", [2, 4, 5, 6, 9, 12]], ["OBS", "Organization Breakdown Structure", "هيكل تقسيم المنظمة", [4]], ["FS", "Finish-to-Start", "نهاية ← بداية: اللاحق بيبلّش بس يخلص السابق", [5, 6]], ["SS", "Start-to-Start", "بداية ← بداية: اللاحق بيبلّش مع بداية السابق", [5]], ["FF", "Finish-to-Finish", "نهاية ← نهاية: اللاحق ما بينتهي قبل السابق", [5]], ["SF", "Start-to-Finish", "بداية ← نهاية: اللاحق ما بينتهي إلا ليبدأ السابق", [5]], ["AOA", "Activity on Arrow", "الأنشطة على الأسهم", [5]], ["AON", "Activity on Node", "الأنشطة في العقد", [5]], ["CPM", "Critical Path Method", "طريقة المسار الحرج", [5, 6]], ["PERT", "Program Evaluation and Review Technique", "تقنية تقييم ومراجعة البرامج (التقدير بتلات نقاط)", [6]], ["ES", "Early Start", "البداية المبكرة", [6, 8]], ["EF", "Early Finish", "النهاية المبكرة", [6, 8]], ["LS", "Late Start", "البداية المتأخرة", [6]], ["LF", "Late Finish", "النهاية المتأخرة", [6]], ["EVA", "Earned Value Analysis", "تحليل القيمة المكتسبة", [8]], ["BCWS", "Budgeted Cost of Work Scheduled", "كلفة الشغل المخطط حسب الموازنة", [8]], ["BCWP", "Budgeted Cost of Work Performed", "كلفة الشغل المنجز حسب الموازنة (القيمة المكتسبة)", [8]], ["ACWP", "Actual Cost of Work Performed", "الكلفة الفعلية للشغل المنجز", [8]], ["SV", "Schedule Variance", "انحراف الجدول = BCWP − BCWS", [8]], ["CV", "Cost Variance", "انحراف الكلفة = BCWP − ACWP", [8]], ["SPI", "Schedule Performance Index", "مؤشر أداء الجدول = BCWP ÷ BCWS", [8]], ["CPI", "Cost Performance Index", "مؤشر أداء الكلفة = BCWP ÷ ACWP", [8]], ["CSI", "Cost-Schedule Index", "مؤشر الكلفة والجدول = CPI × SPI", [8]], ["BAC", "Budget at Completion", "موازنة نهاية المشروع", [8]], ["TAC", "Time at Completion", "زمن نهاية المشروع", [8]], ["RBS", "Risk Breakdown Structure", "هيكل تقسيم المخاطر", [9, 10]], ["FMEA", "Failure Mode and Effects Analysis", "تحليل نمط الفشل وتأثيراته", [9, 10]], ["MBTI", "Myers-Briggs Type Indicator", "مؤشر مايرز-بريغز لأنماط الشخصية", [10]], ["DISC", "Dominance · Influence · Steadiness · Conscientiousness", "أداة أنماط سلوك: الهيمنة · التأثير · الثبات · الالتزام", [10]], ["ISTJ", "Introverted · Sensing · Thinking · Judging", "نمط شخصية بمؤشر MBTI (مثال بالدرس)", [10]], ["PMO", "Project Management Office", "مكتب إدارة المشاريع", [11, 12]], ["BOOT", "Build · Own · Operate · Transfer", "بناء · تملّك · تشغيل · نقل", [12]], ["Deliverable", "Deliverable", "الناتج اللي بيتسلّم", [2, 3, 4]], ["Project Charter", "Project Charter", "ميثاق المشروع", [3]], ["Project Scope Statement", "Project Scope Statement", "بيان نطاق المشروع", [4]], ["Work Package", "Work Package", "حزمة العمل", [4]], ["Cost Account", "Cost Account", "حساب الكلفة", [4]], ["Rolling Wave Planning", "Rolling Wave Planning", "التخطيط بالموجات المتدحرجة", [5]], ["Lag", "Lag", "التخلّف: تأخير بين نشاطين", [5]], ["Lead", "Lead", "القيادة: تقديم بداية اللاحق", [5]], ["Dummy", "Dummy Activity", "النشاط الوهمي", [5]], ["Gantt Chart", "Gantt Chart", "مخطط غانت", [6]], ["Float / Slack", "Float / Slack", "العوم", [6]], ["Fast Tracking", "Fast Tracking", "التتبع السريع", [2]], ["Bottom-up", "Bottom-up Estimating", "التقدير التصاعدي (من تحت لفوق)", [6, 7, 8]], ["Resource Levelling", "Resource Levelling", "تسوية الموارد", [7]], ["Heuristics", "Heuristics", "القواعد التجريبية", [7]], ["S-Curve", "S-Curve", "منحني S", [8]], ["Baseline", "Baseline", "خط الأساس", [8]], ["Earned Value", "Earned Value", "القيمة المكتسبة", [8]], ["Risk Register", "Risk Register", "سجل المخاطر", [9]], ["Risk Profile", "Risk Profile", "ملف المخاطر", [9]], ["Standish Group", "Standish Group", "مجموعة ستانديش (دراسة نجاح/فشل المشاريع)", [1]], ["Triangle Trade-off", "Triangle Trade-off", "مفاضلة المثلث (النطاق · الزمن · الكلفة)", [1]], ["Definition", "Definition", "التعريف (أول مرحلة بدورة حياة المشروع)", [2]], ["Planning", "Planning", "التخطيط (مرحلة بدورة حياة المشروع)", [2]], ["Executing", "Executing", "التنفيذ (مرحلة بدورة حياة المشروع)", [2]], ["Controlling", "Controlling", "الضبط والسيطرة (مرحلة بدورة حياة المشروع)", [2]], ["Closing", "Closing", "الإغلاق (آخر مرحلة بدورة حياة المشروع)", [2]], ["Critical Chain", "Critical Chain", "السلسلة الحرجة (منهجية جدولة)", [2]], ["Scrum", "Scrum", "سكروم (منهجية رشيقة)", [2]], ["Extreme Programming", "Extreme Programming", "البرمجة القصوى (منهجية رشيقة)", [2]], ["Lean Six Sigma", "Lean Six Sigma", "ستة سيغما الرشيقة (منهجية تحسين)", [2]], ["Milestones", "Milestones", "نقاط العلّام", [3]], ["Assumption", "Assumption", "الافتراض", [3]], ["Project Schedule", "Project Schedule", "الجدول الزمني للمشروع", [5, 6]], ["Top-down", "Top-down Estimating", "التقدير بالتماثل (من القمة للقاعدة)", [6]], ["Modular", "Modular Estimating", "التقدير بالتقسيم لوحدات صغيرة", [6]], ["Benchmark", "Benchmark", "المقارنة (معلومات أعمال مماثلة سابقة)", [6]], ["Modelling", "Modelling", "النمذجة", [6]], ["Parametric", "Parametric Estimating", "التقدير بالمعاملات", [6, 8]], ["Simulation", "Simulation", "المحاكاة (متل مونت كارلو)", [6]], ["Order-of-Magnitude", "Order-of-Magnitude Estimate", "التقديرات الأولية (رتبة الحجم)", [6]], ["Bar Chart", "Bar Chart", "مخطط الأشرطة (مخطط غانت)", [6]], ["Microsoft Project", "Microsoft Project", "برنامج مايكروسوفت لإدارة المشاريع", [6, 7]], ["Resource Utilisation", "Resource Utilisation", "استخدام الموارد", [7]], ["Resource Aggregation", "Resource Aggregation", "تجميع الموارد", [7]], ["Resource Productivity", "Resource Productivity", "إنتاجية الموارد", [7]], ["Analogous", "Analogous Estimating", "التقدير المماثل", [8]], ["Risk Value", "Risk Value", "قيمة المخاطرة = التأثير × الاحتمال × الكشف", [9]], ["Impact", "Impact", "التأثير (بُعد بـFMEA)", [9]], ["Probability", "Probability", "الاحتمال (بُعد بـFMEA)", [9]], ["Detection", "Detection", "الكشف (بُعد بـFMEA)", [9]], ["Avoiding", "Avoiding", "التجنّب (استراتيجية استجابة للمخاطر)", [9]], ["Sharing", "Sharing", "المشاركة (استراتيجية استجابة للمخاطر)", [9]], ["Mitigating", "Mitigating", "التخفيف (استراتيجية استجابة للمخاطر)", [9]], ["Transferring", "Transferring", "النقل والتحويل (استراتيجية استجابة للمخاطر)", [9]], ["Retaining", "Retaining", "القبول (استراتيجية استجابة للمخاطر)", [9]], ["Forming", "Forming", "التشكيل (مرحلة بناء الفريق)", [10]], ["Storming", "Storming", "الاقتحام (مرحلة بناء الفريق)", [10]], ["Norming", "Norming", "التطبيع (مرحلة بناء الفريق)", [10]], ["Performing", "Performing", "الأداء (مرحلة بناء الفريق)", [10]], ["Adjourning", "Adjourning", "الانفضاض (مرحلة بناء الفريق)", [10]], ["Functional Structure", "Functional Structure", "البنية الوظيفية", [11]], ["Pure Project Organization", "Pure Project Organization", "البنية بالمشاريع", [11]], ["Matrix Organization", "Matrix Organization", "البنية المصفوفية", [11]], ["Normal", "Normal Closure", "الإنهاء العادي", [12]], ["Premature", "Premature Closure", "الإنهاء المبكّر", [12]], ["Perpetual", "Perpetual Closure", "الإنهاء الأبدي (مشروع ما بيخلص)", [12]], ["Failed", "Failed Project", "مشروع الفشل", [12]], ["Changed Priority", "Changed Priority", "تغيّر الأولويات (سبب إنهاء)", [12]]];
(function(){
  function row(g){
    return '<div style="padding:7px 0;border-bottom:1px solid rgba(127,127,127,.18);line-height:1.7">'
      + '<bdi dir="ltr" style="font-weight:800">' + g[0] + '</bdi>'
      + (g[1] !== g[0] ? ' <bdi dir="ltr">(' + g[1] + ')</bdi>' : '')
      + ' — ' + g[2] + '</div>';
  }
  /* كل ذكر، مو بس أول ذكر: أي رمز أو مصطلح بيظهر بجسم الدرس
     بينكتب اسمو الكامل وبالعربي جنبو هنيك، من نفس جدول المصطلحات.
     بينترك: صندوق الرموز نفسه، الأزرار والحقول، ويلي اسمو الكامل
     مكتوب جنبو أصلاً بالنص. */
  function annotateBody(){
    var roots = document.querySelectorAll('.lesson-header, .wrap.content');
    if (!roots.length) return;
    var byText = {};
    BQM607_GLOSSARY.forEach(function(g){
      byText[g[0]] = g;
      if (g[1] !== g[0]) byText[g[1]] = g;
    });
    byText['Deliverables'] = byText['Deliverable'];
    byText['Bottom-Up'] = byText['Bottom-up'];
    var names = Object.keys(byText).sort(function(a,b){ return b.length - a.length; });
    var esc = function(t){ return t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); };
    var re = new RegExp('(^|[^A-Za-z0-9])(' + names.map(esc).join('|') + ')(?![A-Za-z0-9])', 'g');
    var skipSel = '#symbols-box, script, style, button, input, select, textarea, .term-full, [data-no-term]';
    var count = 0;
    roots.forEach(function(root){
      var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
        acceptNode: function(node){
          if (!node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
          var el = node.parentElement;
          if (!el || el.closest(skipSel)) return NodeFilter.FILTER_REJECT;
          return NodeFilter.FILTER_ACCEPT;
        }
      });
      var nodes = [];
      while (walker.nextNode()) nodes.push(walker.currentNode);
      nodes.forEach(function(node){
        var text = node.nodeValue, frag = null, last = 0, m;
        re.lastIndex = 0;
        while ((m = re.exec(text))) {
          var g = byText[m[2]];
          var start = m.index + m[1].length;
          var before = text.slice(0, start), after = text.slice(start + m[2].length);
          var alreadyFull = /^\s*[(—-]\s*/.test(after)
            && (after.indexOf(g[1]) >= 0 && after.indexOf(g[1]) < 12
                || after.indexOf(g[2].split(' (')[0].split(' =')[0]) >= 0
                   && after.indexOf(g[2].split(' (')[0].split(' =')[0]) < 12);
          var insideParens = /\(\s*$/.test(before) && m[2] === g[1] && g[1] !== g[0];
          if (alreadyFull || insideParens) continue;
          if (!frag) frag = document.createDocumentFragment();
          frag.appendChild(document.createTextNode(text.slice(last, start) + m[2]));
          var span = document.createElement('span');
          span.className = 'term-full';
          span.setAttribute('style', 'font-size:.82em;font-weight:600;opacity:.78');
          span.innerHTML = ' (' + (m[2] !== g[1]
            ? '<bdi dir="ltr">' + g[1] + '</bdi> — ' + g[2]
            : g[2]) + ')';
          frag.appendChild(span);
          last = start + m[2].length;
          count++;
        }
        if (frag) {
          frag.appendChild(document.createTextNode(text.slice(last)));
          node.parentNode.replaceChild(frag, node);
        }
      });
    });
    /* العنوان flex: كل قطعة نص كانت تصير عمود لحالها وتطلع برّا الشاشة،
       فمنجمع كل نص العنوان بقطعة وحدة جنب الرقم. */
    document.querySelectorAll('.block h2').forEach(function(h){
      if (!h.querySelector('.term-full')) return;
      var box = document.createElement('span');
      box.className = 'h2-txt';
      Array.prototype.slice.call(h.childNodes).forEach(function(n){
        if (!(n.classList && n.classList.contains('idx'))) box.appendChild(n);
      });
      h.appendChild(box);
    });
    return count;
  }
  function mount(){
    var m = /chapter-(\d+)-lesson\.html/.exec(location.pathname);
    if (m) {
      var ch = +m[1];
      var items = BQM607_GLOSSARY.filter(function(g){ return g[3].indexOf(ch) >= 0; });
      var intro = document.querySelector('.chapter-intro-box');
      if (items.length && intro && !document.getElementById('symbols-box')) {
        var box = document.createElement('div');
        box.className = 'chapter-intro-box'; box.id = 'symbols-box';
        box.style.marginTop = '14px';
        box.innerHTML = '<h4>🔣 رموز هالفصل — الرمز واسمو الكامل</h4>' + items.map(row).join('');
        intro.parentNode.insertBefore(box, intro.nextSibling);
      }
      annotateBody();
      return;
    }
    if (/quick-reference\.html/.test(location.pathname)) {
      var formulas = document.getElementById('formulas');
      if (!formulas || document.getElementById('glossary')) return;
      var block = document.createElement('div');
      block.className = 'block'; block.id = 'glossary';
      block.innerHTML = '<h2><span class="idx">🔣</span> كل رموز ومصطلحات المادة — الاسم الكامل</h2>'
        + BQM607_GLOSSARY.map(row).join('');
      formulas.parentNode.insertBefore(block, formulas.nextSibling);
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
})();
