/* متتبع مقررات الطالب — صفحة المقررات والأسبقيات، وبطاقة صغيرة بالرئيسية */
(function () {
  "use strict";
  var SUBJECTS = [["GMA401","الرياضيات","shared",5,[],true,"GMA401"],["GMA402","الإحصاء والاحتمالات","shared",5,[],true,"GMA402"],["GBS301","التعليم الإلكتروني","shared",4,[],false,"GBS301"],["GBS302","مهارات الحاسوب","shared",4,[],false,"GBS302"],["GBL401","قانون الأعمال","shared",4,[],true,"GBL401"],["GMA403","الرياضيات الاقتصادية والإدارية","shared",5,["GMA401","GMA402"],true,"GMA403"],["GBS303","تحضير السيرة المهنية","shared",2,[],false,"GBS303"],["GBS504","تطبيقات حاسوبية في الإدارة","shared",5,["GMA401","GBS302","GMA402"],true,"GBS504"],["GRM501","مناهج البحث العلمي","shared",5,["BMK401","BHR401","BQM501","BFB401"],true,"GRM501"],["Eng1","اللغة الإنكليزية مستوى 1","shared",3,[],false,"Eng1"],["Eng2","اللغة الإنكليزية مستوى 2","shared",3,["Eng1"],true,"ENG_L2"],["Eng3","اللغة الإنكليزية مستوى 3","shared",3,["Eng2"],true,"ENG_L3"],["Eng4","اللغة الإنكليزية مستوى 4","shared",3,["Eng3"],false,"Eng4"],["Eng5","اللغة الإنكليزية مستوى 5","shared",3,["Eng4"],false,"Eng5"],["BAC401","مبادئ محاسبة (1)","shared",5,[],true,"BAC401"],["BMN401","أساسيات الإدارة","shared",4,[],true,"BMN401"],["BEC401","تاريخ الفكر الاقتصادي","shared",5,[],false,"BEC401"],["BMK401","مدخل إلى التسويق","shared",5,["BMN401"],true,"BMK401"],["BEC402","الاقتصاد الجزئي","shared",5,["GMA401","BEC401"],true,"BEC402"],["BHR401","إدارة الموارد البشرية","shared",5,["BMN401"],true,"BHR401"],["BAC402","مبادئ محاسبة (2)","shared",5,["BAC401"],true,"BAC402"],["BEC403","الاقتصاد الكلي","shared",5,["BEC402"],true,"BEC403"],["BMK502","سلوك المستهلك","shared",5,["BMK401"],true,"BMK502"],["BQM501","إدارة العمليات","shared",5,["GMA403","BMN401"],true,"BQM501"],["BHR502","السلوك التنظيمي","shared",5,["BHR401"],false,"BHR502"],["BFB401","مبادئ الإدارة المالية","shared",5,["BMN401","BAC402"],true,"BFB401"],["BMN502","إدارة التفاوض","shared",6,["BHR502","Eng3"],true,"BMN502"],["BMN503","نظرية المنظمة","shared",5,["BMN401"],true,"BMN503"],["BFB502","المالية العامة","shared",6,["BEC403","BFB401"],false,"BFB502"],["BQM502","بحوث العمليات","shared",6,["BQM501"],true,"BQM502"],["BQM603","نظرية القرارات","shared",5,["BQM502","GMA403"],false,"BQM603"],["BMN504","نظم المعلومات الإدارية","shared",5,["BMK401","BHR401","BQM501","BFB401","GBS504"],true,"BMN504"],["BMN505","إدارة الجودة","shared",5,["BMK401","BHR401","BQM501","BFB401"],false,"BMN505"],["BMN606","الإدارة الاستراتيجية","shared",5,["BMK401","BHR401","BFB401","BQM501"],true,"BMN606"],["BMN507","إدارة الأعمال الإلكترونية","shared",6,["BMN504","Eng3"],true,"BMN507"],["BMN508","المسؤولية الاجتماعية للشركات وأخلاقيات العمل","shared",5,["BMK401","BHR401","BQM501","BFB401"],false,"BMN508"],["BAC506","المحاسبة الإدارية","shared",5,["BAC402"],true,"BAC506"],["BMN609","إدارة الأزمات","shared",5,["BMK401","BHR401","BQM501","BFB401"],true,"BMN609"],["BAC607","دراسات الجدوى الاقتصادية","shared",5,["BQM603","BAC506","BEC403","BMN508","GBL401"],true,"BAC607"],["BQM604","تحليل البيانات","shared",6,["GRM501"],true,"BQM604"],["BMN610","ريادة الأعمال","shared",5,["BAC607"],false,"BMN610"],["BQM607","إدارة المشاريع","shared",5,["BAC607"],true,"BQM607"],["BAC504","محاسبة مالية للشركات","hrmkt",5,["BAC402"],true,"BAC504"],["BMK603","تسويق الخدمات","marketing",5,["BMK502"],false,"BMK603"],["BMK604","إدارة المنتج والعلامة التجارية","marketing",5,["BMK502"],false,"BMK604"],["BMK605","إدارة المبيعات","marketing",5,["BMK502"],false,"BMK605"],["BMK606","التسعير والتوزيع","marketing",5,["BMK502"],false,"BMK606"],["BMK607","الاتصالات التسويقية المتكاملة","marketing",6,["BMK502"],false,"BMK607"],["BMK608","التسويق الإلكتروني","marketing",6,["BMK607","BMN507"],false,"BMK608"],["BMK609","إدارة العلاقات العامة","marketing",5,["BMK607"],false,"BMK609"],["BMK610","التسويق الاستراتيجي","marketing",5,["BMN606","BMK604","BMK606"],false,"BMK610"],["BMK612","التسويق الدولي","marketing",6,["BMK604","BMK607","BMK606","BMK603"],true,"BMK612"],["BMK611","التسويق نحو منظمات الأعمال","marketing",6,["BMK604","BMK606","Eng3"],false,"BMK611"],["PMK601","مشروع تخرج اختصاص تسويق","marketing",12,["BQM604","BMK607"],false,"PMK601"],["BHR603","علم النفس الإداري والصناعي","hr",5,["BHR401"],false,"BHR603"],["BHR604","التدريب والتطوير","hr",5,["BHR401"],false,"BHR604"],["BHR605","إدارة التوظيف","hr",5,["BHR401"],true,"BHR605"],["BHR606","القيادة الإدارية","hr",5,["BHR401"],true,"BHR606"],["BHR607","إدارة المسار المهني","hr",6,["BHR604","Eng3"],false,"BHR607"],["BHR608","الإدارة الاستراتيجية للموارد البشرية","hr",6,["BHR606","BHR605","BMN606","Eng3"],false,"BHR608"],["BHR609","إدارة المعرفة ورأس المال الفكري","hr",6,["BHR606","BHR604"],false,"BHR609"],["BHR610","إدارة فرق العمل","hr",5,["BHR606"],false,"BHR610"],["BHR6011","إدارة التنوع","hr",6,["BHR608","BHR610"],false,"BHR6011"],["BHR6012","اتجاهات حديثة في إدارة الموارد البشرية","hr",5,["BHR608"],false,"BHR6012"],["PHR601","مشروع تخرج اختصاص إدارة موارد بشرية","hr",12,["BQM604","BHR608"],false,"PHR601"],["BAC603","محاسبة شركات الأشخاص","finance",5,["BAC402"],true,"BAC603"],["BFB503","الإدارة المالية للشركات","finance",5,["BFB401"],false,"BFB503"],["BAC605","محاسبة شركات الأموال","finance",5,["BAC603"],false,"BAC605"],["BFB604","إدارة مؤسسات مالية","finance",5,["BFB401"],false,"BFB604"],["BFB605","تحليل مالي","finance",6,["BFB401","Eng3"],false,"BFB605"],["BFB606","مالية دولية","finance",6,["BEC403","BFB503","Eng3"],false,"BFB606"],["BFB607","خدمات مصرفية","finance",6,["BFB401"],false,"BFB607"],["BFB608","مالية إسلامية","finance",5,["BFB503"],false,"BFB608"],["BFB609","إدارة أسواق مالية","finance",6,["BFB606","BFB605"],false,"BFB609"],["BAC608","محاسبة متوسطة 1","finance",5,["BAC605"],false,"BAC608"],["BAC609","محاسبة متوسطة 2","finance",5,["BAC608"],true,"BAC609"],["BFB610","إدارة المخاطر الائتمانية","finance",5,["BFB607"],false,"BFB610"],["PFB601","مشروع تخرج اختصاص مالية ومصارف","finance",12,["BQM604","BFB605"],false,"PFB601"]].map(function (a) {
    return { code:a[0], name:a[1], spec:a[2], hours:a[3], pre:a[4], hasSummary:!!a[5], link:a[6] };
  });
  var NAMES = { shared:"مواد مشتركة", finance:"مالية ومصارف", hr:"موارد بشرية", marketing:"تسويق", hrmkt:"موارد بشرية وتسويق" };
  var TRACKS = [
    { id:"marketing", name:"تسويق" },
    { id:"hr", name:"موارد بشرية" },
    { id:"finance", name:"مالية ومصارف" }
  ];
  var BASIC = { GBS301:1, GBS302:1, GBS303:1 };
  var LANGUAGE = { Eng1:1, Eng2:1, Eng3:1, Eng4:1, Eng5:1 };
  var STORE_KEY = "myCoursesTracker1";
  var grid = document.getElementById("courses-grid");
  var trackerRoot = document.querySelector(".mc-tracker");
  var homeStats = document.getElementById("mc-home-stats");
  if (!trackerRoot && !homeStats) return;

  function esc(t) {
    return String(t == null ? "" : t).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")
      .replace(/"/g,"&quot;").replace(/'/g,"&#39;");
  }
  function byCode(code) { return SUBJECTS.find(function (c) { return c.code === code; }); }
  function cleanStore(raw) {
    var out = { spec:"", marks:{}, updatedAt:0 };
    if (!raw || typeof raw !== "object") return out;
    if (["finance","hr","marketing"].indexOf(raw.spec) >= 0) out.spec = raw.spec;
    if (raw.marks && typeof raw.marks === "object") {
      Object.keys(raw.marks).forEach(function (code) {
        if (byCode(code) && ["todo","sem","pass"].indexOf(raw.marks[code]) >= 0) out.marks[code] = raw.marks[code];
      });
    }
    out.updatedAt = Number(raw.updatedAt) || 0;
    return out;
  }
  var store = { spec:"", marks:{}, updatedAt:0 };
  try { store = cleanStore(JSON.parse(localStorage.getItem(STORE_KEY) || "null")); } catch (e) {}

  /* روابط الملخصات: أولاً من البطاقات الثابتة الموجودة بالصفحة، وبعدها من getCourses الحي.
     هيك أي مادة بينزل ملخصها وينضاف سطرها بالشيت بيظهر رابطها لحالو بلا تعديل يدوي. */
  var live = {};
  (grid ? grid.querySelectorAll("a.course-card[data-id]") : []).forEach(function (a) {
    var code = String(a.getAttribute("data-id") || "").trim();
    var title = a.querySelector("h3");
    if (code) live[code] = { title:title ? title.textContent.trim() : "", url:a.getAttribute("href") || "" };
  });
  SUBJECTS.forEach(function (c) {
    if (c.hasSummary && !live[c.link]) live[c.link] = { title:c.name, url:"courses/" + c.link + "/" };
  });
  var liveFromServer = false;

  function summaryOf(c) { return live[c.link] || live[c.code] || null; }
  function displayName(c) { var s = summaryOf(c); return (s && s.title) || c.name; }
  /* بلا علامة = المادة مو مضافة لخطة الطالب أصلاً. ما في شي بينضاف لحالو:
     الطالب بيضيف بس المواد يلي بدو ياها، وبيتحكم فيها من قلب البلوك. */
  function status(c) { return store.marks[c.code] || ""; }
  function inSpec(c) {
    return !store.spec || c.spec === "shared" || c.spec === store.spec ||
      (c.spec === "hrmkt" && (store.spec === "hr" || store.spec === "marketing"));
  }
  function visibleSubjects() { return SUBJECTS.filter(inSpec); }
  function groupOf(c) {
    if (BASIC[c.code]) return "basic";
    if (LANGUAGE[c.code]) return "language";
    if (c.spec === "shared") return "common";
    return "track";
  }

  var saveTimer = null;
  function setSyncNote(text) {
    var el = document.getElementById("mc-sync");
    if (el) el.textContent = text;
  }
  function saveLocal() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(store)); } catch (e) {}
  }
  function save() {
    store.updatedAt = Date.now();
    saveLocal();
    var s = window.SCAuth && SCAuth.getSession();
    if (!s || !s.token) { setSyncNote("محفوظ على جهازك · سجّل دخولك ليضل محفوظ بحسابك"); return; }
    setSyncNote("عم ينحفظ بحسابك…");
    clearTimeout(saveTimer);
    saveTimer = setTimeout(function () {
      SCAuth.api("saveMyCourses", { token:s.token, data:store }).then(function (res) {
        setSyncNote(res && res.ok ? "محفوظ بحسابك ✓" : "محفوظ على جهازك");
      }).catch(function () { setSyncNote("محفوظ على جهازك"); });
    }, 350);
  }

  /* مواد البلوك مع أزرار تحكم من قلب البلوك نفسه: نقل لبلوك تاني أو شيل من الخطة */
  var BLOCK_LABELS = { todo:"📌 بدي نزّلها", sem:"📚 منزّلها هالفصل", pass:"✅ رفعتها" };
  var NEXT = { todo:"sem", sem:"pass", pass:"todo" };
  var NEXT_LABELS = { todo:"منزّلها هالفصل", sem:"رفعتها", pass:"بدي نزّلها" };
  function blockItems(list, empty) {
    if (!list.length) return '<div class="mc-empty">' + esc(empty) + '</div>';
    return list.map(function (c) {
      var st = status(c);
      return '<div class="mc-item" draggable="true" data-code="' + esc(c.code) + '">' +
        '<button type="button" class="mc-item-name" data-detail="' + esc(c.code) + '">' +
        esc(c.code) + " • " + esc(displayName(c)) + " • " + c.hours + ' ساعات</button>' +
        '<div class="mc-item-actions">' +
        '<button type="button" class="mc-handle" data-drag="' + esc(c.code) + '" aria-label="اسحب ' + esc(displayName(c)) + ' لبلوك تاني" title="اسحب لبلوك تاني">⠿</button>' +
        '<button type="button" class="mc-status ' + st + '" data-cycle="' + esc(c.code) + '" aria-label="غيّر حالة ' + esc(displayName(c)) + ' إلى ' + NEXT_LABELS[st] + '">' +
        BLOCK_LABELS[st] + ' ← اكبس لتصير ' + NEXT_LABELS[st] + '</button>' +
        '<button type="button" data-mark="' + esc(c.code) + ':none">شيلها</button>' +
        "</div></div>";
    }).join("");
  }
  function markButtons(c) {
    var st = status(c);
    return '<div class="mc-markbtns">' +
      '<button type="button" class="' + (st === "todo" ? "on-todo" : "") + '" aria-pressed="' + (st === "todo") + '" data-mark="' + esc(c.code) + ':todo">بدي نزّلها</button>' +
      '<button type="button" class="' + (st === "sem" ? "on-sem" : "") + '" aria-pressed="' + (st === "sem") + '" data-mark="' + esc(c.code) + ':sem">منزّلها هالفصل</button>' +
      '<button type="button" class="' + (st === "pass" ? "on-pass" : "") + '" aria-pressed="' + (st === "pass") + '" data-mark="' + esc(c.code) + ':pass">رفعتها</button></div>' +
      (st ? '<button type="button" class="mc-remove" data-mark="' + esc(c.code) + ':none">شيلها من خطتي</button>' : "");
  }
  function card(c) {
    var st = status(c), sum = summaryOf(c);
    var lbl = { "":"مو مضافة لخطتك", todo:"📌 بدي نزّلها", sem:"📚 منزّلها هالفصل", pass:"✅ رفعتها" };
    var openText = (c.link === "ENG_L2" || c.link === "ENG_L3") ? "افتح التدريبات ←" : "افتح الملخص ←";
    return '<article class="course-card mc-card" data-id="' + esc(c.link) + '">' +
      '<span class="code-badge">' + esc(c.code) + '</span>' +
      '<button type="button" class="mc-title" data-detail="' + esc(c.code) + '">' + esc(displayName(c)) + '</button>' +
      '<div class="mc-meta">' + c.hours + ' ساعات' + (c.pre.length ? " • قبلها: " + esc(c.pre.join("، ")) : "") + '</div>' +
      '<div class="mc-badges"><span class="mc-badge ' + (st || "none") + '">' + lbl[st] + '</span>' +
      (sum ? "" : '<span class="mc-badge nosum">لسا ما إلها ملخص</span>') + '</div>' +
      (sum && sum.url ? '<a class="mc-open" href="' + esc(sum.url) + '">' + openText + '</a>' : "") +
      markButtons(c) + '</article>';
  }
  function placementCard() {
    var s = live.ENG_PT;
    if (!s) return "";
    return '<article class="course-card mc-card" data-id="ENG_PT"><span class="code-badge">ENG_PT</span>' +
      '<h3>' + esc(s.title || "English Placement Test") + '</h3>' +
      '<div class="mc-meta">تحديد مستوى الإنكليزي</div>' +
      '<a class="mc-open" href="' + esc(s.url || "courses/ENG_PT/") + '">افتح المقرر ←</a></article>';
  }
  function block(cls, icon, title, count, inner) {
    return '<section class="cg cg-' + cls + '"><div class="cg-head"><span class="cg-icon" aria-hidden="true">' + icon +
      '</span><h3>' + title + '</h3><span class="cg-count">' + count + '</span></div>' + inner + '</section>';
  }
  function matches(c, q) {
    if (!q) return true;
    return displayName(c).toLowerCase().indexOf(q) >= 0 || c.name.toLowerCase().indexOf(q) >= 0 ||
      c.code.toLowerCase().indexOf(q) >= 0;
  }

  function renderCourses() {
    if (!trackerRoot || !grid) return;
    var qEl = document.getElementById("mc-q");
    var q = qEl ? qEl.value.trim().toLowerCase() : "";
    var vis = visibleSubjects().filter(function (c) { return matches(c, q); });
    function groupList(kind) { return vis.filter(function (c) { return groupOf(c) === kind; }); }
    var basic = groupList("basic"), language = groupList("language"), common = groupList("common");
    var html = "";
    if (basic.length) html += block("basic", "🎓", "مواد أساسية", basic.length,
      '<div class="courses-grid cg-4">' + basic.map(card).join("") + '</div>');
    var placement = (!q || "eng_pt english placement test تحديد مستوى".indexOf(q) >= 0) ? placementCard() : "";
    if (language.length || placement) html += block("language", "🌐", "مواد اللغة الأجنبية", language.length + (placement ? 1 : 0),
      '<div class="courses-grid cg-4">' + placement + language.map(card).join("") + '</div>');
    if (common.length) html += block("common", "📚", "مواد مشتركة", common.length,
      '<div class="courses-grid cg-4">' + common.map(card).join("") + '</div>');

    var tracks = TRACKS.filter(function (t) { return !store.spec || store.spec === t.id; });
    var trackHtml = tracks.map(function (t) {
      var list = vis.filter(function (c) { return c.spec === t.id || (c.spec === "hrmkt" && t.id !== "finance"); });
      if (!list.length) return "";
      return '<div class="cg-sub"><div class="cg-sub-head">' + esc(t.name) +
        '<span class="cg-count">' + list.length + '</span></div><div class="cg-list">' +
        list.map(card).join("") + '</div></div>';
    }).join("");
    if (trackHtml) {
      html += '<section class="cg cg-track"><div class="cg-head"><span class="cg-icon" aria-hidden="true">🎯</span>' +
        '<h3>الاختصاصات</h3></div><div class="cg-tracks">' + trackHtml + '</div></section>';
    }
    grid.innerHTML = html || '<div class="soon-box">ما في مواد مطابقة لبحثك.</div>';
  }

  function renderHomeStats() {
    if (!homeStats) return;
    var sem = SUBJECTS.filter(function (c) { return status(c) === "sem"; }).length;
    var passHours = SUBJECTS.filter(function (c) { return status(c) === "pass"; })
      .reduce(function (s, c) { return s + c.hours; }, 0);
    homeStats.innerHTML = (sem || passHours)
      ? '<span>📚 منزّلها هالفصل: ' + sem + '</span><span>✅ رفعت: ' + passHours + ' ساعة</span>' : "";
  }
  function bindDrag() {
    if (!trackerRoot) return;
    var dragCode = null;
    function clearDrop() {
      trackerRoot.querySelectorAll(".mc-block.drop").forEach(function (x) { x.classList.remove("drop"); });
    }
    function dropOn(blockEl) {
      if (dragCode && blockEl && store.marks[dragCode] !== blockEl.getAttribute("data-block")) {
        mark(dragCode, blockEl.getAttribute("data-block"));
      } else clearDrop();
      dragCode = null;
    }
    trackerRoot.querySelectorAll(".mc-item[data-code]").forEach(function (item) {
      item.addEventListener("dragstart", function (e) {
        dragCode = item.getAttribute("data-code");
        item.classList.add("dragging");
        if (e.dataTransfer) {
          e.dataTransfer.effectAllowed = "move";
          try { e.dataTransfer.setData("text/plain", dragCode); } catch (err) {}
        }
      });
      item.addEventListener("dragend", function () {
        item.classList.remove("dragging"); clearDrop(); dragCode = null;
      });
    });
    trackerRoot.querySelectorAll(".mc-block[data-block]").forEach(function (blockEl) {
      blockEl.addEventListener("dragover", function (e) {
        e.preventDefault(); clearDrop(); blockEl.classList.add("drop");
      });
      blockEl.addEventListener("dragleave", function () { blockEl.classList.remove("drop"); });
      blockEl.addEventListener("drop", function (e) { e.preventDefault(); dropOn(blockEl); });
    });
    trackerRoot.querySelectorAll("[data-drag]").forEach(function (handle) {
      handle.addEventListener("pointerdown", function (e) {
        if (e.pointerType === "mouse") return;
        dragCode = handle.getAttribute("data-drag");
        var item = handle.closest(".mc-item");
        if (item) item.classList.add("dragging");
        try { handle.setPointerCapture(e.pointerId); } catch (err) {}
        e.preventDefault();
      });
      handle.addEventListener("pointermove", function (e) {
        if (!dragCode || e.pointerType === "mouse") return;
        var under = document.elementFromPoint(e.clientX, e.clientY);
        var blockEl = under && under.closest ? under.closest(".mc-block[data-block]") : null;
        clearDrop(); if (blockEl) blockEl.classList.add("drop");
        e.preventDefault();
      });
      function endTouch(e) {
        if (!dragCode || e.pointerType === "mouse") return;
        var under = document.elementFromPoint(e.clientX, e.clientY);
        var blockEl = under && under.closest ? under.closest(".mc-block[data-block]") : null;
        dropOn(blockEl);
      }
      handle.addEventListener("pointerup", endTouch);
      handle.addEventListener("pointercancel", function () { clearDrop(); dragCode = null; render(); });
    });
  }
  function renderTracker() {
    renderHomeStats();
    if (!trackerRoot) return;
    document.querySelectorAll("#mc-specbtns button").forEach(function (b) {
      var on = b.getAttribute("data-spec") === store.spec;
      b.classList.toggle("on", on); b.setAttribute("aria-pressed", on);
    });
    var note = document.getElementById("mc-spec-note");
    if (note) note.textContent = store.spec
      ? "اختصاصك المثبت: " + NAMES[store.spec] + ". الظاهر المواد المشتركة ومواد اختصاصك بس، واختيارك محفوظ."
      : "لسا ما اخترت اختصاص، فكل شي مفتوح وظاهر. اختار واحد وبيتثبت عندك وبتتفلتر المواد.";
    var vis = visibleSubjects();
    function sum(list) { return list.reduce(function (s, c) { return s + c.hours; }, 0); }
    var todo = vis.filter(function (c) { return status(c) === "todo"; });
    var sem = vis.filter(function (c) { return status(c) === "sem"; });
    var pass = vis.filter(function (c) { return status(c) === "pass"; });
    document.getElementById("mc-todo-hours").textContent = sum(todo);
    document.getElementById("mc-sem-hours").textContent = sum(sem);
    document.getElementById("mc-pass-hours").textContent = sum(pass);
    document.getElementById("mc-todo-note").textContent = todo.length
      ? todo.length + " مادة ضفتها بنفسك لتنزّلها بعدين."
      : "فاضي. ضيف بس المواد يلي بدك ياها من بطاقاتها تحت، ما في شي بينضاف لحالو.";
    document.getElementById("mc-todo-chips").innerHTML = blockItems(todo, "");
    document.getElementById("mc-sem-chips").innerHTML = blockItems(sem, "لسا ما نزّلت ولا مادة هالفصل.");
    document.getElementById("mc-pass-chips").innerHTML = blockItems(pass, "لسا ما رفعت ولا مادة.");
    document.getElementById("mc-prog").style.width = (sum(vis) ? Math.round(sum(pass) / sum(vis) * 100) : 0) + "%";
    var end = document.getElementById("mc-end");
    end.disabled = !sem.length;
    end.textContent = sem.length ? "خلص الفصل؟ راجع موادك" : "خلص الفصل؟ ما في مواد للمراجعة";
    bindDrag();
  }
  function render() { renderTracker(); renderCourses(); }

  var current = null, reviewQueue = [];
  function rel(list, empty) {
    if (!list.length) return '<div class="mc-empty">' + esc(empty) + '</div>';
    return '<div class="mc-chips">' + list.map(function (c) {
      return '<button type="button" class="mc-chip" data-detail="' + esc(c.code) + '">' +
        esc(c.code) + " • " + esc(displayName(c)) + "</button>";
    }).join("") + "</div>";
  }
  function openModal(html) {
    document.getElementById("mc-detail").innerHTML = html;
    document.getElementById("mc-overlay").hidden = false;
    document.body.style.overflow = "hidden";
    var close = document.getElementById("mc-close");
    if (close) close.focus();
  }
  function closeDetail() {
    var overlay = document.getElementById("mc-overlay");
    if (overlay) overlay.hidden = true;
    document.body.style.overflow = "";
    current = null; reviewQueue = [];
  }
  function openDetail(code) {
    var c = byCode(code); if (!c) return;
    current = code;
    var missing = c.pre.map(byCode).filter(function (p) { return p && status(p) !== "pass"; });
    var opens = SUBJECTS.filter(function (x) { return x.pre.indexOf(code) >= 0; });
    var sum = summaryOf(c);
    openModal('<div class="code-badge">' + esc(c.code) + '</div><h2>' + esc(displayName(c)) + '</h2>' +
      '<div class="mc-meta">' + esc(NAMES[c.spec]) + " • " + c.hours + " ساعات" +
      (sum ? "" : " • لسا ما إلها ملخص عالمنصة") + '</div>' +
      (missing.length ? '<div class="mc-warn">⚠️ أسبقيتها لسا ما ترفعت: ' +
        esc(missing.map(function (p) { return p.code + " " + displayName(p); }).join("، ")) + '</div>' : "") +
      '<h3>شو قبلها</h3>' + rel(c.pre.map(byCode).filter(Boolean), "ما إلها أسبقيات.") +
      '<h3>شو بتفتح</h3>' + rel(opens, "ما بتفتح مواد تانية مباشرة.") +
      (sum && sum.url ? '<p><a class="mc-open" href="' + esc(sum.url) + '">افتح الملخص ←</a></p>' : "") +
      markButtons(c));
  }
  function mark(code, value) {
    if (!byCode(code)) return;
    if (value === "none") delete store.marks[code]; else store.marks[code] = value;
    save(); render();
    if (current === code && !reviewQueue.length) openDetail(code);
  }
  function nextReview() {
    reviewQueue = reviewQueue.filter(function (code) { return store.marks[code] === "sem"; });
    if (!reviewQueue.length) { closeDetail(); render(); return; }
    var c = byCode(reviewQueue[0]); current = c.code;
    openModal('<h2>خلص الفصل؟</h2><p class="mc-note">ضل ' + reviewQueue.length +
      ' مادة للمراجعة، وحدة وحدة:</p><div class="code-badge">' + esc(c.code) + '</div><h2>' +
      esc(displayName(c)) + '</h2><div class="mc-reviewbtns">' +
      '<button type="button" class="yes" data-review="' + esc(c.code) + ':pass">✅ ترفعت</button>' +
      '<button type="button" class="no" data-review="' + esc(c.code) + ':todo">ما ترفعت</button></div>' +
      '<p class="mc-note">ترفعت بتروح لبلوك «رفعتها»، وما ترفعت بترجع لبلوك «بدي نزّلها».</p>');
  }
  function startReview() {
    reviewQueue = visibleSubjects().filter(function (c) { return status(c) === "sem"; })
      .map(function (c) { return c.code; });
    if (reviewQueue.length) nextReview();
  }

  document.addEventListener("click", function (e) {
    var spec = e.target.closest("#mc-specbtns button");
    if (spec) { store.spec = spec.getAttribute("data-spec") || ""; save(); render(); return; }
    var detail = e.target.closest("[data-detail]");
    if (detail) { reviewQueue = []; openDetail(detail.getAttribute("data-detail")); return; }
    var review = e.target.closest("[data-review]");
    if (review) {
      var rp = review.getAttribute("data-review").split(":");
      store.marks[rp[0]] = rp[1]; /* ما ترفعت = بترجع لبلوك «بدي نزّلها»، ما بتنشال من الخطة */
      reviewQueue = reviewQueue.filter(function (code) { return code !== rp[0]; });
      save(); render(); nextReview(); return;
    }
    var cycleBtn = e.target.closest("[data-cycle]");
    if (cycleBtn) {
      var cycleCode = cycleBtn.getAttribute("data-cycle");
      if (store.marks[cycleCode]) mark(cycleCode, NEXT[store.marks[cycleCode]]);
      return;
    }
    var markBtn = e.target.closest("[data-mark]");
    if (markBtn) {
      var mp = markBtn.getAttribute("data-mark").split(":");
      mark(mp[0], mp[1]);
    }
  });
  if (trackerRoot) {
    document.getElementById("mc-q").addEventListener("input", renderCourses);
    document.getElementById("mc-end").addEventListener("click", startReview);
    document.getElementById("mc-close").addEventListener("click", closeDetail);
    document.getElementById("mc-overlay").addEventListener("click", function (e) {
      if (e.target.id === "mc-overlay") closeDetail();
    });
  }
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeDetail(); });

  window.SCMyCourses = {
    setLiveCourses: function (list) {
      if (!Array.isArray(list) || !list.length) return;
      var next = {};
      list.forEach(function (c) {
        var code = String(c.code || c.course_id || "").trim();
        if (code) next[code] = { title:String(c.title || ""), url:String(c.url || "") };
        var id = String(c.course_id || "").trim();
        if (id && !next[id]) next[id] = next[code];
      });
      live = next; liveFromServer = true; renderCourses();
      if (current && !reviewQueue.length) openDetail(current);
    }
  };

  render();
  var session = window.SCAuth && SCAuth.getSession();
  if (!session || !session.token) {
    setSyncNote("محفوظ على جهازك · سجّل دخولك ليضل محفوظ بحسابك");
  } else {
    setSyncNote("عم نجيب خطتك من حسابك…");
    SCAuth.api("getMyCourses", { token:session.token }).then(function (res) {
      if (!res || !res.ok) { setSyncNote("محفوظ على جهازك"); return; }
      var remote = cleanStore(res.data);
      var localMeaningful = !!(store.spec || Object.keys(store.marks).length);
      var remoteMeaningful = !!(remote.spec || Object.keys(remote.marks).length);
      if (remoteMeaningful && remote.updatedAt >= store.updatedAt) {
        store = remote; saveLocal(); render(); setSyncNote("محفوظ بحسابك ✓");
      } else if (localMeaningful) {
        save();
      } else {
        setSyncNote("محفوظ بحسابك ✓");
      }
    }).catch(function () { setSyncNote("محفوظ على جهازك"); });
  }
})();
