/* ============================================================
   BHR603 — مكوّنات تفاعلية إضافية. تعتمد على app.js (shuffle, launchConfetti)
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


/* =====================================================================
   BHR603 — أدوات الحفظ (المادة نظرية وحفظ، فهي طرق غير تقليدية)
   ===================================================================== */

/* ---------- لعبة الترتيب: رتّب السلسلة بالضغط بالترتيب الصح ----------
   cfg = {hint, items:["أول","تاني",...] (بالترتيب الصح), done:"رسالة النهاية"} */
function renderOrderGame(containerId, cfg){
  const root = document.getElementById(containerId);
  if(!root) return;
  let next, mistakes, order;
  function start(){
    next = 0; mistakes = 0;
    order = shuffle(cfg.items.map((t, i) => ({t, i})));
    draw();
  }
  function draw(){
    root.innerHTML = `
      <div class="x-order">
        <p class="x-order-hint">${cfg.hint || "اضغط على البطاقات بالترتيب الصح، من الأول للأخير."}</p>
        <ol class="x-order-done">${cfg.items.slice(0, next).map(t => `<li>${t}</li>`).join("")}</ol>
        <div class="x-order-pool">${order.map(o => o.i < next ? "" : `<button type="button" data-i="${o.i}">${o.t}</button>`).join("")}</div>
        <div class="x-order-msg" aria-live="polite"></div>
      </div>`;
    const msg = root.querySelector(".x-order-msg");
    root.querySelectorAll(".x-order-pool button").forEach(b => b.addEventListener("click", () => {
      if(+b.dataset.i === next){
        next++;
        if(next >= cfg.items.length){ finish(); return; }
        draw();
      } else {
        mistakes++;
        b.classList.add("bad"); setTimeout(() => b.classList.remove("bad"), 500);
        msg.innerHTML = `✗ مو هي. شو بيجي بعد «${next ? cfg.items[next - 1] : "البداية"}»؟`;
      }
    }));
  }
  function finish(){
    root.innerHTML = `
      <div class="x-order">
        <ol class="x-order-done all">${cfg.items.map(t => `<li>${t}</li>`).join("")}</ol>
        <div class="x-order-end">${mistakes === 0 ? "🎉 ترتيب كامل من أول مرة!" : `✓ خلصت، مع ${mistakes} ${mistakes === 1 ? "غلطة" : "أغلاط"}.`} ${cfg.done || ""}</div>
        <button type="button" class="x-btn x-order-again">🔄 جرّب كمان مرة</button>
      </div>`;
    root.querySelector(".x-order-again").addEventListener("click", start);
    if(mistakes === 0 && typeof launchConfetti === "function") launchConfetti();
  }
  start();
}

/* ---------- مستكشف الخارطة: شجرة بتنفتح عقدة عقدة ----------
   node = {t:"العنوان", d:"شرح قصير (اختياري)", c:[أبناء], hot:true (العقدة يلي بتهمّنا)} */
function renderMapExplorer(containerId, root, cfg){
  const host = document.getElementById(containerId);
  if(!host) return;
  cfg = cfg || {};
  let uid = 0;
  function nodeHtml(n, depth){
    const id = `${containerId}-n${uid++}`;
    const kids = n.c && n.c.length;
    return `<li class="x-map-li${n.hot ? " hot" : ""}">
      <button type="button" class="x-map-node${kids ? " has-kids" : ""}" data-id="${id}" aria-expanded="${depth < (cfg.open || 1)}">
        ${kids ? `<span class="x-map-tog">${depth < (cfg.open || 1) ? "−" : "+"}</span>` : `<span class="x-map-tog leaf">•</span>`}${n.t}
      </button>
      ${n.d ? `<div class="x-map-desc" id="${id}-d" ${depth < (cfg.open || 1) ? "" : "hidden"}>${n.d}</div>` : ""}
      ${kids ? `<ul class="x-map-ul" id="${id}-k" ${depth < (cfg.open || 1) ? "" : "hidden"}>${n.c.map(k => nodeHtml(k, depth + 1)).join("")}</ul>` : ""}
    </li>`;
  }
  host.innerHTML = `<div class="x-map">
      <p class="x-map-hint">${cfg.hint || "اضغط على أي فرع لتفتحه وتشوف شو بيطلع منه 👇"}</p>
      <ul class="x-map-ul top">${nodeHtml(root, 0)}</ul>
      <div class="x-map-tools"><button type="button" class="x-btn" data-all="1">افتح كل الخارطة</button><button type="button" class="x-btn" data-all="0">سكّر الكل</button></div>
    </div>`;
  host.querySelectorAll(".x-map-node").forEach(b => b.addEventListener("click", () => {
    const id = b.dataset.id, k = document.getElementById(id + "-k"), d = document.getElementById(id + "-d");
    const open = b.getAttribute("aria-expanded") !== "true";
    b.setAttribute("aria-expanded", open);
    if(k) k.hidden = !open;
    if(d) d.hidden = !open;
    const t = b.querySelector(".x-map-tog"); if(t && !t.classList.contains("leaf")) t.textContent = open ? "−" : "+";
  }));
  host.querySelectorAll("[data-all]").forEach(btn => btn.addEventListener("click", () => {
    const open = btn.dataset.all === "1";
    host.querySelectorAll(".x-map-node").forEach(b => {
      const id = b.dataset.id, k = document.getElementById(id + "-k"), d = document.getElementById(id + "-d");
      b.setAttribute("aria-expanded", open);
      if(k) k.hidden = !open;
      if(d) d.hidden = !open;
      const t = b.querySelector(".x-map-tog"); if(t && !t.classList.contains("leaf")) t.textContent = open ? "−" : "+";
    });
  }));
}

/* ---------- بطاقات الحفظ بالتكرار: يلي ما عرفتها بترجعلك لحتى تحفظها ----------
   cards = [{front, back}] */
function renderMemoryDeck(containerId, cards, cfg){
  const root = document.getElementById(containerId);
  if(!root) return;
  cfg = cfg || {};
  let queue, known, rounds;
  function start(){ queue = shuffle(cards.slice()); known = 0; rounds = 0; draw(false); }
  function draw(flipped){
    if(!queue.length){
      root.innerHTML = `<div class="x-mem"><div class="x-mem-end">🧠 حفظت كل البطاقات (${cards.length})${rounds ? ` — رجعتلك ${rounds} ${rounds === 1 ? "مرة" : "مرات"} لحتى ثبتت` : " من أول مرة"}!</div>
        <button type="button" class="x-btn">🔄 من جديد</button></div>`;
      root.querySelector("button").addEventListener("click", start);
      if(!rounds && typeof launchConfetti === "function") launchConfetti();
      return;
    }
    const c = queue[0];
    root.innerHTML = `<div class="x-mem">
        <div class="x-mem-top"><span>حفظت <b>${known}</b> من <b>${cards.length}</b></span><div class="x-sort-bar"><div style="width:${known / cards.length * 100}%"></div></div><span>باقي ${queue.length}</span></div>
        <button type="button" class="x-mem-card${flipped ? " flipped" : ""}">${flipped ? `<span class="x-mem-back">${c.back}</span>` : `<span>${c.front}</span><small>${cfg.ask || "تذكّر الجواب، وبعدين اضغط لتشوفه"}</small>`}</button>
        <div class="x-mem-btns" ${flipped ? "" : "hidden"}>
          <button type="button" class="x-btn ok" data-k="1">✅ عرفتها</button>
          <button type="button" class="x-btn" data-k="0">🔁 ما عرفتها، رجّعلي ياها</button>
        </div>
      </div>`;
    root.querySelector(".x-mem-card").addEventListener("click", () => draw(true));
    root.querySelectorAll("[data-k]").forEach(b => b.addEventListener("click", () => {
      const cur = queue.shift();
      if(b.dataset.k === "1") known++;
      else { rounds++; queue.splice(Math.min(2, queue.length), 0, cur); }
      draw(false);
    }));
  }
  start();
}
