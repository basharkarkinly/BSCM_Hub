/*
 * Support Channel — نسخة للطباعة (print.html)
 *
 * print.html?c=BFB401        ← المقرر كامل
 * print.html?c=BFB401&ch=3   ← الفصل 3 لحالو
 *
 * ما في أي محتوى جديد: الصفحة بتقرا يلي موجود بالمقرر وبترتّبو للورق.
 * - الشرح: كل .block من صفحة الدرس وأجزائها (chapter-N-part-K.html) بالترتيب، مع الأمثلة المحلولة مفتوحة.
 *   الألعاب والمختبرات والأزرار والنقاش بينشالوا (هنن بالأصل أماكن فاضية بتتعبّى بالـJS).
 * - ورا كل فصل: أسئلة الفصل (assets/data/chN-questions.js) مع الجواب الصح وليش، و📖 رقم الصفحة بالكتاب.
 * - بآخر المقرر كامل: «صِل بخط» من جولات لعبة الوصل (إذا موجودة بالمرجع السريع)، مع الحل.
 * - الزائر: الفصل الأول بس (متل تجربة الزوار). المقرر كامل للمسجّلين.
 */
(function () {
  "use strict";
  var qs = new URLSearchParams(location.search);
  var CODE = (qs.get("c") || "").replace(/[^A-Za-z0-9_\-]/g, "");
  var ONLY = parseInt(qs.get("ch"), 10) || 0;
  var FULL = qs.get("full") === "1";
  var SEG_BLOCK = qs.get("seg") === "block";            // تجربة: مثال واحد لكل block بدل لكل عنوان فرعي
  var QMAX = parseInt(qs.get("qmax"), 10) || 0;         // تجربة: سقف أسئلة لكل فصل (الدورات أول)   // الافتراضي: ملخص (مثال محلول واحد لكل فكرة). full=1 ← الشرح كامل
  var BASE = new URL("courses/" + CODE + "/", location.href).href;
  var CSS_V = "20261212a";
  var $ = function (id) { return document.getElementById(id); };
  var LETTERS = ["أ", "ب", "ج", "د", "هـ", "و"];

  function status(html) { var s = $("pv-status"); s.innerHTML = html; s.hidden = !html; }
  function addCss(href) {
    var l = document.createElement("link"); l.rel = "stylesheet"; l.href = href;
    document.head.appendChild(l);
    return new Promise(function (ok) { l.onload = l.onerror = ok; });
  }
  function getText(url) {
    return fetch(url, { cache: "no-cache" }).then(function (r) { if (!r.ok) throw new Error(r.status + " " + url); return r.text(); });
  }
  function getDoc(url) { return getText(url).then(function (t) { return new DOMParser().parseFromString(t, "text/html"); }); }
  /* ملفات البيانات JS عادية (const X = [...]) — منشغّلها بدالة معزولة ومنرجّع الأسماء يلي بدنا ياها */
  function runData(text, names) {
    try { return new Function(text + "\n;return {" + names.map(function (n) { return n + ":(typeof " + n + "!=='undefined'?" + n + ":null)"; }).join(",") + "};")(); }
    catch (e) { return {}; }
  }

  /* ---------- تنظيف الشرح للورق ---------- */
  var DROP = "script,style,button,input,select,textarea,iframe,canvas,noscript,.lab,.part-grid,.quiz-container,#comments,.next-actions,.sol-hint,.cue-tap,.cue-ref";
  function fixUrls(root, pageUrl) {
    root.querySelectorAll("[src]").forEach(function (e) { e.setAttribute("src", new URL(e.getAttribute("src"), pageUrl).href); });
    root.querySelectorAll("a[href]").forEach(function (a) {
      var h = a.getAttribute("href");
      if (/^#/.test(h)) { a.removeAttribute("href"); return; }   // روابط داخل الصفحة ما إلها معنى عالورق
      a.setAttribute("href", new URL(h, pageUrl).href);
    });
  }
  function swapTag(el, tag, cls) {
    var n = document.createElement(tag);
    for (var i = 0; i < el.attributes.length; i++) n.setAttribute(el.attributes[i].name, el.attributes[i].value);
    n.classList.add(cls);
    while (el.firstChild) n.appendChild(el.firstChild);
    el.parentNode.replaceChild(n, el);
    return n;
  }
  function hasContent(e) {
    return (e.textContent || "").replace(/\s+/g, "").length > 0 || e.querySelector("img,svg,table");
  }
  function clean(node, pageUrl) {
    node.querySelectorAll(DROP).forEach(function (e) { e.remove(); });
    node.querySelectorAll("[onclick]").forEach(function (e) { e.removeAttribute("onclick"); });
    // details (الحلول المطوية) → div عادي مفتوح: الورق ما فيه كبس، وهيك كمان بينقسم عادي بين الصفحات
    node.querySelectorAll("summary").forEach(function (sm) { swapTag(sm, "div", "pv-summary"); });
    node.querySelectorAll("details").forEach(function (d) { swapTag(d, "div", "pv-details"); });
    // أماكن الألعاب الفاضية (div بـ id وبلا محتوى) وأي عنصر فضي بعد الشيل
    var again = true;
    while (again) {
      again = false;
      node.querySelectorAll("div,section,span,p,ul,ol,li,h3,h4").forEach(function (e) {
        if (!hasContent(e) && !e.querySelector("br,hr")) { e.remove(); again = true; }
      });
    }
    fixUrls(node, pageUrl);
    return node;
  }
  function blockIsEmpty(b) {
    var t = b.cloneNode(true);
    t.querySelectorAll("h2").forEach(function (h) { h.remove(); });
    return (t.textContent || "").replace(/\s+/g, "").length < 25 && !t.querySelector("img,svg,table");
  }

  /* ---------- الملخص: مثال واحد لكل فكرة ---------- */
  function isTrap(e) { var t = (e.textContent || "").trim(); return /^⚠|فخ امتحان|فخ:/.test(t.slice(0, 30)); }
  function isWorked(e) { return e.classList.contains("pv-details") && !!e.querySelector(".sol,.sol-step,.qx-s,.calc,table"); }
  var EX_SEL = ".idea-ex,.story,.pv-details,.example,.worked,.ex-box";
  function summarize(block) {
    // التفصيل المرجعي الاختياري (📚) بينشال بالملخص
    block.querySelectorAll(".pv-details").forEach(function (d) {
      var sm = d.querySelector(".pv-summary"); if (sm && /^📚/.test(sm.textContent.trim())) d.remove();
    });
    var seg = 0, groups = {};
    var all = block.querySelectorAll("*");
    for (var i = 0; i < all.length; i++) {
      var e = all[i];
      if (e.tagName === "H3") { if (!SEG_BLOCK) seg++; continue; }
      if (!e.matches(EX_SEL) || isTrap(e)) continue;
      if (e.parentElement && e.parentElement.closest(EX_SEL)) continue;   // جوّا مثال تاني
      (groups[seg] = groups[seg] || []).push(e);
    }
    Object.keys(groups).forEach(function (k) {
      var g = groups[k], keep = null;
      for (var j = 0; j < g.length; j++) if (isWorked(g[j])) { keep = g[j]; break; }
      if (!keep) keep = g[0];
      g.forEach(function (e) { if (e !== keep) e.remove(); });
    });
    return block;
  }

  /* ---------- الفصل ---------- */
  function partLinks(doc, n) {
    var re = new RegExp("^chapter-" + n + "-part-(\\d+)\\.html$"), seen = {}, out = [];
    doc.querySelectorAll("a[href]").forEach(function (a) {
      var h = (a.getAttribute("href") || "").split("#")[0].split("?")[0];
      if (re.test(h) && !seen[h]) { seen[h] = 1; out.push(h); }
    });
    return out.sort(function (a, b) { return +re.exec(a)[1] - +re.exec(b)[1]; });
  }
  function takeBlocks(doc, pageUrl, into, keepAll) {
    var n = 0;
    doc.querySelectorAll(FULL || keepAll ? ".chapter-intro-box, .block" : ".block").forEach(function (b) {
      if (b.parentElement && b.parentElement.closest(".block")) return;
      var c = clean(document.importNode(b, true), pageUrl);
      if (!FULL && !keepAll && c.classList.contains("block")) summarize(c);
      if (c.classList.contains("block") && blockIsEmpty(c)) return;
      into.appendChild(c); n++;
    });
    return n;
  }
  function loadChapter(ch) {
    var lessonUrl = new URL(ch.href, BASE).href;
    var lessonDir = new URL("./", lessonUrl).href;
    return getDoc(lessonUrl).then(function (doc) {
      noteMath(doc, lessonUrl);
      var sec = document.createElement("section"); sec.className = "pv-chapter"; sec.id = "pv-ch" + ch.num;
      var eb = doc.querySelector(".lesson-header .eyebrow"), intro = doc.querySelector(".lesson-header p");
      sec.innerHTML = '<header class="pv-ch-head"><div class="pv-ch-n">' + (eb ? eb.innerHTML : "الفصل " + ch.num) +
        '</div><h1>' + ch.title + '</h1></header>';
      if (intro && FULL) { var p = clean(document.importNode(intro, true), lessonUrl); p.className = "pv-intro"; sec.appendChild(p); }
      takeBlocks(doc, lessonUrl, sec);
      var parts = partLinks(doc, ch.num);
      return Promise.all(parts.map(function (h) { return getDoc(lessonDir + h).catch(function () { return null; }); })).then(function (docs) {
        docs.forEach(function (d, i) {
          if (!d) return;
          var url = lessonDir + parts[i];
          var h1 = d.querySelector(".lesson-header h1"), ebp = d.querySelector(".lesson-header .eyebrow");
          var ph = document.createElement("h2"); ph.className = "pv-part";
          ph.innerHTML = (ebp ? ebp.textContent.trim() + ": " : "") + (h1 ? h1.innerHTML : parts[i]);
          sec.appendChild(ph);
          takeBlocks(d, url, sec);
        });
        return sec;
      });
    });
  }

  /* ---------- الصيغ الرياضية (KaTeX) — بالمقررات يلي بتستعملها بس (GMA401، GMA403) ---------- */
  var MATH = null;
  function noteMath(doc, pageUrl) {
    if (MATH) return;
    var js = [].slice.call(doc.querySelectorAll("script[src*='katex']")).map(function (e) { return new URL(e.getAttribute("src"), pageUrl).href; });
    if (!js.length) return;
    var css = [].slice.call(doc.querySelectorAll("link[href*='katex']")).map(function (e) { return new URL(e.getAttribute("href"), pageUrl).href; });
    MATH = { js: js, css: css };
  }
  function loadMath() {
    if (!MATH) return Promise.resolve();
    MATH.css.forEach(addCss);
    return MATH.js.reduce(function (p, src) {
      return p.then(function () { return new Promise(function (ok) { var s = document.createElement("script"); s.src = src; s.onload = s.onerror = ok; document.head.appendChild(s); }); });
    }, Promise.resolve());
  }
  function renderMath(el) {
    if (!MATH || typeof window.renderMathInElement !== "function") return;
    try {
      window.renderMathInElement(el, { delimiters: [{ left: "$$", right: "$$", display: true }, { left: "\\(", right: "\\)", display: false }],
        throwOnError: false, ignoredTags: ["script", "noscript", "style", "textarea", "pre", "code"] });
    } catch (e) {}
  }

  /* ---------- الأسئلة ---------- */
  function loadQuestions(ch) {
    var v = ch.key.toUpperCase() + "_POOL";
    return getText(BASE + "assets/data/" + ch.key + "-questions.js").then(function (t) {
      var l = runData(t, [v])[v] || [];
      if (QMAX && l.length > QMAX) {
        var bank = l.filter(function (q) { return q.origin === "bank"; }), rest = l.filter(function (q) { return q.origin !== "bank"; });
        var pick = bank.concat(rest).slice(0, QMAX);
        l = l.filter(function (q) { return pick.indexOf(q) >= 0; });   // منحافظ عالترتيب الأصلي
      }
      return l;
    })
      .catch(function () { return []; });
  }
  function correctText(q) {
    if (q.type === "tf") return q.answer ? "صح ✔" : "خطأ ✘";
    var i = q.answerIndex; return (LETTERS[i] || "") + ") " + (q.options || [])[i];
  }
  function pageTag(q) { return q.ref && q.ref.page ? '<span class="pv-page">📖 ص ' + q.ref.page + '</span>' : ""; }
  function renderQuestions(ch, list, keyAtEnd) {
    var box = document.createElement("section"); box.className = "pv-qs";
    var h = '<h2 class="pv-qs-title">📝 أسئلة الفصل ' + ch.num + (keyAtEnd ? "" : " وأجوبتها") + ' <small>(' + list.length + ' سؤال)</small></h2>';
    if (!keyAtEnd) h += '<p class="pv-qs-note">الجواب الصح معلّم بـ ✔، وتحتو ليش هو الصح، ورقم الصفحة بالكتاب لترجع للفكرة.</p>';
    h += '<ol class="pv-qlist">';
    list.forEach(function (q) {
      h += '<li class="pv-q"><div class="pv-qt">' + q.question + (q.type === "tf" ? ' <span class="pv-tf">(صح / خطأ)</span>' : "") + '</div>';
      if (q.type !== "tf" && q.options) {
        h += '<ol class="pv-opts">';
        q.options.forEach(function (o, i) {
          var ok = !keyAtEnd && i === q.answerIndex;
          h += '<li class="' + (ok ? "ok" : "") + '"><span class="pv-l">' + (LETTERS[i] || i + 1) + ')</span> ' + o + (ok ? " ✔" : "") + '</li>';
        });
        h += '</ol>';
      }
      if (!keyAtEnd) {
        // الاختيار من متعدد: الجواب معلّم ✔ بالخيارات، فما منعيدو (ورق أقل)
        if (q.type === "tf") h += '<div class="pv-ans"><b>الجواب: ' + correctText(q) + '</b>' + pageTag(q) + '</div>';
        if (q.explanation) h += '<div class="pv-why">💡 ليش: ' + (q.type === "tf" ? "" : pageTag(q) + " ") + q.explanation + '</div>';
        else if (q.type !== "tf") h += '<div class="pv-why">' + pageTag(q) + '</div>';
      }
      h += '</li>';
    });
    h += '</ol>';
    if (keyAtEnd) {
      h += '<div class="pv-key"><h3>🔑 مفتاح الأجوبة — الفصل ' + ch.num + '</h3><ol class="pv-klist">';
      list.forEach(function (q) {
        h += '<li><b>' + correctText(q) + '</b>' + pageTag(q) + (q.explanation ? '<div class="pv-why">' + q.explanation + '</div>' : "") + '</li>';
      });
      h += '</ol></div>';
    }
    box.innerHTML = h;
    box.querySelectorAll("a[href]").forEach(function (a) { a.removeAttribute("href"); });
    return box;
  }

  /* ---------- صفحات المراجعة (القوانين، «إذا شفت هيك»…) إذا موجودة بالمقرر ---------- */
  var EXTRA_PAGES = ["quick-reference.html", "cues.html", "cheat-sheet.html"];
  function loadExtras() {
    return Promise.all(EXTRA_PAGES.map(function (f) {
      var url = BASE + "pages/" + f;
      return fetch(url, { cache: "no-cache" }).then(function (r) { return r.ok ? r.text() : null; }).then(function (t) {
        if (!t) return null;
        var doc = new DOMParser().parseFromString(t, "text/html");
        var sec = document.createElement("section"); sec.className = "pv-chapter pv-extra";
        var h1 = doc.querySelector(".lesson-header h1") || doc.querySelector("h1");
        sec.innerHTML = '<header class="pv-ch-head"><div class="pv-ch-n">مراجعة عامة</div><h1>' + (h1 ? h1.innerHTML : f) + '</h1></header>';
        return takeBlocks(doc, url, sec, true) ? sec : null;
      }).catch(function () { return null; });
    })).then(function (l) { return l.filter(Boolean); });
  }

  /* ---------- صِل بخط ---------- */
  function loadMatching() {
    return getDoc(BASE + "pages/quick-reference.html").then(function (doc) {
      var srcs = [].slice.call(doc.querySelectorAll("script[src]")).map(function (s) { return s.getAttribute("src"); })
        .filter(function (s) { return /data\/matching[^\/]*\.js/.test(s); });
      return Promise.all(srcs.map(function (s) { return getText(new URL(s, BASE + "pages/").href).catch(function () { return ""; }); }));
    }).then(function (texts) {
      var rounds = [];
      texts.forEach(function (t) {
        var names = [], re = /(?:^|\n)\s*(?:const|let|var)\s+([A-Za-z_$][\w$]*)\s*=\s*\[/g, m;
        while ((m = re.exec(t))) names.push(m[1]);
        if (!names.length) return;
        var got = runData(t, names);
        names.forEach(function (n) {
          var r = got[n];
          if (Array.isArray(r) && r.length >= 3 && r.every(function (x) { return x && x.left != null && x.right != null; })) rounds.push(r);
        });
      });
      return rounds;
    }).catch(function () { return []; });
  }
  function shuffleIdx(n, seed) {   // خلط ثابت (نفس الورقة كل مرة)
    var a = []; for (var i = 0; i < n; i++) a.push(i);
    var s = seed || 7;
    for (var j = n - 1; j > 0; j--) { s = (s * 9301 + 49297) % 233280; var k = Math.floor(s / 233280 * (j + 1)); var t = a[j]; a[j] = a[k]; a[k] = t; }
    // ما بدنا ولا عنصر بمكانو (لحتى ما يكون الجواب عالخط المستقيم)
    for (var x = 0; x < n; x++) if (a[x] === x) { var y = (x + 1) % n; var tt = a[x]; a[x] = a[y]; a[y] = tt; }
    return a;
  }
  function renderMatching(rounds) {
    var sec = document.createElement("section"); sec.className = "pv-chapter pv-match";
    var h = '<header class="pv-ch-head"><div class="pv-ch-n">تمرين على الورق</div><h1>🔗 صِل بخط</h1></header>' +
      '<p class="pv-intro">صِل كل عبارة باليمين بالمعنى أو القانون يلي بيناسبها باليسار بخط. الحل بآخر الصفحة.</p>';
    var keys = [];
    rounds.forEach(function (r, ri) {
      var order = shuffleIdx(r.length, ri + 3), key = [];
      h += '<div class="pv-mround"><h3>الجولة ' + (ri + 1) + '</h3><table class="pv-mtable">';
      for (var i = 0; i < r.length; i++) {
        h += '<tr><td class="pv-ml"><b>' + (i + 1) + '.</b> ' + r[i].left + '</td><td class="pv-dot">●</td><td class="pv-gap"></td><td class="pv-dot">●</td>' +
          '<td class="pv-mr"><b>' + LETTERS.concat(["ز", "ح", "ط", "ي", "ك", "ل"])[i] + '.</b> ' + r[order[i]].right + '</td></tr>';
      }
      for (var k = 0; k < r.length; k++) key.push((k + 1) + "-" + LETTERS.concat(["ز", "ح", "ط", "ي", "ك", "ل"])[order.indexOf(k)]);
      keys.push('<b>الجولة ' + (ri + 1) + ':</b> ' + key.join(" · "));
      h += '</table></div>';
    });
    h += '<div class="pv-key"><h3>🔑 الحل</h3><p>' + keys.join("<br>") + '</p></div>';
    sec.innerHTML = h;
    return sec;
  }

  /* ---------- الغلاف ---------- */
  function cover(chs, title) {
    var c = document.createElement("section"); c.className = "pv-cover";
    var h = '<img src="assets/img/support-channel-logo.png" alt="Support Channel" class="pv-cover-logo">' +
      '<div class="pv-cover-site">Support Channel</div>' +
      '<h1>' + title + '</h1>' +
      '<div class="pv-cover-sub">' + (FULL ? "الشرح كامل" : "ملخص") + " للطباعة · " + (ONLY ? "فصل واحد" : "المقرر كامل") + '</div>';
    if (!ONLY) {
      h += '<ol class="pv-toc">';
      chs.forEach(function (ch) { h += '<li><span>الفصل ' + ch.num + '</span> ' + ch.title + '</li>'; });
      h += '</ol>';
    }
    h += '<p class="pv-cover-note">🔔 هالنسخة للمراجعة، وما بتغني عن الدراسة من الكتاب (المقرر الأساسي).<br>' +
      'لما تخلص الملخص، روح تدرّب بالأسئلة والتمارين مباشرة على المنصة: <b>basharkarkinly.github.io/BSCM_Hub</b></p>';
    c.innerHTML = h;
    return c;
  }

  /* ---------- التشغيل ---------- */
  var built = false;
  function build(isGuest) {
    if (built) return; built = true;
    document.body.classList.remove("guard");
    if (!CODE) { status("ما في مقرر محدد."); return; }
    if (isGuest && ONLY !== 1) {
      status('🔒 طباعة ' + (ONLY ? "هالفصل" : "المقرر كامل") + ' للمسجّلين. التسجيل مجاني وبياخد دقيقة.<br>' +
        '<a class="pv-print" href="login.html?next=' + encodeURIComponent(location.href) + '">🔑 سجّل مجاناً</a> ' +
        '<a href="print.html?c=' + CODE + '&ch=1">أو اطبع الفصل الأول ←</a>');
      $("pv-tools").hidden = true;
      return;
    }
    Promise.all([
      getText(BASE + "assets/data/course-manifest.js"),
      addCss(BASE + "assets/style.css?v=" + CSS_V),
      addCss(BASE + "assets/extras.css?v=" + CSS_V)
    ]).then(function (r) {
      // print.css لازم يضل آخر وحدة (بعد تنسيقات المقرر)
      var pc = document.querySelector('link[href*="assets/print.css"]'); if (pc) document.head.appendChild(pc);
      return r[0];
    }).then(function (manText) {
      var man = runData(manText, ["COURSE_TITLE", "COURSE_CHAPTERS"]);
      var all = man.COURSE_CHAPTERS || [];
      var chs = ONLY ? all.filter(function (c) { return c.num === ONLY; }) : all;
      if (!chs.length) throw new Error("no chapters");
      var title = man.COURSE_TITLE || CODE;
      document.title = "🖨 " + (ONLY ? "الفصل " + ONLY + " — " : "") + title + " | Support Channel";
      $("pv-head-course").textContent = title + (ONLY ? " · الفصل " + ONLY : "");
      $("pv-what").textContent = "🖨 " + (ONLY ? "الفصل " + ONLY + ": " + chs[0].title : title + " — المقرر كامل");
      status("⏳ عم نجهّز " + chs.length + (chs.length > 1 ? " فصول" : " فصل") + "…");
      var jobs = chs.map(function (ch) {
        return Promise.all([loadChapter(ch), loadQuestions(ch)]).then(function (r) { return { ch: ch, sec: r[0], qs: r[1] }; });
      });
      return Promise.all([Promise.all(jobs), ONLY ? Promise.resolve([]) : loadMatching(), ONLY ? Promise.resolve([]) : loadExtras()]).then(function (r) {
        return loadMath().then(function () { return { title: title, chs: chs, parts: r[0], rounds: r[1], extras: r[2] }; });
      });
    }).then(function (data) {
      var doc = $("pv-doc");
      doc.appendChild(cover(data.chs, data.title));
      function renderAll() {
        doc.querySelectorAll(".pv-chapter, .pv-qs, .pv-match").forEach(function (e) { e.remove(); });
        var showQ = $("pv-q").checked, atEnd = $("pv-key").checked;
        data.parts.forEach(function (p) {
          doc.appendChild(p.sec);
          if (showQ && p.qs.length) doc.appendChild(renderQuestions(p.ch, p.qs, atEnd));
        });
        data.extras.forEach(function (x) { doc.appendChild(x); });
        if (data.rounds.length) doc.appendChild(renderMatching(data.rounds));
        renderMath(doc);
      }
      renderAll();
      $("pv-q").onchange = function () { $("pv-key").disabled = !this.checked; renderAll(); };
      $("pv-key").onchange = renderAll;
      $("pv-full").checked = FULL;
      $("pv-full").onchange = function () { var u = new URL(location.href); if (this.checked) u.searchParams.set("full", "1"); else u.searchParams.delete("full"); location.href = u.href; };
      $("pv-sheet").hidden = false;
      status("");
      var imgs = [].slice.call(doc.querySelectorAll("img")).filter(function (i) { return !i.complete; });
      return Promise.all(imgs.map(function (i) { return new Promise(function (ok) { i.onload = i.onerror = ok; }); }));
    }).then(function () {
      var b = $("pv-print"); b.disabled = false; b.onclick = function () { window.print(); };
      if (!FULL && qs.get("cols") !== "1") document.body.classList.add("pv-cols2");   // الملخص: الشرح بعمودين
      document.body.classList.add("pv-ready");
      if (qs.get("auto") === "1") setTimeout(function () { window.print(); }, 300);
    }).catch(function (e) {
      status("😕 ما قدرنا نجهّز النسخة. جرّب كمان شوي، وإذا ضلّت المشكلة احكينا من زر الدعم.");
      if (window.console) console.error(e);
    });
  }

  if (window.SCShell) {
    SCShell.init({ greet: false, guest: function () { build(true); }, onReady: function () { build(false); } });
  } else build(false);
})();
