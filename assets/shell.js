/*
 * Support Channel — الشريط المشترك (الهب + كل المقررات)
 *
 * الاستخدام بأي صفحة (بعد config.js و auth.js):
 *
 *   <script src="…/assets/config.js"></script>
 *   <script src="…/assets/auth.js"></script>
 *   <script src="…/assets/shell.js"></script>
 *   <script>SCShell.init();</script>
 *
 * - بيحمي الصفحة (نفس requireLogin) وبيبني على يسار الشريط العلوي (.topbar):
 *   🏠 رجوع لكل المقررات · 🔍 بحث المنصة الكامل · 🔔 الإشعارات · 🚪 خروج.
 * - البحث (search.js + فهرس بنص الملخصات كاملاً) بيتحمّل عند أول كبسة بحث بس.
 * - نسخة البحث: shell.js?v=20261220sugfilter (الزر بينحقن من هالملف المشترك، بلا تعديل صفحات الملخصات)
 * - بيحمّل support.js: زر «الدعم» العائم تحت عالشمال (بوت الدعم على تلغرام).
 * - بيحمّل share.js: المشاركة بكود الدعوة (زر بالمادة، وبطاقة بعد النجاح بالامتحان أو الرأي).
 * - بيحمّل celebrate.js إذا في SC_CONFIG.CELEBRATION: ألعاب نارية وشريط احتفال.
 * - "أهلاً الاسم" بالشريط العلوي جنب الأيقونات.
 * - تحت الشريط العلوي: شريط أبيض فيو أخبار متحرّكة (من تبويب ticker بالشيت) بعرض كامل، وبيختفي إذا ما في أخبار.
 *   خبر فيه رابط بينكتب «النص || الرابط» (https:// أو مسار صفحة من الموقع) وبيصير قابل للكبس.
 *   مو ثابت: بيطلع مع التمرير. موجود بكل الصفحات (الهب والمقررات). greet:false بيلغي الترحيب والشريط.
 * - إذا ما في .topbar بالصفحة بينشئ واحد.
 * - خيارات: { greet:false, onReady:function(user){}, guest:function(){} }
 *   guest: للصفحات المفتوحة للزوار (صفحة المواد). بدون جلسة ما منحوّل لصفحة الدخول: الصفحة بتظهر،
 *   والشريط فيو زر «تسجيل الدخول» بس، وبتنستدعى guest(). إذا في جلسة صالحة الصفحة بتشتغل عادي.
 * - تجربة الزوار بالمقررات: صفحة المقرر الرئيسية والفصل الأول (درس، تدريب، امتحان) مفتوحين بدون حساب
 *   بشكل تلقائي (من المسار، بلا أي تعديل على صفحات المقرر). أي رابط لباقي المقرر بيفتح نافذة «سجّل دخولك».
 *   ونجوم امتحان الفصل الأول للزائر بتنحفظ عالجهاز وبتنحسبلو أول ما يسجّل.
 */
(function () {
  if (window.SCShell) return;

  var SELF = document.currentScript && document.currentScript.src || "";
  var HUB = SELF ? new URL("../", SELF).href : "";            // جذر الهب (فيو index.html = صفحة المواد)
  var HOURS_PAGE = "https://basharkarkinly.github.io/BSCM-Courses/";
  var CACHE_KEY = "sc_courses";

  /* ---------- تنسيقات (معزولة بـ scs-) ---------- */
  var css = [
    ".scs-cluster{display:flex;align-items:center;gap:8px;margin-inline-start:auto}",
    ".scs-ico{position:relative;display:inline-flex;align-items:center;justify-content:center;width:42px;height:42px;padding:0;border-radius:50%;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.28);color:#fff;font:inherit;font-size:1.08rem;line-height:1;cursor:pointer;text-decoration:none;-webkit-tap-highlight-color:transparent}",
    ".scs-ico:hover{background:rgba(255,255,255,.2)}",
    ".scs-n{position:absolute;top:-5px;left:-5px;min-width:19px;height:19px;padding:0 5px;border-radius:999px;background:var(--amber,#FF9F1C);color:#1A1200;font-size:.7rem;font-weight:800;line-height:19px;text-align:center}",
    ".scs-n[hidden]{display:none}",
    ".scs-strip{display:flex;align-items:center;direction:rtl;background:#F5F7FB;border-bottom:1px solid #E3E7F0;min-height:40px;overflow:hidden;font-size:.9rem}",
    ".scs-strip[hidden]{display:none}",
    ".scs-hi{flex:none;max-width:170px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:800;font-size:.92rem;color:#fff;margin-inline-end:6px}",
    ".scs-hi:empty{display:none}",
    "a.scs-hi{text-decoration:none}a.scs-hi:hover{text-decoration:underline}",
    ".scs-sa{flex:1;min-width:0;overflow:hidden;color:#3A465A;font-weight:600;-webkit-mask-image:linear-gradient(to right,transparent,#000 6%,#000 94%,transparent);mask-image:linear-gradient(to right,transparent,#000 6%,#000 94%,transparent)}",
    ".scs-tk{display:flex;width:max-content;direction:rtl;animation:scsTk linear infinite;animation-duration:var(--scs-d,20s)}",
    ".scs-tk:hover,.scs-tk.hold{animation-play-state:paused}",
    ".scs-g{display:flex;align-items:center;flex:none}",
    ".scs-it{white-space:nowrap}",
    "a.scs-it{color:inherit;text-decoration:none;border-bottom:1px dashed #1FB6A8;cursor:pointer}a.scs-it:hover,a.scs-it:focus-visible{color:#0E7C86;border-bottom-style:solid;outline:none}",
    ".scs-lk{font-size:.85em;margin-inline-start:4px}",
    ".scs-sep{flex:none;width:7px;height:7px;margin:0 26px;background:var(--amber,#FF9F1C);transform:rotate(45deg);border-radius:1px}",
    "@keyframes scsTk{from{transform:translateX(0)}to{transform:translateX(var(--scs-w,0px))}}",
    "@media (prefers-reduced-motion:reduce){.scs-tk{animation:none}.scs-sa{overflow-x:auto;-webkit-mask-image:none;mask-image:none}}",
    "@media (max-width:700px){.topbar{padding:10px 14px;gap:8px 10px}.topbar .brand{flex:1 1 calc(100% - 140px);min-width:0;font-size:.88rem;line-height:1.35}.topbar nav{flex:1 1 100%;order:2}.scs-ico{width:38px;height:38px;font-size:1rem}.scs-cluster{gap:4px 6px;margin-inline-start:0;flex:none;width:126px;flex-wrap:wrap;justify-content:center}.scs-hi{order:2;flex:1 1 100%;max-width:100%;text-align:center;font-size:.74rem;margin:0;opacity:.92}}",
    /* شريط مضغوط: سطر واحد (🏠 + 🔔 + ⋮) وكل الباقي جوّا قائمة ⋮ */
    ".topbar.scs-menued{padding:9px 22px;flex-wrap:nowrap;gap:10px}",
    ".topbar.scs-menued .brand{flex:1 1 auto;min-width:0;white-space:nowrap;overflow:hidden;font-size:1rem}",
    ".topbar.scs-menued .brand a:last-child{overflow:hidden;text-overflow:ellipsis;min-width:0}",
    ".topbar.scs-menued .brand .brand-logo{height:30px}",
    ".topbar.scs-menued nav{display:none}",
    ".topbar.scs-menued .scs-cluster{flex:none;width:auto;flex-wrap:nowrap;gap:8px;margin-inline-start:0}",
    "@media (max-width:700px){.topbar.scs-menued{padding:8px 14px}.topbar.scs-menued .brand{font-size:.9rem;flex:1 1 auto}.topbar.scs-menued .scs-ico{width:36px;height:36px;font-size:.95rem}}",
    "#scs-more{font-size:1.35rem;font-weight:900}",
    ".scs-menu{position:fixed;z-index:85;background:#fff;color:#16232E;border-radius:14px;box-shadow:0 12px 34px rgba(15,28,46,.28);width:250px;max-width:calc(100vw - 24px);max-height:calc(100vh - 80px);overflow-y:auto;padding:8px;font-family:'Alexandria',system-ui,sans-serif;direction:rtl;text-align:right}",
    ".scs-menu[hidden]{display:none}",
    ".scs-mh{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:6px 8px 10px;border-bottom:1px solid #E3E7F0;margin-bottom:6px}",
    ".scs-menu .scs-hi{color:#16232E;font-size:.95rem;max-width:150px;margin:0;opacity:1;order:0;flex:0 1 auto;text-align:right}",
    ".scs-menu .scs-star{order:0;margin:0;height:28px;font-size:.82rem;background:#FFF4E0;border-color:#FFD79A;color:#8A5200}",
    ".scs-mi{display:flex;width:100%;gap:10px;align-items:center;padding:11px 10px;border:0;border-radius:10px;background:none;text-decoration:none;color:inherit;font:inherit;font-weight:700;font-size:.95rem;text-align:right;cursor:pointer;box-sizing:border-box}",
    ".scs-mi:hover,.scs-mi:focus-visible{background:#F5F7FB;outline:none}",
    ".scs-msep{height:1px;background:#E3E7F0;margin:6px 4px}",
    ".scs-msep:first-child,.scs-mnav:empty+.scs-msep{display:none}",
    ".scs-mi.out{color:#B3261E}",
    /* صفحات المقررات: مساحة غامقة أقل فوق، والمقدمة بتنطوى مع «اقرأ المزيد» */
    ".scs-course .lesson-header{padding:22px 0 20px}",
    ".scs-course .lesson-header .eyebrow{margin-bottom:4px}",
    ".scs-course .lesson-header h1{font-size:1.65rem;margin:0 0 8px}",
    ".scs-course .hero{padding:30px 0 34px}",
    ".scs-course .hero h1{font-size:1.9rem;margin:0 0 10px}",
    ".scs-course .hero p.lead{margin:0 0 6px}",
    ".scs-course .hero .cta-row{margin-top:14px}",
    /* زر الامتحان النهائي الشامل بواجهة المادة: لون مميز عن باقي الأزرار وهدف لمس كبير */
    ".scs-course .hero .cta-row .scs-final{display:inline-flex;align-items:center;justify-content:center;min-height:48px;background:linear-gradient(135deg,#7C3AED,#DB2777);border:1px solid #A855F7;color:#fff;font-weight:800;box-shadow:0 8px 20px -8px rgba(219,39,119,.65)}",
    ".scs-course .hero .cta-row .scs-final:hover{filter:brightness(1.08)}",
    ".scs-course .progress-ring-wrap{padding:16px 22px;min-width:160px}",
    ".scs-course .progress-ring-wrap svg{width:110px;height:110px}",
    ".scs-course [id]{scroll-margin-top:78px}",
    /* إشارة صفرا على الجملة يلي فيها جواب السؤال (رابط «راجع الموضوع» مع ?hl=) */
    ".scs-hl{background:#FFF1A8!important;color:#1A1200!important;box-shadow:0 0 0 3px #FFD23F;border-radius:8px;scroll-margin-top:90px;animation:scsHl 1s ease-in-out 3}",
    ".scs-hl *{color:inherit}",
    ".scs-hl-soft{box-shadow:0 0 0 3px #FFD23F;border-radius:14px}",
    "@keyframes scsHl{0%,100%{box-shadow:0 0 0 3px #FFD23F}50%{box-shadow:0 0 0 7px rgba(255,210,63,.45)}}",
    ".scs-hl-tip{display:inline-block;margin:0 0 6px;background:#FFD23F;color:#1A1200;font-weight:800;font-size:.8rem;border-radius:999px;padding:2px 10px}",
    ".scs-clamp{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:3;overflow:hidden}",
    ".lesson-header .scs-clamp{-webkit-line-clamp:2}",
    ".scs-xtra.scs-hide{display:none}",
    ".scs-more{display:inline-block;margin-top:4px;background:none;border:0;padding:2px 0;color:#FFB84D;font:inherit;font-weight:700;font-size:.85rem;cursor:pointer}",
    ".scs-more:hover{text-decoration:underline}",
    "@media (max-width:700px){.scs-course .lesson-header{padding:16px 0 16px}.scs-course .lesson-header h1{font-size:1.4rem}.scs-course .lesson-header p{font-size:.93rem}.scs-course .hero{padding:20px 0 24px}.scs-course .hero-inner{flex-direction:column;flex-wrap:nowrap;align-items:stretch;gap:14px}.scs-course .hero-inner>div{min-width:0!important}.scs-course .hero h1{font-size:1.45rem}.scs-course .hero p.lead{font-size:.93rem}.scs-course .hero .cta-row{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:12px}.scs-course .hero .cta-row>*{justify-content:center;text-align:center;padding:9px 8px;font-size:.84rem;white-space:normal;line-height:1.35;min-width:0;margin:0}.scs-course .hero .cta-row>*:last-child:nth-child(odd){grid-column:1/-1}.scs-course .progress-ring-wrap{order:-1;flex-direction:row;align-self:flex-start;gap:10px;min-width:0;padding:6px 16px 6px 8px;border-radius:999px}.scs-course .progress-ring-wrap svg{width:46px;height:46px}}",
    ".scs-login{flex:none;display:inline-flex;align-items:center;gap:6px;text-decoration:none;background:var(--amber,#FF9F1C);color:#1A1200;font-weight:800;font-size:.9rem;border-radius:999px;padding:9px 18px;white-space:nowrap}",
    ".scs-login:hover{filter:brightness(.95)}",
    "@media (max-width:700px){.scs-guest{width:auto}.scs-login{font-size:.82rem;padding:8px 14px}}",
    ".scs-ov{position:fixed;inset:0;z-index:80;background:rgba(15,28,46,.5);display:flex;justify-content:center;align-items:flex-start;padding:70px 14px 20px}",
    ".scs-ov[hidden]{display:none}",
    ".scs-panel{background:#fff;color:#16232E;width:100%;max-width:440px;max-height:calc(100vh - 100px);overflow-y:auto;border-radius:16px;box-shadow:0 12px 40px rgba(15,28,46,.25);padding:16px;text-align:right;font-family:'Alexandria',system-ui,sans-serif}",
    ".scs-head{display:flex;align-items:center;justify-content:space-between;margin-bottom:10px}",
    ".scs-head h2{margin:0;font-size:1.1rem}",
    ".scs-x{width:36px;height:36px;border-radius:50%;border:1px solid #E3E7F0;background:#F5F7FB;font-size:1.1rem;cursor:pointer;color:inherit}",
    ".scs-item{display:block;text-decoration:none;color:inherit;border:1px solid #E3E7F0;border-radius:12px;padding:10px 12px;margin-bottom:8px;background:#fff}",
    ".scs-item.new{background:#EFFBF8;border-color:#BFEDE6}",
    "a.scs-item:hover{border-color:#1FB6A8}",
    ".scs-t{font-weight:700;font-size:.92rem}",
    ".scs-d{color:#5B6478;font-size:.86rem}",
    ".scs-m{color:#5B6478;font-size:.74rem;margin-top:2px}",
    ".scs-empty{text-align:center;color:#5B6478;padding:22px 8px;font-size:.92rem}",
    ".scs-star{flex:none;display:inline-flex;align-items:center;gap:4px;height:30px;padding:0 10px;border-radius:999px;background:rgba(255,159,28,.18);border:1px solid rgba(255,159,28,.55);color:#FFD27A;font-weight:800;font-size:.85rem;text-decoration:none;white-space:nowrap}",
    ".scs-star:hover{background:rgba(255,159,28,.3)}",
    ".scs-star[hidden]{display:none}",
    ".scs-item.star{background:#FFF8EC;border-color:#FFD79A}",
    ".scs-toast{position:fixed;inset-inline:0;bottom:22px;margin:auto;width:max-content;max-width:calc(100% - 32px);z-index:90;background:#0F1C2E;color:#fff;border-radius:999px;padding:10px 20px;font-family:'Alexandria',system-ui,sans-serif;font-weight:700;font-size:.95rem;box-shadow:0 10px 30px -10px rgba(15,28,46,.5);direction:rtl;transition:opacity .4s,transform .4s}",
    ".scs-toast.out{opacity:0;transform:translateY(10px)}",
    "@media (max-width:700px){.scs-star{order:3;height:24px;font-size:.74rem;padding:0 8px;margin:0 auto}}",
    ".scs-gate{position:fixed;inset:0;z-index:85;background:rgba(15,28,46,.55);display:flex;align-items:center;justify-content:center;padding:18px}",
    ".scs-gate[hidden]{display:none}",
    ".scs-gbox{position:relative;background:#fff;color:#16232E;width:100%;max-width:400px;border-radius:18px;box-shadow:0 18px 50px rgba(15,28,46,.35);padding:26px 22px 20px;text-align:center;font-family:'Alexandria',system-ui,sans-serif;direction:rtl}",
    ".scs-gico{font-size:2.4rem;line-height:1;margin-bottom:8px}",
    ".scs-gbox h2{margin:0 0 8px;font-size:1.2rem}",
    ".scs-gbox p{margin:0 0 16px;color:#5B6478;font-size:.92rem;line-height:1.8}",
    ".scs-gbtn{display:block;width:100%;box-sizing:border-box;text-decoration:none;background:var(--amber,#FF9F1C);color:#1A1200;font:inherit;font-weight:800;border:0;border-radius:12px;padding:12px;cursor:pointer}",
    ".scs-gno{display:block;width:100%;margin-top:8px;background:none;border:0;font:inherit;color:#5B6478;padding:8px;cursor:pointer}",
    ".scs-free{display:inline-block;background:#1E9E6A;color:#fff;font-weight:900;border-radius:999px;padding:1px 10px;margin-inline-start:4px;font-size:1.02em;letter-spacing:.2px}",
    ".scs-gfree{display:inline-block;background:#1E9E6A;color:#fff;font-weight:900;font-size:1.15rem;border-radius:999px;padding:6px 18px;margin-bottom:10px;box-shadow:0 4px 14px rgba(30,158,106,.3)}",
    ".scs-gsmall{display:block;margin:-8px 0 14px;color:#1E7A55;font-weight:700;font-size:.85rem}",
    ".chapter-card.scs-lk{cursor:pointer;opacity:1}.chapter-card.scs-lk .stamp{background:#E7F7EF;color:#14583D;border:1px solid #BDE8D2}",
    ".sidebar-link.scs-lk{cursor:pointer}.sidebar-link.scs-lk .scs-free{font-size:.72rem;padding:0 7px}",
    ".scs-strip{display:block;width:100%;flex:0 0 100%;box-sizing:border-box;background:#E7F7EF;border:1px solid #BDE8D2;color:#14583D;border-radius:14px;padding:12px 16px;margin:16px 0 4px;font-size:.95rem;line-height:1.8;font-family:inherit}",
    ".scs-strip a{color:#0E6B4A;font-weight:800}",
    ".scs-gold{box-sizing:border-box;background:#FFF8EC;border:1px solid #FFD79A;border-inline-start:5px solid #FF9F1C;color:#3A2A08;border-radius:14px;padding:12px 16px;margin:0 0 16px;font-size:.93rem;line-height:1.9;font-family:inherit;text-align:start}",
    ".scs-gold b{color:#8A5300}",
    ".hero .scs-gold{background:rgba(255,255,255,.1);border-color:rgba(255,255,255,.22);border-inline-start-color:#FF9F1C;color:inherit;margin:16px 0 0;max-width:640px}",
    ".hero .scs-gold b{color:#FFC163}",
    ".scs-gx{position:absolute;top:10px;left:10px;width:34px;height:34px;border-radius:50%;border:1px solid #E3E7F0;background:#F5F7FB;font-size:1.1rem;cursor:pointer;color:inherit}",
    /* موبايل: ولا شي بيعرّض الصفحة أكتر من الشاشة (ما في شريط أبيض عالطرف).
       الجدول العريض بينسحب لحالو جوّا مكانه (fitWide تحت)، وهاد حماية أخيرة لأي شي تاني */
    "html,body{overflow-x:clip}",
    ".scs-tw{max-width:100%;overflow-x:auto;-webkit-overflow-scrolling:touch}",
    ".idea-ex span.m.calc{max-width:100%;white-space:normal}",
    "@media (max-width:600px){table.cmp th,table.cmp td,table.memo th,table.memo td{padding:8px 7px}}"
  ].join("\n");
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  /* ---------- أدوات ---------- */
  function esc(t) { return (t == null ? "" : String(t)).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;"); }
  function ago(iso) {
    var t = Date.parse(iso); if (isNaN(t)) return "";
    var s = Math.max(0, (Date.now() - t) / 1000);
    if (s < 60) return "هلأ";
    if (s < 3600) return "قبل " + Math.floor(s / 60) + " د";
    if (s < 86400) return "قبل " + Math.floor(s / 3600) + " س";
    return "قبل " + Math.floor(s / 86400) + " يوم";
  }
  function onDom(f) {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", f); else f();
  }
  function courseMap() {
    var m = {};
    try { (JSON.parse(localStorage.getItem(CACHE_KEY) || "null") || []).forEach(function (c) { m[c.course_id] = c; }); } catch (e) {}
    return m;
  }
  function ensureCourses() {
    var s = window.SCAuth && SCAuth.getSession();
    if (!s || !s.token) return;
    try { if (JSON.parse(localStorage.getItem(CACHE_KEY) || "null")) return; } catch (e) {}
    SCAuth.api("getCourses", { token: s.token }).then(function (res) {
      if (res && res.ok) { try { localStorage.setItem(CACHE_KEY, JSON.stringify(res.courses)); } catch (e) {} }
    }).catch(function () {});
  }

  /* ---------- بناء الشريط ---------- */
  var built = false, els = {}, notif = null;

  function build(opts) {
    if (built) return; built = true;
    var bar = document.querySelector(".topbar");
    if (!bar) { bar = document.createElement("div"); bar.className = "topbar"; document.body.insertBefore(bar, document.body.firstChild); }

    var c = document.createElement("div"); c.className = "scs-cluster";
    var homeHref = HUB + "index.html";
    var onHub = false;
    try { onHub = location.pathname.replace(/index\.html$/, "") === new URL(HUB).pathname; } catch (e) {}

    c.innerHTML =
      (onHub ? "" : '<a class="scs-ico" id="scs-home" href="' + esc(homeHref) + '" aria-label="كل المقررات" title="كل المقررات">🏠</a>') +
      '<button class="scs-ico" id="scs-search" type="button" aria-label="بحث المنصة" title="بحث المنصة">🔍</button>' +
      '<button class="scs-ico" id="scs-bell" type="button" aria-label="الإشعارات" title="الإشعارات">🔔<span class="scs-n" id="scs-n" hidden>0</span></button>' +
      '<button class="scs-ico" id="scs-more" type="button" aria-label="القائمة" title="القائمة" aria-haspopup="true" aria-expanded="false">⋮</button>';
    bar.appendChild(c);
    bar.classList.add("scs-menued");

    // قائمة ⋮: التحية والنجوم، روابط الصفحة (الفصول والتقدّم، خارطة المقرر...)، حسابي، تسجيل الخروج
    var mn = document.createElement("div"); mn.className = "scs-menu"; mn.id = "scs-menu"; mn.hidden = true; mn.setAttribute("role", "menu");
    mn.innerHTML = '<div class="scs-mh">' +
      '<a class="scs-hi" id="scs-hi" href="' + HUB + 'profile.html" title="حسابي">أهلاً بك 👋</a>' +
      '<a class="scs-star" id="scs-star" href="' + HUB + 'stars.html" title="نجومي" hidden><i style="font-style:normal"></i>⭐ <b>0</b></a></div>' +
      '<div class="scs-mnav" id="scs-mnav"></div><div class="scs-msep"></div>' +
      '<a class="scs-mi" role="menuitem" href="' + HUB + 'profile.html">👤 حسابي</a>' +
      '<button class="scs-mi out" id="scs-out" type="button" role="menuitem">🚪 تسجيل خروج</button>';
    document.body.appendChild(mn);
    initMenu(bar, c.querySelector("#scs-more"), mn);

    if (opts.greet !== false) {
      var sp = document.createElement("div"); sp.className = "scs-strip"; sp.id = "scs-strip";
      sp.hidden = true;   // بيظهر فقط إذا في أخبار
      sp.innerHTML = '<div class="scs-sa" id="scs-sa"></div>';
      bar.parentNode.insertBefore(sp, bar.nextSibling);
    }

    var ov = document.createElement("div"); ov.className = "scs-ov"; ov.hidden = true;
    ov.innerHTML = '<div class="scs-panel" role="dialog" aria-modal="true" aria-labelledby="scs-ttl">' +
      '<div class="scs-head"><h2 id="scs-ttl">الإشعارات</h2><button class="scs-x" id="scs-close" type="button" aria-label="إغلاق">×</button></div>' +
      '<div id="scs-body"></div></div>';
    document.body.appendChild(ov);

    els = {
      bell: c.querySelector("#scs-bell"), n: c.querySelector("#scs-n"),
      out: document.getElementById("scs-out"), strip: document.getElementById("scs-strip"),
      hi: document.getElementById("scs-hi"), sa: document.getElementById("scs-sa"), star: document.getElementById("scs-star"),
      ov: ov, body: ov.querySelector("#scs-body")
    };

    els.out.addEventListener("click", function () { if (window.SCAuth && window.confirm("تسجيل الخروج؟")) { try { sessionStorage.removeItem("sc_notif_cache"); } catch (e) {} SCAuth.logout(); } });
    els.bell.addEventListener("click", openNotifs);
    c.querySelector("#scs-search").addEventListener("click", openSearch);
    ov.querySelector("#scs-close").addEventListener("click", closeNotifs);
    ov.addEventListener("click", function (e) { if (e.target === ov) closeNotifs(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !ov.hidden) closeNotifs(); });
  }

  function initMenu(bar, btn, mn) {
    var nav = mn.querySelector("#scs-mnav");
    function icon(t) { return /خارطة/.test(t) ? "🗺️ " : /مرجع/.test(t) ? "🧭 " : /امتحان|فحص/.test(t) ? "📝 " : ""; }
    function fill() {   // روابط وأزرار <nav> بالشريط (منها زر «الفصول والتقدّم» يلي بيضيفو app.js) بتنعرض جوّا القائمة
      nav.innerHTML = "";
      var src = bar.querySelector("nav"); if (!src) return;
      Array.prototype.forEach.call(src.children, function (el) {
        var t = (el.textContent || "").trim(); if (!t) return;
        var it;
        if (el.tagName === "A") { it = document.createElement("a"); it.href = el.getAttribute("href"); it.textContent = icon(t) + t; }
        else { it = document.createElement("button"); it.type = "button"; it.textContent = t; it.addEventListener("click", function () { close(); el.click(); }); }
        it.className = "scs-mi"; it.setAttribute("role", "menuitem"); nav.appendChild(it);
      });
    }
    function place() {
      var r = btn.getBoundingClientRect();
      mn.style.top = Math.round(r.bottom + 8) + "px";
      mn.style.left = Math.max(12, Math.round(Math.min(r.left, window.innerWidth - mn.offsetWidth - 12))) + "px";
    }
    function open() { fill(); mn.hidden = false; place(); btn.setAttribute("aria-expanded", "true"); }
    function close() { if (mn.hidden) return; mn.hidden = true; btn.setAttribute("aria-expanded", "false"); }
    btn.addEventListener("click", function (e) { e.stopPropagation(); if (mn.hidden) open(); else close(); });
    document.addEventListener("click", function (e) { if (!mn.hidden && !mn.contains(e.target)) close(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
    window.addEventListener("resize", close);
    mn.addEventListener("click", function (e) { if (e.target.closest("a")) close(); });
  }

  /* صفحات المقررات: مقدمة الدرس (سطرين) ووصف المقرر (3 أسطر) بينطووا، وزر «اقرأ المزيد» بيفتحهن */
  /* جدول أعرض من الشاشة (متل جداول المقارنة بـ4 أعمدة عالموبايل): منلفّه بإطار بينسحب أفقياً لحالو،
     بدل ما يعرّض الصفحة كلها ويطلع شريط أبيض عالطرف */
  function fitWide() {
    var ts = document.querySelectorAll("table");
    for (var i = 0; i < ts.length; i++) {
      var t = ts[i], p = t.parentElement, ok = false;
      for (var e = p; e && e !== document.body; e = e.parentElement) {
        var ox = getComputedStyle(e).overflowX;
        if (ox === "auto" || ox === "scroll") { ok = true; break; }
      }
      if (ok) continue;
      var w = document.createElement("div"); w.className = "scs-tw";
      p.insertBefore(w, t); w.appendChild(t);
    }
  }
  function isCoursePage() { return /\/courses\/[^\/]+\//.test(location.pathname); }
  /* زر «📝 الامتحان النهائي الشامل» (shell.js?v=20261220finalbtn) بواجهة المادة الرئيسية، بلون مميز، بكل المواد
     (إلا ENG_PT تحديد المستوى). الموجود كزر شبحي بيترقّى، والناقص بينضاف بنفس
     المكان (تالت زر بعد «شوف كل الفصول»). العدد بالكلمات من نص الزر الموجود،
     وللمادتين الناقصتين من خريطة أعداد نهائيهما الفعلي. */
  var FINAL_COUNT = { BEC403: 50, BQM502: 25 };
  function finalBtn() {
    var m = /\/courses\/([A-Za-z0-9_\-]+)\/(?:index\.html)?$/.exec(location.pathname);
    if (!m || m[1] === "ENG_PT") return;
    var cta = document.querySelector(".hero .cta-row");
    if (!cta || !document.querySelector(".chapters-grid")) return;
    var a = cta.querySelector('a[href$="pages/final-exam.html"]');
    if (!a) {
      a = document.createElement("a");
      a.href = "pages/final-exam.html";
      a.className = "btn";
      a.textContent = "📝 الامتحان النهائي الشامل" + (FINAL_COUNT[m[1]] ? " (" + FINAL_COUNT[m[1]] + " سؤال)" : "");
      cta.insertBefore(a, cta.children[2] || null);
    } else {
      a.textContent = a.textContent.replace("الفحص النهائي", "الامتحان النهائي");
    }
    a.classList.remove("btn-ghost");
    a.classList.add("scs-final");
  }
  /* 🥈 القاعدة الذهبية التانية — بكل المواد (إلا اختبار تحديد المستوى):
     بالصفحة الرئيسية للمادة تحت أزرار الهيرو، وفوق كل تدريب وامتحان وفحص نهائي */
  var GOLD2 = "🥈 <b>القاعدة الذهبية: كل مرة أسئلة جديدة</b><br>كل ما رجعت فتت عالتدريب أو الامتحان، بتطلعلك أسئلة جديدة غير يلي شفتها. فعيد قد ما بدك، لحتى تقدر تجاوب ع أي نوع من الأسئلة.";
  function goldenRule() {
    if (/\/courses\/ENG_PT\//.test(location.pathname)) return;
    function box() { var d = document.createElement("div"); d.className = "scs-gold"; d.setAttribute("role", "note"); d.innerHTML = GOLD2; return d; }
    var q = document.getElementById("quiz-container");
    if (q && q.parentNode && !q.parentNode.querySelector(".scs-gold")) q.parentNode.insertBefore(box(), q);
    var cta = document.querySelector(".hero .cta-row");
    if (cta && document.querySelector(".chapters-grid") && !cta.parentNode.querySelector(".scs-gold")) cta.parentNode.insertBefore(box(), cta.nextSibling);
  }
  function setupMore() {
    var root = document.documentElement;
    if (root.classList.contains("scs-course")) return;
    root.classList.add("scs-course");
    function wire(p, extras, more) {
      if (!p) return;
      p.classList.add("scs-clamp");
      extras.forEach(function (x) { x.classList.add("scs-xtra", "scs-hide"); });
      var b = document.createElement("button"); b.type = "button"; b.className = "scs-more";
      var shut = true;
      function label() { b.textContent = shut ? more + " ⌄" : "أقل ⌃"; }
      b.addEventListener("click", function () {
        shut = !shut; p.classList.toggle("scs-clamp", shut);
        extras.forEach(function (x) { x.classList.toggle("scs-hide", shut); });
        label();
      });
      label();
      var last = extras.length ? extras[extras.length - 1] : p;
      last.parentNode.insertBefore(b, last.nextSibling);
      // إذا النص قصير وما في شي مخبّى، ما في داعي للزر
      requestAnimationFrame(function () { if (!extras.length && p.scrollHeight <= p.clientHeight + 2) { p.classList.remove("scs-clamp"); b.remove(); } });
    }
    var lp = document.querySelector(".lesson-header p");
    wire(lp, [], "اقرأ المقدمة");
    var hl = document.querySelector(".hero p.lead");
    if (hl) {
      var ex = [], n = hl.nextElementSibling;
      while (n && n.tagName === "P") { ex.push(n); n = n.nextElementSibling; }
      wire(hl, ex, "اقرأ المزيد");
    }
  }


  /* «راجع الموضوع»: منلاقي بالفقرة الجملة الأقرب لنص السؤال وجوابو ومنعلّم عليها بالأصفر */
  function refHighlight() {
    var m = /[?&]hl=([^&#]*)/.exec(location.search); if (!m) return;
    var text = "", ans = ""; try { text = decodeURIComponent(m[1].replace(/\+/g, " ")); } catch (e) { return; }
    var ma = /[?&]ha=([^&#]*)/.exec(location.search); if (ma) { try { ans = decodeURIComponent(ma[1].replace(/\+/g, " ")); } catch (e) {} }
    try { history.replaceState(null, "", location.pathname + location.search.replace(/([?&])hl=[^&#]*&?/, "$1").replace(/([?&])ha=[^&#]*&?/, "$1").replace(/[?&]$/, "") + location.hash); } catch (e) {}
    var STOP = "في من على الى عن مع او ان ما لا هو هي هذا هذه ذلك التي الذي كل بين عند لم لن قد ثم كما اي ليس غير بعد قبل اذا كان تكون يكون يمكن جميع مما سبق التالي التاليه يلي يعد تعد عباره اكثر اقل خطا صح صحيح الصحيح خاطي احد عدم حسب المقرر الجواب الاجابه بيكون منها فيها انو هاد هيك لانو".split(" ");
    function toks(t) {
      t = String(t || "").replace(/[ً-ْـ]/g, "").replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي").toLowerCase();
      var out = {}, ws = t.match(/[ء-يa-z0-9]+/g) || [];
      ws.forEach(function (w) {
        var pre = ["وال", "بال", "فال", "كال", "لل", "ال"];
        for (var i = 0; i < pre.length; i++) if (w.indexOf(pre[i]) === 0 && w.length - pre[i].length >= 3) { w = w.slice(pre[i].length); break; }
        if (w.length >= 3 && STOP.indexOf(w) < 0) out[w.slice(0, 5)] = 1;
      });
      return Object.keys(out);
    }
    function mark(el, strong) {
      var d = el.closest("details"); if (d) d.open = true;
      el.classList.add(strong ? "scs-hl" : "scs-hl-soft");
      if (strong && el.tagName !== "TR" && !el.querySelector(".scs-hl-tip")) {
        var t = document.createElement("span"); t.className = "scs-hl-tip"; t.textContent = "📍 هون الجواب";
        el.insertBefore(t, el.firstChild);
      }
      setTimeout(function () { try { el.scrollIntoView({ block: "center", behavior: "smooth" }); } catch (e) { el.scrollIntoView(); } }, 60);
    }
    function run() {
      var id = ""; try { id = decodeURIComponent((location.hash || "").slice(1)); } catch (e) {}
      var root = (id && document.getElementById(id)) || document.querySelector(".content") || document.body;
      if (root.classList.contains("qnote")) { mark(root, true); return; }
      var cands = Array.prototype.filter.call(root.querySelectorAll("p,li,tr,.quick-card,.callout,.example,h3,h4,blockquote,summary,dd,.book-q"), function (e) {
        var l = (e.textContent || "").trim().length; return l >= 12 && l <= 900 && !e.closest(".question-card,.flash-card,.mg-wrap,#comments");
      });
      var T = toks(text + " " + ans); if (!T.length || !cands.length) { mark(root, false); return; }
      var sets = cands.map(function (e) { var o = {}; toks(e.textContent).forEach(function (k) { o[k] = 1; }); return o; });
      var df = {}; sets.forEach(function (o) { T.forEach(function (k) { if (o[k]) df[k] = (df[k] || 0) + 1; }); });
      var N = sets.length, wsum = 0, W = {};
      var A = {}; toks(ans).forEach(function (k) { A[k] = 1; });
      T.forEach(function (k) { W[k] = (Math.log((N + 1) / ((df[k] || 0) + 1)) + 1) * (A[k] ? 2.5 : 1); wsum += W[k]; });
      var best = -1, bi = -1, bhits = 0;
      sets.forEach(function (o, i) {
        var sc = 0, h = 0; T.forEach(function (k) { if (o[k]) { sc += W[k]; h++; } });
        sc = sc / wsum / Math.pow(Math.max(1, Object.keys(o).length) / 12, 0.15);
        if (sc > best) { best = sc; bi = i; bhits = h; }
      });
      if (bi < 0 || bhits < 2 || best < 0.18) { mark(root, false); return; }
      mark(cands[bi], true);
    }
    setTimeout(run, 700);
  }
  function setUser(user) {
    var first = ((user && user.name) || "").split(" ")[0];
    if (els.hi) els.hi.textContent = (first ? "أهلاً " + first : "أهلاً بك") + " 👋";
  }

  /* ---------- شريط الأخبار ---------- */
  var TK_KEY = "sc_ticker", TK_TTL = 600000, TK_SPEED = 45;   // بكسل بالثانية (ثابتة على كل الشاشات)
  var tkSig = "", tkItems = [], tkFonts = false;

  function renderTicker(items) {
    var strip = els.strip, area = els.sa; if (!strip || !area) return;
    tkItems = items || [];
    if (!tkItems.length) { area.innerHTML = ""; tkSig = ""; strip.hidden = true; return; }
    strip.hidden = false;   // لازم يكون ظاهر قبل القياس تحت
    var cycle = tkItems.map(function (t) {
      var p = tkParse(t), sep = '<i class="scs-sep" aria-hidden="true"></i>';
      if (!p.url) return '<span class="scs-it">' + esc(p.text) + '</span>' + sep;
      var ext = p.ext ? ' target="_blank" rel="noopener"' : '';
      return '<a class="scs-it" href="' + esc(p.url) + '"' + ext + '>' + esc(p.text) + '<span class="scs-lk" aria-hidden="true">🔗</span></a>' + sep;
    }).join("");
    var tk = document.createElement("div"); tk.className = "scs-tk";
    var g = document.createElement("div"); g.className = "scs-g"; g.innerHTML = cycle;
    tk.appendChild(g); area.innerHTML = ""; area.appendChild(tk);
    var need = area.clientWidth, guard = 0;
    while (g.offsetWidth < need && guard++ < 12) g.insertAdjacentHTML("beforeend", cycle);
    var w = g.offsetWidth;
    tk.appendChild(g.cloneNode(true));
    tk.style.setProperty("--scs-w", w + "px");
    tk.style.setProperty("--scs-d", Math.max(8, w / TK_SPEED) + "s");
    var hold = function () { tk.classList.add("hold"); }, free = function () { tk.classList.remove("hold"); };
    area.onpointerdown = hold; area.onpointerup = free; area.onpointercancel = free; area.onpointerleave = free;
    if (!tkFonts && document.fonts && document.fonts.ready) {   // بعد ما ينزل الخط بيتغيّر العرض، فنعيد الحساب مرة
      tkFonts = true; document.fonts.ready.then(function () { renderTicker(tkItems); });
    }
  }

  // خبر فيه رابط: «النص || الرابط». الرابط لازم يبلش بـ https:// (أو http://)، أو يكون مسار صفحة من الموقع (مثل courses/BMN503/index.html)
  function tkParse(raw) {
    var s = String(raw || ""), i = s.lastIndexOf("||");
    if (i < 0) return { text: s };
    var text = s.slice(0, i).trim(), u = s.slice(i + 2).trim();
    if (!text) text = u;
    var url = "", ext = false;
    if (/^https?:\/\/[^\s"'<>]+$/i.test(u)) {
      try { var x = new URL(u); url = x.href; ext = x.origin !== location.origin; } catch (e) {}
    } else if (/^[A-Za-z0-9_\-][A-Za-z0-9_\-.\/#?=&%]*$/.test(u) && u.indexOf(":") < 0) {
      var root = location.pathname.replace(/courses\/.*$/, "").replace(/[^\/]*$/, "");
      url = root + u;
    }
    return url ? { text: text, url: url, ext: ext } : { text: text };
  }

  function loadTicker() {
    if (!els.strip) return;
    var c = null; try { c = JSON.parse(localStorage.getItem(TK_KEY) || "null"); } catch (e) {}
    if (c && c.items) { tkSig = JSON.stringify(c.items); renderTicker(c.items); }
    if (c && Date.now() - c.t < TK_TTL) return;
    var s = SCAuth.getSession(); if (!s || !s.token) return;
    SCAuth.api("getTicker", { token: s.token }).then(function (res) {
      if (kickIfInvalid(res)) return;
      if (!res || !res.ok) return;
      var items = (res.items || []).map(function (x) { return String(x.text || ""); }).filter(Boolean);
      try { localStorage.setItem(TK_KEY, JSON.stringify({ t: Date.now(), items: items })); } catch (e) {}
      var sig = JSON.stringify(items);
      if (sig !== tkSig) { tkSig = sig; renderTicker(items); }   // ما نعيد الرسم إذا ما تغيّر شي (حتى ما تقفز الحركة)
    }).catch(function () {});
  }
  var rzT; window.addEventListener("resize", function () { clearTimeout(rzT); rzT = setTimeout(function () { if (tkItems.length) renderTicker(tkItems); }, 250); });

  /* ---------- الإشعارات ---------- */
  function setBadge(n) { els.n.textContent = n > 99 ? "99+" : n; els.n.hidden = !(n > 0); }
  function setStars(n, level) {
    if (!els.star || n == null || isNaN(n)) return;
    els.star.querySelector("b").textContent = n;
    if (level && level.icon) { els.star.querySelector("i").textContent = level.icon; els.star.title = "نجومي · المستوى " + level.n + ": " + level.name; }
    els.star.hidden = false;
  }

  function placeInfo(g) {
    var c = courseMap()[g.course_id];
    if (g.chapter_id === "info") return { label: "أسئلة مادة " + g.course_id, url: HOURS_PAGE + "#" + encodeURIComponent(g.course_id) };
    if (g.chapter_id === "general") {   // ساحة الأسئلة: سؤال عام أو عن مقرر كامل
      var t = g.course_id === "GENERAL" ? "أسئلة عامة" : "أسئلة " + ((courseMap()[g.course_id] || {}).title || g.course_id);
      return { label: "ساحة الأسئلة — " + t, url: HUB + "qa.html?c=" + encodeURIComponent(g.course_id) };
    }
    var title = c ? c.title : g.course_id;
    var url = c ? c.url.replace(/\/?$/, "/") + "chapters/chapter-" + g.chapter_id + "-lesson.html#comments" : null;
    return { label: title + " — الفصل " + g.chapter_id, url: url };
  }

  /* السيرفر رفض الجلسة (انحظرت/انلغت) → رجوع لصفحة الدخول */
  function kickIfInvalid(res) {
    if (res && res.ok === false && /^(NO_SESSION|EXPIRED|BLOCKED)$/.test(res.error)) {
      SCAuth.clearSession(); SCAuth.toLogin(); return true;
    }
    return false;
  }

  /* كاش قصير للإشعارات حتى ما كل صفحة تطلب من السيرفر */
  var NOTIF_KEY = "sc_notif_cache", NOTIF_TTL = 90000;
  function readNC() {
    try { var c = JSON.parse(sessionStorage.getItem(NOTIF_KEY) || "null"); if (c && Date.now() - c.t < NOTIF_TTL) return c.d; } catch (e) {}
    return null;
  }
  function writeNC(d) { try { sessionStorage.setItem(NOTIF_KEY, JSON.stringify({ t: Date.now(), d: d })); } catch (e) {} }
  function seenCopy(n) {   // نسخة "مقروءة" للكاش: بدون عدّاد ولا تعليقات جديدة
    return { ok: true, unread: 0, groups: [], star_events: [], stars: n.stars, level: n.level, announcements: (n.announcements || []).map(function (a) { return Object.assign({}, a, { is_new: false }); }) };
  }

  /* جاي من رابط إعلان البحث (?search=1): بينلقط وقت تحميل الملف، لأنو الصفحة
     الرئيسية بتنضّف الرابط فوراً بعدها. هيك ما بيطلعلو بوب أب الإعلان. */
  var FROM_SEARCH_LINK = /[?&]search=1(?:&|$)/.test(location.search);

  /* نافذة إعلان مرة وحدة لكل طالب: أحدث إعلان (آخر 7 أيام) بيطلع مرة،
     والإغلاق بأي طريقة (X / بعدين / زر الرابط / برا البطاقة) بيعلّمو «انشاف» */
  function maybeAnnPopup(n) {
    try {
      if (!n || !n.announcements || !n.announcements.length) return;
      if (/exam|practice|drills|final|login/i.test(location.pathname)) return;   // مو بنص امتحان أو تدريب
      var a = n.announcements.filter(function (x) { return !x.no_popup; }).slice().sort(function (x, y) {
        return String(x.created_at || "") < String(y.created_at || "") ? 1 : -1;
      })[0];   // إعلان no_popup ما بيطلع نافذة وما بيزيح إعلان البوب أب الأقدم منو
      if (!a || !a.title) return;
      var at = Date.parse(a.created_at || "");
      if (!at || Date.now() - at > 7 * 24 * 3600 * 1000) return;   // إعلان قديم ما بيطلع
      var key = "sc_ann_popup_" + (a.id || a.ann_id || (a.title + "|" + a.created_at));
      if (FROM_SEARCH_LINK) { try { localStorage.setItem(key, "1"); } catch (e) {} return; }   // جاي يجرّب البحث دغري
      if (localStorage.getItem(key)) return;
      var urlM = String(a.body || "").match(/https?:\/\/[^\s]+/);
      var bodyTxt = String(a.body || "").replace(/https?:\/\/[^\s]+/g, "").replace(/\s+/g, " ").trim();
      var ov = document.createElement("div");
      ov.setAttribute("role", "dialog"); ov.setAttribute("aria-modal", "true");
      ov.style.cssText = "position:fixed;inset:0;background:rgba(15,23,42,.55);display:flex;align-items:flex-end;justify-content:center;padding:14px;z-index:9999;box-sizing:border-box";
      var card = document.createElement("div");
      card.style.cssText = "position:relative;background:#fff;color:#0f172a;width:100%;max-width:26rem;border-radius:22px;padding:24px 22px 18px;box-shadow:0 24px 60px rgba(0,0,0,.35);text-align:center;box-sizing:border-box;font-family:inherit";
      if (window.innerWidth >= 640) ov.style.alignItems = "center";
      function close() { try { localStorage.setItem(key, "1"); } catch (e) {} if (ov.parentNode) ov.parentNode.removeChild(ov); }
      var x = document.createElement("button");
      x.type = "button"; x.textContent = "✕"; x.setAttribute("aria-label", "إغلاق");
      x.style.cssText = "position:absolute;top:10px;inset-inline-end:10px;width:44px;height:44px;border:0;border-radius:999px;background:#f1f5f9;color:#334155;font-size:1.15rem;font-weight:800;cursor:pointer;line-height:1";
      x.addEventListener("click", close);
      var h = document.createElement("div");
      h.textContent = a.title;
      h.style.cssText = "margin:6px 0 8px;font-size:1.3rem;font-weight:800;line-height:1.6";
      var p = document.createElement("p");
      p.textContent = bodyTxt;
      p.style.cssText = "margin:0;color:#334155;line-height:1.9";
      card.appendChild(x); card.appendChild(h); if (bodyTxt) card.appendChild(p);
      var btnUrl = String(a.button_url || (urlM && urlM[0]) || "");
      if (btnUrl) {
        var go = document.createElement("a");
        go.href = btnUrl; go.target = "_blank"; go.rel = "noopener";
        // نص الزر من الإعلان نفسه، وبلا نص: حسب الرابط، ومو ثابت على التصويت
        go.textContent = String(a.button_text || "") ||
          (/[?&]search=1(?:&|$)/.test(btnUrl) ? "🔍 جرّب البحث" : "افتح الرابط");
        go.style.cssText = "display:block;margin-top:18px;background:#0284c7;color:#fff;text-decoration:none;font-weight:800;border-radius:14px;padding:15px;font-size:1.05rem;min-height:48px;box-sizing:border-box";
        go.addEventListener("click", close);
        card.appendChild(go);
      }
      var later = document.createElement("button");
      later.type = "button"; later.textContent = "بعدين";
      later.style.cssText = "display:block;width:100%;margin-top:10px;background:none;border:0;color:#64748b;font:inherit;padding:12px;cursor:pointer;min-height:48px";
      later.addEventListener("click", close);
      card.appendChild(later);
      var note = document.createElement("div");
      note.textContent = "بتظهر مرة وحدة بس، وما بتزعجك مرة تانية";
      note.style.cssText = "font-size:.82rem;color:#94a3b8;margin-top:4px";
      card.appendChild(note);
      ov.appendChild(card);
      ov.addEventListener("click", function (e) { if (e.target === ov) close(); });
      document.body.appendChild(ov);
    } catch (e) {}
  }

  function loadNotifs() {
    var c = readNC();
    if (c) { notif = c; setBadge(c.unread || 0); setStars(c.stars, c.level); ensureCourses(); maybeAnnPopup(c); return; }
    var s = SCAuth.getSession(); if (!s || !s.token) return;
    ensureCourses();
    SCAuth.api("getNotifications", { token: s.token }).then(function (res) {
      if (kickIfInvalid(res)) return;
      if (res && res.ok) { notif = res; writeNC(res); setBadge(res.unread); setStars(res.stars, res.level); maybeAnnPopup(res); }
    }).catch(function () {});
  }

  function renderNotifs() {
    var n = notif;
    if (!n) { els.body.innerHTML = '<div class="scs-empty">عم نحمّل...</div>'; return; }
    // كل الإشعارات بقائمة وحدة: الجديدة (اللي ما انقرت) فوق، وجوّا كل قسم الأحدث أول
    var items = [];
    n.announcements.forEach(function (a) {
      // رابط الإعلان متل زر البوب أب: button_url أولاً، وإلا أول رابط بالbody.
      // بس http/https، وكل النص بيضل مهرباً (esc) حتى ما ينكسر الأمان.
      var urlM = String(a.body || "").match(/https?:\/\/[^\s]+/);
      var link = String(a.button_url || (urlM && urlM[0]) || "");
      if (!/^https?:\/\//i.test(link)) link = "";
      var bodyTxt = link ? String(a.body || "").replace(/https?:\/\/[^\s]+/g, "").replace(/\s+/g, " ").trim() : String(a.body || "");
      var inner = '<div class="scs-t">📣 ' + esc(a.title) + '</div>' +
        (bodyTxt ? '<div class="scs-d">' + esc(bodyTxt) + '</div>' : "") +
        (link ? '<div class="scs-d" style="color:#0284c7;font-weight:800">' + esc(String(a.button_text || "") || (/[?&]search=1(?:&|$)/.test(link) ? "🔍 جرّب البحث" : "افتح الرابط")) + ' ←</div>' : "") +
        '<div class="scs-m">' + esc(ago(a.created_at)) + '</div>';
      items.push({ at: a.created_at, isNew: !!a.is_new, html: link
        ? '<a class="scs-item' + (a.is_new ? " new" : "") + '" href="' + esc(link) + '" target="_blank" rel="noopener">' + inner + '</a>'
        : '<div class="scs-item' + (a.is_new ? " new" : "") + '">' + inner + '</div>' });
    });
    (n.star_events || []).forEach(function (x) {
      var up = x.delta > 0;
      var head = x.delta === 0 ? "🏅 إنجاز جديد"   // وسام أو مستوى جديد (بدون نجوم)
        : "⭐ " + (up ? "+" : "−") + Math.abs(x.delta) + (Math.abs(x.delta) === 1 ? " نجمة" : " نجوم");
      items.push({ at: x.at, isNew: true, html: '<a class="scs-item star" href="' + esc(HUB + "stars.html") + '"><div class="scs-t">' + head + '</div>' +
        (x.label ? '<div class="scs-d">' + esc(x.label) + '</div>' : "") + '<div class="scs-m">' + esc(ago(x.at)) + '</div></a>' });
    });
    n.groups.forEach(function (g) {
      var p = placeInfo(g);
      var txt = g.count + (g.count === 1 ? " مشاركة جديدة" : " مشاركات جديدة") + (g.replies ? " (منها " + g.replies + (g.replies === 1 ? " جواب" : " أجوبة") + " على أسئلتك)" : "");
      var inner = '<div class="scs-t">💬 ' + esc(p.label) + '</div><div class="scs-d">' + esc(txt) + '</div><div class="scs-m">' + esc(ago(g.latest_at)) + '</div>';
      items.push({ at: g.latest_at, isNew: true, html: p.url ? '<a class="scs-item new" href="' + esc(p.url) + '">' + inner + '</a>' : '<div class="scs-item new">' + inner + '</div>' });
    });
    items.sort(function (x, y) {
      if (x.isNew !== y.isNew) return x.isNew ? -1 : 1;
      return String(x.at || "") < String(y.at || "") ? 1 : -1;
    });
    els.body.innerHTML = items.map(function (i) { return i.html; }).join("") || '<div class="scs-empty">ما في إشعارات جديدة.</div>';
  }

  function openNotifs() {
    els.ov.hidden = false; renderNotifs();
    if (notif && notif.unread > 0) {
      var s = SCAuth.getSession();
      if (s && s.token) SCAuth.api("markSeen", { token: s.token }).catch(function () {});
      writeNC(seenCopy(notif));
      setBadge(0);   // الرقم بيختفي، والعناصر الجديدة بتضل مظلّلة حتى تسكّر النافذة
    }
  }
  function closeNotifs() {
    els.ov.hidden = true;
    if (notif) { notif.groups = []; notif.star_events = []; notif.announcements.forEach(function (a) { a.is_new = false; }); notif.unread = 0; writeNC(notif); }
  }

  /* ---------- الدخول للمكوّن ---------- */
  /* تجربة الزوار بالمقررات: صفحة المقرر + الفصل الأول (درس/تدريب/امتحان) مفتوحين بدون حساب */
  var COURSE_RE = /\/courses\/([A-Za-z0-9_\-]+)\/(.*)$/;
  var OPEN_COURSE_PAGE = /^(index\.html)?$|^chapters\/chapter-1-(lesson|practice|exam)\.html$/;
  var NO_TRIAL = { ENG_PT: 1 };   // مقررات خاصة بتضل بدها دخول
  function coursePart(url) {
    var m = COURSE_RE.exec(url.pathname);
    return m && !NO_TRIAL[m[1]] ? { course: m[1], rest: decodeURIComponent(m[2]) } : null;
  }
  function isTrialPage() { var c = coursePart(location); return !!(c && OPEN_COURSE_PAGE.test(c.rest)); }
  function loginUrl(next) { return HUB + "login.html?next=" + encodeURIComponent(next || location.href); }

  /* عدّاد التجربة (Trials.gs): رقم عشوائي للجهاز بس، بلا أي معلومة شخصية */
  var VID_KEY = "sc_vid", VID_DONE = "sc_vid_done";
  function visitorId() { return SCAuth.visitorId ? SCAuth.visitorId() : ""; }
  // event: "home" (الصفحة الرئيسية) | "view" (فتح مادة) | "pass" (نجح بامتحان الفصل الأول)
  function trialPing(event) {
    if (!window.SCAuth || !SCAuth.visitorId) return;
    var course = "";
    if (event !== "home") { var c = coursePart(location); if (!c) return; course = c.course; }
    var once = "sc_tp_" + (course || "HOME") + "_" + event;
    try { if (sessionStorage.getItem(once)) return; sessionStorage.setItem(once, "1"); } catch (e) {}
    SCAuth.api("trialPing", { vid: visitorId(), course_id: course, event: event, ua: SCAuth.uaTag() }).catch(function () {});
  }
  /* رحلة الزائر مو مسجل: مرحلة «دخل زائر» مرة بالجلسة (والسيرفر بيعدّ الجهاز مرة باليوم) */
  function guestStage() {
    if (!window.SCAuth || !SCAuth.visitorId) return;
    try { if (sessionStorage.getItem("sc_fs_guest_visit")) return; sessionStorage.setItem("sc_fs_guest_visit", "1"); } catch (e) {}
    SCAuth.api("funnelStage", { vid: visitorId(), stage: "guest_visit" }).catch(function () {});
  }
  /* مدة قعدة المسجل: منجمع زمن ظهور الصفحة فعلياً عبر صفحات نفس الجلسة (sessionStorage)،
     ومنبعت الزيادة عند الإخفاء، والجلسة وفئتها عند الإغلاق أو الخروج من الموقع.
     التنقل الداخلي ما بينهي الجلسة. بلا نبضات وبلا تتبع فردي: السيرفر بيجمع بسطر اليوم. */
  var durStarted = false;
  function startMemberDuration() {
    if (durStarted || !window.SCAuth) return;
    var sess = SCAuth.getSession(); if (!sess || !sess.token) return;
    durStarted = true;
    /* مسجل فات اليوم: مرة بالجلسة، والسيرفر بيعدّو مرة وحدة باليوم مهما رجع فات */
    try {
      if (!sessionStorage.getItem("sc_ms")) {
        sessionStorage.setItem("sc_ms", "1");
        SCAuth.api("memberSeen", { token: sess.token }).catch(function () {});
      }
    } catch (e) {}
    var KEY = "sc_dur", internalNav = false, visibleSince = document.visibilityState === "visible" ? Date.now() : 0;
    function load() { try { return JSON.parse(sessionStorage.getItem(KEY) || "null") || { total: 0, sent: 0 }; } catch (e) { return { total: 0, sent: 0 }; } }
    function save(st) { try { sessionStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} }
    function accrue() {
      var st = load();
      if (visibleSince) { st.total += Date.now() - visibleSince; visibleSince = document.visibilityState === "visible" ? Date.now() : 0; }
      save(st); return st;
    }
    function send(fin) {
      var st = accrue(), deltaMin = (st.total - st.sent) / 60000;
      if (!fin && deltaMin < 0.05) return;
      st.sent = st.total; save(st);
      var body = JSON.stringify({ action: "memberDuration", token: sess.token,
        minutes: Math.round(deltaMin * 10) / 10, final: !!fin,
        total_minutes: Math.round(st.total / 6000) / 10 });
      try {
        if (navigator.sendBeacon && navigator.sendBeacon((window.SC_CONFIG || {}).API_URL,
            new Blob([body], { type: "text/plain;charset=utf-8" }))) return;
      } catch (e) {}
      fetch((window.SC_CONFIG || {}).API_URL, { method: "POST", keepalive: true,
        headers: { "Content-Type": "text/plain;charset=utf-8" }, body: body }).catch(function () {});
    }
    document.addEventListener("visibilitychange", function () {
      if (document.visibilityState === "hidden") send(false);
      else visibleSince = Date.now();
    });
    document.addEventListener("click", function (e) {
      var a = e.target.closest && e.target.closest("a[href]"); if (!a) return;
      try { var u = new URL(a.href, location.href);
        if (u.origin === location.origin && u.pathname !== location.pathname) internalNav = true; } catch (err) {}
    }, true);
    window.addEventListener("pagehide", function () {
      if (internalNav) { accrue(); return; }   // رايح لصفحة تانية بالموقع: الجلسة مكملة
      send(true);
      try { sessionStorage.removeItem(KEY); } catch (e) {}
    });
  }
  /* فتحات المسجل (Trials.gs memberOpen): مرة بالجلسة لكل مادة وفصل، بلا إبطاء الصفحة */
  function memberPing() {
    if (!window.SCAuth) return;
    var c = coursePart(location); if (!c) return;
    var m = /^chapters\/chapter-(\d+)-/.exec(c.rest), ch = m ? m[1] : "0";
    var once = "sc_mo_" + c.course + "_" + ch;
    try { if (sessionStorage.getItem(once)) return; sessionStorage.setItem(once, "1"); } catch (e) {}
    var s = SCAuth.getSession(); if (!s || !s.token) return;
    SCAuth.api("memberOpen", { token: s.token, course_id: c.course, chapter: ch }).catch(function () {});
  }
  function isHubHome() {
    var here = location.href.split(/[?#]/)[0];
    return !!HUB && (here === HUB || here === HUB + "index.html");
  }
  function trialConverted() {
    var v = "", done = "";
    try { v = localStorage.getItem(VID_KEY) || ""; done = localStorage.getItem(VID_DONE) || ""; } catch (e) {}
    if (!v || done) return;
    var s = SCAuth.getSession(); if (!s || !s.token) return;
    SCAuth.api("trialConverted", { token: s.token, vid: v }).then(function (res) {
      if (res && res.ok) try { localStorage.setItem(VID_DONE, "1"); } catch (e) {}
    }).catch(function () {});
  }

  /* نوافذ الرأي (feedback.js): بتنحمّل عند الحاجة بس */
  var VER = (SELF.split("?")[1] || "");
  function withFeedback(cb) {
    if (window.SCFeedback) return cb(window.SCFeedback);
    if (!HUB) return;
    var sc = document.createElement("script");
    sc.src = HUB + "assets/feedback.js?v=20261231batch";   // رقم خاص فيه متل search.js: صفحات المقررات بتحمّل shell.js برقم قديم
    sc.onload = function () { if (window.SCFeedback) cb(window.SCFeedback); };
    document.head.appendChild(sc);
  }

  /* بحث المنصة (search.js): بيتحمّل عند أول كبسة بحث بس، مع فهرسو الكامل */
  function openSearch() {
    if (window.SCSearch) return SCSearch.open(HUB);
    if (!HUB) return;
    var sc = document.createElement("script");
    sc.src = HUB + "assets/search.js?v=20261220sugfilter";
    sc.onload = function () { if (window.SCSearch) SCSearch.open(HUB); };
    document.head.appendChild(sc);
  }

  /* زر الدعم العائم (support.js) والمشاركة بكود الدعوة (share.js): بينحمّلوا بكل الصفحات، للزوار والأعضاء */
  ["support", "share", "celebrate"].forEach(function (n) {
    if (!HUB || window[{ support: "SCSupport", share: "SCShare", celebrate: "SCCelebrate" }[n]]) return;
    if (n === "celebrate" && !(window.SC_CONFIG || {}).CELEBRATION) return;   // ما في احتفال → ما منحمّل شي
    var sc = document.createElement("script");
    sc.src = HUB + "assets/" + n + ".js" + (VER ? "?" + VER : "");
    sc.defer = true;
    document.head.appendChild(sc);
  });

  /* نافذة «سجّل دخولك» لما الزائر يضغط على قسم مقفول من المقرر */
  var gate = null, gateBack = null;
  function openGate(href) {
    var dest = new URL(href, location.href), c = coursePart(dest) || {};
    var nCh = /^chapters\/chapter-(\d+)-/.exec(c.rest || ""), n = nCh ? +nCh[1] : 0;
    var done = false;
    try { done = typeof window.getChapterState === "function" && !!window.getChapterState("ch1").passed; } catch (e) {}
    var title = (n === 2 && done) ? "🎉 خلصت الفصل الأول!" : n === 2 ? "جاهز للفصل التاني؟"
              : n > 2 ? "سجّل دخولك لتكمل المادة" : "سجّل دخولك لتفتح هالقسم";
    var text = "كل المقررات والتسجيل مجانيين. سجّل دخولك مشان تفتح باقي الفصول والامتحانات وتجمع نجوم. بياخد دقيقة: إيميلك وبس.";
    if (!gate) {
      gate = document.createElement("div"); gate.className = "scs-gate"; gate.hidden = true;
      gate.innerHTML = '<div class="scs-gbox" role="dialog" aria-modal="true" aria-labelledby="scs-gt">' +
        '<button class="scs-gx" type="button" aria-label="إغلاق">×</button><div class="scs-gfree">✨ مجاني 100%</div>' +
        '<h2 id="scs-gt"></h2><p></p><a class="scs-gbtn" href="#">🔑 سجّل مجاناً</a>' +
        '<span class="scs-gsmall" style="margin:8px 0 0">بلا كلمة سر، وبلا أي دفع</span>' +
        '<button class="scs-gno" type="button">مو هلأ</button></div>';
      document.body.appendChild(gate);
      var close = function () {
        gate.hidden = true; if (gateBack) try { gateBack.focus(); } catch (e) {}
        withFeedback(function (F) { setTimeout(F.afterGate, 300); });   // ما بدو يسجّل هلّق → منسأله ليش
      };
      gate.querySelector(".scs-gx").onclick = close; gate.querySelector(".scs-gno").onclick = close;
      gate.addEventListener("click", function (e) { if (e.target === gate) close(); });
      document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !gate.hidden) close(); });
    }
    gate.querySelector("h2").textContent = title;
    gate.querySelector("p").textContent = text;
    gate.querySelector(".scs-gbtn").href = loginUrl(dest.href);
    gateBack = document.activeElement; gate.hidden = false;
    gate.querySelector(".scs-gbtn").focus();
  }
  function watchCourseLinks() {
    document.addEventListener("click", function (e) {
      if (!document.body.classList.contains("is-guest")) return;
      var a = e.target.closest && e.target.closest("a[href]"); if (!a) return;
      var href = a.getAttribute("href"); if (!href || href.charAt(0) === "#") return;
      var u; try { u = new URL(href, location.href); } catch (er) { return; }
      if (u.origin !== location.origin) return;
      var c = coursePart(u); if (!c || OPEN_COURSE_PAGE.test(c.rest)) return;
      e.preventDefault(); openGate(u.href);
    }, true);
  }

  /* للزائر: الفصول المقفولة بتصير «🔑 سجّل دخول · مجاناً» وبتفتح نافذة الدخول (للمسجّل بتضل «مقفول» = لازم ينجح بالقبل) */
  function markLockedForGuest() {
    var base = (location.pathname.match(/^(.*\/courses\/[A-Za-z0-9_\-]+\/)/) || [])[1] || "";
    function chHref(n) { return base + "chapters/chapter-" + n + "-lesson.html"; }
    function apply() {
      document.querySelectorAll(".chapter-card.locked:not(.scs-lk)").forEach(function (c) {
        var n = (/(\d+)/.exec((c.querySelector(".num") || {}).textContent || "") || [])[1];
        var st = c.querySelector(".stamp"); if (!n || !st) return;
        c.classList.add("scs-lk"); c.setAttribute("role", "link"); c.tabIndex = 0;
        st.innerHTML = '🔑 سجّل دخول <span class="scs-free">مجاناً</span>';
        var go = function () { openGate(chHref(n)); };
        c.addEventListener("click", go);
        c.addEventListener("keydown", function (e) { if (e.key === "Enter") go(); });
      });
      document.querySelectorAll(".sidebar-link.locked:not(.scs-lk)").forEach(function (l) {
        var n = (/^\s*(\d+)\./.exec(l.textContent.replace(/^[^\d]*/, "")) || [])[1]; if (!n) return;
        l.classList.add("scs-lk"); l.title = "سجّل دخول مجاناً لتكمل";
        var ic = l.querySelector(".sb-icon"); if (ic) ic.textContent = "🔑";
        var f = document.createElement("span"); f.className = "scs-free"; f.textContent = "مجاناً"; l.appendChild(f);
        l.addEventListener("click", function () { openGate(chHref(n)); });
      });
      var ch = document.getElementById("chapters");
      if (ch && !document.querySelector(".scs-strip")) {
        var s = document.createElement("div"); s.className = "scs-strip";
        s.innerHTML = '📚 هالمادة <b class="scs-free">مجانية بالكامل</b> ' +
          '<a href="' + esc(loginUrl()) + '">سجّل دخولك مجاناً</a> لتفتح باقي الفصول وتكمل لآخرها.';
        ch.insertBefore(s, ch.firstChild);
      }
    }
    apply();
    try { new MutationObserver(apply).observe(document.body, { childList: true, subtree: true }); } catch (e) {}
  }

  /* زائر بدون حساب (بالصفحات المفتوحة بس): زر دخول بالشريط بدل الأيقونات */
  function showGuest(opts) {
    var bar = document.querySelector(".topbar");
    if (!bar) { bar = document.createElement("div"); bar.className = "topbar"; document.body.insertBefore(bar, document.body.firstChild); }
    if (!bar.querySelector(".scs-guest")) {
      var c = document.createElement("div"); c.className = "scs-cluster scs-guest";
      var trial = isTrialPage();
      c.innerHTML = '<button class="scs-ico" id="scs-search" type="button" aria-label="بحث المنصة" title="بحث المنصة">🔍</button>' +
        '<a class="scs-login" href="' + esc(trial ? loginUrl() : HUB + "login.html") + '">🔑 سجّل مجاناً</a>';
      c.querySelector("#scs-search").addEventListener("click", openSearch);
      bar.appendChild(c);
    }
    document.body.classList.add("is-guest");
    document.body.classList.remove("guard");
    guestStage();
    if (isTrialPage()) { watchCourseLinks(); trialPing("view"); markLockedForGuest(); }
    else if (isHubHome()) trialPing("home");
    withFeedback(function (F) { F.initGuest(); });
    if (opts.guest) opts.guest();
  }

  function init(opts) {
    opts = opts || {};
    onDom(function () {
      if (isCoursePage()) { setupMore(); refHighlight(); goldenRule(); finalBtn(); }
      try { fitWide(); } catch (e) {}
      var open = opts.guest || isTrialPage();
      if (open && window.SCAuth) {
        var s0 = SCAuth.getSession();
        if (!s0 || !s0.token) return showGuest(opts);
      }
      build(opts);
      if (!window.SCAuth) { document.body.classList.remove("guard"); return; }
      var onInvalid = open ? function () { location.reload(); } : null;   // الجلسة انتهت → منرجع نفتح الصفحة كزائر
      SCAuth.requireLogin(function (user) {
        // ما وافق على آخر نسخة من الخصوصية → بنوديه لخطوة الموافقة بصفحة الدخول وبيرجع لهون بعدها
        var need = Number((window.SC_CONFIG || {}).TERMS_VERSION) || 0;
        if (need && (Number(user.terms) || 0) < need) {
          document.body.classList.add("guard");
          location.replace(HUB + "login.html?next=" + encodeURIComponent(location.href));
          return;
        }
        setUser(user);
        flushPendingStars();
        trialConverted();
        memberPing();
        startMemberDuration();
        loadNotifs();
        loadTicker();
        if (isHubHome()) withFeedback(function (F) { F.member(user); });   // نافذة «شو رأيك بالمنصة؟»
        if (opts.onReady) opts.onReady(user);
      }, onInvalid);
    });
  }

  /* ---------- النجوم: إشعار صغير + نجوم الامتحانات ---------- */
  function toast(text) {
    var t = document.createElement("div"); t.className = "scs-toast out"; t.textContent = text;
    document.body.appendChild(t);
    requestAnimationFrame(function () { t.classList.remove("out"); });
    setTimeout(function () { t.classList.add("out"); setTimeout(function () { t.remove(); }, 500); }, 3200);
  }
  /** بتنستدعى من app.js لما يخلص امتحان: exam = "ch3" أو "final" */
  var PENDING_KEY = "sc_pending_stars";
  function readPending() { try { return JSON.parse(localStorage.getItem(PENDING_KEY) || "[]") || []; } catch (e) { return []; } }
  function writePending(l) { try { if (l.length) localStorage.setItem(PENDING_KEY, JSON.stringify(l)); else localStorage.removeItem(PENDING_KEY); } catch (e) {} }
  /* زائر نجح بامتحان الفصل الأول: منحفظ النتيجة عالجهاز، وبتنحسب نجومها أول ما يسجّل */
  function flushPendingStars() {
    var l = readPending(); if (!l.length) return;
    writePending([]);
    l.forEach(function (x) { sendExam(x.course_id, x.exam, x.score); });
  }
  function examDone(exam, score) {
    if (window.SCShare) SCShare.examDone(exam, score);   // نجاح حلو → بطاقة «شارك مع رفقاتك» (share.js)
    if (!window.SCAuth || !(score >= 90)) return;
    var m = /\/courses\/([A-Za-z0-9_\-]+)\//.exec(location.pathname); if (!m) return;
    var s = SCAuth.getSession();
    if (!s || !s.token) {
      var l = readPending().filter(function (x) { return !(x.course_id === m[1] && x.exam === String(exam || "")); });
      l.push({ course_id: m[1], exam: String(exam || ""), score: score }); writePending(l);
      onDom(function () { toast("⭐ برافو! سجّل مجاناً لتنحفظلك نجوم هالامتحان"); });
      if (String(exam) === "ch1") trialPing("pass");
      return;
    }
    sendExam(m[1], exam, score);
  }
  function sendExam(course, exam, score) {
    var s = SCAuth.getSession(); if (!s || !s.token) return;
    SCAuth.api("examPassed", { token: s.token, course_id: course, exam: String(exam || ""), score: score }).then(function (res) {
      if (!res || !res.ok || !res.granted) return;
      try { sessionStorage.removeItem(NOTIF_KEY); } catch (e) {}
      if (res.total != null) setStars(res.total);
      onDom(function () { toast("⭐ +" + res.granted + (res.granted === 1 ? " نجمة" : " نجوم") + " — برافو!"); });
    }).catch(function () {});
  }

  window.SCShell = { init: init, setStars: setStars, toast: toast };
  window.SCStars = { examDone: examDone };
})();

/* إرفاق المصدر عند نسخ نص طويل (80 حرف فأكثر) — بدون منع النسخ، والنسخ القصير بيضل نضيف */
document.addEventListener("copy", function (e) {
  try {
    var sel = String(window.getSelection() || "");
    if (sel.length < 80 || !e.clipboardData) return;
    var src = "📚 المصدر: Support Channel — منصة مراجعة مقررات BSCM";
    var box = document.createElement("div");
    var r = window.getSelection();
    for (var i = 0; i < r.rangeCount; i++) {
      var rg = r.getRangeAt(i), frag = rg.cloneContents(), anc = rg.commonAncestorContainer;
      if (anc.nodeType !== 1) anc = anc.parentNode;
      var tb = anc && anc.closest && anc.closest("table");
      if (tb && /^(TABLE|THEAD|TBODY|TFOOT|TR)$/.test(anc.tagName)) {
        var w = tb.cloneNode(false);
        if (anc.tagName === "TR") { var b = document.createElement("tbody"), tr = anc.cloneNode(false); tr.appendChild(frag); b.appendChild(tr); w.appendChild(b); }
        else if (anc.tagName !== "TABLE") { var g = anc.cloneNode(false); g.appendChild(frag); w.appendChild(g); }
        else w.appendChild(frag);
        frag = w;
      }
      box.appendChild(frag);
    }
    var a = document.createElement("a"); a.href = location.href; a.textContent = location.href;
    var p = document.createElement("p"); p.appendChild(document.createTextNode(src + " ")); p.appendChild(a);
    box.appendChild(p);
    e.preventDefault();
    e.clipboardData.setData("text/plain", sel + "\n\n" + src + "\n" + location.href);
    e.clipboardData.setData("text/html", '<div dir="rtl">' + box.innerHTML + "</div>");
  } catch (err) {}
});
