/* ============================================================
   BEC403 — مكوّنات تفاعلية إضافية. تعتمد على app.js (shuffle, launchConfetti)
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



/* ---------- حالة عملية ---------- */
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
   BEC403 — أدوات الاقتصاد الكلي (أحمد بالمصرف المركزي لسنابل)
   ============================================================ */
const _bx = {
  f(v, d){ d = d === undefined ? 2 : d; const r = Math.round(v * Math.pow(10, d)) / Math.pow(10, d); return r.toLocaleString("en-US", {maximumFractionDigits:d}); },
  plot(W, H, xMax, yMax, o){
    o = o || {}; const L = o.L || 46, B = o.B || 34, T = o.T || 14, R = o.R || 16, xMin = o.xMin || 0, yMin = o.yMin || 0;
    const X = x => L + (W - L - R) * (x - xMin) / (xMax - xMin), Y = y => H - B - (H - B - T) * (y - yMin) / (yMax - yMin);
    function axes(xs, ys, xl, yl){
      let g = `<line class="bx-ax" x1="${L}" y1="${Y(yMin)}" x2="${W - R}" y2="${Y(yMin)}"/><line class="bx-ax" x1="${L}" y1="${Y(yMin)}" x2="${L}" y2="${T}"/>`;
      if(ys) for(let y = yMin; y <= yMax + 1e-9; y += ys) g += `<line class="bx-grid" x1="${L}" y1="${Y(y)}" x2="${W - R}" y2="${Y(y)}"/><text class="bx-tk" x="${L - 5}" y="${Y(y) + 4}" text-anchor="end">${_bx.f(y)}</text>`;
      if(xs) for(let x = xMin; x <= xMax + 1e-9; x += xs) g += `<text class="bx-tk" x="${X(x)}" y="${Y(yMin) + 15}" text-anchor="middle">${_bx.f(x)}</text>`;
      g += `<text class="bx-lb" x="${W - R}" y="${Y(yMin) + 29}" text-anchor="end">${xl || ""}</text><text class="bx-lb" x="${L + 4}" y="${T + 9}">${yl || ""}</text>`;
      return g;
    }
    function path(fn, x0, x1, cls, n){
      n = n || 60; const pts = [];
      for(let i = 0; i <= n; i++){ const x = x0 + (x1 - x0) * i / n, y = fn(x); if(y >= yMin - 1e-9 && y <= yMax + 1e-9) pts.push(`${X(x).toFixed(1)},${Y(y).toFixed(1)}`); }
      return `<polyline class="${cls}" points="${pts.join(" ")}"/>`;
    }
    return { X, Y, axes, path, W, H, L, B, T, R };
  }
};

/* ---------- ✅❌ اختبر حالك: أسئلة «صح أو خطأ» تبع الكتاب ----------
   items = [{q, a:true|false, why}] */
function renderTFList(containerId, cfg){
  const root = document.getElementById(containerId); if(!root) return;
  const ans = {};
  function draw(){
    const done = Object.keys(ans).length, ok = cfg.items.filter((it, i) => ans[i] === it.a).length;
    root.innerHTML = `<div class="eqs tfl">
      <div class="eqs-head"><span class="gp-tag">✅❌ اختبر حالك</span><h4>${cfg.title}</h4></div>
      <p class="eqs-hint">${cfg.hint || "قرّر: صح ولا خطأ؟ وبعدها بيطلعلك الجواب حسب حل المقرر مع السبب."}</p>
      <ol class="tfl-list">${cfg.items.map((it, i) => {
        const a = ans[i]; const st = a === undefined ? "" : (a === it.a ? " ok" : " no");
        return `<li class="tfl-it${st}"><div class="tfl-q">${it.q}</div>
          <div class="tfl-b"><button type="button" class="tri-sc-b${a === true ? " on" : ""}" data-i="${i}" data-v="1" ${a !== undefined ? "disabled" : ""}>✔️ صح</button><button type="button" class="tri-sc-b${a === false ? " on" : ""}" data-i="${i}" data-v="0" ${a !== undefined ? "disabled" : ""}>✖️ خطأ</button></div>
          ${a !== undefined ? `<div class="tfl-why"><b>${a === it.a ? "👏 صح عليك" : "مو هيك"} — الجواب: ${it.a ? "صح ✔️" : "خطأ ✖️"}</b><br>${it.why}</div>` : ""}</li>`; }).join("")}</ol>
      <div class="tfl-score">${done}/${cfg.items.length} جاوبت · ${ok} صح ${done === cfg.items.length ? `<button type="button" class="tri-sc-b tfl-again">🔁 عيد</button>` : ""}</div>
    </div>`;
    root.querySelectorAll(".tfl-b button").forEach(b => b.addEventListener("click", () => {
      const i = +b.dataset.i; ans[i] = b.dataset.v === "1"; draw();
      if(Object.keys(ans).length === cfg.items.length && cfg.items.every((it, k) => ans[k] === it.a) && typeof launchConfetti === "function") launchConfetti();
    }));
    const ag = root.querySelector(".tfl-again"); if(ag) ag.addEventListener("click", () => { Object.keys(ans).forEach(k => delete ans[k]); draw(); });
  }
  draw();
}

/* ---------- 🛒 مختبر تابع الاستهلاك C = C̄ + c·Yd (الفصل 1) ---------- */
function renderConsLab(containerId, cfg){
  const root = document.getElementById(containerId); if(!root) return;
  const pre = cfg.presets; let p = Object.assign({}, pre[0]), yd = cfg.yd0 || 400;
  const xMax = cfg.xMax || 1200;
  function draw(){
    const C = p.a + p.c * yd, S = yd - C, be = p.c < 1 ? p.a / (1 - p.c) : Infinity;
    const pl = _bx.plot(380, 280, xMax, xMax, {});
    let g = pl.axes(xMax / 4, xMax / 4, "الدخل المتاح Yd", "الاستهلاك C");
    g += pl.path(x => x, 0, xMax, "bx-45") + `<text class="bx-note" x="${pl.X(xMax * .86)}" y="${pl.Y(xMax * .93)}">45°: C = Yd</text>`;
    g += pl.path(x => p.a + p.c * x, 0, xMax, "bx-c");
    if(be <= xMax) g += `<circle class="bx-pt be" cx="${pl.X(be)}" cy="${pl.Y(be)}" r="5"/><text class="bx-note" x="${pl.X(be) + 6}" y="${pl.Y(be) + 16}">C = Yd</text>`;
    if(C <= xMax){
      g += `<line class="bx-drop" x1="${pl.X(yd)}" y1="${pl.Y(0)}" x2="${pl.X(yd)}" y2="${pl.Y(Math.max(C, yd))}"/>`;
      g += `<circle class="bx-pt" cx="${pl.X(yd)}" cy="${pl.Y(C)}" r="5"/>`;
    }
    const msg = S < -0.001 ? `<div class="eqs-msg bad">📉 الاستهلاك أكبر من الدخل بـ <b dir="ltr">${_bx.f(-S)}</b>: يعني العائلات عم تصرف من مدخراتها (ادخار سالب).</div>`
      : S > 0.001 ? `<div class="eqs-msg ok">💰 الاستهلاك أصغر من الدخل، والباقي ادخار = <b dir="ltr">${_bx.f(S)}</b></div>`
      : `<div class="eqs-msg ok">⚖️ هون بالضبط الاستهلاك = الدخل المتاح، والادخار صفر.</div>`;
    root.innerHTML = `<div class="eqs bxl">
      <div class="eqs-head"><span class="gp-tag">🛒 جرّب بإيدك</span><h4>${cfg.title}</h4></div>
      <div class="bx-pre">${pre.map((q, i) => `<button type="button" class="tri-sc-b${q.name === p.name ? " on" : ""}" data-i="${i}">${q.name}</button>`).join("")}</div>
      <div class="bx-grid">
        <div><svg class="bx-svg" viewBox="0 0 380 280" dir="ltr">${g}</svg>
        <div class="bx-leg"><span class="k c"></span> الاستهلاك C <span class="k g"></span> خط 45° (C = Yd)</div></div>
        <div>
          <div class="bx-eq" dir="ltr">C = ${_bx.f(p.a)} + ${_bx.f(p.c)} Yd</div>
          <label class="bx-sl">الاستهلاك المستقل <b dir="ltr">C̄ = ${_bx.f(p.a)}</b><input type="range" data-k="a" min="0" max="300" step="10" value="${p.a}" dir="ltr"></label>
          <label class="bx-sl">النزعة الحدية للاستهلاك (الميل) <b dir="ltr">c = ${_bx.f(p.c)}</b><input type="range" data-k="c" min="0.5" max="0.95" step="0.05" value="${p.c}" dir="ltr"></label>
          <label class="bx-sl">الدخل المتاح <b dir="ltr">Yd = ${_bx.f(yd)}</b><input type="range" data-k="yd" min="0" max="${xMax}" step="50" value="${yd}" dir="ltr"></label>
          <div class="bx-out"><div><small>الاستهلاك C</small><b dir="ltr">${_bx.f(C)}</b></div><div><small>الادخار S = Yd − C</small><b dir="ltr">${_bx.f(S)}</b></div><div><small>نقطة C = Yd</small><b dir="ltr">${be === Infinity ? "—" : _bx.f(be)}</b></div></div>
          ${msg}
          <p class="eqs-hint">جرّب: كبّر c وشوف المستقيم كيف بيصير أشد انحداراً، وكبّر C̄ وشوف كيف بيطلع كلو لفوق بالتوازي.</p>
        </div>
      </div></div>`;
    root.querySelectorAll(".bx-pre button").forEach(b => b.addEventListener("click", () => { p = Object.assign({}, pre[+b.dataset.i]); draw(); }));
    root.querySelectorAll(".bx-sl input").forEach(inp => inp.addEventListener("input", () => {
      const k = inp.dataset.k, v = +inp.value;
      if(k === "yd") yd = v; else { p[k] = v; p.name = "مخصّص"; }
      draw(); const again = root.querySelector(`.bx-sl input[data-k="${k}"]`); if(again) again.focus();
    }));
  }
  draw();
}

/* ---------- 📉 الأسعار المرنة مقابل غير المرنة (الشكل 4.1 بالفصل 1) ---------- */
function renderFlexLab(containerId, cfg){
  const root = document.getElementById(containerId); if(!root) return;
  let mode = "flex", k = 0; const Y1 = 6, P1 = 8, shifts = [0, 1.2, 2.4, 3.6];
  function draw(){
    const pl = _bx.plot(380, 280, 10, 10, {});
    let g = pl.axes(null, null, "الناتج الحقيقي Y", "مستوى الأسعار P");
    g += `<line class="bx-as" x1="${pl.X(Y1)}" y1="${pl.Y(0.5)}" x2="${pl.X(Y1)}" y2="${pl.Y(9.8)}"/><text class="bx-note as" x="${pl.X(Y1) + 4}" y="${pl.Y(9.4)}">AS</text>`;
    for(let i = 0; i <= k; i++){
      const s = shifts[i]; const ad = y => P1 + (Y1 - s) - y;
      g += pl.path(ad, 1, 9.5, "bx-ad" + (i < k ? " old" : ""));
      g += `<text class="bx-note ad" x="${pl.X(9.5)}" y="${pl.Y(ad(9.5)) - 6}" text-anchor="end">AD${i + 1}</text>`;
    }
    let pts = "";
    for(let i = 0; i <= k; i++){
      const s = shifts[i];
      const x = mode === "flex" ? Y1 : Y1 - s, y = mode === "flex" ? P1 - s : P1;
      pts += `<circle class="bx-pt${i === k ? "" : " old"}" cx="${pl.X(x)}" cy="${pl.Y(y)}" r="5"/><text class="bx-note" x="${pl.X(x) - 22}" y="${pl.Y(y) - 8}">e${i + 1}</text>`;
      if(mode === "flex") g += `<line class="bx-drop" x1="${pl.X(0)}" y1="${pl.Y(y)}" x2="${pl.X(x)}" y2="${pl.Y(y)}"/><text class="bx-tk" x="${pl.L - 5}" y="${pl.Y(y) + 4}" text-anchor="end">P${i + 1}</text>`;
      else g += `<line class="bx-drop" x1="${pl.X(x)}" y1="${pl.Y(0)}" x2="${pl.X(x)}" y2="${pl.Y(y)}"/><text class="bx-tk" x="${pl.X(x)}" y="${pl.Y(0) + 15}" text-anchor="middle">Y${i + 1}</text>`;
    }
    if(mode === "sticky") g += `<line class="bx-pline" x1="${pl.X(0)}" y1="${pl.Y(P1)}" x2="${pl.X(9.6)}" y2="${pl.Y(P1)}"/><text class="bx-tk" x="${pl.L - 5}" y="${pl.Y(P1) + 4}" text-anchor="end">P1</text>`;
    else g += `<text class="bx-tk" x="${pl.X(Y1)}" y="${pl.Y(0) + 15}" text-anchor="middle">Y1</text>`;
    g += pts;
    const info = k === 0 ? `<p class="eqs-hint">البداية: التوازن عند e1 (الناتج Y1 والأسعار P1). اضغط «الطلب الكلي نقص» وشوف شو بيصير.</p>`
      : mode === "flex" ? `<div class="eqs-msg ok">🔻 <b>أسعار مرنة (التحليل الكلاسيكي):</b> كل نقص بالطلب الكلي بيضغط الأسعار لتحت: P${k + 1} أقل من P1، و<b>الناتج باقي عند Y1</b> ما تغيّر.</div>`
      : `<div class="eqs-msg bad">🔒 <b>أسعار غير مرنة (النموذج الكينزي):</b> السعر عالق عند P1، فقطاع الأعمال بينتج قد ما بيقدر يبيع: <b>الناتج نزل لـ Y${k + 1}</b> بنفس مستوى الأسعار. هاد اختلال، وممكن يبرّر تدخل الحكومة.</div>`;
    root.innerHTML = `<div class="eqs bxl">
      <div class="eqs-head"><span class="gp-tag">📉 جرّب بإيدك</span><h4>${cfg.title}</h4></div>
      <div class="bx-pre"><button type="button" class="tri-sc-b${mode === "flex" ? " on" : ""}" data-m="flex">🔓 أسعار مرنة</button><button type="button" class="tri-sc-b${mode === "sticky" ? " on" : ""}" data-m="sticky">🔒 أسعار غير مرنة</button></div>
      <div class="bx-grid">
        <div><svg class="bx-svg" viewBox="0 0 380 280" dir="ltr">${g}</svg>
        <div class="bx-leg"><span class="k ad"></span> الطلب الكلي AD <span class="k as"></span> العرض الكلي AS</div></div>
        <div>
          <div class="bx-pre"><button type="button" class="btn btn-teal bx-down" ${k >= 3 ? "disabled" : ""}>⬇️ الطلب الكلي نقص (AD${k + 2})</button><button type="button" class="tri-sc-b bx-reset">🔄 من الأول</button></div>
          ${info}
          <div class="bx-cmp"><div><small>مستوى الأسعار</small><b>${mode === "flex" && k ? "⬇️ نزل" : "↔️ ثابت"}</b></div><div><small>الناتج</small><b>${mode === "sticky" && k ? "⬇️ نزل" : "↔️ ثابت"}</b></div></div>
        </div>
      </div></div>`;
    root.querySelectorAll("[data-m]").forEach(b => b.addEventListener("click", () => { mode = b.dataset.m; draw(); }));
    root.querySelector(".bx-down").addEventListener("click", () => { if(k < 3){ k++; draw(); } });
    root.querySelector(".bx-reset").addEventListener("click", () => { k = 0; draw(); });
  }
  draw();
}

/* ---------- 🔄 املأ الفراغات بالتدفق الدوراني (الشكل 6.2) ----------
   cfg = { title, fixed:[{t,v,pos}], blanks:[{t,v,pos,why}] } */
function renderFlowFill(containerId, cfg){
  const root = document.getElementById(containerId); if(!root) return;
  const vals = {}; let checked = false;
  function box(it, blank, i){
    if(!blank) return `<div class="ff-f ${it.pos}"><small>${it.t}</small><b dir="ltr">${it.v}</b></div>`;
    const v = vals[i] === undefined ? "" : vals[i]; const ok = checked && +v === it.v;
    return `<div class="ff-f ${it.pos} blank${checked ? (ok ? " ok" : " no") : ""}"><small>${it.t}</small><input type="number" inputmode="decimal" data-i="${i}" value="${v}" placeholder="؟" dir="ltr"></div>`;
  }
  function draw(){
    const allOk = cfg.blanks.every((b, i) => +vals[i] === b.v);
    root.innerHTML = `<div class="eqs ff">
      <div class="eqs-head"><span class="gp-tag">🔄 املأ الفراغات</span><h4>${cfg.title}</h4></div>
      <div class="ff-map">
        <div class="ff-sec biz">🏭 قطاع الأعمال</div><div class="ff-sec gov">🏛️ قطاع الحكومة</div><div class="ff-sec hh">👨‍👩‍👧 قطاع العائلات</div>
        ${cfg.fixed.map(f => box(f, false)).join("")}
        ${cfg.blanks.map((b, i) => box(b, true, i)).join("")}
      </div>
      <div class="bx-pre"><button type="button" class="btn btn-teal ff-chk">✔️ صحّحلي</button><button type="button" class="tri-sc-b ff-show">💡 ورجيني الحل</button></div>
      <div class="ff-msg">${checked ? (allOk ? `<div class="eqs-msg ok">👏 <b>مزبوط!</b></div>` : `<div class="eqs-msg bad">في خانة لسا مو مزبوطة. فكّر: شو بيدخل لكل قطاع لازم يساوي شو بيطلع منو.</div>`) : ""}
        ${checked && allOk || cfg._show ? `<div class="ff-why">${cfg.blanks.map(b => `<p>${b.why}</p>`).join("")}</div>` : ""}</div>
    </div>`;
    root.querySelectorAll(".ff-f input").forEach(inp => inp.addEventListener("input", () => { vals[inp.dataset.i] = inp.value; }));
    root.querySelector(".ff-chk").addEventListener("click", () => { checked = true; draw(); if(allOkNow() && typeof launchConfetti === "function") launchConfetti(); });
    root.querySelector(".ff-show").addEventListener("click", () => { cfg.blanks.forEach((b, i) => vals[i] = b.v); checked = true; cfg._show = true; draw(); });
  }
  function allOkNow(){ return cfg.blanks.every((b, i) => +vals[i] === b.v); }
  draw();
}

/* ---------- 🧺 مختبر مؤشر أسعار المستهلك CPI ومعدل التضخم (الفصل 2) ---------- */
function renderCPILab(containerId, cfg){
  const root = document.getElementById(containerId); if(!root) return;
  let pi = 0, rows = cfg.presets[0].rows.map(r => r.slice());
  function draw(){
    let c0 = 0, c1 = 0;
    rows.forEach(r => { c0 += r[1] * r[2]; c1 += r[1] * r[3]; });
    const inf = (c1 - c0) / c0 * 100;
    root.innerHTML = `<div class="eqs cpil">
      <div class="eqs-head"><span class="gp-tag">🧺 جرّب بإيدك</span><h4>${cfg.title}</h4></div>
      <div class="bx-pre">${cfg.presets.map((q, i) => `<button type="button" class="tri-sc-b${i === pi ? " on" : ""}" data-i="${i}">${q.name}</button>`).join("")}</div>
      <div class="tbl-wrap"><table class="memo cpi-t"><tr class="h"><td>الفئة</td><td>الوزن</td><td>مؤشر سنة الأساس</td><td>مؤشر سنة القياس</td><td>الوزن × الأساس</td><td>الوزن × القياس</td></tr>
      ${rows.map((r, i) => `<tr><td>${r[0]}</td><td class="n">${r[1]}</td><td class="n">${r[2]}</td><td class="n"><span class="cpi-ctl"><button type="button" data-i="${i}" data-d="-10">−</button><b>${r[3]}</b><button type="button" data-i="${i}" data-d="10">+</button></span></td><td class="n">${_bx.f(r[1] * r[2])}</td><td class="n">${_bx.f(r[1] * r[3])}</td></tr>`).join("")}
      <tr class="t"><td>المؤشر المرجّح (CPI)</td><td class="n">${_bx.f(rows.reduce((a, r) => a + r[1], 0), 3)}</td><td></td><td></td><td class="n">${_bx.f(c0)}</td><td class="n">${_bx.f(c1)}</td></tr></table></div>
      <div class="m calc">(${_bx.f(c1)} − ${_bx.f(c0)}) ÷ ${_bx.f(c0)} = ${_bx.f(inf / 100, 4)} ≈ ${_bx.f(inf, 2)}%</div>
      <div class="eqs-msg ${inf > 0 ? "bad" : "ok"}">${inf > 0.0001 ? `📈 معدل التضخم <b dir="ltr">${_bx.f(inf, 2)}%</b>: القدرة الشرائية للمستهلك نقصت بالمتوسط بهالنسبة.` : inf < -0.0001 ? `📉 المؤشر نزل: معدل التضخم سالب <b dir="ltr">${_bx.f(inf, 2)}%</b>.` : "↔️ ما تغيّر شي: معدل التضخم صفر."}</div>
      <p class="eqs-hint">غيّر مؤشر سنة القياس بـ − و+ وشوف: الفئة اللي وزنها كبير (متل السكن) بتحرّك التضخم أكتر بكتير من فئة وزنها صغير.</p>
    </div>`;
    root.querySelectorAll(".bx-pre button").forEach(b => b.addEventListener("click", () => { pi = +b.dataset.i; rows = cfg.presets[pi].rows.map(r => r.slice()); draw(); }));
    root.querySelectorAll(".cpi-ctl button").forEach(b => b.addEventListener("click", () => { const r = rows[+b.dataset.i]; r[3] = Math.max(10, r[3] + (+b.dataset.d)); draw(); }));
  }
  draw();
}

/* ---------- ⚖️ لعبة ميزان المدفوعات (الفصل 2) ----------
   items = [{t, v, sign:+1|-1, acc:"cur"|"cap", why}] */
function renderBOPGame(containerId, cfg){
  const root = document.getElementById(containerId); if(!root) return;
  let queue, idx, mistakes, placed, msg;
  function start(){ queue = shuffle(cfg.items.slice()); idx = 0; mistakes = 0; placed = []; msg = ""; draw(); }
  const opts = [{k:"+cur", l:"➕ دائن · جاري"}, {k:"-cur", l:"➖ مدين · جاري"}, {k:"+cap", l:"➕ دائن · رأسمالي"}, {k:"-cap", l:"➖ مدين · رأسمالي"}];
  function draw(){
    const cur = placed.filter(p => p.acc === "cur").reduce((a, p) => a + p.sign * p.v, 0);
    const cap = placed.filter(p => p.acc === "cap").reduce((a, p) => a + p.sign * p.v, 0);
    const fin = idx >= queue.length, it = queue[idx];
    const tilt = Math.max(-12, Math.min(12, (cur - cap) / (cfg.scale || 200)));
    root.innerHTML = `<div class="eqs bop">
      <div class="eqs-head"><span class="gp-tag">⚖️ ميزان المدفوعات</span><h4>${cfg.title}</h4></div>
      <div class="bop-scale"><div class="bop-beam" style="transform:rotate(${tilt}deg)"><span class="pan a">الحساب الجاري<b dir="ltr">${cur > 0 ? "+" : ""}${_bx.f(cur)}</b></span><span class="pan b">الحساب الرأسمالي<b dir="ltr">${cap > 0 ? "+" : ""}${_bx.f(cap)}</b></span></div><div class="bop-post"></div></div>
      ${fin ? `<div class="eqs-msg ok">✅ <b>خلصت!</b> الأخطاء: ${mistakes}.<br>رصيد الحساب الجاري <b dir="ltr">${_bx.f(cur)}</b>، ورصيد الحساب الرأسمالي <b dir="ltr">${cap >= 0 ? "+" : ""}${_bx.f(cap)}</b>، والمجموع <b dir="ltr">${_bx.f(cur + cap)}</b>. ${cfg.finish || ""}</div><button type="button" class="btn btn-teal bop-again">🔁 عيد</button>`
        : `<div class="x-sort-card bop-card">${it.t}<br><b dir="ltr">${_bx.f(it.v)} ¥</b></div>
           <div class="x-sort-btns">${opts.map(o => `<button type="button" data-k="${o.k}">${o.l}</button>`).join("")}</div>
           <div class="x-sort-hint">${msg || `بطاقة ${idx + 1} من ${queue.length}: <b>بتدخّل عملة أجنبية للبلد (دائن +) ولا بتطلّعها (مدين −)؟</b> وبأي حساب؟`}</div>`}
    </div>`;
    root.querySelectorAll(".x-sort-btns button").forEach(b => b.addEventListener("click", () => {
      const k = b.dataset.k, sign = k[0] === "+" ? 1 : -1, acc = k.slice(1);
      if(sign === it.sign && acc === it.acc){ placed.push(it); idx++; msg = `👍 <b>صح.</b> ${it.why}`; draw(); if(idx >= queue.length && typeof launchConfetti === "function") launchConfetti(); }
      else { mistakes++; const c = root.querySelector(".bop-card"); c.classList.remove("no"); void c.offsetWidth; c.classList.add("no");
        root.querySelector(".x-sort-hint").innerHTML = `❌ فكّر مرة تانية: ${sign !== it.sign ? "هالعملية بت" + (it.sign > 0 ? "دخّل" : "طلّع") + " عملة أجنبية؟" : "هي مبادلة " + (it.acc === "cur" ? "سلع وخدمات ودخول وتحويلات (جاري)" : "مالية ورساميل (رأسمالي)") + "."}`; }
    }));
    const ag = root.querySelector(".bop-again"); if(ag) ag.addEventListener("click", start);
  }
  start();
}

/* ---------- 👷 مقياس البطالة وحالة الاقتصاد (الفصل 2) ---------- */
function renderUnempMeter(containerId, cfg){
  const root = document.getElementById(containerId); if(!root) return;
  let E = cfg.E, U = cfg.U, un = cfg.un;
  function draw(){
    const LF = E + U, u = U / LF * 100, d = u - un;
    const st = Math.abs(d) < 0.05 ? {c:"ok", t:"⚖️ <b>تشغيل كامل</b>: معدل البطالة الفعلي = المعدل الطبيعي. البطالة الموجودة احتكاكية وبنيوية بس."}
      : d > 0 ? {c:"bad", t:"🥶 <b>الناتج تحت المستوى الممكن</b>: البطالة الفعلية أعلى من الطبيعية ← في بطالة دورية، والخوف إنو استمرار هالشي يوصّل لانكماش."}
      : {c:"bad", t:"🔥 <b>الاقتصاد عم يشتغل فوق المستوى الممكن</b>: البطالة الفعلية أقل من الطبيعية ← ضغوط تضخمية (ارتفاع بالمستوى العام للأسعار)."};
    const pos = Math.max(3, Math.min(97, 50 + d * 16));
    root.innerHTML = `<div class="eqs um">
      <div class="eqs-head"><span class="gp-tag">👷 جرّب بإيدك</span><h4>${cfg.title}</h4></div>
      <label class="bx-sl">المشتغلين: <b dir="ltr">${_bx.f(E)}</b> ألف<input type="range" data-k="E" min="400" max="1000" step="10" value="${E}" dir="ltr"></label>
      <label class="bx-sl">العاطلين (بيدوّروا على شغل وما لاقيين): <b dir="ltr">${_bx.f(U)}</b> ألف<input type="range" data-k="U" min="0" max="200" step="5" value="${U}" dir="ltr"></label>
      <label class="bx-sl">المعدل الطبيعي للبطالة: <b dir="ltr">${_bx.f(un, 1)}%</b><input type="range" data-k="un" min="2" max="10" step="0.5" value="${un}" dir="ltr"></label>
      <div class="m calc">${_bx.f(U)} ÷ (${_bx.f(E)} + ${_bx.f(U)}) = ${_bx.f(U)} ÷ ${_bx.f(LF)} = ${_bx.f(u, 2)}%</div>
      <div class="um-bar"><span class="z cold">ركود</span><span class="z ok">تشغيل كامل</span><span class="z hot">تضخم</span><i style="right:${100 - pos}%"></i></div>
      <div class="eqs-msg ${st.c}">${st.t}</div>
      <p class="eqs-hint">القوة العاملة = المشتغلين + العاطلين. اللي ما عم يدوّر على شغل أصلاً (طالب، ربة منزل…) <b>مو من القوة العاملة</b> ومو عاطل.</p>
    </div>`;
    root.querySelectorAll(".bx-sl input").forEach(inp => inp.addEventListener("input", () => {
      const k = inp.dataset.k; if(k === "E") E = +inp.value; else if(k === "U") U = +inp.value; else un = +inp.value;
      draw(); root.querySelector(`.bx-sl input[data-k="${k}"]`).focus();
    }));
  }
  draw();
}

/* ---------- 🏭 مختبر تابع الإنتاج y = A·√(K·L) والإنتاجية الحدية (الفصل 3) ---------- */
function renderProdLab(containerId, cfg){
  const root = document.getElementById(containerId); if(!root) return;
  let A = cfg.A, K = cfg.K, L = cfg.L, shock = 0;
  const y = (a, k, l) => a * Math.sqrt(k * l);
  function draw(){
    const A2 = A + shock, yMax = cfg.yMax, Lmax = 12;
    const pl = _bx.plot(380, 280, Lmax, yMax, {});
    let g = pl.axes(2, yMax / 5, "العمل L", "الناتج y");
    if(shock) g += pl.path(l => y(A, K, l), 0, Lmax, "bx-c old");
    g += pl.path(l => y(A2, K, l), 0, Lmax, "bx-c");
    const yl = y(A2, K, L), mpl = L > 1 ? yl - y(A2, K, L - 1) : null, mpk = y(A2, K + 1, L) - yl;
    g += `<line class="bx-drop" x1="${pl.X(L)}" y1="${pl.Y(0)}" x2="${pl.X(L)}" y2="${pl.Y(yl)}"/><circle class="bx-pt" cx="${pl.X(L)}" cy="${pl.Y(yl)}" r="5"/>`;
    if(L > 1){ const y0 = y(A2, K, L - 1); g += `<line class="bx-mp" x1="${pl.X(L - 1)}" y1="${pl.Y(y0)}" x2="${pl.X(L)}" y2="${pl.Y(y0)}"/><line class="bx-mp" x1="${pl.X(L)}" y1="${pl.Y(y0)}" x2="${pl.X(L)}" y2="${pl.Y(yl)}"/>`; }
    root.innerHTML = `<div class="eqs bxl">
      <div class="eqs-head"><span class="gp-tag">🏭 جرّب بإيدك</span><h4>${cfg.title}</h4></div>
      <div class="bx-grid">
        <div><svg class="bx-svg" viewBox="0 0 380 280" dir="ltr">${g}</svg>
        <div class="bx-leg"><span class="k c"></span> تابع الإنتاج${shock ? ` <span class="k old"></span> قبل الصدمة` : ""} <span class="k mp"></span> الإنتاجية الحدية</div></div>
        <div>
          <div class="bx-eq" dir="ltr">y = ${_bx.f(A2)} · √(${K} × ${L})</div>
          <label class="bx-sl">إنتاجية الموارد <b dir="ltr">A = ${_bx.f(A)}</b><input type="range" data-k="A" min="6" max="16" step="1" value="${A}" dir="ltr"></label>
          <label class="bx-sl">رأس المال <b dir="ltr">K = ${K}</b><input type="range" data-k="K" min="4" max="36" step="1" value="${K}" dir="ltr"></label>
          <label class="bx-sl">العمل <b dir="ltr">L = ${L}</b><input type="range" data-k="L" min="1" max="12" step="1" value="${L}" dir="ltr"></label>
          <div class="bx-pre"><button type="button" class="tri-sc-b${shock < 0 ? " on" : ""}" data-s="-2">⛈️ صدمة عرض سلبية (A − 2)</button><button type="button" class="tri-sc-b${shock > 0 ? " on" : ""}" data-s="2">🚀 صدمة إيجابية (A + 2)</button>${shock ? `<button type="button" class="tri-sc-b" data-s="0">↩️ بلا صدمة</button>` : ""}</div>
          <div class="bx-out"><div><small>الناتج y</small><b dir="ltr">${_bx.f(yl)}</b></div><div><small>MPL (للعامل رقم ${L})</small><b dir="ltr">${mpl === null ? "—" : _bx.f(mpl)}</b></div><div><small>MPK (وحدة رأس مال زيادة)</small><b dir="ltr">${_bx.f(mpk)}</b></div></div>
          <p class="eqs-hint">حرّك L لفوق وراقب MPL: كل عامل جديد بيزيد الناتج <b>أقل</b> من اللي قبلو (تناقص الإنتاجية الحدية). وكبّر K: بتلاقي MPL زادت.</p>
        </div>
      </div></div>`;
    root.querySelectorAll(".bx-sl input").forEach(inp => inp.addEventListener("input", () => {
      const k = inp.dataset.k; if(k === "A") A = +inp.value; else if(k === "K") K = +inp.value; else L = +inp.value;
      draw(); root.querySelector(`.bx-sl input[data-k="${k}"]`).focus();
    }));
    root.querySelectorAll("[data-s]").forEach(b => b.addEventListener("click", () => { shock = +b.dataset.s; draw(); }));
  }
  draw();
}

/* ---------- 🧑‍🔧 قرار التوظيف: MRP_L = P × MP_L مقابل الأجر (الفصل 3) ---------- */
function renderHireLab(containerId, cfg){
  const root = document.getElementById(containerId); if(!root) return;
  let P = cfg.P, w = cfg.w, shock = false;
  function draw(){
    const A = shock ? cfg.A - cfg.dA : cfg.A, W = w * cfg.hours;
    const rows = []; let hired = 0;
    for(let l = 1; l <= cfg.Lmax; l++){
      const r2 = v => Math.round(v * 100) / 100;
      const yv = r2(A * Math.sqrt(cfg.K * l)), y0 = r2(A * Math.sqrt(cfg.K * (l - 1))), mp = r2(yv - y0), mrp = r2(P * mp);
      const take = mrp >= W; if(take) hired = l;
      rows.push({l, yv, mp, mrp, take});
    }
    root.innerHTML = `<div class="eqs hire">
      <div class="eqs-head"><span class="gp-tag">🧑‍🔧 جرّب بإيدك</span><h4>${cfg.title}</h4></div>
      <div class="bx-eq" dir="ltr">y = ${A} · √(${cfg.K} · L)</div>
      <label class="bx-sl">سعر وحدة الناتج <b dir="ltr">P = ${P} ¥</b><input type="range" data-k="P" min="2" max="8" step="1" value="${P}" dir="ltr"></label>
      <label class="bx-sl">أجر الساعة = <b dir="ltr">${w}</b> ¥ ← أجر العامل باليوم (${cfg.hours} ساعات) = <b dir="ltr">${W}</b> ¥<input type="range" data-k="w" min="2" max="12" step="1" value="${w}" dir="ltr"></label>
      <div class="bx-pre"><button type="button" class="tri-sc-b${shock ? " on" : ""}" data-sh="1">⛈️ ${shock ? "في صدمة عرض سلبية (اضغط لتلغيها)" : "صدمة عرض سلبية"}</button></div>
      <div class="tbl-wrap"><table class="memo hire-t"><tr class="h"><td>L</td><td>الناتج y</td><td>MP<sub>L</sub></td><td>MRP<sub>L</sub> = P × MP<sub>L</sub></td><td>منوظّفو؟</td></tr>
      ${rows.map(r => `<tr class="${r.take ? "hl" : ""}"><td class="n">${r.l}</td><td class="n">${_bx.f(r.yv)}</td><td class="n">${r.l === 1 ? _bx.f(r.mp) : _bx.f(r.mp)}</td><td class="n">${_bx.f(r.mrp)}</td><td>${r.take ? `✅ <span dir="ltr">(${_bx.f(r.mrp)} ≥ ${W})</span>` : "❌"}</td></tr>`).join("")}</table></div>
      <div class="eqs-msg ok">👉 المنشأة بتوظّف <b>${hired}</b> ${hired === 1 ? "عامل" : "عمّال"}: بتضل توظّف طالما الإيراد اللي بيجيبو العامل الإضافي (MRP<sub>L</sub>) ما بيقل عن أجرو (${W} ¥ باليوم)، وبتوقف قبل أول عامل بيجيب أقل من أجرو.</div>
      <p class="eqs-hint">جرّب: غلّي P ← MRP<sub>L</sub> بيكبر ← بتوظّف أكتر (الطلب على العمل بيزيد). وغلّي الأجر ← بتوظّف أقل. والصدمة السلبية بتنقّص MP<sub>L</sub> ← بتوظّف أقل بنفس الأجر.</p>
    </div>`;
    root.querySelectorAll(".bx-sl input").forEach(inp => inp.addEventListener("input", () => { if(inp.dataset.k === "P") P = +inp.value; else w = +inp.value; draw(); root.querySelector(`.bx-sl input[data-k="${inp.dataset.k}"]`).focus(); }));
    root.querySelector("[data-sh]").addEventListener("click", () => { shock = !shock; draw(); });
  }
  draw();
}

/* ---------- ❌ صليب كينز: الإنفاق الكلي وخط 45° (الفصل 4) ----------
   AE = C̄ + c(Y − T) + I + G ، والتوازن Y = AE */
function renderCrossLab(containerId, cfg){
  const root = document.getElementById(containerId); if(!root) return;
  let p = Object.assign({}, cfg.start), base = null, Y = cfg.Y0 || 300;
  const eqY = q => (q.a - q.c * q.T + q.I + q.G) / (1 - q.c);
  function draw(){
    const xMax = cfg.xMax, ke = 1 / (1 - p.c), Ye = eqY(p);
    const AE = y => p.a + p.c * (y - p.T) + p.I + p.G;
    const pl = _bx.plot(380, 300, xMax, xMax, {});
    let g = pl.axes(xMax / 4, xMax / 4, "الناتج Y", "الإنفاق AE");
    g += pl.path(x => x, 0, xMax, "bx-45") + `<text class="bx-note" x="${pl.X(xMax * .80)}" y="${pl.Y(xMax * .92)}">45°</text>`;
    if(base){ const AEb = y => base.a + base.c * (y - base.T) + base.I + base.G; g += pl.path(AEb, 0, xMax, "bx-c old"); }
    g += pl.path(AE, 0, xMax, "bx-c");
    const ae = AE(Y), gap = ae - Y;
    if(ae <= xMax && Y <= xMax){
      g += `<line class="bx-gap ${gap < 0 ? "surp" : "short"}" x1="${pl.X(Y)}" y1="${pl.Y(Y)}" x2="${pl.X(Y)}" y2="${pl.Y(ae)}"/>`;
      g += `<line class="bx-drop" x1="${pl.X(Y)}" y1="${pl.Y(0)}" x2="${pl.X(Y)}" y2="${pl.Y(Math.min(Y, ae))}"/>`;
    }
    if(Ye > 0 && Ye <= xMax) g += `<circle class="bx-pt be" cx="${pl.X(Ye)}" cy="${pl.Y(Ye)}" r="6"/><text class="bx-note" x="${pl.X(Ye) + 8}" y="${pl.Y(Ye) + 16}">e</text>`;
    const msg = Math.abs(gap) < 0.5 ? `<div class="eqs-msg ok">⚖️ <b>توازن:</b> الإنفاق = الناتج، والتغير بالمخزون صفر.</div>`
      : gap < 0 ? `<div class="eqs-msg bad">📦 الناتج (${_bx.f(Y)}) أكبر من الإنفاق (${_bx.f(ae)}) ← <b>المخزون بيزيد</b> <span dir="ltr">+${_bx.f(-gap)}</span> بشكل غير مخطط ← الشركات بتخفّض الإنتاج لحد التوازن.</div>`
      : `<div class="eqs-msg bad">🛒 الإنفاق (${_bx.f(ae)}) أكبر من الناتج (${_bx.f(Y)}) ← <b>المخزون بينقص</b> <span dir="ltr">−${_bx.f(gap)}</span> ← الشركات بتزيد الإنتاج لحد التوازن.</div>`;
    const dY = base ? Ye - eqY(base) : 0;
    root.innerHTML = `<div class="eqs bxl">
      <div class="eqs-head"><span class="gp-tag">❌ جرّب بإيدك</span><h4>${cfg.title}</h4></div>
      <div class="bx-grid">
        <div><svg class="bx-svg" viewBox="0 0 380 300" dir="ltr">${g}</svg>
        <div class="bx-leg"><span class="k c"></span> الإنفاق الكلي AE${base ? ` <span class="k old"></span> قبل التغيير` : ""} <span class="k g"></span> 45° (AE = Y)</div></div>
        <div>
          <div class="bx-eq" dir="ltr">AE = ${_bx.f(p.a)} + ${_bx.f(p.c)}(Y − ${_bx.f(p.T)}) + ${_bx.f(p.I)} + ${_bx.f(p.G)}</div>
          ${[["c","النزعة الحدية c",0.5,0.9,0.05],["I","الاستثمار I",0,cfg.maxI||200,10],["G","الإنفاق الحكومي G",0,cfg.maxG||200,10],["T","الضريبة المقطوعة T",0,cfg.maxT||200,10]].map(s => `<label class="bx-sl">${s[1]} <b dir="ltr">= ${_bx.f(p[s[0]])}</b><input type="range" data-k="${s[0]}" min="${s[2]}" max="${s[3]}" step="${s[4]}" value="${p[s[0]]}" dir="ltr"></label>`).join("")}
          <label class="bx-sl">جرّب مستوى ناتج <b dir="ltr">Y = ${_bx.f(Y)}</b><input type="range" data-k="Y" min="0" max="${xMax}" step="${xMax / 40}" value="${Y}" dir="ltr"></label>
          <div class="bx-out"><div><small>الناتج التوازني</small><b dir="ltr">${_bx.f(Ye)}</b></div><div><small>المضاعف <span dir="ltr">1/(1−c)</span></small><b dir="ltr">${_bx.f(ke)}</b></div><div><small>التغير بالناتج</small><b dir="ltr">${base ? (dY >= 0 ? "+" : "") + _bx.f(dY) : "—"}</b></div></div>
          ${msg}
          <div class="bx-pre"><button type="button" class="tri-sc-b cl-base">📌 ثبّت هالوضع لقارن</button>${base ? `<button type="button" class="tri-sc-b cl-clear">✖️ شيل المقارنة</button>` : ""}<button type="button" class="tri-sc-b cl-reset">🔄 من الأول</button></div>
          <p class="eqs-hint">ثبّت الوضع، وبعدين زيد G بـ 10: شوف كيف الناتج بيزيد أكتر من 10 (أثر المضاعف). وجرّب T بنفس المقدار: الأثر أصغر وبالعكس.</p>
        </div></div></div>`;
    root.querySelectorAll(".bx-sl input").forEach(inp => inp.addEventListener("input", () => {
      const k = inp.dataset.k; if(k === "Y") Y = +inp.value; else p[k] = +inp.value;
      draw(); root.querySelector(`.bx-sl input[data-k="${k}"]`).focus();
    }));
    root.querySelector(".cl-base").addEventListener("click", () => { base = Object.assign({}, p); draw(); });
    const cc = root.querySelector(".cl-clear"); if(cc) cc.addEventListener("click", () => { base = null; draw(); });
    root.querySelector(".cl-reset").addEventListener("click", () => { p = Object.assign({}, cfg.start); base = null; draw(); });
  }
  draw();
}

/* ---------- 🎡 دولاب المضاعف: جولات الإنفاق (الفصل 4) ---------- */
function renderMultWheel(containerId, cfg){
  const root = document.getElementById(containerId); if(!root) return;
  let c = cfg.c, t = cfg.t || 0, m = cfg.m || 0, d = cfg.dG, n = 0;
  function draw(){
    const r = c * (1 - t) - m, ke = 1 / (1 - c + c * t + m), total = ke * d;
    const rounds = []; let sum = 0;
    for(let i = 0; i < 12; i++){ const v = d * Math.pow(r, i); rounds.push(v); }
    const shown = rounds.slice(0, n + 1); sum = shown.reduce((a, b) => a + b, 0);
    const mx = d;
    root.innerHTML = `<div class="eqs mw">
      <div class="eqs-head"><span class="gp-tag">🎡 دولاب المضاعف</span><h4>${cfg.title}</h4></div>
      <div class="bx-grid">
        <div>
          <label class="bx-sl">النزعة الحدية للاستهلاك <b dir="ltr">c = ${_bx.f(c)}</b><input type="range" data-k="c" min="0.5" max="0.9" step="0.05" value="${c}" dir="ltr"></label>
          <label class="bx-sl">معدل ضريبة الدخل <b dir="ltr">t = ${_bx.f(t)}</b><input type="range" data-k="t" min="0" max="0.4" step="0.05" value="${t}" dir="ltr"></label>
          <label class="bx-sl">النزعة الحدية للاستيراد <b dir="ltr">m = ${_bx.f(m)}</b><input type="range" data-k="m" min="0" max="0.3" step="0.05" value="${m}" dir="ltr"></label>
          <div class="bx-eq" dir="ltr">kₑ = 1 / (1 − ${_bx.f(c)} + ${_bx.f(c)}×${_bx.f(t)} + ${_bx.f(m)}) = ${_bx.f(ke)}</div>
          <div class="bx-out"><div><small>الضخ الأولي ΔG</small><b dir="ltr">${_bx.f(d)}</b></div><div><small>بعد ${n + 1} ${n ? "جولات" : "جولة"}</small><b dir="ltr">${_bx.f(sum)}</b></div><div><small>الأثر الكلي kₑ × ΔG</small><b dir="ltr">${_bx.f(total)}</b></div></div>
          <div class="bx-pre"><button type="button" class="btn btn-teal mw-next" ${n >= 11 ? "disabled" : ""}>▶️ الجولة الجاية</button><button type="button" class="tri-sc-b mw-all">⏩ كل الجولات</button><button type="button" class="tri-sc-b mw-reset">🔄</button></div>
        </div>
        <div class="mw-bars">${shown.map((v, i) => `<div class="mw-row"><span class="mw-l">${i === 0 ? "الحكومة صرفت" : "جولة " + (i + 1)}</span><span class="mw-b"><i style="width:${Math.max(2, v / mx * 100)}%"></i></span><b dir="ltr">${_bx.f(v)}</b></div>`).join("")}
          <div class="mw-sum">المجموع لهلأ <b dir="ltr">${_bx.f(sum)}</b> ← وبيقرّب من <b dir="ltr">${_bx.f(total)}</b></div></div>
      </div>
      <p class="eqs-hint">كل ¥ بتنصرف بتصير دخل لحدا، وهاد بيصرف منها جزء <span dir="ltr">c(1 − t) − m</span> = <b dir="ltr">${_bx.f(r)}</b> على السلع المحلية، والباقي بيتسرّب (ادخار، ضرائب، استيراد). كل ما زاد التسرب، صغر المضاعف.</p>
    </div>`;
    root.querySelectorAll(".bx-sl input").forEach(inp => inp.addEventListener("input", () => { const k = inp.dataset.k; if(k === "c") c = +inp.value; else if(k === "t") t = +inp.value; else m = +inp.value; draw(); root.querySelector(`.bx-sl input[data-k="${k}"]`).focus(); }));
    root.querySelector(".mw-next").addEventListener("click", () => { if(n < 11){ n++; draw(); } });
    root.querySelector(".mw-all").addEventListener("click", () => { n = 11; draw(); });
    root.querySelector(".mw-reset").addEventListener("click", () => { n = 0; draw(); });
  }
  draw();
}

/* ---------- 💵 سوق النقد: L = kY − hi و M̄ ← نقاط LM (الفصل 5) ---------- */
function renderMoneyLab(containerId, cfg){
  const root = document.getElementById(containerId); if(!root) return;
  let k = cfg.k, h = cfg.h, M = cfg.M, Y = cfg.Y, pts = [];
  function draw(){
    const iStar = (k * Y - M) / h;
    const plA = _bx.plot(300, 260, cfg.mMax, cfg.iMax, {});
    let g = plA.axes(cfg.mMax / 4, cfg.iMax / 4, "كمية النقود", "i %");
    const Lpts = []; for(let i = 0; i <= cfg.iMax; i += cfg.iMax / 30){ const L = k * Y - h * i; if(L >= 0 && L <= cfg.mMax) Lpts.push(`${plA.X(L).toFixed(1)},${plA.Y(i).toFixed(1)}`); }
    g += `<polyline class="bx-ad" points="${Lpts.join(" ")}"/>`;
    g += `<line class="bx-as" x1="${plA.X(M)}" y1="${plA.Y(0)}" x2="${plA.X(M)}" y2="${plA.Y(cfg.iMax)}"/><text class="bx-note as" x="${plA.X(M) + 4}" y="${plA.Y(cfg.iMax) + 12}">M̄</text>`;
    const ok = iStar >= 0 && iStar <= cfg.iMax;
    if(ok) g += `<line class="bx-drop" x1="${plA.X(0)}" y1="${plA.Y(iStar)}" x2="${plA.X(M)}" y2="${plA.Y(iStar)}"/><circle class="bx-pt" cx="${plA.X(M)}" cy="${plA.Y(iStar)}" r="5"/>`;
    const plB = _bx.plot(300, 260, cfg.yMax, cfg.iMax, {xMin: cfg.yMin});
    let g2 = plB.axes((cfg.yMax - cfg.yMin) / 4, cfg.iMax / 4, "الدخل Y", "i %");
    if(h > 0) g2 += plB.path(y => (k * y - M) / h, cfg.yMin, cfg.yMax, "bx-c old");
    pts.forEach(q => g2 += `<circle class="bx-pt" cx="${plB.X(q[0])}" cy="${plB.Y(q[1])}" r="4.5"/>`);
    if(ok && Y >= cfg.yMin && Y <= cfg.yMax) g2 += `<circle class="bx-pt be" cx="${plB.X(Y)}" cy="${plB.Y(iStar)}" r="5"/>`;
    root.innerHTML = `<div class="eqs bxl">
      <div class="eqs-head"><span class="gp-tag">💵 جرّب بإيدك</span><h4>${cfg.title}</h4></div>
      <div class="bx-grid">
        <div><svg class="bx-svg" viewBox="0 0 300 260" dir="ltr">${g}</svg><div class="bx-leg"><span class="k ad"></span> طلب النقود L <span class="k as"></span> عرض النقود M̄</div></div>
        <div><svg class="bx-svg" viewBox="0 0 300 260" dir="ltr">${g2}</svg><div class="bx-leg"><span class="k old"></span> منحنى LM <span class="k mp"></span> نقاط سجّلتها</div></div>
      </div>
      <div class="bx-eq" dir="ltr">${_bx.f(k)}·${_bx.f(Y)} − ${_bx.f(h)}·i = ${_bx.f(M)} ⇒ i = ${ok ? _bx.f(iStar) : "—"}%</div>
      <div class="mw-grid">
        <label class="bx-sl">الدخل <b dir="ltr">Y = ${_bx.f(Y)}</b><input type="range" data-k="Y" min="${cfg.yMin}" max="${cfg.yMax}" step="${(cfg.yMax - cfg.yMin) / 20}" value="${Y}" dir="ltr"></label>
        <label class="bx-sl">عرض النقود <b dir="ltr">M̄ = ${_bx.f(M)}</b><input type="range" data-k="M" min="${cfg.mMin || 50}" max="${cfg.mMax}" step="10" value="${M}" dir="ltr"></label>
        <label class="bx-sl">طلب المبادلات <b dir="ltr">k = ${_bx.f(k)}</b><input type="range" data-k="k" min="0.1" max="0.5" step="0.05" value="${k}" dir="ltr"></label>
        <label class="bx-sl">حساسية الطلب للفائدة <b dir="ltr">h = ${_bx.f(h)}</b><input type="range" data-k="h" min="1" max="20" step="1" value="${h}" dir="ltr"></label>
      </div>
      <div class="bx-pre"><button type="button" class="btn btn-teal ml-rec" ${ok ? "" : "disabled"}>📍 سجّل النقطة (Y، i) على LM</button><button type="button" class="tri-sc-b ml-clr">🔄 امسح النقاط</button></div>
      <div class="eqs-msg ok">${ok ? `عند دخل <b dir="ltr">${_bx.f(Y)}</b> الطلب على النقود بدافع المبادلات <b dir="ltr">kY = ${_bx.f(k * Y)}</b>، فلازم الفائدة تكون <b dir="ltr">${_bx.f(iStar)}%</b> ليتساوى الطلب مع العرض.` : "بهالقيم الفائدة التوازنية برّا المجال المرسوم، غيّر الدخل أو العرض."}</div>
      <p class="eqs-hint">حرّك الدخل لفوق: طلب النقود بينزاح يمين بمقدار <span dir="ltr">k·ΔY</span> ← الفائدة بترتفع. سجّل كم نقطة وشوف كيف بتطلع على خط صاعد: هاد هو <b>LM</b>. وبعدين كبّر h: الخط بيصير أقل انحداراً.</p>
    </div>`;
    root.querySelectorAll(".bx-sl input").forEach(inp => inp.addEventListener("input", () => { const kk = inp.dataset.k; const v = +inp.value; if(kk === "Y") Y = v; else if(kk === "M"){ M = v; pts = []; } else if(kk === "k"){ k = v; pts = []; } else { h = v; pts = []; } draw(); root.querySelector(`.bx-sl input[data-k="${kk}"]`).focus(); }));
    const rec = root.querySelector(".ml-rec"); if(rec) rec.addEventListener("click", () => { pts.push([Y, iStar]); draw(); });
    root.querySelector(".ml-clr").addEventListener("click", () => { pts = []; draw(); });
  }
  draw();
}

/* ---------- 📐 مختبر IS-LM: ميل وانزياح + «توقّع قبل ما تشوف» (الفصل 5) ----------
   IS: Y = kₑ(Ā − b·i) ، kₑ = 1/(1 − c + c·t + m) ، Ā = C̄ + Ī + G − c·T
   LM: Y = M̄/k + (h/k)·i */
const _ISLM_SL = [
  {k:"a", l:"الاستهلاك المستقل C̄", min:0, max:200, st:10, cv:"IS"},
  {k:"I", l:"الاستثمار المستقل Ī", min:50, max:300, st:10, cv:"IS"},
  {k:"G", l:"الإنفاق الحكومي G", min:0, max:200, st:10, cv:"IS"},
  {k:"T", l:"الضريبة المقطوعة T", min:0, max:200, st:10, cv:"IS"},
  {k:"c", l:"النزعة الحدية للاستهلاك c", min:0.5, max:0.9, st:0.05, cv:"IS"},
  {k:"t", l:"معدل ضريبة الدخل t", min:0, max:0.3, st:0.05, cv:"IS"},
  {k:"m", l:"النزعة الحدية للاستيراد m", min:0, max:0.2, st:0.05, cv:"IS"},
  {k:"b", l:"حساسية الاستثمار للفائدة b", min:1, max:20, st:1, cv:"IS"},
  {k:"M", l:"عرض النقود M̄", min:100, max:300, st:10, cv:"LM"},
  {k:"kk", l:"طلب المبادلات k", min:0.1, max:0.5, st:0.05, cv:"LM"},
  {k:"h", l:"حساسية طلب النقود للفائدة h", min:0, max:20, st:1, cv:"LM"}
];
function _islm(p){
  const ke = 1 / (1 - p.c + p.c * p.t + p.m), A = p.a + p.I + p.G - p.c * p.T;
  const Yi = i => ke * (A - p.b * i);
  const LMi = p.h > 0 ? (y => (p.kk * y - p.M) / p.h) : null;
  let Ye, ie;
  if(p.h > 0){ ie = (p.kk * ke * A - p.M) / (p.h + p.kk * ke * p.b); Ye = Yi(ie); }
  else { Ye = p.M / p.kk; ie = (A - Ye / ke) / p.b; }
  return {ke, A, Yi, LMi, Ye, ie, sIS: 1 / (ke * p.b), sLM: p.h > 0 ? p.kk / p.h : Infinity};
}
function renderISLMLab(containerId, cfg){
  const root = document.getElementById(containerId); if(!root) return;
  let mode = "free", p = Object.assign({}, cfg.start), base = null, ci = 0, pick = null, picked = false, score = 0, done = 0;
  const CH = cfg.challenges || [];
  function plot(cur, old){
    const pl = _bx.plot(400, 300, cfg.yMax, cfg.iMax, {xMin: cfg.yMin});
    let g = pl.axes((cfg.yMax - cfg.yMin) / 4, cfg.iMax / 4, "الناتج Y", "معدل الفائدة i %");
    const isLine = (q, cls) => { const r = _islm(q); const pts = []; for(let i = 0; i <= cfg.iMax; i += cfg.iMax / 40){ const y = r.Yi(i); if(y >= cfg.yMin && y <= cfg.yMax) pts.push(`${pl.X(y).toFixed(1)},${pl.Y(i).toFixed(1)}`); } return `<polyline class="${cls}" points="${pts.join(" ")}"/>`; };
    const lmLine = (q, cls) => { const r = _islm(q); if(!r.LMi) return `<line class="${cls}" x1="${pl.X(q.M / q.kk)}" y1="${pl.Y(0)}" x2="${pl.X(q.M / q.kk)}" y2="${pl.Y(cfg.iMax)}"/>`; return pl.path(r.LMi, cfg.yMin, cfg.yMax, cls, 80); };
    if(old){ g += isLine(old, "bx-ad old") + lmLine(old, "bx-lm old"); }
    g += isLine(cur, "bx-ad") + lmLine(cur, "bx-lm");
    const r = _islm(cur);
    if(r.Ye >= cfg.yMin && r.Ye <= cfg.yMax && r.ie >= 0 && r.ie <= cfg.iMax) g += `<line class="bx-drop" x1="${pl.X(r.Ye)}" y1="${pl.Y(0)}" x2="${pl.X(r.Ye)}" y2="${pl.Y(r.ie)}"/><line class="bx-drop" x1="${pl.X(cfg.yMin)}" y1="${pl.Y(r.ie)}" x2="${pl.X(r.Ye)}" y2="${pl.Y(r.ie)}"/><circle class="bx-pt" cx="${pl.X(r.Ye)}" cy="${pl.Y(r.ie)}" r="6"/>`;
    g += `<text class="bx-note ad" x="${pl.X(cfg.yMin) + 6}" y="${pl.Y(cfg.iMax) + 26}">IS</text><text class="bx-note lm" x="${pl.X(cfg.yMax) - 6}" y="${pl.Y(cfg.iMax) + 26}" text-anchor="end">LM</text>`;
    return `<svg class="bx-svg" viewBox="0 0 400 300" dir="ltr">${g}</svg><div class="bx-leg"><span class="k ad"></span> IS (سوق السلع) <span class="k lmk"></span> LM (سوق النقد) ${old ? `<span class="k old"></span> قبل` : ""}</div>`;
  }
  function stats(q){
    const r = _islm(q);
    return `<div class="bx-out"><div><small>Y التوازني</small><b dir="ltr">${_bx.f(r.Ye)}</b></div><div><small>i التوازني</small><b dir="ltr">${_bx.f(r.ie)}%</b></div><div><small>kₑ</small><b dir="ltr">${_bx.f(r.ke)}</b></div></div>
      <div class="bx-out"><div><small>ميل IS = <span dir="ltr">1/(kₑ·b)</span></small><b dir="ltr">${_bx.f(r.sIS, 4)}</b></div><div><small>ميل LM = <span dir="ltr">k/h</span></small><b dir="ltr">${r.sLM === Infinity ? "∞ (عمودي)" : _bx.f(r.sLM, 4)}</b></div><div><small>معادلة IS</small><b dir="ltr" style="font-size:.85rem">Y = ${_bx.f(r.ke * r.A)} − ${_bx.f(r.ke * q.b)}i</b></div></div>`;
  }
  function free(){
    return `<div class="bx-grid"><div>${plot(p, base)}${stats(p)}</div><div class="islm-sl">
      <h5>🛒 سوق السلع (IS)</h5>${_ISLM_SL.filter(s => s.cv === "IS").map(s => `<label class="bx-sl">${s.l} <b dir="ltr">= ${_bx.f(p[s.k])}</b><input type="range" data-k="${s.k}" min="${s.min}" max="${s.max}" step="${s.st}" value="${p[s.k]}" dir="ltr"></label>`).join("")}
      <h5>💵 سوق النقد (LM)</h5>${_ISLM_SL.filter(s => s.cv === "LM").map(s => `<label class="bx-sl">${s.l} <b dir="ltr">= ${_bx.f(p[s.k])}</b><input type="range" data-k="${s.k}" min="${s.min}" max="${s.max}" step="${s.st}" value="${p[s.k]}" dir="ltr"></label>`).join("")}
      <div class="bx-pre"><button type="button" class="tri-sc-b il-base">📌 ثبّت هالوضع لقارن</button>${base ? `<button type="button" class="tri-sc-b il-clear">✖️ شيل المقارنة</button>` : ""}<button type="button" class="tri-sc-b il-reset">🔄 من الأول</button></div>
      <p class="eqs-hint">ثبّت الوضع وبعدين غيّر شي واحد: <b>الإنفاق المستقل والضرائب وعرض النقود</b> بيزيحوا المنحنى على التوازي، و<b>c وt وm وb وk وh</b> بيغيّروا الميل (دوران).</p></div></div>`;
  }
  function chall(){
    if(ci >= CH.length) return `<div class="eqs-msg ok">🏁 <b>خلصت التحدي!</b> جاوبت صح ${score} من ${CH.length}.</div><button type="button" class="btn btn-teal il-again">🔁 عيد التحدي</button>`;
    const C = CH[ci], before = Object.assign({}, cfg.start), after = Object.assign({}, cfg.start, C.set);
    const show = picked ? plot(after, before) : plot(before, null);
    return `<div class="il-prog">سؤال ${ci + 1} من ${CH.length} · صح لهلأ: ${score}</div>
      <div class="bx-grid"><div>${show}${picked ? stats(after) : ""}</div><div>
        <div class="il-q">${C.q}</div>
        <div class="il-opts">${C.opts.map((o, i) => `<button type="button" class="il-opt${picked ? (i === C.ans ? " ok" : (i === pick ? " no" : "")) : ""}" data-i="${i}" ${picked ? "disabled" : ""}>${o}</button>`).join("")}</div>
        ${picked ? `<div class="eqs-msg ${pick === C.ans ? "ok" : "bad"}">${pick === C.ans ? "👏 <b>صح!</b>" : "❌ <b>مو هيك.</b>"} ${C.why}</div><button type="button" class="btn btn-teal il-next">${ci + 1 < CH.length ? "السؤال الجاي ⬅" : "النتيجة 🏁"}</button>` : `<p class="eqs-hint">فكّر بالمعادلة: الشي اللي جوّا <b>الثابت</b> (Ā أو M̄) بيزيح، والشي اللي بيغيّر <b>معامل i</b> (kₑ·b أو h/k) بيدوّر.</p>`}
      </div></div>`;
  }
  function draw(){
    root.innerHTML = `<div class="eqs islm">
      <div class="eqs-head"><span class="gp-tag">📐 مختبر IS-LM</span><h4>${cfg.title}</h4></div>
      <div class="sdl-tabs bx-pre"><button type="button" class="tri-sc-b${mode === "free" ? " on" : ""}" data-m="free">🧪 مختبر حر</button><button type="button" class="tri-sc-b${mode === "ch" ? " on" : ""}" data-m="ch">🎯 توقّع قبل ما تشوف (${CH.length} تحدي)</button></div>
      ${mode === "free" ? free() : chall()}</div>`;
    root.querySelectorAll("[data-m]").forEach(b => b.addEventListener("click", () => { mode = b.dataset.m; draw(); }));
    root.querySelectorAll(".islm-sl input").forEach(inp => inp.addEventListener("input", () => { p[inp.dataset.k] = +inp.value; draw(); root.querySelector(`.islm-sl input[data-k="${inp.dataset.k}"]`).focus(); }));
    const q = s => root.querySelector(s);
    if(q(".il-base")) q(".il-base").addEventListener("click", () => { base = Object.assign({}, p); draw(); });
    if(q(".il-clear")) q(".il-clear").addEventListener("click", () => { base = null; draw(); });
    if(q(".il-reset")) q(".il-reset").addEventListener("click", () => { p = Object.assign({}, cfg.start); base = null; draw(); });
    root.querySelectorAll(".il-opt").forEach(b => b.addEventListener("click", () => { pick = +b.dataset.i; picked = true; done++; if(pick === CH[ci].ans) score++; draw(); }));
    if(q(".il-next")) q(".il-next").addEventListener("click", () => { ci++; picked = false; pick = null; draw(); if(ci >= CH.length && score === CH.length && typeof launchConfetti === "function") launchConfetti(); });
    if(q(".il-again")) q(".il-again").addEventListener("click", () => { ci = 0; score = 0; picked = false; pick = null; draw(); });
  }
  draw();
}

/* ---------- 🏛️💵 مختبر السياستين: أثر السيولة، أثر الناتج، الأثر الطارد (الفصل 6) ----------
   IS: Y = kₑ(A − b·i) ، LM: Y = M/k + (h/k)·i ، وحالة خاصة: LM أفقي (مصيدة السيولة) عند i₀ */
function renderPolicyLab(containerId, cfg){
  const root = document.getElementById(containerId); if(!root) return;
  let pi = 0, pol = "M", step = 0;
  const P = cfg.presets;
  const solve = (q, A, M) => {
    if(q.trap){ const i = q.trap; return {Y: q.ke * (A - q.b * i), i}; }
    if(q.h === 0){ const Y = M / q.k; return {Y, i: q.b > 0 ? (A - Y / q.ke) / q.b : NaN}; }
    if(q.b === 0){ const Y = q.ke * A; return {Y, i: (q.k * Y - M) / q.h}; }
    const i = (q.k * q.ke * A - M) / (q.h + q.k * q.ke * q.b); return {Y: q.ke * (A - q.b * i), i};
  };
  function draw(){
    const q = Object.assign({}, cfg.base, P[pi].set), d = pol === "M" ? cfg.dM : cfg.dG;
    const A1 = pol === "G" ? q.A + d : q.A, M1 = pol === "M" ? q.M + d : q.M;
    const e0 = solve(q, q.A, q.M), e1 = solve(q, A1, M1);
    const pl = _bx.plot(400, 300, cfg.yMax, cfg.iMax, {xMin: cfg.yMin});
    let g = pl.axes((cfg.yMax - cfg.yMin) / 4, cfg.iMax / 4, "الناتج Y", "i %");
    const isL = (A, cls) => q.b === 0 ? `<line class="${cls}" x1="${pl.X(q.ke * A)}" y1="${pl.Y(0)}" x2="${pl.X(q.ke * A)}" y2="${pl.Y(cfg.iMax)}"/>` : pl.path(y => (A - y / q.ke) / q.b, cfg.yMin, cfg.yMax, cls, 80);
    const lmL = (M, cls) => q.trap ? `<line class="${cls}" x1="${pl.X(cfg.yMin)}" y1="${pl.Y(q.trap)}" x2="${pl.X(cfg.yMax)}" y2="${pl.Y(q.trap)}"/>` : q.h === 0 ? `<line class="${cls}" x1="${pl.X(M / q.k)}" y1="${pl.Y(0)}" x2="${pl.X(M / q.k)}" y2="${pl.Y(cfg.iMax)}"/>` : pl.path(y => (q.k * y - M) / q.h, cfg.yMin, cfg.yMax, cls, 80);
    const moved = step >= 1;
    g += isL(q.A, moved && pol === "G" ? "bx-ad old" : "bx-ad") + lmL(q.M, moved && pol === "M" && !q.trap ? "bx-lm old" : "bx-lm");
    if(moved){ if(pol === "G") g += isL(A1, "bx-ad"); else if(!q.trap) g += lmL(M1, "bx-lm"); }
    const pt = (e, cls, lb) => (e.Y >= cfg.yMin && e.Y <= cfg.yMax && e.i >= 0 && e.i <= cfg.iMax) ? `<circle class="bx-pt ${cls}" cx="${pl.X(e.Y)}" cy="${pl.Y(e.i)}" r="5.5"/><text class="bx-note" x="${pl.X(e.Y) + 7}" y="${pl.Y(e.i) - 7}">${lb}</text>` : "";
    g += pt(e0, step ? "old" : "", "e₀");
    let msg = "", mid = null;
    const dY = e1.Y - e0.Y, di = e1.i - e0.i, fmtS = v => (v >= 0 ? "+" : "") + _bx.f(v);
    if(pol === "M"){
      // أثر السيولة: الفائدة عند Y₀ بعد زيادة العرض
      const iL = q.trap ? q.trap : q.h === 0 ? null : (q.k * e0.Y - M1) / q.h;
      if(step >= 1 && iL !== null && iL >= 0){ mid = {Y: e0.Y, i: iL}; g += `<line class="bx-drop" x1="${pl.X(e0.Y)}" y1="${pl.Y(e0.i)}" x2="${pl.X(e0.Y)}" y2="${pl.Y(iL)}"/>` + pt(mid, "be", "e_L"); }
      if(step >= 2) g += pt(e1, "", "e₁");
      msg = step === 0 ? `البنك المركزي رح يزيد عرض النقود <b dir="ltr">ΔM = ${d}</b>. اضغط الخطوة الجاية.`
        : step === 1 ? (q.trap ? `🪤 <b>مصيدة السيولة:</b> الناس بيحتفظوا بكل النقود الزيادة بمحافظهن (طلب لانهائي)، فـ LM ما بيتحرك ← <b>ما في أثر سيولة ولا أثر ناتج</b>.`
            : q.h === 0 ? `LM عمودي (h = 0): بينزاح كاملاً <b dir="ltr">ΔM/k = ${_bx.f(d / q.k)}</b>، والفائدة بتنزل لحد ما الناتج يمتص كل النقود.`
            : `💧 <b>أثر السيولة:</b> عند نفس الناتج <span dir="ltr">Y₀</span> الفائدة لازم تنزل من <b dir="ltr">${_bx.f(e0.i)}%</b> لـ <b dir="ltr">${_bx.f(iL)}%</b> ليمتص الناس النقود الزيادة (النقطة e_L يسار IS: اختلال).`)
        : q.trap ? `🪤 النتيجة: <b>لا أثر سيولة ولا أثر ناتج</b>، الفائدة ضلت <b dir="ltr">${_bx.f(e0.i)}%</b> والناتج ضل <b dir="ltr">${_bx.f(e0.Y)}</b>. السياسة النقدية هون بلا فاعلية.`
        : q.b === 0 ? `⚠️ <b>IS عمودي (b = 0):</b> الفائدة نزلت لـ <b dir="ltr">${_bx.f(e1.i)}%</b> بس الاستثمار ما بيتأثر بالفائدة ← الناتج ضل <b dir="ltr">${_bx.f(e1.Y)}</b>: <b>أثر سيولة بلا أثر ناتج</b>.`
        : `📈 <b>أثر الناتج:</b> الفائدة الأقل حفّزت الاستثمار ← الناتج <b dir="ltr">${fmtS(dY)}</b> (لـ <span dir="ltr">${_bx.f(e1.Y)}</span>)، والفائدة رجعت ارتفعت شوي لـ <b dir="ltr">${_bx.f(e1.i)}%</b> (أعلى من e_L وأقل من i₀).${q.h === 0 ? " <br>LM عمودي: الناتج زاد بكامل انزياح LM." : ""}`;
    } else {
      const Yfull = q.trap ? null : q.ke * d; // انزياح IS
      if(step >= 1){ const ePrime = {Y: e0.Y + q.ke * d, i: e0.i}; g += `<line class="bx-drop" x1="${pl.X(e0.Y)}" y1="${pl.Y(e0.i)}" x2="${pl.X(Math.min(cfg.yMax, ePrime.Y))}" y2="${pl.Y(e0.i)}"/>` + pt(ePrime, "be", "Y′"); }
      if(step >= 2) g += pt(e1, "", "e₁");
      const crowd = q.ke * d - dY;
      msg = step === 0 ? `الحكومة رح تزيد إنفاقها <b dir="ltr">ΔG = ${d}</b>. اضغط الخطوة الجاية.`
        : step === 1 ? `🏛️ IS بينزاح يمين بمقدار <b dir="ltr">kₑ·ΔG = ${_bx.f(q.ke * d)}</b>. لو الفائدة ضلت <span dir="ltr">${_bx.f(e0.i)}%</span> كان الناتج وصل لـ <span dir="ltr">Y′</span>.`
        : `📈 الناتج زاد <b dir="ltr">${fmtS(dY)}</b> بس، والفائدة ارتفعت <b dir="ltr">${fmtS(di)}</b> نقطة. ${crowd > 0.5 ? `🚫 <b>الأثر الطارد = ${_bx.f(crowd)}</b>: ارتفاع الفائدة طرد ${Math.abs(dY) < 0.5 ? "<b>كل</b> الزيادة" : "جزء من الزيادة"} عن طريق تراجع الاستثمار الخاص.` : "✅ <b>ما في أثر طارد</b>: الأثر الكامل للمضاعف."} ${q.h === 0 ? "<br>⚠️ LM عمودي: <b>طرد تام</b>، الناتج ما تغيّر." : q.trap ? "<br>LM أفقي: الفائدة ما تحركت ← ما في طرد." : q.b === 0 ? "<br>IS عمودي: الفائدة ارتفعت بس الاستثمار ما بيتأثر ← ما في طرد." : ""}`;
    }
    const mu = q.trap ? 0 : q.h === 0 ? 1 / q.k : q.ke * q.b / (q.h + q.k * q.ke * q.b);
    const ga = q.trap ? q.ke : q.h === 0 ? 0 : q.h * q.ke / (q.h + q.k * q.ke * q.b);
    root.innerHTML = `<div class="eqs bxl">
      <div class="eqs-head"><span class="gp-tag">🏛️💵 مختبر السياستين</span><h4>${cfg.title}</h4></div>
      <div class="bx-pre">${P.map((p, i) => `<button type="button" class="tri-sc-b${i === pi ? " on" : ""}" data-p="${i}">${p.name}</button>`).join("")}</div>
      <div class="bx-grid">
        <div><svg class="bx-svg" viewBox="0 0 400 300" dir="ltr">${g}</svg><div class="bx-leg"><span class="k ad"></span> IS <span class="k lmk"></span> LM <span class="k old"></span> قبل</div></div>
        <div>
          <div class="bx-pre"><button type="button" class="tri-sc-b${pol === "M" ? " on" : ""}" data-pol="M">💵 سياسة نقدية: ΔM = +${cfg.dM}</button><button type="button" class="tri-sc-b${pol === "G" ? " on" : ""}" data-pol="G">🏛️ سياسة مالية: ΔG = +${cfg.dG}</button></div>
          <div class="eqs-msg ${step === 2 ? "ok" : ""}">${msg}</div>
          <div class="bx-pre"><button type="button" class="btn btn-teal pl-next" ${step >= 2 ? "disabled" : ""}>▶️ الخطوة الجاية</button><button type="button" class="tri-sc-b pl-reset">🔄</button></div>
          <div class="bx-out"><div><small>مضاعف النقود μ</small><b dir="ltr">${q.trap ? "0" : _bx.f(mu)}</b></div><div><small>مضاعف الإنفاق الحكومي γ</small><b dir="ltr">${_bx.f(ga)}</b></div><div><small>kₑ</small><b dir="ltr">${_bx.f(q.ke)}</b></div></div>
          <p class="eqs-hint">${P[pi].hint}</p>
        </div></div></div>`;
    root.querySelectorAll("[data-p]").forEach(b => b.addEventListener("click", () => { pi = +b.dataset.p; step = 0; draw(); }));
    root.querySelectorAll("[data-pol]").forEach(b => b.addEventListener("click", () => { pol = b.dataset.pol; step = 0; draw(); }));
    root.querySelector(".pl-next").addEventListener("click", () => { if(step < 2){ step++; draw(); } });
    root.querySelector(".pl-reset").addEventListener("click", () => { step = 0; draw(); });
  }
  draw();
}

/* ---------- 🌍 مختبر مندل-فليمنغ: الصرف المرن مقابل الثابت (الفصل 7) ----------
   cases[key] = { title, flex:{steps:[{t, IS, LM}], verdict}, fixed:{...} } ، IS/LM = إزاحة المنحنى بوحدات */
function renderMFLab(containerId, cfg){
  const root = document.getElementById(containerId); if(!root) return;
  let ck = Object.keys(cfg.cases)[0], reg = "flex", step = 0;
  function draw(){
    const C = cfg.cases[ck], R = C[reg], S = R.steps[Math.min(step, R.steps.length - 1)];
    const pl = _bx.plot(380, 280, 10, 10, {});
    let g = pl.axes(null, null, "الناتج Y", "i %");
    const iw = C.iw || 5, iw2 = C.iw2;
    g += `<line class="bx-world" x1="${pl.X(0)}" y1="${pl.Y(iw)}" x2="${pl.X(10)}" y2="${pl.Y(iw)}"/><text class="bx-note" x="${pl.X(9.9)}" y="${pl.Y(iw) - 5}" text-anchor="end">الفائدة العالمية</text>`;
    if(iw2) g += `<line class="bx-world new" x1="${pl.X(0)}" y1="${pl.Y(iw2)}" x2="${pl.X(10)}" y2="${pl.Y(iw2)}"/>`;
    const isY = (s, i) => 5 + s - (i - 5) * 0.8, lmY = (s, i) => 5 + s + (i - 5) * 0.8;
    const isL = (s, cls) => `<line class="${cls}" x1="${pl.X(isY(s, 9.5))}" y1="${pl.Y(9.5)}" x2="${pl.X(isY(s, 0.5))}" y2="${pl.Y(0.5)}"/>`;
    const lmL = (s, cls) => `<line class="${cls}" x1="${pl.X(lmY(s, 0.5))}" y1="${pl.Y(0.5)}" x2="${pl.X(lmY(s, 9.5))}" y2="${pl.Y(9.5)}"/>`;
    if(step > 0){ g += isL(0, "bx-ad old") + lmL(0, "bx-lm old"); }
    g += isL(S.IS, "bx-ad") + lmL(S.LM, "bx-lm");
    const Ye = 5 + (S.IS + S.LM) / 2; // تقاطع
    const ii = 5 + (S.IS - S.LM) / 1.6;
    g += `<circle class="bx-pt" cx="${pl.X(Ye)}" cy="${pl.Y(ii)}" r="5.5"/>`;
    g += `<circle class="bx-pt old" cx="${pl.X(5)}" cy="${pl.Y(5)}" r="4"/><text class="bx-note" x="${pl.X(5) - 18}" y="${pl.Y(5) + 16}">Y₀</text>`;
    const fin = step >= R.steps.length - 1;
    root.innerHTML = `<div class="eqs bxl mf">
      <div class="eqs-head"><span class="gp-tag">🌍 مندل-فليمنغ</span><h4>${cfg.title}</h4></div>
      <div class="bx-pre">${Object.keys(cfg.cases).map(k => `<button type="button" class="tri-sc-b${k === ck ? " on" : ""}" data-c="${k}">${cfg.cases[k].title}</button>`).join("")}</div>
      <div class="bx-pre"><button type="button" class="tri-sc-b${reg === "flex" ? " on" : ""}" data-r="flex">🔄 سعر صرف مرن</button><button type="button" class="tri-sc-b${reg === "fixed" ? " on" : ""}" data-r="fixed">📌 سعر صرف ثابت</button></div>
      <div class="bx-grid">
        <div><svg class="bx-svg" viewBox="0 0 380 280" dir="ltr">${g}</svg><div class="bx-leg"><span class="k ad"></span> IS <span class="k lmk"></span> LM <span class="k wd"></span> الفائدة العالمية</div></div>
        <div>
          <ol class="mf-steps">${R.steps.slice(0, step + 1).map((s, i) => `<li class="${i === step ? "now" : ""}">${s.t}</li>`).join("")}</ol>
          ${fin ? `<div class="eqs-msg ok">🏁 <b>النتيجة:</b> ${R.verdict}</div>` : ""}
          <div class="bx-pre"><button type="button" class="btn btn-teal mf-next" ${fin ? "disabled" : ""}>▶️ شو بيصير بعدها؟</button><button type="button" class="tri-sc-b mf-reset">🔄</button></div>
        </div></div>
      <div class="mf-grid"><div class="h"></div><div class="h">🔄 مرن</div><div class="h">📌 ثابت</div>
        <div class="h">🏛️ سياسة مالية</div><div class="bad">غير فعّالة (أثر مطفئ عبر صافي الصادرات)</div><div class="ok">فعّالة جداً (العرض النقدي بيتبعها)</div>
        <div class="h">💵 سياسة نقدية</div><div class="ok">فعّالة (العملة بتنخفض والصادرات بتزيد)</div><div class="bad">غير فعّالة (مكرّسة لدعم سعر الصرف)</div></div>
    </div>`;
    root.querySelectorAll("[data-c]").forEach(b => b.addEventListener("click", () => { ck = b.dataset.c; step = 0; draw(); }));
    root.querySelectorAll("[data-r]").forEach(b => b.addEventListener("click", () => { reg = b.dataset.r; step = 0; draw(); }));
    root.querySelector(".mf-next").addEventListener("click", () => { step++; draw(); });
    root.querySelector(".mf-reset").addEventListener("click", () => { step = 0; draw(); });
  }
  draw();
}

/* ---------- 🧮 حاسبة مضاعفَي السياستين μ وγ (الفصل 6) ---------- */
function renderMultCalc(containerId, cfg){
  const root = document.getElementById(containerId); if(!root) return;
  const base = Object.assign({}, cfg.start); let p = Object.assign({}, base);
  const mu = q => q.ke * q.b / (q.h + q.k * q.ke * q.b), ga = q => q.h * q.ke / (q.h + q.k * q.b * q.ke);
  const arrow = (v, v0) => Math.abs(v - v0) < 1e-9 ? "" : v > v0 ? ` <span class="mc-up">▲</span>` : ` <span class="mc-dn">▼</span>`;
  function draw(){
    const m = mu(p), g = ga(p), m0 = mu(base), g0 = ga(base);
    const sl = (k, lb, mn, mx, st) => `<label class="bx-sl">${lb} <b dir="ltr">${k === "ke" ? "kₑ" : k} = ${_bx.f(p[k])}</b><input type="range" data-k="${k}" min="${mn}" max="${mx}" step="${st}" value="${p[k]}" dir="ltr"></label>`;
    root.innerHTML = `<div class="eqs bxl">
      <div class="eqs-head"><span class="gp-tag">🧮 حاسبة المضاعفين</span><h4>${cfg.title}</h4></div>
      <div class="bx-grid"><div>
        ${sl("ke", "مضاعف الإنفاق", 1, 10, 1)}${sl("b", "حساسية الاستثمار للفائدة", 0, 12, 1)}${sl("h", "حساسية طلب النقود للفائدة", 0, 12, 1)}${sl("k", "طلب النقود للمبادلات", 0.1, 0.5, 0.05)}
        <div class="bx-pre"><button type="button" class="tri-sc-b mc-reset">🔄 رجّع القيم (kₑ = ${base.ke}، b = ${base.b}، h = ${base.h}، k = ${base.k})</button></div>
      </div><div>
        <div class="bx-out"><div><small>💵 مضاعف النقود μ = ΔY/ΔM</small><b dir="ltr">${_bx.f(m)}</b>${arrow(m, m0)}</div><div><small>🏛️ مضاعف الإنفاق الحكومي γ = ΔY/ΔG</small><b dir="ltr">${_bx.f(g)}</b>${arrow(g, g0)}</div></div>
        <div class="m calc eqline" dir="ltr">μ = kₑb ÷ (h + kₑbk) = ${_bx.f(p.ke * p.b)} ÷ ${_bx.f(p.h + p.ke * p.b * p.k)}</div>
        <div class="m calc eqline" dir="ltr">γ = hkₑ ÷ (h + kbkₑ) = ${_bx.f(p.h * p.ke)} ÷ ${_bx.f(p.h + p.ke * p.b * p.k)}</div>
        <p class="eqs-hint">${p.h === 0 ? "h = 0 ← LM عمودي: μ = 1/k (أقوى أثر نقدي) وγ = 0 (طرد تام)." : p.b === 0 ? "b = 0 ← IS عمودي: μ = 0 (ما في أثر ناتج) وγ = kₑ (ما في طرد)." : "جرّب: كبّر b ← μ بيزيد وγ بينقص. كبّر h ← العكس. كبّر k ← الاتنين بينقصوا. كبّر kₑ ← الاتنين بيزيدوا."}</p>
      </div></div></div>`;
    root.querySelectorAll("input[type=range]").forEach(r => r.addEventListener("input", () => { const k = r.dataset.k; p[k] = parseFloat(r.value); draw(); root.querySelector(`input[data-k="${k}"]`).focus(); }));
    root.querySelector(".mc-reset").addEventListener("click", () => { p = Object.assign({}, base); draw(); });
  }
  draw();
}

/* ---------- 📉 من IS-LM لمنحنى الطلب الكلي AD (الفصل 8) ----------
   y = γĀ + μ·(M/P) ، γ = hkₑ/(h+kbkₑ) ، μ = bkₑ/(h+kbkₑ) */
function renderADBuilder(containerId, cfg){
  const root = document.getElementById(containerId); if(!root) return;
  const q = cfg.p, den = q.h + q.k * q.b * q.ke, ga = q.h * q.ke / den, mu = q.b * q.ke / den;
  let P = 1, dA = 0, dM = 0;
  const Y = (P, A, M) => ga * A + mu * M / P, I = (y, P, M) => (q.k * y - M / P) / q.h;
  function draw(){
    const A = q.A + dA, M = q.M + dM, y = Y(P, A, M), i = I(y, P, M);
    const p1 = _bx.plot(360, 270, cfg.yMax, cfg.iMax, {xMin: cfg.yMin});
    let g1 = p1.axes((cfg.yMax - cfg.yMin) / 4, cfg.iMax / 4, "الناتج y", "i %");
    g1 += p1.path(x => (A - x / q.ke) / q.b, cfg.yMin, cfg.yMax, "bx-ad", 60);
    if(Math.abs(P - 1) > 1e-9 || dM) g1 += p1.path(x => (q.k * x - q.M) / q.h, cfg.yMin, cfg.yMax, "bx-lm old", 60);
    g1 += p1.path(x => (q.k * x - M / P) / q.h, cfg.yMin, cfg.yMax, "bx-lm", 60);
    g1 += `<circle class="bx-pt" cx="${p1.X(y)}" cy="${p1.Y(i)}" r="5.5"/>`;
    const p2 = _bx.plot(360, 270, cfg.yMax, cfg.pMax, {xMin: cfg.yMin, yMin: cfg.pMin});
    let g2 = p2.axes((cfg.yMax - cfg.yMin) / 4, (cfg.pMax - cfg.pMin) / 4, "الناتج y", "P");
    if(dA || dM) g2 += `<path class="bx-ad old" d="${(() => { let s = ""; for(let k = 0; k <= 60; k++){ const pp = cfg.pMin + (cfg.pMax - cfg.pMin) * k / 60, yy = Y(pp, q.A, q.M); if(yy >= cfg.yMin && yy <= cfg.yMax) s += (s ? "L" : "M") + p2.X(yy).toFixed(1) + "," + p2.Y(pp).toFixed(1); } return s; })()}"/>`;
    let s = ""; for(let k = 0; k <= 60; k++){ const pp = cfg.pMin + (cfg.pMax - cfg.pMin) * k / 60, yy = Y(pp, A, M); if(yy >= cfg.yMin && yy <= cfg.yMax) s += (s ? "L" : "M") + p2.X(yy).toFixed(1) + "," + p2.Y(pp).toFixed(1); }
    g2 += `<path class="bx-ad" d="${s}"/><text class="bx-note" x="${p2.X(Math.min(cfg.yMax - 30, Y(cfg.pMin + 0.05, A, M)))}" y="${p2.Y(cfg.pMin + 0.05) - 6}">AD</text>`;
    g2 += `<line class="bx-drop" x1="${p2.X(y)}" y1="${p2.Y(cfg.pMin)}" x2="${p2.X(y)}" y2="${p2.Y(P)}"/><circle class="bx-pt" cx="${p2.X(y)}" cy="${p2.Y(P)}" r="5.5"/>`;
    root.innerHTML = `<div class="eqs bxl">
      <div class="eqs-head"><span class="gp-tag">📉 بناء الطلب الكلي</span><h4>${cfg.title}</h4></div>
      <div class="bx-grid"><div><svg class="bx-svg" viewBox="0 0 360 270" dir="ltr">${g1}</svg><div class="bx-leg"><span class="k ad"></span> IS <span class="k lmk"></span> LM <span class="k old"></span> قبل</div></div>
        <div><svg class="bx-svg" viewBox="0 0 360 270" dir="ltr">${g2}</svg><div class="bx-leg"><span class="k ad"></span> AD</div></div></div>
      <label class="bx-sl">المستوى العام للأسعار <b dir="ltr">P = ${_bx.f(P)}</b> ← العرض النقدي الحقيقي <b dir="ltr">M/P = ${_bx.f(M / P)}</b><input type="range" data-k="P" min="${cfg.pMin + 0.1}" max="${cfg.pMax}" step="0.05" value="${P}" dir="ltr"></label>
      <div class="bx-pre"><button type="button" class="tri-sc-b${dA ? " on" : ""}" data-a="G">🏛️ زيد الإنفاق المستقل ${cfg.dA}</button><button type="button" class="tri-sc-b${dM ? " on" : ""}" data-a="M">💵 زيد عرض النقود الاسمي ${cfg.dM}</button><button type="button" class="tri-sc-b" data-a="R">🔄</button></div>
      <div class="bx-out"><div><small>الناتج التوازني y</small><b dir="ltr">${_bx.f(y)}</b></div><div><small>الفائدة i</small><b dir="ltr">${_bx.f(i)}%</b></div><div><small>γ ، μ</small><b dir="ltr">${_bx.f(ga)} ، ${_bx.f(mu)}</b></div></div>
      <p class="eqs-hint">${P > 1 ? "الأسعار ارتفعت ← M/P نقص ← LM يسار ← الفائدة ↑ والناتج ↓: <b>حركة على AD لفوق</b>." : P < 1 ? "الأسعار انخفضت ← M/P زاد ← LM يمين ← الناتج ↑: <b>حركة على AD لتحت</b>." : "حرّك P وشوف كيف LM بيتحرك والنقطة بتمشي على AD."} ${dA ? ` الإنفاق المستقل زاد ← IS يمين ← <b>AD بينزاح يمين</b> بمقدار <span dir="ltr">γ·ΔĀ = ${_bx.f(ga * cfg.dA)}</span>.` : ""}${dM ? ` العرض الاسمي زاد ← LM يمين ← <b>AD بينزاح يمين</b> (عند P = 1 بمقدار <span dir="ltr">μ·ΔM = ${_bx.f(mu * cfg.dM)}</span>).` : ""}</p>
    </div>`;
    root.querySelector("input[data-k=P]").addEventListener("input", e => { P = +e.target.value; draw(); root.querySelector("input[data-k=P]").focus(); });
    root.querySelectorAll("[data-a]").forEach(b => b.addEventListener("click", () => { const a = b.dataset.a; if(a === "G") dA = dA ? 0 : cfg.dA; else if(a === "M") dM = dM ? 0 : cfg.dM; else { dA = 0; dM = 0; P = 1; } draw(); }));
  }
  draw();
}

/* ---------- 👷 سوق العمل والعرض الكلي: نيوكلاسيكي مقابل أجر غير مرن (الفصل 8) ----------
   طلب العمل W = P(a − dL) ، عرض العمل W = Pe(s + eL) حيث Pe = P (نيوكلاسيكي) أو مثبّت حتى نهاية العقد */
function renderASLab(containerId, cfg){
  const root = document.getElementById(containerId); if(!root) return;
  let model = "neo", step = 0;
  const a = cfg.a, d = cfg.d, s = cfg.s, e = cfg.e, P1 = cfg.P1;
  const eqL = (P, Pe) => (P * a - Pe * s) / (P * d + Pe * e), out = L => a * L - d * L * L / 2;
  function draw(){
    const P = step >= 1 ? P1 : 1, Pe = model === "neo" ? P : (step >= 2 ? P1 : 1);
    const L0 = eqL(1, 1), L = eqL(P, Pe), W0 = a - d * L0, W = P * (a - d * L);
    const pl = _bx.plot(360, 270, cfg.Lmax, cfg.Wmax, {yMin: cfg.Wmin});
    let g = pl.axes(cfg.Lmax / 4, (cfg.Wmax - cfg.Wmin) / 4, "العمل L", "الأجر الاسمي W");
    if(step >= 1){ g += pl.path(x => a - d * x, 0, cfg.Lmax, "bx-ad old") + pl.path(x => s + e * x, 0, cfg.Lmax, "bx-lm old"); }
    g += pl.path(x => P * (a - d * x), 0, cfg.Lmax, "bx-ad") + pl.path(x => Pe * (s + e * x), 0, cfg.Lmax, "bx-lm");
    g += `<circle class="bx-pt${step ? " old" : ""}" cx="${pl.X(L0)}" cy="${pl.Y(W0)}" r="4.5"/>` + (step ? `<circle class="bx-pt" cx="${pl.X(L)}" cy="${pl.Y(W)}" r="5.5"/>` : "");
    const p2 = _bx.plot(300, 270, cfg.yMax, 1.3, {xMin: cfg.yMin, yMin: 0.8});
    let g2 = p2.axes(null, 0.1, "الناتج y", "P");
    const y0 = out(L0), y1 = out(eqL(P1, 1));
    if(model === "neo") g2 += `<line class="bx-lm" x1="${p2.X(y0)}" y1="${p2.Y(0.8)}" x2="${p2.X(y0)}" y2="${p2.Y(1.3)}"/><text class="bx-note" x="${p2.X(y0) + 5}" y="${p2.Y(1.27)}">AS عمودي</text>`;
    else {
      const slope = (P1 - 1) / (y1 - y0);
      g2 += p2.path(x => 1 + slope * (x - y0), cfg.yMin, cfg.yMax, "bx-lm" + (step >= 2 ? " old" : ""), 40) + `<text class="bx-note" x="${p2.X(cfg.yMax) - 22}" y="${p2.Y(Math.min(1.28, 1 + slope * (cfg.yMax - y0))) + 16}">AS</text>`;
      if(step >= 2) g2 += p2.path(x => P1 + slope * (x - y0), cfg.yMin, cfg.yMax, "bx-lm", 40) + `<text class="bx-note" x="${p2.X(cfg.yMin) + 6}" y="${p2.Y(P1 + slope * (cfg.yMin - y0)) - 8}">AS′</text>`;
    }
    const yy = out(L);
    g2 += `<circle class="bx-pt${step ? " old" : ""}" cx="${p2.X(y0)}" cy="${p2.Y(1)}" r="4.5"/>` + (step ? `<circle class="bx-pt" cx="${p2.X(yy)}" cy="${p2.Y(P)}" r="5.5"/>` : "");
    const msgs = {
      neo: ["البداية: P = 1 والسوق متوازن.",
            `الأسعار ارتفعت ${_bx.f((P1 - 1) * 100)}% ← طلب العمل (الإيراد الحدي = P × MPL) بينزاح لفوق، و<b>عرض العمل كمان بينزاح بنفس النسبة</b> لأنو العمال بيعرفوا الأجر الحقيقي ← الأجر الاسمي ارتفع <b dir="ltr">${_bx.f((W / W0 - 1) * 100)}%</b> والأجر الحقيقي ثابت والتشغيل ضل <b dir="ltr">${_bx.f(L)}</b> ← الناتج ما تغيّر: <b>AS عمودي</b>.`],
      sticky: ["البداية: P = 1، والعمال موقّعين عقود بأجر اسمي محدد.",
               `الأسعار ارتفعت ${_bx.f((P1 - 1) * 100)}% ← طلب العمل بينزاح لفوق، بس <b>عرض العمل ما بيتحرك</b> (العقد) ← الأجر الاسمي ارتفع <b dir="ltr">${_bx.f((W / W0 - 1) * 100)}%</b> بس (أقل من الأسعار) ← الأجر الحقيقي نزل ← التشغيل زاد لـ <b dir="ltr">${_bx.f(L)}</b> ← الناتج زاد: <b>AS صاعد</b>.`,
               `العقود انتهت والعمال طالبوا بأجور بتلحق الأسعار ← عرض العمل بينزاح لفوق (يسار) ← التشغيل رجع <b dir="ltr">${_bx.f(L)}</b> ← <b>AS بينزاح يسار</b> لـ AS′ والناتج رجع لـ y₀ عند P الأعلى: على الأمد الطويل رجعنا نيوكلاسيكيين.`]};
    const M = msgs[model], last = step >= M.length - 1;
    root.innerHTML = `<div class="eqs bxl">
      <div class="eqs-head"><span class="gp-tag">👷 سوق العمل ← العرض الكلي</span><h4>${cfg.title}</h4></div>
      <div class="bx-pre"><button type="button" class="tri-sc-b${model === "neo" ? " on" : ""}" data-m="neo">🏛️ نيوكلاسيكي</button><button type="button" class="tri-sc-b${model === "sticky" ? " on" : ""}" data-m="sticky">📝 أجر غير مرن (عقود)</button></div>
      <div class="bx-grid"><div><svg class="bx-svg" viewBox="0 0 360 270" dir="ltr">${g}</svg><div class="bx-leg"><span class="k ad"></span> طلب العمل Ld <span class="k lmk"></span> عرض العمل Ls <span class="k old"></span> قبل</div></div>
        <div><svg class="bx-svg" viewBox="0 0 300 270" dir="ltr">${g2}</svg><div class="eqs-msg ${last && step ? "ok" : ""}">${M[step]}</div>
        <div class="bx-pre"><button type="button" class="btn btn-teal as-next" ${last ? "disabled" : ""}>▶️ ${step === 0 ? "الأسعار ارتفعت" : "انتهت العقود"}</button><button type="button" class="tri-sc-b as-reset">🔄</button></div></div></div></div>`;
    root.querySelectorAll("[data-m]").forEach(b => b.addEventListener("click", () => { model = b.dataset.m; step = 0; draw(); }));
    root.querySelector(".as-next").addEventListener("click", () => { step++; draw(); });
    root.querySelector(".as-reset").addEventListener("click", () => { step = 0; draw(); });
  }
  draw();
}

/* ---------- 🔗 لعبة الوصل (نسخة أوضح للموبايل) ----------
   بتحلّ محل renderMatchGame تبع app.js بهالمقرر بس: شرح قبل اللعبة، عمودين جنب بعض حتى عالموبايل،
   رقم ولون مشترك لكل زوج صح، وشريط تقدّم. الاستدعاء نفسو: renderMatchGame(id, pairs, {right, left, intro}) */
function renderMatchGame(containerId, pairs, opts){
  const container = document.getElementById(containerId); if(!container) return;
  const o = Object.assign({right: "المصطلح", left: "المعنى"}, opts || {});
  const COLORS = ["#0E7C66", "#2563EB", "#9333EA", "#C2410C", "#0891B2", "#BE185D", "#4D7C0F", "#B45309", "#475569", "#7C3AED"];
  function build(){
    const A = shuffle(pairs.map((p, i) => ({t: p.left, id: i}))), B = shuffle(pairs.map((p, i) => ({t: p.right, id: i})));
    let selA = null, selB = null, done = 0;
    container.innerHTML = `<div class="mg">
      <div class="mg-howto"><span class="mg-ico">🔗</span><div><b>تعال نطابق سوا!</b> ${o.intro || ""}<br>① اكبس على بطاقة من <b>العمود اليمين</b> (${o.right})، ② وبعدين اكبس على اللي بيطابقها من <b>العمود اليسار</b> (${o.left}). إذا صح، البطاقتين بيتلوّنوا بنفس اللون وبياخدوا نفس الرقم؛ وإذا غلط بيهتزّوا وبتجرّب مرة تانية.</div></div>
      <div class="mg-bar"><span style="width:0%"></span></div>
      <div class="mg-grid">
        <div class="mg-col"><div class="mg-h">① ${o.right}</div><div class="mg-a"></div></div>
        <div class="mg-col"><div class="mg-h">② ${o.left}</div><div class="mg-b"></div></div>
      </div>
      <div class="mg-status">طابقت 0 من ${pairs.length}</div></div>`;
    const colA = container.querySelector(".mg-a"), colB = container.querySelector(".mg-b"), bar = container.querySelector(".mg-bar span"), st = container.querySelector(".mg-status");
    const mk = (item, col, side) => {
      const el = document.createElement("button"); el.type = "button"; el.className = "mg-card"; el.textContent = item.t;
      el.addEventListener("click", () => {
        if(el.classList.contains("ok")) return;
        col.querySelectorAll(".mg-card.sel").forEach(c => c.classList.remove("sel"));
        el.classList.add("sel");
        if(side === "a") selA = {id: item.id, el}; else selB = {id: item.id, el};
        if(selA && !selB) st.textContent = "👈 هلأ اختار اللي بيطابقها من العمود اليسار";
        if(selB && !selA) st.textContent = "👉 هلأ اختار البطاقة المقابلة من العمود اليمين";
        check();
      });
      col.appendChild(el);
    };
    A.forEach(it => mk(it, colA, "a")); B.forEach(it => mk(it, colB, "b"));
    function check(){
      if(!selA || !selB) return;
      const a = selA, b = selB; selA = selB = null;
      if(a.id === b.id){
        done++; const c = COLORS[(done - 1) % COLORS.length];
        [a.el, b.el].forEach(e => { e.classList.remove("sel"); e.classList.add("ok"); e.style.setProperty("--mg", c); e.dataset.n = done; });
        bar.style.width = (done / pairs.length * 100) + "%";
        st.textContent = `✅ صح! طابقت ${done} من ${pairs.length}`;
        if(done === pairs.length){
          st.innerHTML = `🎉 خلصت كل التطابقات صح! (${pairs.length}/${pairs.length})<br><button type="button" class="btn btn-teal mg-again" style="margin-top:10px;">🔄 العب من جديد</button>`;
          st.querySelector(".mg-again").addEventListener("click", build);
          if(typeof launchConfetti === "function") launchConfetti();
        }
      } else {
        [a.el, b.el].forEach(e => e.classList.add("bad"));
        st.textContent = "❌ مو متطابقين، جرّب مرة تانية";
        setTimeout(() => [a.el, b.el].forEach(e => e.classList.remove("sel", "bad")), 450);
      }
    }
  }
  build();
}
