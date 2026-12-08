/*
 * Support Channel — المشاركة برابط الدعوة (كود الطالب)
 *
 * بيحمّلو shell.js لحالو بكل الصفحات. بيعمل 4 شغلات:
 *  1) قراءة ?ref=CODE من أي صفحة (لزائر): منحفظو بـ sc_ref، وبيوصل للسيرفر لما يسجّل (login.html).
 *  2) زر «📤 شارك هالمادة» بالصفحة الرئيسية لكل مادة (جوا .hero .cta-row).
 *  3) SCShare.prompt(...): بطاقة صغيرة تحت بعد لحظة حلوة (نجاح بامتحان فصل، النهائي، رأي 4-5 نجوم).
 *  4) SCShare.open(...): المشاركة نفسها. عالموبايل قائمة الجهاز (navigator.share)،
 *     وعالكمبيوتر نافذة فيها واتساب وتلغرام ونسخ الرابط.
 *
 * الرابط: صفحة الهب المطلوبة + ?ref=كود الطالب (من الجلسة، وإذا مو موجود منجيبو مرة من getMyStars).
 * الزائر بيقدر يشارك كمان، بس بدون كود.
 */
(function () {
  if (window.SCShare) return;

  var SELF = (document.currentScript && document.currentScript.src) || "";
  var HUB = SELF ? new URL("../", SELF).href : new URL("./", location.href).href;

  /* ---------- 1) قراءة كود الدعوة من الرابط ---------- */
  (function captureRef() {
    var m = /[?&]ref=([A-Za-z0-9]{4,12})/.exec(location.search);
    if (!m) return;
    var s = window.SCAuth && SCAuth.getSession();
    if (s && s.token) return;   // مسجّل أصلاً
    try { localStorage.setItem("sc_ref", m[1].toUpperCase()); } catch (e) {}
  })();

  /* ---------- أدوات ---------- */
  function session() { return (window.SCAuth && SCAuth.getSession()) || null; }
  var refPromise = null;
  function getRef() {
    var s = session();
    if (!s || !s.token) return Promise.resolve("");
    if (s.ref) return Promise.resolve(s.ref);
    if (!refPromise) {
      refPromise = SCAuth.api("getMyStars", { token: s.token }).then(function (res) {
        var code = (res && res.ok && res.ref_code) ? String(res.ref_code) : "";
        if (code) { var cur = session(); if (cur && cur.token === s.token) { cur.ref = code; SCAuth.saveSession(cur); } }
        return code;
      }).catch(function () { return ""; });
    }
    return refPromise;
  }
  function courseCode() {
    var m = /\/courses\/([A-Za-z0-9_\-]+)\//.exec(location.pathname);
    return m ? m[1] : "";
  }
  function courseTitle() {
    var t = "";
    try { if (typeof COURSE_TITLE !== "undefined") t = String(COURSE_TITLE); } catch (e) {}
    if (!t) t = document.title || "";
    // "BAC506 — المحاسبة الإدارية" → "المحاسبة الإدارية"
    var parts = t.split(/\s+[—–-]\s+/);
    return (parts.length > 1 ? parts[parts.length - 1] : t).trim();
  }
  function buildUrl(path, ref) {
    var u = new URL(path || "index.html", HUB);
    if (ref) u.searchParams.set("ref", ref);
    return u.href;
  }
  function isMobile() { return /Android|iPhone|iPad|iPod/i.test(navigator.userAgent); }

  /* ---------- الشكل ---------- */
  var css = [
    ".scsh-ov{position:fixed;inset:0;z-index:96;background:rgba(15,28,46,.5);display:flex;align-items:flex-end;justify-content:center;padding:14px}",
    "@media (min-width:701px){.scsh-ov{align-items:center}}",
    ".scsh-box{background:#fff;border-radius:18px;max-width:420px;width:100%;padding:18px 18px 14px;direction:rtl;text-align:center;",
    "font-family:'Alexandria',system-ui,sans-serif;box-shadow:0 20px 50px -18px rgba(15,28,46,.6);animation:scshIn .18s ease-out}",
    "@keyframes scshIn{from{transform:translateY(16px);opacity:0}to{transform:none;opacity:1}}",
    ".scsh-box h3{margin:0 0 4px;font-size:1.12rem;color:#0F1C2E}",
    ".scsh-box p{margin:0 0 12px;color:#5A6478;font-size:.88rem;line-height:1.7}",
    ".scsh-btns{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:8px}",
    ".scsh-b{display:flex;align-items:center;justify-content:center;gap:6px;border:0;border-radius:12px;padding:11px 8px;font:inherit;font-weight:800;font-size:.9rem;cursor:pointer;text-decoration:none;color:#fff}",
    ".scsh-wa{background:#25D366}.scsh-tg{background:#229ED9}.scsh-cp{background:#0F1C2E}.scsh-more{background:#FF9F1C;color:#2B1A00}",
    ".scsh-main{width:100%;border:0;border-radius:12px;padding:12px;font:inherit;font-weight:800;font-size:1rem;cursor:pointer;background:#FF9F1C;color:#2B1A00;margin-bottom:6px}",
    ".scsh-x{background:none;border:0;color:#5A6478;font:inherit;font-size:.85rem;cursor:pointer;padding:6px 10px}",
    ".scsh-hint{font-size:.78rem!important;color:#8A93A6!important;margin:6px 0 0!important}",
    ".scsh-course{margin-inline-start:0}",
    ".scsh-b:focus-visible,.scsh-main:focus-visible{outline:3px solid #FF9F1C;outline-offset:2px}"
  ].join("");
  var cssDone = false;
  function addCss() { if (cssDone) return; cssDone = true; var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st); }

  function overlay(html) {
    addCss();
    var ov = document.createElement("div");
    ov.className = "scsh-ov";
    ov.setAttribute("role", "dialog"); ov.setAttribute("aria-modal", "true");
    ov.innerHTML = '<div class="scsh-box">' + html + '</div>';
    function close() { ov.remove(); document.removeEventListener("keydown", onKey); }
    function onKey(e) { if (e.key === "Escape") close(); }
    ov.addEventListener("click", function (e) { if (e.target === ov) close(); });
    document.addEventListener("keydown", onKey);
    document.body.appendChild(ov);
    return { el: ov, close: close };
  }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }

  /* ---------- 4) المشاركة ---------- */
  // o = { path, text, title }
  function open(o) {
    o = o || {};
    getRef().then(function (ref) {
      var url = buildUrl(o.path, ref);
      var text = o.text || "";
      var full = text + "\n" + url;
      // الموبايل: قائمة المشاركة تبع الجهاز مباشرة
      if (navigator.share && isMobile()) {
        navigator.share({ title: o.title || "Support Channel", text: text, url: url }).catch(function () {});
        return;
      }
      var d = overlay(
        '<h3>📤 شارك مع رفقاتك</h3>' +
        '<p>' + esc(text) + '</p>' +
        '<div class="scsh-btns">' +
          '<a class="scsh-b scsh-wa" target="_blank" rel="noopener" href="https://wa.me/?text=' + encodeURIComponent(full) + '">واتساب</a>' +
          '<a class="scsh-b scsh-tg" target="_blank" rel="noopener" href="https://t.me/share/url?url=' + encodeURIComponent(url) + '&text=' + encodeURIComponent(text) + '">تلغرام</a>' +
          '<button type="button" class="scsh-b scsh-cp">🔗 نسخ الرابط</button>' +
          (navigator.share ? '<button type="button" class="scsh-b scsh-more">مشاركة…</button>' : '<span></span>') +
        '</div>' +
        (ref ? '<p class="scsh-hint">الرابط فيه كودك: لما حدا يسجّل منو بتاخد نجوم ⭐، ولما يبلّش يدرس بتاخد كمان</p>' : '') +
        '<button type="button" class="scsh-x">سكّر</button>'
      );
      d.el.querySelector(".scsh-x").onclick = d.close;
      var cp = d.el.querySelector(".scsh-cp");
      cp.onclick = function () {
        function ok() { cp.textContent = "✔ انتسخ"; setTimeout(function () { cp.textContent = "🔗 نسخ الرابط"; }, 1800); }
        if (navigator.clipboard) navigator.clipboard.writeText(full).then(ok, ok); else ok();
      };
      var more = d.el.querySelector(".scsh-more");
      if (more) more.onclick = function () { navigator.share({ title: o.title || "Support Channel", text: text, url: url }).catch(function () {}); };
    });
  }

  /* ---------- 3) بطاقة بعد لحظة حلوة ---------- */
  // o = { key, heading, sub, path, text, everyDays }
  function prompt(o) {
    var s = session(); if (!s || !s.token) return;   // للأعضاء بس (الزائر منشجّعو يسجّل أول)
    var KEY = "sc_share_seen", seen = {};
    try { seen = JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch (e) {}
    var days = o.everyDays == null ? 3 : o.everyDays;
    if (o.key && seen[o.key] && Date.now() - seen[o.key] < days * 86400000) return;
    if (o.key) { seen[o.key] = Date.now(); try { localStorage.setItem(KEY, JSON.stringify(seen)); } catch (e) {} }
    setTimeout(function () {
      if (document.querySelector(".scsh-ov")) return;
      var d = overlay(
        '<h3>' + esc(o.heading || "🎉 برافو!") + '</h3>' +
        '<p>' + esc(o.sub || "") + '</p>' +
        '<button type="button" class="scsh-main">📤 شارك مع رفقاتك</button>' +
        '<button type="button" class="scsh-x">مو هلق</button>'
      );
      d.el.querySelector(".scsh-x").onclick = d.close;
      d.el.querySelector(".scsh-main").onclick = function () { d.close(); open(o); };
    }, o.delay == null ? 1800 : o.delay);
  }

  /* ---------- نصوص جاهزة ---------- */
  function courseText(title) {
    return "عم ادرس «" + title + "» على Support Channel 📚 شرح بسيط بلهجتنا، وأسئلة دورات، وامتحان على كل فصل، وكلو مجاني 👌 جرّبها:";
  }
  var HUB_TEXT = "لقيت منصة مجانية بتشرح موادنا بلهجتنا 📚 شرح بسيط، وأسئلة دورات، وامتحانات فصل فصل. صرنا 100+ طالب، تعا خلّينا نوصل لـ 200 🚀 جرّبها:";

  // بتنستدعى من shell.js لما يخلص امتحان (exam = "ch3" أو "final"، score = النسبة)
  function examDone(exam, score) {
    var code = courseCode(); if (!code) return;
    var title = courseTitle(), path = "courses/" + code + "/index.html";
    if (String(exam) === "final") {
      if (!(score >= 60)) return;
      prompt({ key: "final:" + code, everyDays: 1, path: path, title: title,
        heading: "🏁 خلّصت الفحص النهائي بـ " + Math.round(score) + "%!",
        sub: "أكيد في من رفقاتك عندو نفس المادة. ابعتلهن ياها يتدرّبوا متلك 💪",
        text: "خلّصت مادة «" + title + "» كلها على Support Channel 🎉 شرح بسيط، وأسئلة دورات، وفحص نهائي، ومجاني 👌 جرّبوها:" });
    } else {
      if (!(score >= 70)) return;
      prompt({ key: "exam:" + code, everyDays: 3, path: path, title: title,
        heading: "🎉 برافو! " + Math.round(score) + "% بالامتحان",
        sub: "رفقاتك يلي عندهن «" + title + "» رح يستفيدوا متلك. شاركهن المادة؟",
        text: courseText(title) });
    }
  }

  // بتنستدعى من feedback.js بعد ما العضو يبعت رأيو
  function reviewDone(stars) {
    if (!(stars >= 4)) return;
    prompt({ key: "review", everyDays: 30, path: "index.html", delay: 900,
      heading: "شكراً على رأيك ❤️",
      sub: "إذا عجبتك المنصة، شاركها مع رفقاتك. كل ما كترنا، كترت الأسئلة والأجوبة 🤝",
      text: HUB_TEXT });
  }

  /* ---------- 2) زر «شارك هالمادة» بالصفحة الرئيسية للمادة ---------- */
  function courseButton() {
    var code = courseCode(); if (!code) return;
    var f = location.pathname.split("/").pop();
    var isIndex = (f === "" || f === "index.html") && new RegExp("/courses/" + code + "/(index\\.html)?$").test(location.pathname);
    if (!isIndex) return;
    var row = document.querySelector(".hero .cta-row"); if (!row || row.querySelector(".scsh-course")) return;
    addCss();
    var b = document.createElement("button");
    b.type = "button"; b.className = "btn btn-ghost scsh-course"; b.textContent = "📤 شارك هالمادة";
    b.onclick = function () { var t = courseTitle(); open({ path: "courses/" + code + "/index.html", title: t, text: courseText(t) }); };
    row.appendChild(b);
  }

  window.SCShare = { open: open, prompt: prompt, examDone: examDone, reviewDone: reviewDone, getRef: getRef };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", courseButton); else courseButton();
})();
