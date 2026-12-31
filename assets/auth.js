// منطق الجلسة المشترك بين صفحة الدخول وباقي الصفحات
(function () {
  var KEY = "sc_session";

  // جذر الهب (المجلد اللي فيو index.html = صفحة المواد، و login.html = الدخول) محسوب من مسار auth.js نفسو، فيشتغل من أي عمق (مثل /courses/BMN401/)
  var HUB = "";
  try { HUB = new URL("../", document.currentScript.src).href; } catch (e) { HUB = ""; }
  function hubUrl(page) { return (HUB || "") + page; }

  // مهلة قصوى (اختيارية) للسيرفر: بنستعملها بس لتحقق الجلسة اللي الصفحة بتستناه لتظهر، حتى ما تضل مخفية
  // (شاشة سودا/بيضا) للأبد إذا النت بطيء أو Apps Script علّق. باقي الطلبات (الإشعارات والنجوم...) بلا مهلة
  // لأنها بتشتغل بالخلفية وممكن تاخد أكتر من 10 ثواني.
  var CHECK_TIMEOUT_MS = 10000;

  /* جمع طلبات الفتحة: الطلبات يلي بتنطلب مع بعض أول ما تفتح الصفحة (مقررات، إشعارات، آراء، عدّادات...)
     بتنبعت بطلب واحد (batch بـ Code.gs) بدل 6-7 طلبات. الدخول والإرسال والحذف بيضلوا طلب لحالو فوراً.
     إذا السيرفر لسا على نسخة قديمة ما بتعرف batch، منرجع للطلبات المنفصلة لحالنا. */
  var BATCHABLE = { checkSession: 1, getCourses: 1, getMyCourses: 1, getNotifications: 1, getTicker: 1, getPublicStats: 1,
    getReviews: 1, getQaStats: 1, reviewState: 1, celeb1000State: 1, trialPing: 1, funnelStage: 1, trialConverted: 1,
    memberOpen: 1, memberSeen: 1 };
  var BATCH_WAIT_MS = 120, BATCH_MAX = 12, NOBATCH_KEY = "sc_nobatch", queue = [], queueTimer = null;

  function batchOff() {
    try { return Date.now() - (Number(sessionStorage.getItem(NOBATCH_KEY)) || 0) < 10 * 60 * 1000; } catch (e) { return false; }
  }
  function flush() {
    clearTimeout(queueTimer); queueTimer = null;
    var items = queue.splice(0, BATCH_MAX);
    if (!items.length) return;
    if (queue.length) queueTimer = setTimeout(flush, 0);
    function each() { items.forEach(function (it) { send(it.action, it.payload).then(it.ok, it.fail); }); }
    if (items.length === 1) return each();
    send("batch", { calls: items.map(function (it) { return Object.assign({}, it.payload, { action: it.action }); }) }).then(function (res) {
      if (res && res.error === "UNKNOWN_ACTION") {
        try { sessionStorage.setItem(NOBATCH_KEY, String(Date.now())); } catch (e) {}
        return each();
      }
      items.forEach(function (it, i) { it.ok(res && res.ok && res.results ? res.results[i] : res); });
    }, function (e) { items.forEach(function (it) { it.fail(e); }); });
  }

  function api(action, payload, timeoutMs) {
    if (timeoutMs || !BATCHABLE[action] || batchOff()) return send(action, payload, timeoutMs);
    return new Promise(function (ok, fail) {
      queue.push({ action: action, payload: payload || {}, ok: ok, fail: fail });
      if (!queueTimer) queueTimer = setTimeout(flush, BATCH_WAIT_MS);
    });
  }

  function send(action, payload, timeoutMs) {
    var ctrl = (timeoutMs && typeof AbortController !== "undefined") ? new AbortController() : null;
    var timer;
    var timeout = !timeoutMs ? null : new Promise(function (_, reject) {
      timer = setTimeout(function () { if (ctrl) ctrl.abort(); reject(new Error("TIMEOUT")); }, timeoutMs);
    });
    var req = fetch(SC_CONFIG.API_URL, {
      method: "POST",
      // text/plain يتجنب طلب preflight اللي ما بيدعمو Apps Script
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(Object.assign({ action: action }, payload || {})),
      signal: ctrl ? ctrl.signal : undefined
    }).then(function (r) { return r.json(); });
    if (!timeout) return req;
    return Promise.race([req, timeout]).then(
      function (v) { clearTimeout(timer); return v; },
      function (e) { clearTimeout(timer); throw e; });
  }

  function getSession() {
    try { return JSON.parse(localStorage.getItem(KEY) || "null"); } catch (e) { return null; }
  }
  function saveSession(s) {
    // ok_at = وقت آخر مرة السيرفر أكّد فيها الجلسة (بنستخدمو للمسار السريع بـ requireLogin)
    try { s.ok_at = s.ok_at || Date.now(); localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {}
  }
  function clearSession() {
    try { localStorage.removeItem(KEY); } catch (e) {}
  }

  // يرجّع: {state:"valid", user} | {state:"invalid"} | {state:"offline"}
  // background = الصفحة ظاهرة أصلاً: بلا مهلة، وبينجمع مع باقي طلبات الفتحة
  function check(background) {
    var s = getSession();
    if (!s || !s.token) return Promise.resolve({ state: "invalid" });
    return api("checkSession", { token: s.token }, background === true ? 0 : CHECK_TIMEOUT_MS).then(function (res) {
      if (res && res.ok) {
        // terms = رقم نسخة الخصوصية اللي وافق عليها الطالب (من السيرفر). إذا السيرفر ما رجّعو منحافظ على القيمة المحفوظة.
        var terms = (res.user.terms != null) ? res.user.terms : s.terms;
        saveSession({ token: s.token, email: res.user.email, name: res.user.name, terms: terms, ref: res.user.ref || s.ref || "" });
        res.user.terms = terms;
        return { state: "valid", user: res.user };
      }
      // نمسح الجلسة فقط إذا رفضها السيرفر نهائياً. أي خطأ مؤقت (SERVER_ERROR وغيره) ما يطلّع المستخدم.
      if (res && (res.error === "NO_SESSION" || res.error === "EXPIRED" || res.error === "BLOCKED")) {
        clearSession();
        return { state: "invalid" };
      }
      return { state: "offline" };
    }).catch(function () { return { state: "offline" }; });
  }

  function logout() {
    var s = getSession();
    clearSession();
    var done = function () { location.href = hubUrl("index.html"); };
    if (!s || !s.token) return done();
    api("logout", { token: s.token }).then(done, done);
  }

  var RECHECK_MS = 10 * 60 * 1000;   // إذا مرّ أكتر من هالمدة على آخر تحقق ناجح، بنتحقق بالخلفية (بدون ما نأخّر الصفحة)

  function toLogin() {
    location.replace(hubUrl("login.html") + "?next=" + encodeURIComponent(location.href));
  }

  // للصفحات المحمية. onInvalid (اختياري): بدل التحويل لصفحة الدخول (للصفحات المفتوحة للزوار متل صفحة المواد)
  function requireLogin(onReady, onInvalid) {
    var leave = onInvalid || toLogin;
    var s = getSession();
    var age = (s && s.token && s.ok_at) ? Date.now() - s.ok_at : Infinity;

    // في جلسة محفوظة → الصفحة تظهر فوراً مهما كان عمر آخر تحقق، والتحقق بالخلفية. إذا الجلسة خلصت بيرجع للدخول
    if (s && s.token && s.email) {
      document.body.classList.remove("guard");
      if (onReady) onReady({ email: s.email, name: s.name, terms: s.terms });
      if (age > RECHECK_MS) check(true).then(function (r) { if (r.state === "invalid") leave(); });
      return;
    }

    // جلسة ناقصة أو ما في جلسة: بنستنى السيرفر
    check().then(function (r) {
      if (r.state === "valid") {
        document.body.classList.remove("guard");
        if (onReady) onReady(r.user);
      } else if (r.state === "invalid") {
        leave();
      } else {
        document.body.classList.remove("guard");
        var m = document.getElementById("offline-msg");
        if (m) m.hidden = false;
      }
    });
  }

  /* رحلة الزائر (Trials.gs): رقم عشوائي للجهاز بس، ونوع الجهاز والمتصفح. بلا أي معلومة شخصية */
  var VID_KEY = "sc_vid";
  function visitorId() {
    var v = ""; try { v = localStorage.getItem(VID_KEY) || ""; } catch (e) {}
    if (!/^v_[a-z0-9]{8,24}$/.test(v)) {
      v = "v_" + (Date.now().toString(36) + Math.random().toString(36).slice(2, 10)).slice(0, 16);
      try { localStorage.setItem(VID_KEY, v); } catch (e) {}
    }
    return v;
  }
  // متل "iOS-Safari" أو "Android-Telegram": بيساعد نفهم ليش نفس الشخص أحياناً بينعدّ زائرين
  function uaTag() {
    var u = navigator.userAgent || "";
    var os = /iPhone|iPad|iPod/.test(u) || (/Macintosh/.test(u) && navigator.maxTouchPoints > 1) ? "iOS"
      : /Android/.test(u) ? "Android" : /Windows/.test(u) ? "Windows" : /Mac OS X/.test(u) ? "Mac" : /Linux|CrOS/.test(u) ? "Linux" : "Other";
    var app = (/Telegram/i.test(u) || window.TelegramWebviewProxy || window.Telegram) ? "Telegram"
      : /Instagram/.test(u) ? "Instagram" : /FBAN|FBAV|FB_IAB/.test(u) ? "Facebook" : /WhatsApp/.test(u) ? "WhatsApp"
      : /; wv\)/.test(u) ? "WebView" : /SamsungBrowser/.test(u) ? "Samsung" : /EdgA?\/|EdgiOS/.test(u) ? "Edge"
      : /OPR\/|Opera|OPT\//.test(u) ? "Opera" : /Firefox|FxiOS/.test(u) ? "Firefox" : /CriOS|Chrome\//.test(u) ? "Chrome"
      : /Safari\//.test(u) ? "Safari" : "Other";
    return os + "-" + app;
  }

  window.SCAuth = {
    api: api, getSession: getSession, saveSession: saveSession,
    clearSession: clearSession, check: check, logout: logout, requireLogin: requireLogin,
    hubUrl: hubUrl, toLogin: toLogin, visitorId: visitorId, uaTag: uaTag
  };
})();
