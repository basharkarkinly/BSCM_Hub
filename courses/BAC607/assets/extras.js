/* ============================================================
   BAC607 — مكوّنات تفاعلية إضافية (فرز، حالة عملية، ترتيب، مختبر التكاليف، خريطة التعادل). تعتمد على app.js (shuffle, launchConfetti)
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
function renderBreakEven(containerId, cfg){
  const root = document.getElementById(containerId);
  const f = n => (Math.round(n*100)/100).toLocaleString("en-US");
  const fld = (k, lbl, v) => `<label>${lbl}<input type="number" data-k="${k}" value="${v}" min="0"></label>`;
  root.innerHTML = `
    <div class="eqs">
      <div class="eqs-head"><span class="gp-tag">📈 جرّب</span><h4>${cfg.title}</h4></div>
      <p class="eqs-hint">غيّر الأرقام وشوف كيف بتتحرك نقطة التعادل على الرسم، وكيف بيتغير هامش الأمان.</p>
      <div class="cc-grid">${fld("price","سعر بيع الوحدة",cfg.price)}${fld("vc","التكلفة المتغيرة للوحدة",cfg.vc)}${fld("fixed","التكاليف الثابتة",cfg.fixed)}${fld("qty","كمية المبيعات المخططة",cfg.qty)}</div>
      <svg class="be-svg" viewBox="0 0 520 300" role="img" aria-label="خريطة التعادل"></svg>
      <div class="be-legend"><span><i style="background:#1FB6A8"></i>الإيرادات الكلية</span><span><i style="background:#E4572E"></i>التكاليف الكلية</span><span><i style="background:#FF9F1C"></i>التكاليف الثابتة</span></div>
      <div class="cc-out" data-k="out"></div>
    </div>`;
  const svg = root.querySelector("svg"), out = root.querySelector('[data-k="out"]');
  const get = k => +root.querySelector(`[data-k="${k}"]`).value || 0;
  function draw(){
    const p = get("price"), v = get("vc"), F = get("fixed"), q = get("qty");
    const cm = p - v;
    if(cm <= 0){ svg.innerHTML = ""; out.innerHTML = `<div class="cc-row hi"><span>⚠️ هامش المساهمة سالب أو صفر</span><b>ما في نقطة تعادل</b></div>`; return; }
    const be = F / cm, maxQ = Math.max(q, be) * 1.4 || 1, maxY = p * maxQ;
    const X = x => 50 + x / maxQ * 450, Y = y => 270 - y / maxY * 250;
    const line = (x1,y1,x2,y2,c,w) => `<line x1="${X(x1)}" y1="${Y(y1)}" x2="${X(x2)}" y2="${Y(y2)}" stroke="${c}" stroke-width="${w||3}" stroke-linecap="round"/>`;
    svg.innerHTML =
      `<line x1="50" y1="270" x2="505" y2="270" stroke="#94A3B8"/><line x1="50" y1="15" x2="50" y2="270" stroke="#94A3B8"/>` +
      `<polygon points="${X(be)},${Y(p*be)} ${X(maxQ)},${Y(p*maxQ)} ${X(maxQ)},${Y(F+v*maxQ)}" fill="#1FB6A8" opacity=".12"/>` +
      `<polygon points="${X(0)},${Y(0)} ${X(be)},${Y(p*be)} ${X(0)},${Y(F)}" fill="#E4572E" opacity=".10"/>` +
      line(0,F,maxQ,F,"#FF9F1C") + line(0,F,maxQ,F+v*maxQ,"#E4572E") + line(0,0,maxQ,p*maxQ,"#1FB6A8") +
      `<line x1="${X(be)}" y1="${Y(p*be)}" x2="${X(be)}" y2="270" stroke="#334155" stroke-dasharray="4 4"/>` +
      `<circle cx="${X(be)}" cy="${Y(p*be)}" r="7" fill="#fff" stroke="#334155" stroke-width="3"/>` +
      (q ? `<line x1="${X(q)}" y1="270" x2="${X(q)}" y2="${Y(p*q)}" stroke="#7C3AED" stroke-dasharray="2 4" stroke-width="2"/>` : "") +
      `<text x="${X(be)}" y="290" text-anchor="middle" font-size="12" fill="#334155">نقطة التعادل</text>` +
      `<text x="${X(maxQ)-6}" y="${Y(p*maxQ)+40}" text-anchor="end" font-size="12" fill="#0E7C86">منطقة الربح</text>` +
      `<text x="60" y="${Y(F)-8}" font-size="12" fill="#B45309">منطقة الخسارة</text>`;
    const ms = q - be;
    out.innerHTML = [
      ["هامش المساهمة للوحدة", f(cm)], ["نسبة هامش المساهمة", f(cm/p*100) + "%"],
      ["نقطة التعادل بالكمية", f(be)], ["نقطة التعادل بالقيمة", f(be*p)],
      ["هامش الأمان بالكمية", f(ms)], ["معدل هامش الأمان", q ? f(ms/q*100) + "%" : "—"],
      ["صافي الربح عند الكمية المخططة", f(cm*q - F)]
    ].map((r,i) => `<div class="cc-row${i===2||i===6?" hi":""}"><span>${r[0]}</span><b>${r[1]}</b></div>`).join("");
  }
  root.querySelectorAll("input").forEach(i => i.addEventListener("input", draw)); draw();
}

/* ============================================================
   BAC607 — أدوات جديدة: مين بيدفع الدين؟ · الميزانية يلي بتتحرّك · كمّل الخطوة
   ============================================================ */

/* ⚖️ مين بيدفع الدين؟ — حسب الشكل القانوني (حالة المقرر 6-1) */
function renderLiabilityCase(containerId, cfg){
  const root = document.getElementById(containerId);
  const inv = cfg.invested, debt = cfg.debt;
  let cur = cfg.forms[0];
  root.innerHTML = `
    <div class="x-meter">
      <div class="x-meter-story">${cfg.story}</div>
      <div class="x-seg" id="${containerId}-seg">${cfg.forms.map((t,i) => `<button data-i="${i}" class="${i===0?"on":""}">${t.label}</button>`).join("")}</div>
      <div class="lc-grid">
        <div class="lc-box lost"><span>💸 بيخسر حصتو بالمحمصة</span><b><span class="ltr" id="${containerId}-inv"></span> ل.س</b></div>
        <div class="lc-box pay"><span>🏠 بيدفع من أموالو الخاصة</span><b><span class="ltr" id="${containerId}-pay"></span> ل.س</b></div>
      </div>
      <div class="x-verdict" id="${containerId}-verdict"></div>
    </div>`;
  const seg = document.getElementById(`${containerId}-seg`);
  function update(){
    const pay = Math.round(debt * cur.share);
    document.getElementById(`${containerId}-inv`).textContent = xFmt(inv);
    document.getElementById(`${containerId}-pay`).textContent = xFmt(pay);
    const v = document.getElementById(`${containerId}-verdict`);
    v.className = "x-verdict " + (pay > 0 ? "danger" : "safe");
    v.innerHTML = cur.note;
  }
  seg.querySelectorAll("button").forEach(b => b.addEventListener("click", () => {
    cur = cfg.forms[Number(b.dataset.i)];
    seg.querySelectorAll("button").forEach(x => x.classList.toggle("on", x === b));
    update();
  }));
  update();
}

/* 🧾 الميزانية يلي بتتحرّك — صافي رأس المال العامل بأنواعه + الحاجة + الخزينة */
function renderBalanceLab(containerId, cfg){
  const root = document.getElementById(containerId);
  const st = Object.assign({}, cfg.start);   // fa, inv, rec, cash, ltd, sup, stl  (equity = plug)
  const A = [["fa","صافي الأصول الثابتة"],["inv","مخزون"],["rec","مدينون"],["cash","نقدية (أصل مالي)"]];
  const L = [["ltd","ديون طويلة الأجل"],["sup","موردين"],["stl","قرض قصير الأجل (خصم مالي)"]];
  const step = cfg.step || 1000, max = cfg.max || 100000;
  const row = ([k,lab]) => `<div class="bl-row"><label>${lab}</label><input type="range" min="0" max="${max}" step="${step}" value="${st[k]}" data-k="${k}"><b class="ltr" data-v="${k}"></b></div>`;
  root.innerHTML = `
  <div class="bl">
    <div class="bl-hint">${cfg.hint || "حرّك أي بند، والأموال الخاصة بتتعدّل لحالها لتضل الميزانية متوازنة. راقب الخطوط والأرقام تحت."}</div>
    <div class="bl-cols">
      <div class="bl-side"><h5>الأصول</h5>${A.map(row).join("")}</div>
      <div class="bl-side"><h5>الخصوم وحقوق الملكية</h5>${L.map(row).join("")}<div class="bl-row eq"><label>الأموال الخاصة (رصيد متمّم)</label><b class="ltr" id="${containerId}-eq"></b></div></div>
    </div>
    <div class="bl-pic" id="${containerId}-pic"></div>
    <div class="bl-res" id="${containerId}-res"></div>
    <div class="x-verdict" id="${containerId}-verdict"></div>
  </div>`;
  const fmt = n => (n < 0 ? "−" : "") + xFmt(Math.abs(n));
  function update(){
    const ca = st.inv + st.rec + st.cash, ta = st.fa + ca;
    const cl = st.sup + st.stl;
    const eq = ta - st.ltd - cl;
    const perm = eq + st.ltd;
    const nwcTop = perm - st.fa, nwcBot = ca - cl;
    const pTop = eq - st.fa, pBot = ca - (st.ltd + cl);
    const ext = nwcTop - pTop;
    const need = (ca - st.cash) - (cl - st.stl);
    const tr = nwcTop - need;
    root.querySelectorAll("[data-v]").forEach(b => b.textContent = xFmt(st[b.dataset.v]));
    document.getElementById(`${containerId}-eq`).textContent = fmt(eq);
    // الصورة: عمودين بارتفاعات نسبية
    const H = 220, k = H / Math.max(ta, 1);
    const blk = (h, cls, txt) => `<div class="bp ${cls}" style="height:${Math.max(h*k,0)}px">${h*k > 26 ? txt : ""}</div>`;
    const lineY = st.fa * k;
    document.getElementById(`${containerId}-pic`).innerHTML = eq < 0 ? `<div class="bl-warn">الأموال الخاصة صارت سالبة، خفّف الديون شوي.</div>` : `
      <div class="bp-wrap" style="height:${H}px">
        <div class="bp-col">${blk(st.fa,"fa","أصول ثابتة")}${blk(ca,"ca","أصول متداولة")}</div>
        <div class="bp-col">${blk(eq,"eq","أموال خاصة")}${blk(st.ltd,"ltd","ديون طويلة")}${blk(cl,"cl","خصوم متداولة")}</div>
        <div class="bp-line" style="top:${lineY}px"><span>حد الأصول الثابتة</span></div>
      </div>
      <div class="bp-cap">${nwcTop > 0 ? `الأموال الدائمة نازلة <b>تحت</b> الخط بـ <b class="ltr">${fmt(nwcTop)}</b> ← هالشقفة عم تموّل أصول متداولة` : nwcTop < 0 ? `الأموال الدائمة ما وصلت للخط، ناقصها <b class="ltr">${fmt(-nwcTop)}</b> ← الخصوم المتداولة عم تموّل جزء من الأصول الثابتة` : `الأموال الدائمة واقفة عالخط بالضبط`}</div>`;
    const card = (t, v, f) => `<div class="bl-card ${v<0?"neg":v>0?"pos":""}"><span>${t}</span><b class="ltr">${fmt(v)}</b><i>${f}</i></div>`;
    document.getElementById(`${containerId}-res`).innerHTML =
      card("صافي ر.م.ع (أعلى)", nwcTop, "الأموال الدائمة − الأصول الثابتة") +
      card("صافي ر.م.ع (أسفل)", nwcBot, "الأصول المتداولة − الخصوم المتداولة") +
      card("الخاص (أعلى)", pTop, "الأموال الخاصة − الأصول الثابتة") +
      card("الخاص (أسفل)", pBot, "الأصول المتداولة − الخصوم جميعها") +
      card("الخارجي", ext, "الصافي − الخاص (= الديون الطويلة)") +
      card("الحاجة إلى ر.م.ع", need, "(متداولة بلا نقدية) − (متداولة بلا قرض)") +
      card("الخزينة", tr, "الصافي − الحاجة = النقدية − القرض");
    const v = document.getElementById(`${containerId}-verdict`);
    if(tr > 0){ v.className = "x-verdict safe"; v.innerHTML = `✅ الصافي أكبر من الحاجة ← <b>التوازن المالي محقق مع فائض</b> (خزينة موجبة ${fmt(tr)}).`; }
    else if(tr === 0){ v.className = "x-verdict safe"; v.innerHTML = `✅ الصافي = الحاجة ← <b>التوازن محقق بحدّه الأدنى</b> بلا فائض.`; }
    else { v.className = "x-verdict danger"; v.innerHTML = `⚠️ الحاجة أكبر من الصافي ← <b>التوازن المالي غير محقق</b> (خزينة سالبة ${fmt(tr)})، وهاد بيهدد المحمصة إذا ما عالجتو.`; }
  }
  root.querySelectorAll("input[type=range]").forEach(inp => inp.addEventListener("input", () => { st[inp.dataset.k] = Number(inp.value); update(); }));
  update();
}

/* ✍️ كمّل الخطوة — مسألة دورة بأرقام جديدة، كل خطوة بتنفتح بس تكون اللي قبلها صح */
function renderStepFill(containerId, cfg){
  const root = document.getElementById(containerId);
  const tol = cfg.tol == null ? 0.01 : cfg.tol;
  let done = 0, tries = {};
  const norm = s => Number(String(s).replace(/[−–]/g,"-").replace(/[٠-٩]/g, d => "٠١٢٣٤٥٦٧٨٩".indexOf(d)).replace(/[,،\s%]/g,""));
  root.innerHTML = `
  <div class="sf">
    <div class="sf-head"><span class="sf-tag">✍️ كمّل الخطوة</span><b>${cfg.title}</b></div>
    <div class="sf-q">${cfg.scenario}</div>
    <div class="sf-steps" id="${containerId}-steps"></div>
    <div class="sf-end" id="${containerId}-end"></div>
  </div>`;
  const wrap = document.getElementById(`${containerId}-steps`);
  function draw(){
    wrap.innerHTML = cfg.steps.map((s, i) => {
      if(i > done) return `<div class="sf-step lock"><span class="sol-n">${"①②③④⑤⑥⑦⑧⑨⑩"[i]}</span>${s.label} 🔒</div>`;
      const solved = i < done;
      return `<div class="sf-step ${solved ? "ok" : ""}">
        <div class="sf-label"><span class="sol-n">${"①②③④⑤⑥⑦⑧⑨⑩"[i]}</span>${s.label}</div>
        ${s.form ? `<div class="qx-f">📐 ${s.form}</div>` : ""}
        ${solved ? `<div class="m calc">${s.calc}</div>${s.after ? `<div class="sf-after">${s.after}</div>` : ""}` :
          `<div class="sf-in"><input type="text" inputmode="decimal" id="${containerId}-in" placeholder="اكتب الرقم" autocomplete="off"><button class="btn btn-primary" id="${containerId}-chk">تحقّق</button><button class="btn btn-ghost" id="${containerId}-hint">💡 تلميح</button><button class="btn btn-ghost" id="${containerId}-show">ورجيني الحل</button></div><div class="sf-msg" id="${containerId}-msg"></div>`}
      </div>`;
    }).join("");
    if(done >= cfg.steps.length){
      document.getElementById(`${containerId}-end`).innerHTML = `<div class="sol-ans"><span class="sol-lbl">✅ خلصت المسألة!</span><div class="sol-ans-txt">${cfg.finish || ""}</div></div>`;
      if(typeof launchConfetti === "function") launchConfetti();
      return;
    }
    const s = cfg.steps[done];
    const inp = document.getElementById(`${containerId}-in`), msg = document.getElementById(`${containerId}-msg`);
    const ok = () => { done++; draw(); };
    document.getElementById(`${containerId}-chk`).onclick = () => {
      const v = norm(inp.value);
      if(inp.value.trim() === "" || isNaN(v)){ msg.innerHTML = "اكتب رقم أول 🙂"; return; }
      const t = s.tol == null ? tol : s.tol;
      if(Math.abs(v - s.answer) <= Math.max(t, Math.abs(s.answer) * 1e-6)){ ok(); }
      else { tries[done] = (tries[done] || 0) + 1; msg.innerHTML = `✕ مو هيك. ${tries[done] >= 2 && s.trap ? s.trap : "راجع القانون وجرّب مرة تانية."}`; msg.className = "sf-msg no"; }
    };
    inp.addEventListener("keydown", e => { if(e.key === "Enter") document.getElementById(`${containerId}-chk`).click(); });
    document.getElementById(`${containerId}-hint`).onclick = () => { msg.className = "sf-msg"; msg.innerHTML = "💡 " + (s.hint || s.form || ""); };
    document.getElementById(`${containerId}-show`).onclick = ok;
  }
  draw();
}

/* ===== مسطرة الدورة النقدية: تخزين + تحصيل − سداد ===== */
function renderCashCycle(containerId, cfg){
  const root = document.getElementById(containerId);
  const Y = cfg.year || 360, MAX = cfg.max || 180;
  const sl = (k, lbl, v) => `<div class="cy-row"><label>${lbl}: <b data-o="${k}">${v}</b> يوم</label><input type="range" min="0" max="${MAX}" step="5" value="${v}" data-k="${k}"></div>`;
  root.innerHTML = `
  <div class="cy">
    <div class="cy-head"><span class="sf-tag">🔄 مسطرة الدورة النقدية</span><b>${cfg.title || ""}</b></div>
    <p class="cy-hint">${cfg.hint || "حرّك الأيام وشوف كيف بتتغيّر الدورة النقدية ومعدل دورانها."}</p>
    ${sl("inv","متوسط فترة التخزين",cfg.inv)}${sl("col","متوسط فترة التحصيل",cfg.col)}${sl("pay","متوسط فترة السداد للمورّدين",cfg.pay)}
    <div class="cy-bars" dir="ltr">
      <div class="cy-line"><span class="cy-seg inv"></span><span class="cy-seg col"></span></div>
      <div class="cy-line"><span class="cy-seg pay"></span><span class="cy-seg cc"></span></div>
    </div>
    <div class="cy-leg"><span><i class="inv"></i>تخزين</span><span><i class="col"></i>تحصيل</span><span><i class="pay"></i>سداد (المورّد عم يموّلك)</span><span><i class="cc"></i>الدورة النقدية (مصاريك العالقة)</span></div>
    <div class="cc-out" data-k="out"></div>
    <div class="cy-verdict" data-k="v"></div>
  </div>`;
  const g = k => +root.querySelector(`[data-k="${k}"]`).value;
  const base = {inv: cfg.inv, col: cfg.col, pay: cfg.pay};
  function draw(){
    const inv = g("inv"), col = g("col"), pay = g("pay");
    ["inv","col","pay"].forEach(k => root.querySelector(`[data-o="${k}"]`).textContent = g(k));
    const oc = inv + col, cc = oc - pay, scale = Math.max(oc, pay, 1);
    const w = x => (Math.max(0, x) / scale * 100) + "%";
    root.querySelector(".cy-seg.inv").style.width = w(inv);
    root.querySelector(".cy-seg.col").style.width = w(col);
    root.querySelector(".cy-seg.pay").style.width = w(Math.min(pay, oc));
    root.querySelector(".cy-seg.cc").style.width = w(cc);
    const t = cc > 0 ? (Math.round(Y / cc * 100) / 100) : null;
    const bc = base.inv + base.col - base.pay, bt = Y / bc;
    root.querySelector('[data-k="out"]').innerHTML = [
      ["الدورة التشغيلية = تخزين + تحصيل (يوم)", `${inv} + ${col} = ${oc}`],
      ["الدورة النقدية = التشغيلية − السداد (يوم)", `${oc} − ${pay} = ${cc}`],
      ["معدل دوران النقدية = " + Y + " ÷ الدورة النقدية (مرة)", t === null ? "—" : `${Y} ÷ ${cc} = ${t}`]
    ].map((r,i) => `<div class="cc-row${i===2?" hi":""}"><span>${r[0]}</span><b class="ltr">${r[1]}</b></div>`).join("");
    const v = root.querySelector('[data-k="v"]');
    if (cc <= 0) v.innerHTML = "😮 المورّدين عم يموّلوا كل دورتك! (حالة نادرة، وانتبه لسمعتك معهم.)";
    else if (cc < bc) v.innerHTML = `✅ الدورة قصرت من ${bc} لـ ${cc} يوم، والنقدية صارت تدور ${t} مرة بدل ${Math.round(bt*100)/100}.`;
    else if (cc > bc) v.innerHTML = `⚠️ الدورة طالت لـ ${cc} يوم: المصاري عالقة أكتر والدوران نزل لـ ${t}.`;
    else v.innerHTML = "هي نقطة البداية. جرّب الاستراتيجيات التلاتة: طوّل السداد، أو قصّر التخزين، أو قصّر التحصيل.";
  }
  root.querySelectorAll("input").forEach(i => i.addEventListener("input", draw));
  draw();
}

/* ===== مختبر EOQ: حرّك حجم الطلبية وشوف التكاليف ===== */
function renderEOQ(containerId, cfg){
  const root = document.getElementById(containerId);
  const D = cfg.D, O = cfg.O, H = cfg.H;
  const eoq = Math.sqrt(2 * D * O / H);
  const qmin = cfg.qmin || Math.max(10, Math.round(eoq / 5)), qmax = cfg.qmax || Math.round(eoq * 3), step = cfg.step || 5;
  const fmt = x => (Math.round(x * 100) / 100).toLocaleString("en-US");
  root.innerHTML = `
  <div class="cy eoq">
    <div class="cy-head"><span class="sf-tag">📉 مختبر EOQ</span><b>${cfg.title || ""}</b></div>
    <p class="cy-hint">${cfg.hint || "حرّك حجم الطلبية: كل ما كبّرتها بتزيد تكلفة الاحتفاظ وبتقل تكلفة الأوامر. دوّر عأدنى نقطة بالمنحنى الأسود."}</p>
    <div class="cy-row"><label>حجم الطلبية Q: <b data-o="q"></b> وحدة</label><input type="range" min="${qmin}" max="${qmax}" step="${step}" value="${cfg.q0 || qmin * 2}" data-k="q" dir="ltr"></div>
    <svg class="eoq-svg" viewBox="0 0 320 170" dir="ltr" preserveAspectRatio="none"></svg>
    <div class="cy-leg"><span><i style="background:#F59E0B"></i>تكلفة الاحتفاظ TH</span><span><i style="background:#3B82F6"></i>تكلفة الأوامر TO</span><span><i style="background:#0F172A"></i>التكلفة الكلية TI</span></div>
    <div class="cc-out" data-k="out"></div>
    <div class="cy-verdict" data-k="v"></div>
  </div>`;
  const svg = root.querySelector("svg");
  const TH = q => q / 2 * H, TO = q => D / q * O, TI = q => TH(q) + TO(q);
  const ymax = Math.max(TI(qmin), TI(qmax)) * 1.05;
  const X = q => 10 + (q - qmin) / (qmax - qmin) * 300, Yp = v => 160 - Math.min(v, ymax) / ymax * 150;
  const path = fn => { let d = ""; for (let i = 0; i <= 80; i++){ const q = qmin + (qmax - qmin) * i / 80; d += (i ? "L" : "M") + X(q).toFixed(1) + " " + Yp(fn(q)).toFixed(1); } return d; };
  svg.innerHTML = `<line x1="10" y1="160" x2="310" y2="160" stroke="#CBD5E1"/>
    <path d="${path(TH)}" fill="none" stroke="#F59E0B" stroke-width="2"/>
    <path d="${path(TO)}" fill="none" stroke="#3B82F6" stroke-width="2"/>
    <path d="${path(TI)}" fill="none" stroke="#0F172A" stroke-width="2.5"/>
    <line x1="${X(eoq)}" y1="10" x2="${X(eoq)}" y2="160" stroke="#16A34A" stroke-dasharray="4 3"/>
    <line data-k="cur" y1="10" y2="160" stroke="#E4572E" stroke-width="2"/>
    <circle data-k="dot" r="4.5" fill="#E4572E"/>`;
  const inp = root.querySelector('[data-k="q"]');
  function draw(){
    const q = +inp.value;
    root.querySelector('[data-o="q"]').textContent = q.toLocaleString("en-US");
    const c = svg.querySelector('[data-k="cur"]'); c.setAttribute("x1", X(q)); c.setAttribute("x2", X(q));
    const d = svg.querySelector('[data-k="dot"]'); d.setAttribute("cx", X(q)); d.setAttribute("cy", Yp(TI(q)));
    root.querySelector('[data-k="out"]').innerHTML = [
      ["تكلفة الاحتفاظ TH", `(${fmt(q)} ÷ 2) × ${fmt(H)} = ${fmt(TH(q))}`],
      ["تكلفة الأوامر TO", `(${fmt(D)} ÷ ${fmt(q)}) × ${fmt(O)} = ${fmt(TO(q))}`],
      ["التكلفة الكلية TI", `${fmt(TH(q))} + ${fmt(TO(q))} = ${fmt(TI(q))}`]
    ].map((r,i) => `<div class="cc-row${i===2?" hi":""}"><span>${r[0]}</span><b class="ltr">${r[1]}</b></div>`).join("");
    const v = root.querySelector('[data-k="v"]'), gap = Math.abs(q - eoq);
    if (gap <= step) v.innerHTML = `🎯 وصلت! عند Q ≈ ${fmt(eoq)} التكلفتين تقريباً متساويتين والكلية بأدنى قيمة (${fmt(TI(eoq))}).`;
    else if (q < eoq) v.innerHTML = "⬅️ طلبيات صغيرة كتير: عم تدفع تكلفة أوامر عالية. كبّر الطلبية.";
    else v.innerHTML = "➡️ طلبيات كبيرة كتير: المخزن مليان وتكلفة الاحتفاظ عالية. صغّر الطلبية.";
  }
  inp.addEventListener("input", draw); draw();
}

/* ===== ⏳ خط الزمن: قيمة حالية / مستقبلية لتدفقات ===== */
function renderTimeline(containerId, cfg){
  const root = document.getElementById(containerId);
  const flows = cfg.flows, n = flows.length;
  const fmt = x => (Math.round(x * 100) / 100).toLocaleString("en-US", {minimumFractionDigits: 2, maximumFractionDigits: 2});
  root.innerHTML = `
  <div class="cy tl">
    <div class="cy-head"><span class="sf-tag">⏳ خط الزمن</span><b>${cfg.title || ""}</b></div>
    <p class="cy-hint">${cfg.hint || "اختار شو بدك تحسب، وحرّك معدل العائد وشوف كل مبلغ كيف بيتغيّر لما «نسافر» فيه بالزمن."}</p>
    <div class="tl-modes"><button type="button" data-m="pv">⬅️ رجّعها لليوم (قيمة حالية)</button><button type="button" data-m="fv">➡️ ودّيها لآخر المدة (قيمة مستقبلية)</button></div>
    <div class="cy-row"><label>معدل العائد r: <b data-o="r"></b>%</label><input type="range" min="0" max="30" step="1" value="${Math.round(cfg.r * 100)}" data-k="r" dir="ltr"></div>
    <div class="tl-line" dir="ltr"></div>
    <div class="cc-out" data-k="out"></div>
    <div class="cy-verdict" data-k="v"></div>
  </div>`;
  let mode = cfg.mode || "pv";
  const inp = root.querySelector('[data-k="r"]');
  root.querySelectorAll(".tl-modes button").forEach(b => b.addEventListener("click", () => { mode = b.dataset.m; draw(); }));
  function draw(){
    const r = +inp.value / 100;
    root.querySelector('[data-o="r"]').textContent = +inp.value;
    root.querySelectorAll(".tl-modes button").forEach(b => b.classList.toggle("on", b.dataset.m === mode));
    let cells = `<div class="tl-pt${mode === "pv" ? " tgt" : ""}"><span class="tl-y">0</span><span class="tl-a">${mode === "pv" ? "اليوم 🎯" : "—"}</span></div>`;
    const rows = []; let tot = 0;
    flows.forEach((a, i) => {
      const t = i + 1, k = mode === "pv" ? -t : (n - t), fac = Math.pow(1 + r, k), v = a * fac; tot += v;
      cells += `<div class="tl-pt${mode === "fv" && t === n ? " tgt" : ""}"><span class="tl-y">${t}</span><span class="tl-a">${a.toLocaleString("en-US")}</span></div>`;
      const pw = mode === "pv" ? `÷ (1 + ${r})^${t}` : (k ? `× (1 + ${r})^${k}` : "× 1");
      rows.push([`السنة ${t}`, `${a.toLocaleString("en-US")} ${pw} = ${fmt(v)}`]);
    });
    root.querySelector(".tl-line").innerHTML = cells;
    rows.push([mode === "pv" ? "مجموع القيم الحالية" : "مجموع القيم المستقبلية", fmt(tot)]);
    root.querySelector('[data-k="out"]').innerHTML = rows.map((x,i) => `<div class="cc-row${i===rows.length-1?" hi":""}"><span>${x[0]}</span><b class="ltr">${x[1]}</b></div>`).join("");
    const sum = flows.reduce((s,a) => s + a, 0);
    root.querySelector('[data-k="v"]').innerHTML = mode === "pv"
      ? `المبالغ مجموعها ${sum.toLocaleString("en-US")}، بس قيمتها اليوم ${fmt(tot)}. كل ما كبّرت r أو بعد المبلغ بالزمن، قيمتو الحالية بتصغر.`
      : `إذا استثمرنا كل مبلغ لآخر السنة ${n}، بيصير المجموع ${fmt(tot)}. أول مبلغ بيستثمر أطول فترة فبيكبر أكتر.`;
  }
  inp.addEventListener("input", draw); draw();
}

/* BAC607 glossary + cheat */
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
   ألعاب BAC607 (بتشتغل بكل الفصول، والداتا بـ chN-games.js)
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
function renderCheatSheet(id, sheets){
  const root=document.getElementById(id); if(!root) return;
  root.innerHTML=sheets.map(sh=>`<div class="block"><h2><span class="idx">${sh.ch}</span> ${sh.title}</h2><ul>${sh.rows.map(r=>`<li>${r.a}</li>`).join('')}</ul></div>`).join('');
}

/* BAC607 interactive labs — مين شان شو ومنصة أمورك بخير */
function labOut(c){return c.querySelector('.lab-out');}
function renderDemandLab(id){
  const c=document.getElementById(id); if(!c) return;
  c.innerHTML='<div class="lab"><b>🧪 مختبر الطلب: كم مشتركاً يكفي؟</b><p>طلاب برنامج مين شان شو 6,000، والرسم 40 يواناً بالفصل × فصلين = 80 يواناً بالسنة للمشترك. حرّك نسبة المشتركين وشوف الإيراد السنوي:</p>'+
  '<label>نسبة المشتركين: <b class="v">20%</b></label><input type="range" min="5" max="50" step="1" value="20"><div class="lab-out"></div></div>';
  const r=c.querySelector('input'),v=c.querySelector('.v'),o=labOut(c);
  function draw(){const p=+r.value; v.textContent=p+'%'; const n=Math.round(6000*p/100), rev=n*80;
    o.innerHTML='المشتركون: <bdi dir="ltr">'+n.toLocaleString('en')+'</bdi> · الإيراد السنوي: <bdi dir="ltr">'+rev.toLocaleString('en')+'</bdi> يوان · الصافي بعد تشغيل 60,000: <bdi dir="ltr">'+(rev-60000).toLocaleString('en')+'</bdi> يوان<br>'+
    (rev>60000?'✅ الإيراد بيغطي التشغيل وبيزيد. توقعنا الأساسي 20% = 1,200 مشترك.':'⚠️ الإيراد ما بيغطي تكاليف التشغيل — هون بتبلش مشكلة الجدوى.');}
  r.addEventListener('input',draw); draw();
}
function renderWaccLab(id){
  const c=document.getElementById(id); if(!c) return;
  c.innerHTML='<div class="lab"><b>🧪 مختبر التكلفة المرجحة WACC</b><p>مين شان شو بيموّل استثمار 150,000 يوان من قرض تكلفتو بعد الضريبة 6% ومن أموالو الخاصة تكلفتها 12%. حرّك نسبة القرض وشوف متوسط التكلفة المرجحة:</p>'+
  '<label>نسبة القرض: <b class="v">40%</b></label><input type="range" min="0" max="90" step="10" value="40"><div class="lab-out"></div></div>';
  const r=c.querySelector('input'),v=c.querySelector('.v'),o=labOut(c);
  function draw(){const d=+r.value/100; v.textContent=r.value+'%'; const w=d*6+(1-d)*12;
    o.innerHTML='<bdi dir="ltr">WACC = '+d.toFixed(1)+'×6% + '+(1-d).toFixed(1)+'×12% = '+w.toFixed(2)+'%</bdi><br>كل ما زاد القرض الأرخص نزل المتوسط — بس المخاطرة بتزيد، مشان هيك الهيكل الأمثل مو أرخص هيكل وبس. 🎯';}
  r.addEventListener('input',draw); draw();
}
function renderNpvLab(id){
  const c=document.getElementById(id); if(!c) return;
  c.innerHTML='<div class="lab"><b>🧪 مختبر NPV: منصة أمورك بخير</b><p>استثمار أولي 150,000 يوان، وصافي تدفق سنوي 36,000 يوان لست سنوات. حرّك معدل الخصم وشوف صافي القيمة الحالية ودليل الربحية والقرار:</p>'+
  '<label>معدل الخصم: <b class="v">10%</b></label><input type="range" min="0" max="30" step="1" value="10"><div class="lab-out"></div></div>';
  const r=c.querySelector('input'),v=c.querySelector('.v'),o=labOut(c);
  function draw(){const k=+r.value/100; v.textContent=r.value+'%';
    let pv=0; for(let t=1;t<=6;t++) pv+=36000/Math.pow(1+k,t);
    const npv=pv-150000, pi=pv/150000;
    o.innerHTML='القيمة الحالية للتدفقات: <bdi dir="ltr">'+Math.round(pv).toLocaleString('en')+'</bdi> يوان<br><bdi dir="ltr">NPV = '+Math.round(npv).toLocaleString('en')+'</bdi> يوان · دليل الربحية: <bdi dir="ltr">'+pi.toFixed(3)+'</bdi><br>'+
    (npv>0?'✅ NPV موجب ودليل الربحية أكبر من 1: المشروع مقبول مالياً عند هالمعدل.':npv<0?'❌ NPV سالب: عند هالمعدل المشروع مرفوض مالياً.':'⚖️ NPV صفر: القرار بيتوقف على العائد الاجتماعي حسب الكتاب.');}
  r.addEventListener('input',draw); draw();
}
function renderSensLab(id){
  const c=document.getElementById(id); if(!c) return;
  c.innerHTML='<div class="lab"><b>🧪 مختبر الحساسية: شو بيصير إذا نقص المشتركون؟</b><p>عند خصم 10% وست سنوات، الصافي السنوي بيتغير مع عدد المشتركين (إيراد المشترك 80 يواناً، تشغيل ثابت 60,000). حرّك العدد ولاقي نقطة انقلاب القرار:</p>'+
  '<label>المشتركون: <b class="v">1,200</b></label><input type="range" min="800" max="1600" step="50" value="1200"><div class="lab-out"></div></div>';
  const r=c.querySelector('input'),v=c.querySelector('.v'),o=labOut(c);
  function draw(){const n=+r.value; v.textContent=n.toLocaleString('en'); const cf=n*80-60000;
    let pv=0; for(let t=1;t<=6;t++) pv+=cf/Math.pow(1.10,t);
    const npv=pv-150000;
    o.innerHTML='الصافي السنوي: <bdi dir="ltr">'+cf.toLocaleString('en')+'</bdi> يوان · <bdi dir="ltr">NPV = '+Math.round(npv).toLocaleString('en')+'</bdi> يوان<br>'+
    (npv>=0?'✅ لسا مقبول. جرّب تنزّل أكثر لتلاقي القيمة الحرجة.':'❌ صار مرفوضاً — تجاوزنا القيمة الحرجة لعدد المشتركين. هاد هو تحليل الحساسية: متغير واحد، والباقي ثابت.');}
  r.addEventListener('input',draw); draw();
}
function renderTreeLab(id, items){
  const c=document.getElementById(id); if(!c) return; let i=0,score=0;
  function draw(){
    if(i>=items.length){c.innerHTML='<div class="lab"><b>🎉 خلصت شجرة القرارات!</b><p>نتيجتك: '+score+' من '+items.length+'. القاعدة: القيمة المتوقعة = مجموع (الاحتمال × المنفعة)، ومنختار الأكبر.</p></div>';return;}
    const it=items[i];
    c.innerHTML='<div class="lab"><b>🌳 شجرة قرارات مين شان شو ('+(i+1)+'/'+items.length+')</b><p>'+it.q+'</p>'+
      it.options.map((op,j)=>'<button class="btn btn-ghost" data-j="'+j+'">'+op+'</button>').join('')+'<div class="lab-out" hidden></div></div>';
    c.querySelectorAll('button').forEach(b=>b.onclick=()=>{const j=+b.dataset.j,o=labOut(c);o.hidden=false;
      if(j===it.answer)score++;
      o.innerHTML=(j===it.answer?'✅ صح! ':'❌ مو هيك. ')+it.why+'<br><button class="btn btn-teal">التالي ←</button>';
      o.querySelector('button').onclick=()=>{i++;draw();};
      c.querySelectorAll('.lab>button').forEach(x=>x.disabled=true);});
  } draw();
}
