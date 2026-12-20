/*
 * Support Channel — بحث المنصة الكامل
 *
 * بيتحمّل عند أول كبسة على زر البحث بس (من shell.js)، وبيجيب معو
 * فهرساً ثابتاً بنص الملخصات كاملاً (assets/search-index-*.json، بينبنى بـ
 * tools/build-search-index.js). البحث والإكمال التلقائي بيشتغلوا كلهن
 * على جهاز الطالب، بلا سيرفر وبلا ما ينبعت شي لأي مكان.
 */
(function () {
  "use strict";

  /* ---------- تطبيع عربي: الهمزة والتاء المربوطة والتشكيل ما بيفرقوا ---------- */
  function normalize(s) {
    return String(s == null ? "" : s)
      .toLowerCase()
      .replace(/[ً-ٰٟ]/g, "")          // تشكيل
      .replace(/ـ/g, "")                       // تطويل
      .replace(/[أإآٱ]/g, "ا")
      .replace(/ة/g, "ه")
      .replace(/ى/g, "ي")
      .replace(/ؤ/g, "و")
      .replace(/ئ/g, "ي")
      .replace(/[٠-٩]/g, d => "٠١٢٣٤٥٦٧٨٩".indexOf(d))
      .replace(/[^\p{L}\p{N}]+/gu, " ")
      .replace(/\s+/g, " ")
      .trim();
  }
  /* كلمات سؤال دمشقية/فصحى ما بتفيد بالبحث: «كيف بعرف أي اختبار» ← اختبار */
  const STOP = new Set(("كيف شو اي ليش وين متى مين ما هو هي يعني بدي بدنا عن على في من الى الا ان انو إنو هاد هاي هيدا هيدي يلي اللي الذي التي مع عند بعد قبل بين غير كل ايضا كمان بس حتى لو اذا لما وقت بدور ادور ابحث بحث").split(" ").map(normalize));
  function tokens(q) {
    const all = normalize(q).split(" ").filter(t => t.length > 1);
    const kept = all.filter(t => !STOP.has(t));
    return kept.length ? kept : all;
  }
  /* مرادفات من الفهرس: أي كلمة بتدوّر على أخواتها (دمشقي/فصحى/إنجليزي/غلط إملائي) */
  let SYN = {}, ALIAS = {};
  function buildSynonyms(groups) {
    SYN = {}; ALIAS = {};
    (groups || []).forEach(g => {
      const norm = g.map(normalize).filter(Boolean);
      norm.forEach(w => { SYN[w] = norm; });
      // أول كلمة بالمجموعة هي الصيغة الصحيحة، والباقي صياغات/أخطاء بتوصل إلها
      if (g.length && norm.length) norm.forEach(w => { if (w !== norm[0] && !w.includes(" ")) ALIAS[w] = g[0]; });
    });
  }
  function alternatives(tok) {
    const out = new Set([tok]);
    (SYN[tok] || []).forEach(w => out.add(w));
    if (tok.startsWith("ال") && tok.length > 4) out.add(tok.slice(2));
    else out.add("ال" + tok);
    return [...out];
  }

  /* ---------- «قصدك؟»: أقرب كلمة صحيحة من الفهرس والوسوم، محلياً بلا سيرفر ---------- */
  let VOCAB = new Map(); // كلمة مطبّعة -> {display, w}
  function addVocab(word, weight) {
    const n = normalize(word);
    if (n.length < 3 || n.includes(" ") || STOP.has(n)) return;
    const cur = VOCAB.get(n);
    if (cur) cur.w += weight;
    else VOCAB.set(n, { display: word, w: weight });
  }
  function buildVocab(index, entries) {
    VOCAB = new Map();
    (index.synonyms || []).forEach(g => { if (g.length) addVocab(g[0], 50); });
    (index.trending || []).forEach(t => String(t).split(/[^\p{L}\p{N}]+/u).forEach(w => addVocab(w, 20)));
    for (const e of entries) {
      const w = e.type === "c" ? 30 : e.type === "t" ? 25 : e.type === "l" ? 10 : 2;
      String(e.title).split(/[^\p{L}\p{N}]+/u).forEach(x => addVocab(x, w));
      String(e.tags || "").split(/[^\p{L}\p{N}]+/u).forEach(x => addVocab(x, 8));
      addVocab(e.course, 30);
    }
  }
  function editDist(a, b, max) {
    if (Math.abs(a.length - b.length) > max) return max + 1;
    let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i++) {
      const cur = [i]; let best = i;
      for (let j = 1; j <= b.length; j++) {
        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
        if (cur[j] < best) best = cur[j];
      }
      if (best > max) return max + 1;
      prev = cur;
    }
    return prev[b.length];
  }
  /* بيرجع {query, from, to} أو null. ما بيظهر إذا كل كلمات البحث صحيحة
     وموجودة بصيغتها الصحيحة، حتى ما يزعج الطالب يلي كاتب صح. */
  function didYouMean(query) {
    const toks = tokens(query);
    if (!toks.length) return null;
    const fixed = [], changes = [];
    let unresolved = 0;
    for (const t of toks) {
      if (t.length < 3) { fixed.push(t); continue; }
      // كلمة موجودة بصيغتها بالفهرس/الوسوم = صحيحة، ما منقترح عليها شي
      // (المرادف اللهجي متل «اختبار/سيغ» مو غلط إملائي)
      if (VOCAB.has(t)) { fixed.push(t); continue; }
      // صيغة غلط معروفة بالوسوم وقريبة إملائياً من الصحيحة: احصا ← احصاء
      if (ALIAS[t] && editDist(t, normalize(ALIAS[t]), 2) <= 2) {
        fixed.push(normalize(ALIAS[t])); changes.push([t, ALIAS[t]]); continue;
      }
      // مرادف/اختصار معروف بالوسوم (سيغ، كويري): مقصود، مو غلط إملائي
      if (ALIAS[t]) { fixed.push(t); continue; }
      const max = t.length <= 4 ? 1 : 2;
      let best = null;
      for (const [word, info] of VOCAB) {
        if (Math.abs(word.length - t.length) > max) continue;
        if (word[0] !== t[0] && word[1] !== t[1]) continue;
        const d = editDist(t, word, max);
        if (d > max || d === 0) continue;
        const score = d * 1000 - Math.min(info.w, 200);
        if (!best || score < best.score) best = { word, display: info.display, score };
      }
      if (best) { fixed.push(best.word); changes.push([t, best.display]); }
      else { fixed.push(t); unresolved++; }
    }
    // عبارة فيها كلمات ما عرفناها: ما منخمّن تصحيحاً ممكن يخربط المعنى
    if (!changes.length || changes.length > 1 || unresolved) return null;
    return { query: fixed.join(" "), from: changes[0][0], to: changes[0][1] };
  }

  function courseNameFromTitle(title, code) {
    let name = String(title || "").split(" — منصة الفهم والتدريب والامتحان")[0].trim();
    if (code && name.startsWith(code + " — ")) name = name.slice(code.length + 3).trim();
    if (code && name.endsWith(" " + code)) name = name.slice(0, -code.length).trim();
    name = name.replace(/\s*\|\s*Support Channel\s*$/, "").trim();
    return name && name !== code ? name : code;
  }
  function prepare(index) {
    buildSynonyms(index.synonyms);
    const courses = index.courses || [];
    const courseNames = {};
    for (const e of index.entries || []) {
      if (e[0] === "c" && courses[e[1]]) courseNames[courses[e[1]]] = courseNameFromTitle(e[2], courses[e[1]]);
    }
    const entries = (index.entries || []).map(e => ({
      type: e[0], course: courses[e[1]] || "", courseName: courseNames[courses[e[1]]] || courses[e[1]] || "",
      title: e[2], url: e[3],
      text: e[4] || "", locked: !!e[5], tags: e[6] || "",
      nTitle: normalize(e[2]),
      nTags: normalize(e[6] || ""),
      nAll: normalize((courses[e[1]] || "") + " " + (courseNames[courses[e[1]]] || "") + " " + e[2] + " " + (e[4] || ""))
    }));
    buildVocab(index, entries);
    return entries;
  }

  const TYPE_W = { c: 60, t: 30, l: 12, q: 4 };
  /* الفلتر واحد للنتائج والإكمال التلقائي: «ملخصات» بتشمل صفحة المادة
     وفقراتها، و«أسئلة»/«مصطلحات» نوعها بس، و«الكل» الكل */
  function matchesFilter(e, filter) {
    return !filter || filter === "all" || e.type === filter || (filter === "c" && e.type === "l");
  }
  function searchEntries(entries, query, filter) {
    const q = normalize(query);
    const toks = tokens(query);
    if (!q || !toks.length) return [];
    // إذا كتب اسم/رمز مادة، نتائجها بتطلع أولاً تلقائياً
    let courseBoost = null;
    for (const e of entries) {
      if (e.type === "c" && (q === normalize(e.course) || e.nTitle.includes(q))) { courseBoost = e.course; break; }
    }
    const out = [];
    for (const e of entries) {
      if (!matchesFilter(e, filter)) continue;
      let score = 0, ok = true;
      if (e.nTitle.includes(q)) score += 120;
      if (e.nTags.includes(q)) score += 70;
      if (e.nAll.includes(q)) score += 45;
      for (const t of toks) {
        const alts = alternatives(t);
        if (alts.some(a => e.nTitle.includes(a))) score += 32;
        else if (alts.some(a => e.nTags.includes(a))) score += 22;
        else if (alts.some(a => e.nAll.includes(a))) score += 9;
        else { ok = false; break; }
      }
      if (!ok) continue;
      score += TYPE_W[e.type] || 0;
      if (courseBoost && e.course === courseBoost) score += 80;
      out.push({ e, score });
    }
    out.sort((a, b) => b.score - a.score);
    return out.slice(0, 80).map(x => x.e);
  }

  /* إكمال تلقائي محلي بيحترم الفلتر المختار متل النتائج بالضبط:
     «أسئلة» اقتراحاتها أسئلة بس، و«ملخصات» ملخصات بس، و«مصطلحات»
     مصطلحات بس، و«الكل» الكل (مع عبارات «الأكثر بحثاً») */
  let TRENDING = [];
  function suggest(entries, query, filter) {
    const q = normalize(query);
    if (q.length < 2) return [];
    const seen = new Set(), out = [];
    if (!filter || filter === "all") {
      for (const phrase of TRENDING) {
        if (!normalize(phrase).includes(q) || seen.has(phrase)) continue;
        seen.add(phrase);
        out.push({ label: phrase, entry: null, query: phrase, rank: -5 });
      }
    }
    for (const e of entries) {
      if (!matchesFilter(e, filter)) continue;
      if (!e.nTitle.includes(q) && !e.nTags.includes(q) && !normalize(e.course).startsWith(q)) continue;
      const label = e.type === "c" ? e.courseName + " " + e.course
        : e.type === "q" ? e.title + " — " + e.courseName + " " + e.course
        : e.title;
      if (seen.has(label)) continue;
      seen.add(label);
      const starts = e.nTitle.split(" ").some(w => w.startsWith(q)) ? 0 : 1;
      out.push({ label, entry: e, rank: starts * 10 + (TYPE_W[e.type] ? 5 - TYPE_W[e.type] / 20 : 5) });
    }
    out.sort((a, b) => a.rank - b.rank);
    return out.slice(0, 8);
  }

  if (typeof module !== "undefined" && module.exports) {
    module.exports = { normalize, prepare, searchEntries, suggest, didYouMean, setTrending: t => { TRENDING = t || []; } };
    return;
  }
  if (window.SCSearch) return;

  /* ---------- الواجهة ---------- */
  const TYPE_LABEL = { c: "📚 ملخص", t: "🔤 مصطلح", l: "📚 ملخص", q: "❓ سؤال" };
  const FILTERS = [["all", "الكل"], ["c", "ملخصات"], ["t", "مصطلحات"], ["q", "أسئلة"]];
  const IDEAS = ["أي اختبار أختار", "استعلام", "الانحراف المعياري", "market segmentation", "تحليل البيانات"];
  let trending = IDEAS;
  let HUB = "", entries = null, loading = null, els = null, filter = "all";

  function esc(t) {
    return String(t == null ? "" : t).replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  /* أنماط لاتينية جوّا نص عربي بتنلف باتجاهها حتى ما تنقلب الإشارات */
  function bdi(html) {
    /* منلف النص اللاتيني بس، ومنترك الوسوم (متل <mark>) برا حتى ما تنكسر وتطلع خام */
    return html.split(/(<[^>]+>)/g).map(part =>
      part.startsWith("<") ? part
        : part.replace(/([A-Za-z][A-Za-z0-9_+\-*/%=&lt;&gt;.# ]*[A-Za-z0-9%])/g, '<bdi dir="ltr">$1</bdi>')
    ).join("");
  }
  function snippet(e, query, extra) {
    const text = e.text || e.title;
    const toks = [...new Set([...tokens(query), ...(extra ? tokens(extra) : [])])].sort((a, b) => b.length - a.length);
    let pos = -1;
    const low = text.toLowerCase();
    for (const t of toks) { const p = low.indexOf(t); if (p >= 0 && (pos < 0 || p < pos)) pos = p; }
    let s = pos > 60 ? "…" + text.slice(pos - 60, pos + 140) + "…" : text.slice(0, 180) + (text.length > 180 ? "…" : "");
    let html = esc(s);
    for (const t of toks) {
      if (t.length < 3) continue;
      html = html.replace(new RegExp("(" + t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")", "gi"), "<mark>$1</mark>");
    }
    return bdi(html);
  }
  function isGuest() {
    try { const s = window.SCAuth && SCAuth.getSession(); return !(s && s.token); }
    catch (e) { return true; }
  }
  function resultHref(e) {
    const full = HUB + "courses/" + e.course + "/" + e.url;
    if (e.locked && isGuest()) return HUB + "login.html?next=" + encodeURIComponent(full);
    return full;
  }

  function build() {
    if (els) return;
    const css = [
      ".scq-ov{position:fixed;inset:0;z-index:95;background:rgba(15,28,46,.55);display:flex;justify-content:center;align-items:flex-start;padding:18px 12px}",
      ".scq-ov[hidden]{display:none}",
      ".scq-box{background:#fff;color:#16232E;width:100%;max-width:640px;max-height:calc(100vh - 36px);overflow-y:auto;border-radius:18px;box-shadow:0 18px 50px rgba(15,28,46,.35);padding:16px;direction:rtl;text-align:right;font-family:'Alexandria',system-ui,sans-serif;box-sizing:border-box}",
      ".scq-row{display:flex;gap:8px;align-items:center}",
      ".scq-in{flex:1;min-width:0;min-height:48px;border:2px solid #1FB6A8;border-radius:14px;padding:10px 14px;font:inherit;font-size:1.05rem;box-sizing:border-box}",
      ".scq-x{flex:none;width:44px;height:44px;border-radius:50%;border:1px solid #E3E7F0;background:#F5F7FB;font-size:1.15rem;cursor:pointer;color:inherit}",
      ".scq-chips{display:flex;gap:6px;flex-wrap:wrap;margin:12px 0 4px}",
      ".scq-chip{min-height:40px;padding:6px 14px;border-radius:999px;border:1px solid #D8DEE9;background:#F5F7FB;font:inherit;font-weight:700;cursor:pointer;color:inherit}",
      ".scq-chip.on{background:#0E7C86;border-color:#0E7C86;color:#fff}",
      ".scq-sug{margin-top:8px;border:1px solid #E3E7F0;border-radius:12px;overflow:hidden}",
      ".scq-sug button{display:flex;width:100%;min-height:44px;align-items:center;gap:8px;padding:8px 12px;border:0;border-bottom:1px solid #EEF1F6;background:#fff;font:inherit;text-align:right;cursor:pointer;color:inherit;box-sizing:border-box}",
      ".scq-sug button:last-child{border-bottom:0}",
      ".scq-sug button:hover{background:#EFFBF8}",
      ".scq-res{display:block;text-decoration:none;color:inherit;border:1px solid #E3E7F0;border-radius:12px;padding:12px;margin-top:8px;background:#fff}",
      "a.scq-res:hover{border-color:#1FB6A8}",
      ".scq-meta{color:#5B6478;font-size:.82rem;font-weight:700;line-height:1.7;margin-bottom:3px}.scq-course{color:#0E7C86;font-weight:900}.scq-code{font-weight:900;letter-spacing:.02em}",
      ".scq-t{font-weight:800;font-size:.98rem;line-height:1.6}",
      ".scq-s{color:#3A465A;font-size:.88rem;line-height:1.75;margin-top:3px}",
      ".scq-s mark,.scq-t mark{background:#FFD94D;color:#16232E;font-weight:800;border-radius:5px;padding:0 3px;box-decoration-break:clone;-webkit-box-decoration-break:clone;box-shadow:inset 0 -2px 0 #E8A90C}",
      "@media (prefers-color-scheme:dark){.scq-box{background:#16232E;color:#EDF2F7}.scq-res,.scq-sug button{background:#1D2F42;color:#EDF2F7;border-color:#2C4258}.scq-s{color:#C3CFDD}.scq-meta{color:#9FB0C3}.scq-chip{background:#1D2F42;color:#EDF2F7;border-color:#2C4258}.scq-x{background:#1D2F42;border-color:#2C4258}.scq-in{background:#0F1C2A;color:#EDF2F7}.scq-s mark,.scq-t mark{background:#B8860B;color:#FFF7DB;box-shadow:inset 0 -2px 0 #FFD94D}}",
      ".scq-empty{text-align:center;color:#5B6478;padding:26px 10px;line-height:1.9}",
      ".scq-dym{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-top:10px;padding:8px 12px;border:1px solid #FFE1A8;background:#FFFBEB;border-radius:12px;font-size:.95rem;line-height:1.7}",
      ".scq-dym button{min-height:44px;padding:6px 16px;border-radius:999px;border:1px solid #0E7C86;background:#0E7C86;color:#fff;font:inherit;font-weight:800;cursor:pointer}",
      ".scq-lock{background:#FFF4E0;border:1px solid #FFD79A;color:#8A5200;border-radius:999px;padding:1px 9px;font-size:.74rem;font-weight:800}",
      "@media (max-width:700px){.scq-ov{padding:0}.scq-box{max-width:none;max-height:100vh;height:100%;border-radius:0}}"
    ].join("\n");
    const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

    const ov = document.createElement("div");
    ov.className = "scq-ov"; ov.hidden = true;
    ov.innerHTML =
      '<div class="scq-box" role="dialog" aria-modal="true" aria-label="بحث المنصة">' +
      '<div class="scq-row"><input class="scq-in" type="search" placeholder="دوّر على كلمة، مصطلح، مادة، أو فكرة…" aria-label="بحث">' +
      '<button class="scq-x" type="button" aria-label="إغلاق">×</button></div>' +
      '<div class="scq-chips">' + FILTERS.map(f =>
        '<button class="scq-chip' + (f[0] === "all" ? " on" : "") + '" type="button" data-f="' + f[0] + '">' + f[1] + "</button>").join("") + "</div>" +
      '<div class="scq-sug" hidden></div><div class="scq-out"></div></div>';
    document.body.appendChild(ov);
    els = { ov, input: ov.querySelector(".scq-in"), sug: ov.querySelector(".scq-sug"), out: ov.querySelector(".scq-out") };
    ov.querySelector(".scq-x").addEventListener("click", close);
    ov.addEventListener("click", e => { if (e.target === ov) close(); });
    document.addEventListener("keydown", e => { if (e.key === "Escape" && !ov.hidden) close(); });
    ov.querySelectorAll(".scq-chip").forEach(ch => ch.addEventListener("click", () => {
      filter = ch.dataset.f;
      ov.querySelectorAll(".scq-chip").forEach(x => x.classList.toggle("on", x === ch));
      render();
    }));
    let timer = null;
    els.input.addEventListener("input", () => { clearTimeout(timer); timer = setTimeout(render, 120); });
    els.input.addEventListener("keydown", e => {
      if (e.key === "Enter") {
        const first = els.out.querySelector("a.scq-res");
        if (first) { saveRecent(els.input.value); location.href = first.href; }
      }
    });
  }

  function saveRecent(q) {
    q = (q || "").trim(); if (!q) return;
    try {
      const r = JSON.parse(localStorage.getItem("sc_recent_search") || "[]").filter(x => x !== q);
      r.unshift(q);
      localStorage.setItem("sc_recent_search", JSON.stringify(r.slice(0, 6)));
    } catch (e) {}
  }
  function emptyState() {
    let recent = [];
    try { recent = JSON.parse(localStorage.getItem("sc_recent_search") || "[]"); } catch (e) {}
    const chipRow = list => '<div class="scq-chips" style="justify-content:center">' + list.map(q =>
      '<button class="scq-chip" type="button" data-q="' + esc(q) + '">' + esc(q) + "</button>").join("") + "</div>";
    els.out.innerHTML = '<div class="scq-empty">' +
      (recent.length ? "🕐 آخر بحثك:" + chipRow(recent) : "") +
      "🔥 الأكثر بحثاً:" + chipRow(trending) + "</div>";
    els.out.querySelectorAll("[data-q]").forEach(b => b.addEventListener("click", () => {
      els.input.value = b.dataset.q; render(); els.input.focus();
    }));
  }

  function render() {
    const q = els.input.value.trim();
    if (!entries) { els.out.innerHTML = '<div class="scq-empty">عم حمّل فهرس البحث… ثواني وبيصير كل شي على جهازك ⚡</div>'; return; }
    if (!q) { els.sug.hidden = true; emptyState(); return; }
    const sugs = suggest(entries, q, filter);
    if (sugs.length) {
      els.sug.hidden = false;
      els.sug.innerHTML = sugs.map((s, i) =>
        '<button type="button" data-i="' + i + '">🔍 <span>' + bdi(esc(s.label)) + "</span></button>").join("");
      els.sug.querySelectorAll("button").forEach(b => b.addEventListener("click", () => {
        const s = sugs[+b.dataset.i];
        if (!s.entry) { els.input.value = s.query; render(); els.input.focus(); return; }
        saveRecent(q);
        location.href = resultHref(s.entry);
      }));
    } else els.sug.hidden = true;

    const res = searchEntries(entries, q, filter);
    const dym = didYouMean(q);
    const dymHtml = dym
      ? '<div class="scq-dym"><span>قصدك:</span><button type="button" data-dym="' + esc(dym.query) + '">' + bdi(esc(dym.to)) + "؟</button></div>"
      : "";
    if (!res.length) {
      els.out.innerHTML = dymHtml + '<div class="scq-empty">ما لقينا شي عن «' + esc(q) + '» 😅<br>جرّب كلمة أقصر، أو مصطلح بالإنجليزي، أو اسم المادة.</div>';
      wireDym();
      return;
    }
    const guest = isGuest();
    els.out.innerHTML = dymHtml + res.map(e =>
      '<a class="scq-res" href="' + esc(resultHref(e)) + '">' +
      '<div class="scq-meta">' + TYPE_LABEL[e.type] + ' · <span class="scq-course">' + esc(e.courseName) +
      ' <bdi class="scq-code" dir="ltr">' + esc(e.course) + "</bdi></span>" +
      (e.locked && guest ? ' <span class="scq-lock">🔑 للمسجّلين · مجاناً</span>' : "") + "</div>" +
      '<div class="scq-t">' + bdi(esc(e.title)) + "</div>" +
      (e.type !== "q" ? '<div class="scq-s">' + snippet(e, q, dym && dym.query) + "</div>" : "") +
      "</a>").join("");
    els.out.querySelectorAll("a.scq-res").forEach(a =>
      a.addEventListener("click", () => saveRecent(q)));
    wireDym();
  }
  function wireDym() {
    const b = els.out.querySelector("[data-dym]");
    if (b) b.addEventListener("click", () => { els.input.value = b.dataset.dym; render(); els.input.focus(); });
  }

  function loadIndex() {
    if (entries) return Promise.resolve();
    if (!loading) {
      const preset = window.SC_SEARCH_INDEX;
      loading = (preset ? Promise.resolve(preset)
        : Promise.all([0,1,2,3,4].map(i =>
            fetch(HUB + "assets/search-index-" + i + ".json?v=20261220search")
              .then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })))
            .then(parts => Object.assign({}, parts[0],
              { entries: parts.flatMap(x => x.entries || []) })))
        .then(idx => {
          entries = prepare(idx);
          if (idx.trending && idx.trending.length) { trending = idx.trending; TRENDING = idx.trending; }
        })
        .catch(() => {
          loading = null;
          if (els) els.out.innerHTML = '<div class="scq-empty">ما قدرنا نحمّل فهرس البحث 😅 شيّك النت وجرّب مرة تانية.</div>';
        });
    }
    return loading;
  }
  function close() { if (els) els.ov.hidden = true; }
  function open(hub) {
    HUB = hub || HUB;
    build();
    els.ov.hidden = false;
    render();
    loadIndex().then(render);
    setTimeout(() => els.input.focus(), 60);
  }
  window.SCSearch = { open, close };
})();
