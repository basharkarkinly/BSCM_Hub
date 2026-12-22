/* ============================================================
   BMN507 — منطق التقدم ومحرك الأسئلة التفاعلي (أسئلة إنكليزية + زر «عربي»)
   يعتمد على localStorage الحقيقي بمتصفح المستخدم (الملف مفتوح
   مباشرة من القرص، وليس Artifact داخل الشات) لذلك التقدم يبقى
   محفوظاً حتى بعد إغلاق المتصفح.
   ============================================================ */

const PROGRESS_KEY = "bmn507_progress_v1";
const PASS_THRESHOLD = 90;

/* ---------- إدارة التقدم ---------- */
function loadProgress(){
  try{
    const raw = localStorage.getItem(PROGRESS_KEY);
    return raw ? JSON.parse(raw) : {};
  }catch(e){
    return {};
  }
}

function saveProgress(data){
  try{
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(data));
  }catch(e){ /* تجاهل بصمت إذا كان التخزين غير متاح */ }
}

function recordAttempt(chapterKey, scorePercent){
  const data = loadProgress();
  const prev = data[chapterKey] || {attempts:0, bestScore:0, passed:false};
  prev.attempts += 1;
  prev.bestScore = Math.max(prev.bestScore, scorePercent);
  if(scorePercent >= PASS_THRESHOLD) prev.passed = true;
  data[chapterKey] = prev;
  saveProgress(data);
  return prev;
}

function getChapterState(chapterKey){
  const data = loadProgress();
  return data[chapterKey] || {attempts:0, bestScore:0, passed:false};
}

/* ---------- تدوير الأسئلة: أي سؤال شافه الطالب بمحاولة سابقة ما بيرجع يطلع إلا لما يخلص البنك ---------- */
const SEEN_KEY = "bmn507_seen_v1";
function qHash(q){
  const s = (q.type || "") + "|" + (q.question || "");
  let h = 5381;
  for(let i = 0; i < s.length; i++){ h = ((h << 5) + h + s.charCodeAt(i)) | 0; }
  return (h >>> 0).toString(36);
}
function loadSeen(){
  try{ return JSON.parse(localStorage.getItem(SEEN_KEY) || "{}"); }catch(e){ return {}; }
}
function saveSeen(d){
  try{ localStorage.setItem(SEEN_KEY, JSON.stringify(d)); }catch(e){ /* تجاهل بصمت */ }
}
function markSeen(scope, q){
  const d = loadSeen();
  const a = d[scope] || [];
  const h = qHash(q);
  if(a.indexOf(h) < 0){ a.push(h); d[scope] = a; saveSeen(d); }
}
function pickFresh(pool, count, scope){
  const d = loadSeen();
  const seen = new Set(d[scope] || []);
  const n = Math.min(count, pool.length);
  const fresh = shuffle(pool.filter(q => !seen.has(qHash(q))));
  if(fresh.length >= n) return { picked: fresh.slice(0, n), recycled: false, freshLeft: fresh.length - n };
  // البنك خلص: بنبدأ دورة جديدة (الأسئلة الجديدة أولاً وبعدين نكمّل من الباقي)
  const rest = shuffle(pool.filter(q => seen.has(qHash(q))));
  d[scope] = [];
  saveSeen(d);
  return { picked: fresh.concat(rest).slice(0, n), recycled: true, freshLeft: 0 };
}
function fmtTime(ms){
  const t = Math.floor(ms / 1000), m = Math.floor(t / 60), s = t % 60;
  return String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");
}

/* ---------- أدوات مساعدة ---------- */
function shuffle(arr){
  const a = arr.slice();
  for(let i = a.length - 1; i > 0; i--){
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function normalizeArabic(str){
  return (str || "")
    .toString()
    .trim()
    .toLowerCase()
    .replace(/[\u064B-\u0652]/g, "")      // إزالة التشكيل
    .replace(/[إأآا]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه")
    .replace(/\s+/g, " ");
}

function fillAnswerMatches(userAnswer, acceptable){
  const u = normalizeArabic(userAnswer);
  if(!u) return false;
  return acceptable.some(acc => {
    const a = normalizeArabic(acc);
    return u === a || u.includes(a) || a.includes(u);
  });
}

/* ---------- محرك الأسئلة ---------- */
/**
 * renderQuiz
 * @param {string} containerId   - معرّف العنصر الحاوي
 * @param {Array}  pool          - بنك الأسئلة الكامل
 * @param {Object} opts          - { mode: 'practice' | 'exam', count, chapterKey, nextUrl, chapterTitle }
 */
/* ---------- «كمّل من وين وقفت»: حفظ المحاولة المفتوحة على جهاز الطالب ----------
   الامتحان والفحص النهائي: بتنحفظ نفس الأسئلة بترتيب خياراتها + الأجوبة + الوقت المستهلك.
   التدريب الحر: بتنحفظ الأجوبة بس. وأي محاولة مفتوحة أقدم من 7 أيام بتنمسح. */
const RESUME_KEY = PROGRESS_KEY.replace("_progress_", "_resume_");
const RESUME_TTL = 7 * 24 * 3600 * 1000;
function qzPageId(containerId){ return location.pathname + "#" + containerId; }
function qzLoadAll(){
  try{ return JSON.parse(localStorage.getItem(RESUME_KEY) || "{}"); }catch(e){ return {}; }
}
function qzResumeGet(containerId){
  const st = qzLoadAll()[qzPageId(containerId)];
  if(!st) return null;
  if(Date.now() - (st.t || 0) > RESUME_TTL){ qzResumeClear(containerId); return null; }
  return st;
}
function qzResumeSet(containerId, st){
  try{
    const all = qzLoadAll(), now = Date.now();
    Object.keys(all).forEach(k => { if(now - (all[k].t || 0) > RESUME_TTL) delete all[k]; });
    st.t = now;
    all[qzPageId(containerId)] = st;
    localStorage.setItem(RESUME_KEY, JSON.stringify(all));
  }catch(e){ /* تجاهل بصمت */ }
}
function qzResumeClear(containerId){
  try{
    const all = qzLoadAll();
    delete all[qzPageId(containerId)];
    localStorage.setItem(RESUME_KEY, JSON.stringify(all));
  }catch(e){ /* تجاهل بصمت */ }
}
/* بيرجّع أسئلة المحاولة المحفوظة بنفس ترتيبها وترتيب خياراتها، أو null إذا البنك تغيّر بعد الحفظ */
function qzRebuild(st, pool){
  if(!st || !Array.isArray(st.qs) || !st.qs.length) return null;
  const byHash = {};
  pool.forEach(q => { byHash[qHash(q)] = q; });
  const out = [];
  for(const [i, s] of st.qs.entries()){
    const q = byHash[s.h];
    if(!q) return null;
    const c = {...q};
    if(c.type === "mcq" && Array.isArray(s.o)){
      if(s.o.length !== q.options.length || s.o.some(o => q.options.indexOf(o) < 0)) return null;
      c.options = s.o.slice();
      c.answerIndex = c.options.indexOf(q.options[q.answerIndex]);
    }
    // محاولة محفوظة من قبل ما تنعرض خيارات صح/خطأ من options: إذا أول خيارين غير «صح، خطأ» فالجواب القديم ما بيطابق، ومنرجّع السؤال بلا جواب
    if(c.type === "tf" && Array.isArray(q.options) && !Array.isArray(s.o) && st.ans
       && !/^(صح,خطأ|True,False)$/.test(q.options.slice(0, 2).join(","))) delete st.ans[String(i)];
    out.push(c);
  }
  return out;
}
/* تحذير المتصفح إذا الطالب حاول يسكّر الصفحة بنص امتحان أو فحص */
let qzDirty = false;
window.addEventListener("beforeunload", function(e){
  if(qzDirty){ e.preventDefault(); e.returnValue = ""; }
});
function qzMarksLabel(m){
  if(m === 1) return "علامة";
  if(m === 2) return "علامتين";
  if(m === 2.5) return "علامتين ونص";
  return m ? m + " علامات" : "";
}

/* التدريب الحر: 20–25 سؤالاً على مستوى المجموعات الكاملة.
   أسئلة العائلة (familyId) بتنسحب كاملة ومتتالية بترتيبها وما بتتفرق،
   وأسئلة الفصول/البنك (بلا familyId) بتنسحب مفردة.
   الأولوية للمجموعات/الأسئلة اللي ما انحلّت قبل (seen)، وبعدين جزئياً، وبعدين المحلولة. */
function pickPractice(pool, scope){
  const MIN = 20, MAX = 25;
  if(pool.length <= MAX) return pool.map(q => ({...q}));
  const d = loadSeen();
  let seen = new Set(d[scope] || []);
  if(!pool.some(q => !seen.has(qHash(q)))){
    d[scope] = []; saveSeen(d); seen = new Set();   // انحلّت كل أسئلة البنك بالتدريب: دورة جديدة
  }
  const units = [], byFamily = {};
  pool.forEach(q => {
    if(q.familyId){
      if(!byFamily[q.familyId]){ byFamily[q.familyId] = []; units.push(byFamily[q.familyId]); }
      byFamily[q.familyId].push(q);
    } else {
      units.push([q]);
    }
  });
  units.forEach(u => u.sort((a, b) => (a.familyIndex || 0) - (b.familyIndex || 0)));
  const tier = u => {
    const fresh = u.filter(q => !seen.has(qHash(q))).length;
    return fresh === u.length ? 0 : fresh > 0 ? 1 : 2;
  };
  const ordered = shuffle(units).sort((a, b) => tier(a) - tier(b));
  const out = [];
  ordered.forEach(u => {
    if(out.length >= MIN) return;
    if(out.length + u.length <= MAX) u.forEach(q => out.push({...q}));
  });
  if(out.length < MIN){
    // ما وصلنا للحد لأنو الباقي مجموعات كبيرة: منضيف أصغر مجموعة باقية كاملة
    const used = new Set(out.map(qHash));
    const rest = ordered.filter(u => !used.has(qHash(u[0]))).sort((a, b) => a.length - b.length);
    if(rest.length) rest[0].forEach(q => out.push({...q}));
  }
  return out;
}

const FINAL_RESULT_KEY = "bmn507_final_result_v1";
function renderQuiz(containerId, pool, opts){
  const container = document.getElementById(containerId);
  const mode = opts.mode || "practice"; // 'practice' | 'exam' | 'final'
  const isTest = mode === "exam" || mode === "final";

  // في امتحان أو فحص ما خلص؟ منسأل الطالب: يكمّل من وين وقف، أو يبدأ من جديد
  if(isTest && !opts._resumeChecked){
    opts._resumeChecked = true;
    const st = qzResumeGet(containerId);
    const qs = (st && st.mode === mode) ? qzRebuild(st, pool) : null;
    if(qs){
      const done = Object.keys(st.ans || {}).length;
      const what = mode === "final" ? "فحص نهائي" : "امتحان";
      const timeTxt = (opts.timer && st.elapsed) ? ` خلال <b dir="ltr">${fmtTime(st.elapsed)}</b>` : "";
      container.innerHTML = `
        <div class="result-card qz-resume">
          <div class="result-stamp" style="background:linear-gradient(135deg,#FF9F1C,#F4C04E);">⏸️</div>
          <h2>عندك ${what} ما خلّصتو</h2>
          <p>جاوبت على <b>${done}</b> من <b>${qs.length}</b> سؤال${timeTxt}. بدك تكمّل من وين وقفت؟</p>
                    <div class="qz-choices" style="display:grid; grid-template-columns:repeat(auto-fit,minmax(220px,1fr)); gap:14px; margin-top:16px;">
            <button class="btn btn-primary" data-qz="go" style="display:flex; flex-direction:column; align-items:center; gap:4px; padding:16px 18px; font-size:1.08rem; border-radius:16px;">
              <span>▶️ كمّل من وين وقفت</span>
              <small style="font-size:.8rem; font-weight:600; opacity:.85;">نفس الأسئلة، وأجوبتك محفوظة</small>
            </button>
            <button class="btn" data-qz="new" style="display:flex; flex-direction:column; align-items:center; gap:4px; padding:16px 18px; font-size:1.08rem; border-radius:16px; background:#fff; color:#C2410C; border:2px solid #F97316;">
              <span>🔄 عيد ${mode === "final" ? "الفحص النهائي" : "الامتحان"} من الأول</span>
              <small style="font-size:.8rem; font-weight:600; opacity:.85;">بأسئلة جديدة، وبتنمسح أجوبتك القديمة</small>
            </button>
          </div>
        </div>`;
      container.querySelector('[data-qz="go"]').addEventListener("click", () => {
        opts._resume = { qs, st };
        renderQuiz(containerId, pool, opts);
      });
      container.querySelector('[data-qz="new"]').addEventListener("click", () => {
        qzResumeClear(containerId);
        renderQuiz(containerId, pool, opts);
      });
      return;
    }
    if(st) qzResumeClear(containerId);
  }

  let questions, pickInfo = null, saved = null;
  const seenScope = mode === "final" ? "final" : (opts.chapterKey || null);
  const practiceScope = "practice:" + location.pathname;
  if(mode === "final" && opts.bankShare){
    opts._scopeOf = q => q.origin === "bank" ? "final_bank" : "final_gen";
  }
  if(isTest && opts._resume){
    // كمّل المحاولة المحفوظة بنفس الأسئلة ونفس ترتيب الخيارات
    questions = opts._resume.qs;
    saved = opts._resume.st;
    opts._resume = null;
  } else if(isTest){
    // امتحان الفصل / الفحص النهائي: عيّنة من أسئلة ما شافها الطالب بمحاولات سابقة (تدوير البنك)
    const count = opts.count || pool.length;
    if(mode === "final" && opts.bankShare){
      // الفحص النهائي: أغلب الأسئلة من بنك الدورات وتمارين الكتاب (origin:"bank")، والباقي من أسئلة الشرح
      const bank = pool.filter(q => q.origin === "bank"), gen = pool.filter(q => q.origin !== "bank");
      const nb = Math.min(bank.length, Math.round(count * opts.bankShare));
      const a = pickFresh(bank, nb, "final_bank"), b = pickFresh(gen, count - nb, "final_gen");
      pickInfo = { picked: shuffle(a.picked.concat(b.picked)), recycled: a.recycled || b.recycled, freshLeft: a.freshLeft };
    } else {
      pickInfo = pickFresh(pool, count, seenScope);
    }
    questions = pickInfo.picked.map(prepQuestionForExam);
  } else {
    // التدريب الحر: 20–25 سؤال بيغطّوا أقسام الدرس (2–3 عن كل فكرة)، وكل تدريب جديد بيجيب أسئلة تانية
    const st = opts._freshPractice ? null : qzResumeGet(containerId);
    opts._freshPractice = false;
    const qs = (st && st.mode === "practice") ? qzRebuild(st, pool) : null;
    if(qs){ questions = qs; saved = st; }
    else {
      qzResumeClear(containerId);
      questions = pickPractice(pool, practiceScope);
    }
  }

  // حالة المحاولة اللي بتنحفظ أول بأول
  const state = { mode, qs: questions.map(q => ({ h: qHash(q), o: q.options || null })), ans: {}, elapsed: (saved && saved.elapsed) || 0 };
  const savedAns = (saved && saved.ans) || {};
  let finished = false;

  let answered = 0;
  let correctCount = 0;

  container.innerHTML = "";

  // شريط تقدم علوي
  const metaBar = document.createElement("div");
  metaBar.className = "quiz-meta";
  let metaNote;
  if(mode === "exam") metaNote = `<span>جاوب على كل الأسئلة وسلّم — و<b>90%</b> فأكثر يعني أتقنت الفصل</span>`;
  else if(mode === "final"){
    const mk = qzMarksLabel(opts.marksPerQuestion);
    metaNote = mk
      ? `<span><b>فحص نهائي شامل</b> — كل سؤال ${mk}، وبتقدر تعيد الفحص بأسئلة جديدة</span>`
      : `<span><b>فحص نهائي شامل</b> — إجابة واحدة لكل سؤال</span>`;
  }
  else metaNote = `<span>تدريب حر — ${questions.length} سؤال بيغطّوا أفكار الفصل، بلا قفل وبلا علامة، وإجاباتك بتنحفظ إذا طلعت ورجعت</span>`;
  metaBar.innerHTML = `
    <span>السؤال <b id="qz-answered">0</b> من <b>${questions.length}</b></span>
    <div class="progress-bar-track"><div class="progress-bar-fill" id="qz-bar"></div></div>
    ${opts.timer ? '<span id="qz-timer" style="font-weight:700; direction:ltr; font-variant-numeric:tabular-nums;">⏱ 00:00</span>' : ''}
    ${metaNote}
  `;
  container.appendChild(metaBar);
  if(pickInfo && pickInfo.recycled){
    const note = document.createElement("div");
    note.className = "resource-box";
    note.innerHTML = "<b>ملاحظة:</b> خلّصت كل أسئلة البنك — هاي دورة جديدة، فممكن تطلعلك أسئلة شفتها قبل.";
    container.appendChild(note);
  }
  const newPractice = () => {
    qzResumeClear(containerId);
    opts._freshPractice = true;
    window.scrollTo(0, 0);
    renderQuiz(containerId, pool, opts);
  };
  if(!isTest && saved && Object.keys(savedAns).length){
    const note = document.createElement("div");
    note.className = "resource-box";
    note.innerHTML = `<b>رجّعنالك تدريبك</b> متل ما تركتو (جاوبت ${Object.keys(savedAns).length} من ${questions.length})، فكمّل من وين وقفت. <button class="btn btn-ghost" data-qz="reset" style="margin-inline-start:8px; padding:6px 14px;">🔄 تدريب جديد بأسئلة تانية</button>`;
    container.appendChild(note);
    note.querySelector('[data-qz="reset"]').addEventListener("click", newPractice);
  }
  // تايمر الوقت المستهلك فقط (بدون عدّ تنازلي)، وبيكمّل من الوقت المحفوظ إذا رجع الطالب
  const startedAt = Date.now() - (isTest ? state.elapsed : 0);
  let timerId = null;
  if(opts.timer){
    const timerEl = document.getElementById("qz-timer");
    timerEl.textContent = "⏱ " + fmtTime(Date.now() - startedAt);
    timerId = setInterval(() => { timerEl.textContent = "⏱ " + fmtTime(Date.now() - startedAt); }, 1000);
  }

  function persist(){
    if(finished || !Object.keys(state.ans).length) return;
    if(isTest) state.elapsed = Date.now() - startedAt;
    qzResumeSet(containerId, state);
  }
  // منحفظ الوقت المستهلك كمان لما الطالب يسكّر الصفحة أو يبدّل التاب
  const token = {};
  window.__qzToken = window.__qzToken || {};
  window.__qzToken[containerId] = token;
  const onHide = () => { if(isTest && window.__qzToken[containerId] === token) persist(); };
  window.addEventListener("pagehide", onHide);
  document.addEventListener("visibilitychange", () => { if(document.visibilityState === "hidden") onHide(); });

  const list = document.createElement("div");
  container.appendChild(list);

  const cards = [];
  let familyBox = null, familyBoxId = null;
  questions.forEach((q, idx) => {
    // بالتدريب بس: أسئلة العائلة داخل إطار مجموعة واحد مع ترويسة (شارة + عنوان + سطرا مقدمة).
    // الامتحان والنهائي بلا ترويسة وبلا مقدمة، والسؤال بيوقف لحالو.
    const famLabel = (!isTest && q.familyId)
      ? `سؤال ${q.familyIndex} من ${q.familySize} بالمجموعة` : null;
    const card = buildQuestionCard(q, idx, mode, (ok, val) => {
      if(!isTest) markSeen(practiceScope, q);
      else if(opts._scopeOf) markSeen(opts._scopeOf(q), q); else if(seenScope) markSeen(seenScope, q);
      if(val !== undefined) state.ans[String(idx)] = val;
      if(isTest && !finished) qzDirty = true;
      onAnswered(ok);
      persist();
    }, famLabel);
    cards.push(card);
    if(!isTest && q.familyId){
      if(familyBoxId !== q.familyId){
        familyBoxId = q.familyId;
        familyBox = document.createElement("section");
        familyBox.className = "family-group";
        const head = document.createElement("div");
        head.className = "family-head";
        const badge = document.createElement("span");
        badge.className = "family-badge";
        badge.textContent = `🧩 مجموعة أسئلة · ${q.familySize} أسئلة`;
        const title = document.createElement("h3");
        title.textContent = q.familyTitle || "";
        head.appendChild(badge);
        head.appendChild(title);
        (q.familyIntro || []).forEach(line => {
          const p = document.createElement("p");
          p.textContent = line;
          head.appendChild(p);
        });
        familyBox.appendChild(head);
        list.appendChild(familyBox);
      }
      familyBox.appendChild(card);
    } else {
      familyBox = null;
      familyBoxId = null;
      list.appendChild(card);
    }
  });

  // آخر التدريب الحر: النتيجة + تدريب جديد بأسئلة تانية
  let practiceEnd = null;
  if(!isTest){
    practiceEnd = document.createElement("div");
    practiceEnd.className = "result-card";
    practiceEnd.style.display = "none";
    container.appendChild(practiceEnd);
  }

  if(isTest){
    const submitWrap = document.createElement("div");
    submitWrap.style.textAlign = "center";
    submitWrap.style.marginTop = "10px";
    const label = mode === "final" ? "سلّم الفحص وشوف علامتك" : "أنهِ الامتحان وشوف نتيجتك";
    submitWrap.innerHTML = `<button class="btn btn-primary" id="qz-submit" disabled>${label}</button>`;
    container.appendChild(submitWrap);
    document.getElementById("qz-submit").addEventListener("click", () => {
      if(mode === "exam") finishExam(questions, opts);
      else finishFinal(questions, opts);
    });
  }

  // رجّع الإجابات المحفوظة (نفس الاختيارات، مع التصحيح والشرح متل ما كانوا)
  let restoring = true;
  questions.forEach((q, idx) => {
    const key = String(idx);
    if(key in savedAns && cards[idx].__answer) cards[idx].__answer(savedAns[key]);
  });
  restoring = false;

  function onAnswered(isCorrect){
    answered += 1;
    if(isCorrect) correctCount += 1;
    document.getElementById("qz-answered").textContent = answered;
    document.getElementById("qz-bar").style.width = (answered / questions.length * 100) + "%";
    if(isTest && answered === questions.length){
      document.getElementById("qz-submit").disabled = false;
    }
    if(practiceEnd && answered === questions.length){
      const examUrl = location.pathname.replace(/-practice\.html$/, "-exam.html");
      const hasExam = examUrl !== location.pathname;
      practiceEnd.innerHTML = `
        <h2>خلّصت هالتدريب 👏</h2>
        <p>جاوبت صح على <b>${correctCount}</b> من <b>${questions.length}</b>.</p>
        <p style="font-size:.92rem;">بدك تتدرّب أكتر؟ التدريب الجديد بيجيبلك أسئلة تانية عن نفس أفكار الفصل.</p>
        <div class="cta-row" style="justify-content:center; display:flex; gap:14px; flex-wrap:wrap;">
          <button class="btn btn-teal" data-qz="again">🔄 تدريب جديد بأسئلة تانية</button>
          ${hasExam ? `<a class="btn btn-primary" href="${examUrl}">📝 روح عامتحان الفصل</a>` : ""}
        </div>`;
      practiceEnd.style.display = "";
      practiceEnd.querySelector('[data-qz="again"]').addEventListener("click", newPractice);
      if(!restoring){
        // بوب أب نهاية الدفعة: رسالة قصيرة + مجموعات جديدة أو إغلاق
        const pop = document.createElement("div");
        pop.className = "practice-popup-overlay";
        pop.innerHTML = `
          <div class="practice-popup" role="dialog" aria-modal="true" aria-label="خلصت الدفعة">
            <div class="practice-popup-emoji">🧩</div>
            <h2>خلّصت هالدفعة، برافو! 👏</h2>
            <p>جاوبت صح على <b>${correctCount}</b> من <b>${questions.length}</b>. جاهز لمجموعات جديدة؟</p>
            <div class="practice-popup-actions">
              <button type="button" class="btn btn-teal practice-popup-btn" data-qz="new-groups">🧩 مجموعات جديدة</button>
              <button type="button" class="btn btn-ghost practice-popup-btn" data-qz="close-popup">إغلاق</button>
            </div>
          </div>`;
        document.body.appendChild(pop);
        pop.querySelector('[data-qz="close-popup"]').addEventListener("click", () => pop.remove());
        pop.addEventListener("click", e => { if(e.target === pop) pop.remove(); });
        pop.querySelector('[data-qz="new-groups"]').addEventListener("click", () => { pop.remove(); newPractice(); });
      }
    }
  }

  function endAttempt(){
    finished = true;
    qzDirty = false;
    qzResumeClear(containerId);
    if(timerId){ clearInterval(timerId); timerId = null; }
  }

  function finishExam(qs, opts){
    endAttempt();
    const scorePercent = Math.round((correctCount / qs.length) * 100);
    const result = recordAttempt(opts.chapterKey, scorePercent);
    if(window.SCStars) SCStars.examDone(opts.chapterKey, scorePercent);   // ⭐ نجوم الامتحان (أول مرة بـ90% فأكثر)
    renderResult(container, {
      scorePercent, correctCount, total: qs.length,
      passed: scorePercent >= PASS_THRESHOLD,
      attempts: result.attempts,
      bestScore: result.bestScore,
      nextUrl: opts.nextUrl,
      chapterTitle: opts.chapterTitle,
      retakeFn: () => { window.scrollTo(0, 0); renderQuiz(containerId, pool, opts); }
    });
  }

  function finishFinal(qs, opts){
    const elapsedMs = Date.now() - startedAt;
    endAttempt();
    const scorePercent = Math.round((correctCount / qs.length) * 100);
    if(window.SCStars) SCStars.examDone("final", scorePercent);          // ⭐ نجوم الفحص النهائي (أول مرة ≥ 90)
    const marksPer = opts.marksPerQuestion || 1;
    const marks = correctCount * marksPer, totalMarks = qs.length * marksPer;
    try{
      localStorage.setItem(FINAL_RESULT_KEY, JSON.stringify({
        scorePercent, correctCount, total: qs.length, marks, totalMarks,
        seconds: Math.round(elapsedMs / 1000), date: new Date().toISOString()
      }));
    }catch(e){ /* تجاهل بصمت */ }
    renderFinalResult(container, {
      scorePercent, correctCount, total: qs.length, marks, totalMarks,
      timeText: opts.timer ? fmtTime(elapsedMs) : null,
      retakeFn: () => { window.scrollTo(0, 0); renderQuiz(containerId, pool, opts); }
    });
  }
}

function prepQuestionForExam(q){
  const clone = {...q};
  if(clone.type === "mcq"){
    const correctText = clone.options[clone.answerIndex];
    // إذا في خيار بيشير لخيارات تانية بالحرف أو الترتيب («a + b»، «الأول والثاني»...) فالترتيب مهم وما منخلط الخيارات
    const refPos = o => !/\\\(|\^/.test(o) && /(^|[\s(])\(?[a-dA-Dأبجد]\)?\s*(\+|و|&)\s*\(?[a-dA-Dأبجد]\)?(?=$|[\s)])|(الأول|الأولى)\s*و\s*(الثاني|الثانية)|الإجابتين/.test(o);
    if(clone.options.some(refPos)) return clone;
    // خيارات «جميع الأجوبة ...» / «كل ما سبق» بتضل آخر القائمة وما بتتبعثر مع الباقي
    const isAll = o => /^(جميع|كل ما|كل الأجوبة|غير ذلك|لا ?شي|all (of the|the above|answers?|are)|none of)/i.test(o);
    const shuffled = shuffle(clone.options.filter(o => !isAll(o))).concat(clone.options.filter(isAll));
    clone.options = shuffled;
    clone.answerIndex = shuffled.indexOf(correctText);
  }
  return clone;
}

function buildQuestionCard(q, idx, mode, onAnswered, famLabel){
  const card = document.createElement("div");
  card.className = "question-card";

  const tagLabel = q.type === "mcq" ? "اختيار من متعدد" : q.type === "tf" ? "صح / خطأ" : "إكمال الفراغ";
  const tagClass = q.type === "mcq" ? "mcq" : q.type === "tf" ? "tf" : "fill";

  // BMN507: الأسئلة بالإنكليزي متل الامتحان، و q.ar = {q, o:{"English option":"ترجمتو"}} لزر «عربي»
  const en = !!q.ar;
  card.innerHTML = `
    <span class="q-tag ${tagClass}">${tagLabel} · سؤال ${idx + 1}${famLabel ? " · " + famLabel : ""}</span>
    <div class="q-text${en ? " en" : ""}"${en ? ' dir="ltr" lang="en"' : ""}>${q.question}</div>
  `;

  const feedback = document.createElement("div");
  feedback.className = "feedback";

  if(q.type === "mcq"){
    const list = document.createElement("div");
    list.className = "opt-list";
    q.options.forEach((opt, i) => {
      const el = document.createElement("label");
      el.className = "opt";
      el.innerHTML = `<input type="radio" name="q${q.question.length}-${idx}"> <span${en ? ' dir="ltr" lang="en" class="opt-en"' : ""}>${opt}</span>`;
      el.addEventListener("click", () => {
        if(el.classList.contains("locked-answer")) return;
        Array.from(list.children).forEach(c => c.classList.add("locked-answer"));
        const isCorrect = i === q.answerIndex;
        el.classList.add("selected", isCorrect ? "correct" : "wrong");
        if(!isCorrect) list.children[q.answerIndex].classList.add("correct");
        showFeedback(feedback, isCorrect, q.explanation, null, q.ref, q.type === "mcq" ? q.options[q.answerIndex] : "");
        onAnswered(isCorrect, i);
      });
      list.appendChild(el);
    });
    card.appendChild(list);
  }

  if(q.type === "tf"){
    const list = document.createElement("div");
    list.className = "opt-list";
    // السؤال ممكن يجي بصيغتين: options + answerIndex (وممكن أكتر من خيارين)، أو answer بوليني (true/false)
    const hasIdx = Number.isInteger(q.answerIndex);
    const labels = hasIdx && Array.isArray(q.options) ? q.options : (en ? ["True", "False"] : ["صح", "خطأ"]);
    const correctIdx = hasIdx ? q.answerIndex : (q.answer ? 0 : 1);
    labels.forEach((label, i) => {
      const el = document.createElement("label");
      el.className = "opt";
      el.innerHTML = `<input type="radio" name="tf-${idx}"> <span${en ? ' dir="ltr" lang="en" class="opt-en"' : ""}>${label}</span>`;
      el.addEventListener("click", () => {
        if(el.classList.contains("locked-answer")) return;
        Array.from(list.children).forEach(c => c.classList.add("locked-answer"));
        const isCorrect = i === correctIdx;
        el.classList.add("selected", isCorrect ? "correct" : "wrong");
        list.children[correctIdx].classList.add("correct");
        showFeedback(feedback, isCorrect, q.explanation, null, q.ref, q.type === "mcq" ? q.options[q.answerIndex] : "");
        onAnswered(isCorrect, i);
      });
      list.appendChild(el);
    });
    card.appendChild(list);
  }

  if(q.type === "fill"){
    const input = document.createElement("input");
    input.type = "text";
    input.className = "fill-input";
    input.placeholder = "اكتب إجابتك هون...";
    const btn = document.createElement("button");
    btn.className = "check-btn";
    btn.textContent = "تحقق من إجابتي";
    btn.addEventListener("click", () => {
      if(btn.disabled) return;
      const isCorrect = fillAnswerMatches(input.value, q.acceptable);
      input.classList.add(isCorrect ? "correct" : "wrong");
      input.disabled = true;
      btn.disabled = true;
      showFeedback(feedback, isCorrect, q.explanation, isCorrect ? null : q.acceptable[0], q.ref);
      onAnswered(isCorrect, input.value);
    });
    card.appendChild(input);
    card.appendChild(btn);
  }

  card.appendChild(feedback);
  if(en && typeof bmkAddArabicToggle === "function") bmkAddArabicToggle(card, q);
  // بتعيد إجابة محفوظة (لما الطالب يرجع يكمّل محاولتو)
  card.__answer = v => {
    if(q.type === "fill"){
      const inp = card.querySelector(".fill-input"), b = card.querySelector(".check-btn");
      if(inp && b){ inp.value = v; b.click(); }
    } else {
      const o = card.querySelectorAll(".opt-list > .opt")[v];
      if(o) o.click();
    }
  };
  return card;
}

function showFeedback(el, isCorrect, explanation, correctAnswerHint, ref, answerText){
  el.classList.add("show", isCorrect ? "ok" : "no");
  const icon = isCorrect ? "✓" : "✕";
  const lead = isCorrect ? "صحيح!" : "مو هيك بالضبط.";
  const hint = correctAnswerHint ? ` الإجابة المتوقعة: «${correctAnswerHint}».` : "";
  // رابط «راجع الموضوع» بيحمل نص السؤال وجوابو (?hl=)، وصفحة الدرس بتعلّم بالأصفر الجملة يلي فيها الجواب (shell.js)
  let refHref = "";
  if(ref && ref.url){
    const card = el.closest(".question-card");
    const qText = card ? ((card.querySelector(".q-text") || {}).textContent || "") : "";
    const hl = [qText, answerText || "", correctAnswerHint || "", String(explanation || "").replace(/<[^>]+>/g, " ")]
      .join(" ").replace(/\s+/g, " ").trim().slice(0, 700);
    const full = (window.SITE_PREFIX || "") + ref.url;
    const cut = full.indexOf("#");
    const path = cut < 0 ? full : full.slice(0, cut), hash = cut < 0 ? "" : full.slice(cut);
    const ha = String(answerText || correctAnswerHint || "").replace(/<[^>]+>/g, " ").trim().slice(0, 200);
    refHref = path + (path.indexOf("?") < 0 ? "?" : "&") + "hl=" + encodeURIComponent(hl) + (ha ? "&ha=" + encodeURIComponent(ha) : "") + hash;
  }
  const refLink = refHref
    ? `<a class="review-link" href="${refHref}" target="_blank" rel="noopener">📍 راجع الموضوع: ${ref.label || "افتح الصفحة"}</a>`
    : "";
  // رقم صفحة الجواب بكتاب المقرر (ref.page) جنب «راجع الموضوع»
  const bookPage = ref && ref.page
    ? `<span class="book-page">📖 بالكتاب: صفحة ${ref.page}</span>`
    : "";
  const links = (refLink || bookPage) ? `<span class="ref-row">${refLink}${bookPage}</span>` : "";
  el.innerHTML = `<span>${icon}</span><span class="fb-body"><b>${lead}</b> ${explanation || ""}${hint}${links}</span>`;
}

function renderResult(container, r){
  container.innerHTML = "";
  const card = document.createElement("div");
  card.className = "result-card";
  const hasNext = !!r.nextUrl && r.nextUrl !== "#";
  const toFinal = hasNext && /final-exam/.test(r.nextUrl);
  const opened = toFinal ? "خلّصت آخر فصل، والفحص النهائي الشامل ناطرك. " : "";
  const again = "وإذا عدت المحاولة <b>بتطلعلك أسئلة جديدة</b> غير اللي امتحنت فيها.";
  const note = r.passed
    ? opened + "فيك تعيد الامتحان وقت ما بدك للمراجعة، " + again
    : opened + "وإذا بدك <b>تتقن</b> الفصل جرّب توصل لـ<b>90%</b>، " + again;
  const nextLabel = !r.nextUrl || r.nextUrl === "#" ? "قريباً: الفصل التالي" : toFinal ? "روح عالفحص النهائي" : "روح عالفصل التالي";
  card.innerHTML = `
    <div class="result-stamp ${r.passed ? "pass" : ""}"${r.passed ? "" : ' style="background:linear-gradient(135deg,#FF9F1C,#F4C04E); box-shadow:0 12px 30px -8px rgba(255,159,28,.5);"'}>${r.scorePercent}%</div>
    <h2>${r.passed ? "ممتاز، أتقنت الفصل! 🎉" : "خلّصت الفصل ✔️"}</h2>
    <p>جاوبت صح على ${r.correctCount} من ${r.total} — هاي محاولتك رقم ${r.attempts}، وأفضل نتيجة إلك: ${r.bestScore}%</p>
    <p style="font-size:.92rem;">${note}</p>
    <div class="cta-row" style="justify-content:center; display:flex; gap:14px; flex-wrap:wrap;">
      ${r.nextUrl ? `<a class="btn btn-primary" href="${r.nextUrl}">${nextLabel}</a>` : ""}
      <button class="btn btn-teal" id="retake-btn">🔄 أعد المحاولة بأسئلة جديدة</button>
      <a class="btn btn-ghost" href="${window.SITE_PREFIX || ""}index.html">رجوع لخارطة المقرر</a>
    </div>
  `;
  container.appendChild(card);
  document.getElementById("retake-btn").addEventListener("click", r.retakeFn);

  if(r.passed) launchConfetti();
}

function renderFinalResult(container, r){
  container.innerHTML = "";
  const tier = r.scorePercent >= 90 ? "pass" : r.scorePercent >= 60 ? "mid" : "fail";
  const stampClass = tier === "fail" ? "fail" : "pass";
  const headline = tier === "pass"
    ? "ممتاز — لو هيك كان الامتحان الحقيقي كنت جبت علامة عالية 🎉"
    : tier === "mid"
      ? "لا بأس، بس في مجال حقيقي للتحسين قبل الامتحان الفعلي"
      : "في فجوات واضحة — يستاهل ترجع عالفصول قبل الامتحان الحقيقي";
  const marksLine = r.totalMarks ? `علامتك <b>${r.marks}</b> من <b>${r.totalMarks}</b> — ` : "";
  const timeLine = r.timeText ? ` الوقت المستهلك: <b dir="ltr">${r.timeText}</b>.` : "";
  const root = window.SITE_PREFIX || "";

  const card = document.createElement("div");
  card.className = "result-card";
  card.innerHTML = `
    <div class="result-stamp ${stampClass}">${r.scorePercent}%</div>
    <h2>${headline}</h2>
    <p>${marksLine}جاوبت صح على ${r.correctCount} من ${r.total} سؤال.${timeLine}</p>
    <p style="font-size:.9rem;">إذا عدت الفحص بيطلعلك أسئلة جديدة كلياً ما شفتها قبل، وهيك بترجع تدرس وما بتحفظ الأسئلة.</p>
    <div class="cta-row" style="justify-content:center; display:flex; gap:14px; flex-wrap:wrap;">
      <button class="btn btn-primary" id="qz-retake-new">🔄 أعد الفحص بأسئلة جديدة</button>
      <a class="btn btn-ghost" href="${root}index.html">رجوع لخارطة المقرر</a>
    </div>
  `;
  container.appendChild(card);
  const rb = card.querySelector("#qz-retake-new");
  if(rb && r.retakeFn) rb.addEventListener("click", r.retakeFn);
  if(tier === "pass") launchConfetti();
}

function launchConfetti(){
  const colors = ["#1FB6A8", "#FF9F1C", "#EF476F", "#12B886"];
  for(let i = 0; i < 40; i++){
    const piece = document.createElement("div");
    piece.className = "confetti-piece";
    const size = 6 + Math.random() * 6;
    piece.style.width = size + "px";
    piece.style.height = (size * 0.4) + "px";
    piece.style.left = Math.random() * 100 + "vw";
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    piece.style.animationDuration = (2.2 + Math.random() * 1.6) + "s";
    document.body.appendChild(piece);
    setTimeout(() => piece.remove(), 4000);
  }
}

/* ---------- لعبة الوصل (مطابقة) ---------- */
/**
 * renderMatchGame
 * @param {string} containerId
 * @param {Array} pairs - [{left:"تايلور", right:"الإدارة العلمية"}, ...]
 */
function renderMatchGame(containerId, pairs, opts){
  const container = document.getElementById(containerId); if(!container) return;
  const o = Object.assign({right: "المصطلح", left: "المعنى"}, opts || {});
  buildMatchRound(container, pairs, o);
}

/* لعبة الوصل: شرح قبل اللعبة، عمودين جنب بعض حتى عالموبايل، رقم ولون مشترك لكل زوج صح، وشريط تقدّم.
   pairs = [{left, right}] ← left بالعمود اليمين (①) وright بالعمود اليسار (②). opts = {right, left, intro} لعناوين الأعمدة وجملة شرح. */
function buildMatchRound(container, pairs, o){
  const COLORS = ["#0E7C66", "#2563EB", "#9333EA", "#C2410C", "#0891B2", "#BE185D", "#4D7C0F", "#B45309", "#475569", "#7C3AED"];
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
        st.querySelector(".mg-again").addEventListener("click", () => buildMatchRound(container, pairs, o));
        if(typeof launchConfetti === "function") launchConfetti();
      }
    } else {
      [a.el, b.el].forEach(e => e.classList.add("bad"));
      st.textContent = "❌ مو متطابقين، جرّب مرة تانية";
      setTimeout(() => [a.el, b.el].forEach(e => e.classList.remove("sel", "bad")), 450);
    }
  }
}


/* ---------- Flashcards ---------- */
/**
 * renderFlashcards
 * @param {string} containerId
 * @param {Array} cards - [{front:"...", back:"..."}]
 * كل نقطة مفصولة بـ « · » بتطلع بسطر لحالها، والصيغ والأرقام اللاتينية
 * (MR = MC، (110 − 100) ÷ 100…) بتنعزل باتجاه يسار←يمين حتى ما تتلخبط مع العربي.
 */
const FC_AR = /[؀-ۿ]/;
const FC_RUN = /[A-Za-z0-9Ͱ-Ͽ₀-ₜ⁰-ⁿ̄′√∛∑Σ∆Δ%^(\[{][A-Za-z0-9Ͱ-Ͽ₀-ₜ⁰-ⁿ̄′√∛∑Σ∆Δ%^()\[\]{}.,:;/·×÷+\-−–=≠≈≤≥<>|'’&… ]*[A-Za-z0-9Ͱ-Ͽ₀-ₜ⁰-ⁿ̄′%)\]}…]/g;
const FC_OP = /[=≠≈≤≥<>×÷+\-−–/^·%√∛Σ∆Δ]|\d\s*[A-Za-z]|[A-Za-z]\s*\(/;
function fcIsolate(root){
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const nodes = [];
  while(walker.nextNode()) nodes.push(walker.currentNode);
  nodes.forEach(node => {
    if(node.parentElement && node.parentElement.closest(".katex,.fc-ltr")) return;
    // ما منلمس الصيغ المكتوبة بـ \( … \) — KaTeX بيرسمها بعدين
    const parts = node.nodeValue.split(/(\\\([\s\S]*?\\\)|\$\$[\s\S]*?\$\$)/);
    let changed = false;
    const frag = document.createDocumentFragment();
    parts.forEach((part, k) => {
      if(k % 2 === 1){ frag.appendChild(document.createTextNode(part)); return; }
      let last = 0;
      part.replace(FC_RUN, (m, at) => {
        const run = m.replace(/[\s.,:;]+$/, "");
        const opens = (run.match(/[(\[]/g) || []).length, closes = (run.match(/[)\]]/g) || []).length;
        if(!FC_OP.test(run) || opens !== closes || !/[A-Za-z0-9]/.test(run)) return m;
        let before = part.slice(last, at);
        // علامة قبل الصيغة («المدة × (1 + r)») بتلزق فيها وما بتنفصل بآخر السطر
        const op = before.match(/[×÷=≈≤≥<>+−]\s*$/);
        if(op) before = before.slice(0, op.index);
        // حرف عربي ملزوق بالصيغة («وMPS») منبعّده شعرة حتى ينقرا واضح
        if(/[\u0600-\u06FF]$/.test(before)) before += "\u200A";
        frag.appendChild(document.createTextNode(before));
        const s = document.createElement("bdi");
        s.className = "fc-ltr" + (run.length <= 34 ? " fc-nowrap" : "");
        s.dir = "ltr";
        // (1 + r)^n ← أس مرفوع بدل علامة ^
        s.innerHTML = run.replace(/[&<>]/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;"}[ch]))
          .replace(/\^\(([^()]*)\)/g, "<sup>$1</sup>")
          .replace(/\^([−\-]?[A-Za-z0-9.α-ω]+)/g, "<sup>$1</sup>");
        if(op){
          const g = document.createElement("span");
          g.className = "fc-glue";
          g.appendChild(document.createTextNode(op[0].trim() + "\u00A0"));
          g.appendChild(s);
          frag.appendChild(g);
        } else frag.appendChild(s);
        last = at + run.length;
        changed = true;
        return m;
      });
      frag.appendChild(document.createTextNode(part.slice(last)));
    });
    if(changed) node.parentNode.replaceChild(frag, node);
  });
}
function fcFace(html){
  const lines = String(html).split(/\s+·\s+/).filter(s => s.trim());
  const many = lines.length > 1;
  return `<div class="flash-txt${many ? " fc-list" : ""}">` + lines.map(l => {
    const plain = l.replace(/<[^>]*>/g, "").replace(/\\\([\s\S]*?\\\)/g, "");
    const dir = FC_AR.test(plain) ? "rtl" : (/[A-Za-z]/.test(plain) ? "ltr" : "rtl");
    return `<div class="fc-line" dir="${dir}">${l}</div>`;
  }).join("") + `</div>`;
}
function renderFlashcards(containerId, cards){
  const container = document.getElementById(containerId);
  container.innerHTML = `<div class="flash-grid">${cards.map((c,i) => `
    <div class="flash-card" id="${containerId}-c${i}">
      <div class="flash-inner">
        <div class="flash-face flash-front">${fcFace(c.front)}</div>
        <div class="flash-face flash-back">${fcFace(c.back)}</div>
      </div>
    </div>
  `).join("")}</div>`;
  container.querySelectorAll(".fc-line").forEach(l => { if(l.dir === "rtl") fcIsolate(l); });
  cards.forEach((c,i) => {
    document.getElementById(`${containerId}-c${i}`).addEventListener("click", function(){
      this.classList.toggle("flipped");
    });
  });
}

/* ---------- بناء بطاقات الفصول في index.html ---------- */
function renderChapterGrid(gridId, chapters){
  const grid = document.getElementById(gridId);
  let doneCount = 0;
  grid.innerHTML = chapters.map(ch => {
    const state = ch.active ? getChapterState(ch.key) : null;
    const tried = !!(state && state.attempts > 0), mastered = !!(state && state.passed);
    if(tried || mastered) doneCount++;
    const locked = !ch.active;
    const stampClass = locked ? "locked" : ((tried || mastered) ? "done" : "open");
    const stampLabel = locked ? "🔒 مقفول" : (mastered ? "✅ متقن (90%+)" : tried ? "✔️ مكتمل" : "متاح الآن");
    const scoreLabel = (state && state.attempts > 0) ? `<span class="score-pill">أفضل نتيجة: ${state.bestScore}%</span>` : "";
    const cardTag = locked ? "div" : "a";
    const hrefAttr = locked ? "" : `href="${ch.href}"`;
    return `
      <${cardTag} class="chapter-card ${locked ? "locked" : "active"}" ${hrefAttr} style="text-decoration:none; color:inherit;">
        <span class="num">الفصل ${ch.num}</span>
        <h3>${ch.title}</h3>
        <div class="meta">
          <span class="stamp ${stampClass}">${stampLabel}</span>
          ${scoreLabel}
        </div>
      </${cardTag}>
    `;
  }).join("");

  const totalActive = chapters.length;
  const ring = document.getElementById("overall-progress-num");
  if(ring) ring.textContent = doneCount + "/" + totalActive;
  const circle = document.getElementById("overall-progress-circle");
  if(circle){
    const pct = totalActive ? doneCount / totalActive : 0;
    const circumference = 2 * Math.PI * 52;
    circle.style.strokeDasharray = circumference;
    circle.style.strokeDashoffset = circumference * (1 - pct);
  }
}

/* ================================================================
   القائمة الجانبية (تفتح من اليمين) — فصول المقرر + تقدّم الطالب
   تُبنى تلقائيًا بكل صفحة حمّلت assets/data/course-manifest.js
   ================================================================ */
function initSidebar(){
  if(typeof COURSE_CHAPTERS === "undefined") return;
  const prefix = window.SITE_PREFIX || "";
  const chapters = computeChapterUnlockStatus();
  const doneCount = chapters.filter(c => c.passed || c.attempted).length;

  const toggleBtn = document.createElement("button");
  toggleBtn.className = "sidebar-toggle";
  toggleBtn.setAttribute("aria-label", "فتح قائمة الفصول");
  toggleBtn.innerHTML = "☰ الفصول والتقدّم";
  const topbarNav = document.querySelector(".topbar nav");
  if(topbarNav){
    topbarNav.insertBefore(toggleBtn, topbarNav.firstChild);
  } else {
    document.body.appendChild(toggleBtn);
  }

  const overlay = document.createElement("div");
  overlay.className = "sidebar-overlay";
  document.body.appendChild(overlay);

  const panel = document.createElement("aside");
  panel.className = "sidebar-panel";

  const chapterItems = chapters.map(ch => {
    const locked = !ch.active;
    const icon = ch.passed ? "✅" : ch.attempted ? "🟡" : (locked ? "🔒" : "▫️");
    const cls = locked ? "sidebar-link locked" : "sidebar-link";
    const tag = locked ? "div" : "a";
    const hrefAttr = locked ? "" : `href="${prefix}${ch.href}"`;
    return `<${tag} class="${cls}" ${hrefAttr}><span class="sb-icon">${icon}</span><span>${ch.num}. ${ch.title}</span></${tag}>`;
  }).join("");

  const extraItems = (typeof COURSE_EXTRA_LINKS !== "undefined" ? COURSE_EXTRA_LINKS : []).map(l =>
    `<a class="sidebar-link" href="${prefix}${l.href}"><span class="sb-icon"></span><span>${l.title}</span></a>`
  ).join("");

  panel.innerHTML = `
    <div class="sidebar-head">
      <a href="${prefix}index.html" class="sidebar-home">🏠 الصفحة الرئيسية</a>
      <button class="sidebar-close" aria-label="إغلاق">✕</button>
    </div>
    <div class="sidebar-progress">أنجزت ${doneCount} من ${chapters.length} فصول</div>
    <nav class="sidebar-chapters">${chapterItems}</nav>
    <div class="sidebar-divider"></div>
    <nav class="sidebar-extra">${extraItems}</nav>
  `;
  document.body.appendChild(panel);

  function openSidebar(){ panel.classList.add("open"); overlay.classList.add("open"); }
  function closeSidebar(){ panel.classList.remove("open"); overlay.classList.remove("open"); }

  toggleBtn.addEventListener("click", openSidebar);
  overlay.addEventListener("click", closeSidebar);
  panel.querySelector(".sidebar-close").addEventListener("click", closeSidebar);
}

document.addEventListener("DOMContentLoaded", function(){
  // نؤجل تشغيلها لآخر التنفيذ حتى نضمن تحميل course-manifest.js (لو موجود) قبل الفحص
  setTimeout(function(){
    if(typeof COURSE_CHAPTERS !== "undefined") initSidebar();
  }, 0);
});
