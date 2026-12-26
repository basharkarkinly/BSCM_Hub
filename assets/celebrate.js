/*
 * Support Channel — احتفال بالموقع (ألعاب نارية + شريط بالصفحة الرئيسية)
 *
 * بيحمّلو shell.js لحالو بكل الصفحات، وبيشتغل بس إذا SC_CONFIG.CELEBRATION موجود والتاريخ قبل "until".
 * لإيقافو: امسح CELEBRATION من config.js أو خلّي until بالماضي.
 *
 * - الألعاب النارية: مرة وحدة بكل جهاز لكل احتفال (sc_celeb_<id>)، وما بتطلع بصفحات الامتحان،
 *   ولا لمين مفعّل «تقليل الحركة» بجهازو.
 * - الشريط: بالصفحة الرئيسية للهب بس (index.html)، فوق المحتوى، وبيتسكّر (بينحفظ بالجهاز).
 *   العضو: زر «ادعِ رفيقك» (share.js). الزائر: «سجّل وكون منّا».
 * - النافذة (إذا في C.popup بدل الشريط): بطاقة بنص الشاشة بأول صفحة بيفوتها الشخص، مرة وحدة بكل جهاز
 *   (sc_celeb_pop_<id>)، مع الألعاب النارية. بتتسكّر بـ × أو بالكبس برّا أو بـ Esc أو بالأزرار، وما بترجع.
 *   ما بتطلع بصفحات الامتحان ولا بصفحة الدخول. C.popup.hero (اختياري): بطاقة تهنئة لشخص (اسم + نجوم + دعوات).
 */
(function () {
  var C = (window.SC_CONFIG || {}).CELEBRATION;
  if (!C || !C.id || window.SCCelebrate) return;
  if (C.until && Date.now() > new Date(C.until).getTime()) return;
  window.SCCelebrate = true;

  var SELF = (document.currentScript && document.currentScript.src) || "";
  var HUB = SELF ? new URL("../", SELF).href : new URL("./", location.href).href;
  function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  function isExam() { var f = location.pathname.split("/").pop() || ""; return /-exam\.html$/.test(f) || /final|placement/i.test(f); }
  function isHubHome() { return new URL("index.html", HUB).pathname === location.pathname || new URL("./", HUB).pathname === location.pathname; }
  var COLORS = ["#FF9F1C", "#FFD166", "#2EC4B6", "#229ED9", "#FF6B6B", "#FFFFFF"];

  /* ---------- الألعاب النارية (canvas، بدون مكتبات) ---------- */
  function fireworks(ms) {
    if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var cv = document.createElement("canvas");
    cv.setAttribute("aria-hidden", "true");
    cv.style.cssText = "position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:99";
    document.body.appendChild(cv);
    var ctx = cv.getContext("2d"), dpr = Math.min(2, window.devicePixelRatio || 1), W, H;
    function size() { W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); }
    size(); addEventListener("resize", size);
    var parts = [], rockets = [], start = performance.now(), lastLaunch = 0;
    function launch() {
      rockets.push({ x: W * (0.15 + Math.random() * 0.7), y: H, vx: (Math.random() - 0.5) * 1.5, vy: -(H * 0.012 + Math.random() * 4),
                     ty: H * (0.15 + Math.random() * 0.3), c: COLORS[(Math.random() * COLORS.length) | 0] });
    }
    function burst(x, y, c) {
      var n = 46 + ((Math.random() * 20) | 0);
      for (var i = 0; i < n; i++) {
        var a = (Math.PI * 2 * i) / n, sp = 2 + Math.random() * 3.2;
        parts.push({ x: x, y: y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 1, c: Math.random() < 0.25 ? "#FFFFFF" : c });
      }
    }
    function frame(t) {
      var el = t - start;
      ctx.clearRect(0, 0, W, H);
      if (el < ms && t - lastLaunch > 380) { launch(); if (Math.random() < 0.5) launch(); lastLaunch = t; }
      rockets = rockets.filter(function (r) {
        r.x += r.vx; r.y += r.vy; r.vy += 0.05;
        ctx.fillStyle = r.c; ctx.beginPath(); ctx.arc(r.x, r.y, 2.4, 0, 7); ctx.fill();
        if (r.y <= r.ty || r.vy >= 0) { burst(r.x, r.y, r.c); return false; }
        return true;
      });
      parts = parts.filter(function (p) {
        p.x += p.vx; p.y += p.vy; p.vy += 0.045; p.vx *= 0.985; p.vy *= 0.985; p.life -= 0.012;
        if (p.life <= 0) return false;
        ctx.globalAlpha = Math.max(0, p.life); ctx.fillStyle = p.c;
        ctx.beginPath(); ctx.arc(p.x, p.y, 2.2, 0, 7); ctx.fill();
        return true;
      });
      ctx.globalAlpha = 1;
      if (el < ms || rockets.length || parts.length) requestAnimationFrame(frame);
      else { removeEventListener("resize", size); cv.remove(); }
    }
    requestAnimationFrame(frame);
  }

  /* ---------- الشريط بالصفحة الرئيسية ---------- */
  var css = [
    ".sccb{position:relative;margin:14px auto 0;max-width:1100px;width:calc(100% - 28px);border-radius:18px;padding:16px 18px 16px 44px;",
    "background:linear-gradient(120deg,#0F1C2E 0%,#17304F 60%,#1E3D63 100%);color:#fff;direction:rtl;",
    "font-family:'Alexandria',system-ui,sans-serif;box-shadow:0 14px 34px -18px rgba(15,28,46,.8);overflow:hidden}",
    ".sccb::after{content:'';position:absolute;inset:auto -40px -60px auto;width:180px;height:180px;border-radius:50%;background:radial-gradient(#FF9F1C55,transparent 70%)}",
    ".sccb-t{margin:0 0 4px;font-weight:900;font-size:1.12rem;line-height:1.6}",
    ".sccb-t b{color:#FFB547}",
    ".sccb-s{margin:0 0 12px;color:#C9D3E3;font-size:.92rem;line-height:1.7}",
    ".sccb-row{display:flex;gap:8px;flex-wrap:wrap;position:relative;z-index:1}",
    ".sccb-b{border:0;border-radius:999px;padding:9px 16px;font:inherit;font-weight:800;font-size:.9rem;cursor:pointer;text-decoration:none}",
    ".sccb-p{background:#FF9F1C;color:#2B1A00}.sccb-g{background:rgba(255,255,255,.12);color:#fff}",
    ".sccb-x{position:absolute;top:8px;left:10px;background:none;border:0;color:#C9D3E3;font-size:1.3rem;cursor:pointer;line-height:1;padding:4px 8px;z-index:1}",
    ".sccb-b:focus-visible,.sccb-x:focus-visible{outline:3px solid #FF9F1C;outline-offset:2px}"
  ].join("");

  function banner() {
    if (!isHubHome() || ls("sc_celeb_bar_" + C.id) === "x") return;
    var anchor = document.querySelector(".hero"); if (!anchor) return;
    var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
    var member = !!(window.SCAuth && SCAuth.getSession() && SCAuth.getSession().token);
    var d = document.createElement("section");
    d.className = "sccb"; d.setAttribute("aria-label", "احتفال");
    d.innerHTML =
      '<button type="button" class="sccb-x" aria-label="سكّر">×</button>' +
      '<p class="sccb-t">' + (C.title || "") + '</p>' +
      (C.sub ? '<p class="sccb-s">' + C.sub + '</p>' : '') +
      '<div class="sccb-row">' +
        (member ? '<button type="button" class="sccb-b sccb-p sccb-inv">📤 ادعِ رفيقك</button>'
                : '<a class="sccb-b sccb-p" href="' + HUB + 'login.html">سجّل مجاناً وكون منّا</a>') +
        '<button type="button" class="sccb-b sccb-g sccb-fw">🎆 كمان ألعاب نارية</button>' +
      '</div>';
    anchor.parentNode.insertBefore(d, anchor);   // فوق، تحت الشريط العلوي مباشرة
    d.querySelector(".sccb-x").onclick = function () { ls("sc_celeb_bar_" + C.id, "x"); d.remove(); };
    d.querySelector(".sccb-fw").onclick = function () { fireworks(2600); };
    var inv = d.querySelector(".sccb-inv");
    if (inv) inv.onclick = function () {
      if (window.SCShare) SCShare.open({ path: "index.html", title: "Support Channel", text: C.share || "" });
    };
  }

  /* ---------- النافذة (احتفال + تهنئة) ---------- */
  var pcss = [
    ".scp-bg{position:fixed;inset:0;z-index:98;background:rgba(9,16,28,.62);-webkit-backdrop-filter:blur(5px);backdrop-filter:blur(5px);display:flex;align-items:center;justify-content:center;padding:16px;direction:rtl;font-family:'Alexandria',system-ui,sans-serif;animation:scpF .35s ease}",
    "@keyframes scpF{from{opacity:0}to{opacity:1}}",
    "@keyframes scpU{from{opacity:0;transform:translateY(26px) scale(.96)}to{opacity:1;transform:none}}",
    "@keyframes scpS{to{transform:rotate(360deg)}}",
    ".scp{outline:none;position:relative;width:100%;max-width:430px;max-height:calc(100vh - 24px);max-height:calc(100dvh - 24px);overflow:auto;overscroll-behavior:contain;border-radius:26px;background:#fff;box-shadow:0 40px 80px -30px rgba(0,0,0,.6);animation:scpU .55s cubic-bezier(.2,.9,.3,1.2)}",
    ".scp-x{position:absolute;top:12px;left:12px;z-index:3;width:36px;height:36px;border-radius:50%;border:0;background:rgba(255,255,255,.14);color:#fff;font-size:1.3rem;line-height:1;cursor:pointer}",
    ".scp-top{position:relative;overflow:hidden;padding:30px 24px 26px;text-align:center;color:#fff;background:radial-gradient(120% 90% at 50% 0%,#24507F 0%,#17304F 45%,#0F1C2E 100%)}",
    ".scp-top::before{content:'';position:absolute;left:50%;top:38%;width:520px;height:520px;margin:-260px 0 0 -260px;background:repeating-conic-gradient(from 0deg,rgba(255,191,71,.10) 0 8deg,transparent 8deg 22deg);animation:scpS 40s linear infinite;pointer-events:none}",
    ".scp-top>*{position:relative}",
    ".scp-logo{width:46px;height:46px;border-radius:12px;background:#fff;padding:4px;box-shadow:0 6px 16px -6px rgba(0,0,0,.5)}",
    ".scp-kick{margin:12px 0 0;font-size:.8rem;font-weight:700;color:#9FC3E8}",
    ".scp-num{margin:2px 0 0;font-size:5.4rem;font-weight:900;line-height:1;background:linear-gradient(180deg,#FFE3A3 0%,#FFB547 55%,#FF8A00 100%);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 6px 18px rgba(255,159,28,.45))}",
    ".scp-unit{margin:4px 0 0;font-size:1.15rem;font-weight:800}",
    ".scp-sub{margin:10px auto 0;color:#C9D3E3;font-size:.9rem;line-height:1.75}",
    ".scp-road{display:flex;align-items:center;justify-content:center;gap:6px;margin:14px 0 0;font-size:.75rem;font-weight:700;color:#9FC3E8}",
    ".scp-road i{display:inline-block;width:26px;height:2px;background:linear-gradient(90deg,#FF9F1C,#9FC3E8);border-radius:2px}",
    ".scp-road b{color:#FFB547}.scp-road .now{background:#FF9F1C;color:#2B1A00;border-radius:999px;padding:2px 9px}",
    ".scp-bot{padding:22px 22px 20px}",
    ".scp-tag{display:inline-flex;align-items:center;gap:6px;margin:0 0 6px;padding:4px 12px;border-radius:999px;background:#FFF4E3;color:#B35F00;font-size:.78rem;font-weight:800}",
    ".scp-hero{display:flex;align-items:center;gap:18px;padding-top:10px}",
    ".scp-av{flex:0 0 auto;position:relative;width:92px;height:92px;border-radius:50%;display:grid;place-items:center;font-size:2.6rem;color:#fff;background:linear-gradient(135deg,#1FB6A8,#12897E);box-shadow:0 0 0 4px #fff,0 0 0 7px #FFB547,0 10px 22px -8px rgba(224,127,0,.6)}",
    ".scp-av::after{content:'👑';position:absolute;top:-28px;font-size:1.7rem;transform:rotate(-14deg)}",
    ".scp-who h3{margin:0;font-size:1.7rem;font-weight:900;line-height:1.3;color:#0F1C2E;white-space:nowrap}",
    ".scp-stats{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:16px 0 0}",
    ".scp-st{border-radius:16px;padding:12px 10px;text-align:center;border:1.5px solid #E3E7F0}",
    ".scp-st b{display:block;font-size:1.65rem;font-weight:900;line-height:1.2}.scp-st span{font-size:.78rem;font-weight:700;color:#5B6478}",
    ".scp-st.s1{background:#FFF8EC;border-color:#FFE1B0}.scp-st.s1 b{color:#E07F00}",
    ".scp-st.s2{background:#E9F8F6;border-color:#BFEAE4}.scp-st.s2 b{color:#12897E}",
    ".scp-quote{margin:16px 0 0;padding:12px 14px;text-align:center;background:#F5F7FB;border-radius:14px}",
    ".scp-ql{display:inline-block;font-size:.72rem;font-weight:800;color:#12897E;background:#E9F8F6;border-radius:999px;padding:2px 10px}",
    ".scp-qs{margin:8px 0 0;font-size:1.12rem;font-weight:900;line-height:1.7;color:#0F1C2E}",
    ".scp-qn{margin:10px 0 0;padding-top:10px;border-top:1px dashed #D5DBE6;font-size:.86rem;font-weight:600;line-height:1.8;color:#5B6478}",
    ".scp-row{display:flex;gap:8px;margin:18px 0 0;position:sticky;bottom:0;z-index:2;background:#fff;padding:10px 0 2px;box-shadow:0 -12px 14px -10px rgba(255,255,255,1)}",
    ".scp-b{flex:1;border:0;border-radius:14px;padding:12px 10px;font:inherit;font-weight:800;font-size:.92rem;cursor:pointer;text-align:center;text-decoration:none}",
    ".scp-p{background:linear-gradient(180deg,#FFAE3D,#FF9F1C);color:#2B1A00;box-shadow:0 8px 18px -8px rgba(255,159,28,.8)}",
    ".scp-g{background:#EEF1F7;color:#1D2E45;flex:0 0 auto;padding-inline:16px}",
    ".scp-x:focus-visible,.scp-b:focus-visible{outline:3px solid #FF9F1C;outline-offset:2px}",
    "@media (max-width:420px){.scp-top{padding:18px 18px 16px}.scp-num{font-size:4rem}.scp-logo{width:38px;height:38px}.scp-kick{margin-top:8px}",
    ".scp-unit{font-size:1.05rem}.scp-sub{font-size:.84rem;margin-top:6px}.scp-road{margin-top:10px}.scp-bot{padding:18px 16px 16px}",
    ".scp-hero{padding-top:6px}.scp-av{width:80px;height:80px;font-size:2.2rem}.scp-who h3{font-size:1.4rem}.scp-stats{margin-top:12px}",
    ".scp-st{padding:9px 8px}.scp-st b{font-size:1.45rem}.scp-quote{margin-top:12px;padding:10px 12px}.scp-qs{font-size:1.02rem;margin-top:6px}",
    ".scp-qn{font-size:.8rem;margin-top:8px;padding-top:8px}.scp-row{margin-top:14px}.scp-b{padding:11px 10px}}",
    "@media (max-width:380px){.scp-bg{padding:10px}.scp-who h3{font-size:1.25rem}.scp-av{width:68px;height:68px;font-size:1.9rem}.scp-hero{gap:14px}}",
    "@media (max-height:880px){.scp-bg{padding:10px}.scp{max-height:calc(100vh - 20px);max-height:calc(100dvh - 20px)}.scp-top{padding:14px 16px 12px}.scp-logo{width:32px;height:32px;border-radius:9px;padding:3px}",
    ".scp-kick{display:none}.scp-num{font-size:3.2rem;margin-top:4px}.scp-unit{font-size:1rem;margin-top:2px}.scp-sub{font-size:.8rem;margin-top:4px;line-height:1.6}.scp-road{margin-top:8px}",
    ".scp-bot{padding:12px 14px 12px}.scp-hero{padding-top:14px;gap:12px}.scp-av{width:62px;height:62px;font-size:1.7rem}.scp-av::after{top:-22px;font-size:1.3rem}.scp-who h3{font-size:1.25rem}.scp-tag{font-size:.72rem;padding:3px 10px;margin-bottom:4px}",
    ".scp-stats{margin-top:10px;gap:8px}.scp-st{padding:7px 6px;border-radius:12px}.scp-st b{font-size:1.25rem}.scp-st span{font-size:.72rem}",
    ".scp-quote{margin-top:10px;padding:8px 10px}.scp-ql{font-size:.66rem}.scp-qs{font-size:.92rem;margin-top:4px;line-height:1.6}.scp-qn{font-size:.74rem;margin-top:6px;padding-top:6px;line-height:1.6}",
    ".scp-row{margin-top:10px;padding-top:8px}.scp-b{padding:10px 8px;font-size:.88rem}}",
    "@media (prefers-reduced-motion:reduce){.scp-bg,.scp,.scp-top::before{animation:none}}"
  ].join("");

  function isLogin() { return /login\.html$/.test(location.pathname); }

  function popup() {
    var P = C.popup, h = P.hero;
    var st = document.createElement("style"); st.textContent = pcss; document.head.appendChild(st);
    var member = !!(window.SCAuth && SCAuth.getSession() && SCAuth.getSession().token);
    var bg = document.createElement("div"); bg.className = "scp-bg";
    bg.innerHTML =
      '<div class="scp" tabindex="-1" role="dialog" aria-modal="true" aria-label="' + (P.label || "احتفال") + '">' +
        '<button type="button" class="scp-x" aria-label="سكّر">×</button>' +
        '<div class="scp-top">' +
          '<img class="scp-logo" src="' + HUB + 'assets/img/support-channel-logo.png" alt="Support Channel">' +
          (P.kick ? '<p class="scp-kick">' + P.kick + '</p>' : '') +
          '<p class="scp-num"><bdi dir="ltr">' + P.num + '</bdi></p>' +
          '<p class="scp-unit">' + (P.title || "") + '</p>' +
          (P.sub ? '<p class="scp-sub">' + P.sub + '</p>' : '') +
          (P.road ? '<div class="scp-road">' + P.road + '</div>' : '') +
        '</div>' +
        '<div class="scp-bot">' +
          (h ? '<div class="scp-hero"><div class="scp-av" aria-hidden="true">🌟</div>' +
                 '<div class="scp-who"><span class="scp-tag">' + h.badge + '</span><h3>' + h.title + '</h3></div></div>' +
               '<div class="scp-stats">' +
                 '<div class="scp-st s1"><b><bdi dir="ltr">' + h.stars + '</bdi> ⭐</b><span>نجمة جمّعتها</span></div>' +
                 '<div class="scp-st s2"><b><bdi dir="ltr">' + h.invites + '</bdi> 🤝</b><span>صديق دعتهن</span></div>' +
               '</div>' +
               '<div class="scp-quote"><span class="scp-ql">شعار منصّتنا</span>' +
                 '<p class="scp-qs">خبرتك بتفيد حدا،<br>وخبرة حدا بتفيدك</p>' +
                 (h.note ? '<p class="scp-qn">' + h.note + '</p>' : '') + '</div>' : '') +
          '<div class="scp-row">' +
            (member ? '<button type="button" class="scp-b scp-p scp-inv">📤 ادعِ رفيقك</button><button type="button" class="scp-b scp-g scp-ok">يلا نكمّل</button>'
                    : '<a class="scp-b scp-p" href="' + HUB + 'login.html">سجّل مجاناً وكون منّا</a><button type="button" class="scp-b scp-g scp-ok">بعدين</button>') +
          '</div>' +
        '</div>' +
      '</div>';
    document.body.appendChild(bg);
    var prevFocus = document.activeElement;
    function close() {
      removeEventListener("keydown", onKey);
      bg.remove();
      try { if (prevFocus && prevFocus.focus) prevFocus.focus(); } catch (e) {}
    }
    function onKey(e) { if (e.key === "Escape") close(); }
    addEventListener("keydown", onKey);
    bg.addEventListener("click", function (e) { if (e.target === bg) close(); });
    bg.querySelector(".scp-x").onclick = close;
    bg.querySelector(".scp-ok").onclick = close;
    var inv = bg.querySelector(".scp-inv");
    if (inv) inv.onclick = function () {
      close();
      if (window.SCShare) SCShare.open({ path: "index.html", title: "Support Channel", text: C.share || "" });
    };
    try { bg.querySelector(".scp").focus({ preventScroll: true }); } catch (e) {}
  }


  /* ---------- حفلة الألف: بطاقة تخمين رقم التسجيل ---------- */
  var gcss = [
    ".scg-bg{position:fixed;inset:0;z-index:98;background:rgba(9,16,28,.62);-webkit-backdrop-filter:blur(5px);backdrop-filter:blur(5px);display:flex;align-items:center;justify-content:center;padding:14px;direction:rtl;font-family:'Alexandria',system-ui,sans-serif}",
    ".scg{position:relative;width:100%;max-width:520px;max-height:calc(100dvh - 28px);overflow:auto;overscroll-behavior:contain;border-radius:22px;background:#ffffff;color:#17233b;padding:22px 18px;box-shadow:0 30px 70px -25px rgba(0,0,0,.55)}",
    "@media (prefers-color-scheme:dark){.scg{background:#1e293b;color:#f1f5f9}}",
    ".scg-x{position:absolute;top:10px;left:12px;border:0;background:none;color:inherit;font-size:1.4rem;cursor:pointer;padding:4px 8px}",
    ".scg-badge{display:inline-block;background:#fef3c7;color:#92400e;font-weight:800;border-radius:999px;padding:5px 14px;font-size:.85rem}",
    "@media (prefers-color-scheme:dark){.scg-badge{background:#451a03;color:#fcd34d}}",
    ".scg h2{font-size:1.45rem;margin:14px 0 6px;line-height:1.4;color:inherit}",
    ".scg-sub{margin:0 0 16px;line-height:1.8;opacity:.82}",
    ".scg-nums{display:grid;grid-template-columns:repeat(2,1fr);gap:12px}",
    ".scg-num{position:relative;min-height:68px;border:2px solid #cbd5e1;border-radius:16px;background:#ffffff;color:#17233b;font:inherit;font-size:1.6rem;font-weight:900;cursor:pointer}",
    "@media (prefers-color-scheme:dark){.scg-num{background:#0f172a;color:#f1f5f9;border-color:#475569}}",
    ".scg-num:disabled{cursor:default;opacity:.9}",
    ".scg-num.wrong{background:#fee2e2;color:#991b1b;border-color:#dc2626}",
    "@media (prefers-color-scheme:dark){.scg-num.wrong{background:#450a0a;color:#fca5a5;border-color:#f87171}}",
    ".scg-num.wrong::after{content:'✕';position:absolute;inset:0;display:grid;place-items:center;font-size:2.6rem;font-weight:900}",
    ".scg-num.right{background:#dcfce7;color:#166534;border-color:#16a34a}",
    "@media (prefers-color-scheme:dark){.scg-num.right{background:#052e16;color:#86efac;border-color:#22c55e}}",
    ".scg-tries{text-align:center;font-weight:700;margin:14px 0 0;opacity:.82}",
    ".scg-after{display:none;margin-top:20px;border-top:1px solid #cbd5e1;padding-top:18px}",
    ".scg-after.show{display:block}",
    ".scg-celeb{text-align:center;font-size:1.2rem;font-weight:900;line-height:1.8;margin:0 0 12px}",
    ".scg-reveal{font-size:1.08rem;font-weight:800;line-height:1.8;margin:0 0 14px}",
    ".scg-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;text-align:center}",
    ".scg-stat{border:1px solid #cbd5e1;border-radius:14px;padding:10px 4px}",
    "@media (prefers-color-scheme:dark){.scg-stat{border-color:#475569}}",
    ".scg-stat b{display:block;font-size:1.4rem}.scg-stat span{display:block;font-size:.76rem;line-height:1.5;margin-top:3px;opacity:.82}",
    ".scg label{display:block;font-weight:800;margin:16px 0 7px}",
    ".scg textarea,.scg input{width:100%;box-sizing:border-box;border:1px solid #94a3b8;border-radius:12px;background:#ffffff;color:#17233b;padding:11px;font:inherit}",
    "@media (prefers-color-scheme:dark){.scg textarea,.scg input{background:#0f172a;color:#f1f5f9;border-color:#64748b}}",
    ".scg textarea{min-height:88px;resize:vertical}",
    ".scg-priv{font-size:.8rem;line-height:1.8;opacity:.82;margin:7px 0 0}",
    ".scg-send{width:100%;min-height:50px;margin-top:14px;border:0;border-radius:14px;background:#6d28d9;color:#ffffff;font:inherit;font-size:1rem;font-weight:900;cursor:pointer}",
    "@media (prefers-color-scheme:dark){.scg-send{background:#a78bfa;color:#1e1b4b}}",
    ".scg-send:disabled{opacity:.65;cursor:default}",
    ".scg-done{display:none;margin-top:12px;background:#dcfce7;color:#166534;border-radius:12px;padding:11px;font-weight:800;text-align:center}",
    "@media (prefers-color-scheme:dark){.scg-done{background:#052e16;color:#86efac}}",
    ".scg-done.show{display:block}",
    ".scg-num:focus-visible,.scg-send:focus-visible,.scg-x:focus-visible{outline:3px solid #f59e0b;outline-offset:2px}",
    "@media(max-width:380px){.scg h2{font-size:1.25rem}.scg-num{font-size:1.35rem;min-height:60px}}"
  ].join("");

  function game1000() {
    if (!isHubHome() || isExam() || isLogin()) return;
    if (ls("sc_celeb1000_done") === "1") return;
    var s = window.SCAuth && SCAuth.getSession();
    if (!s || !s.token) return;
    SCAuth.api("celeb1000State", { token: s.token }).then(function (res) {
      if (!res || !res.ok || !res.eligible) {
        if (res && res.ok && (res.reason === "done" || res.reason === "after1000" || res.reason === "ended")) ls("sc_celeb1000_done", "1");
        return;
      }
      showGame(res, s.token);
    }).catch(function () {});
  }

  function showGame(state, token) {
    var st = document.createElement("style"); st.textContent = gcss; document.head.appendChild(st);
    var bg = document.createElement("div"); bg.className = "scg-bg";
    bg.innerHTML =
      '<div class="scg" role="dialog" aria-modal="true" aria-label="حفلة الألف">' +
        '<button type="button" class="scg-x" aria-label="سكّر">×</button>' +
        '<span class="scg-badge">🎉 حفلة الألف</span>' +
        '<h2>بتعرف اديش رقمك ضمن يلي سجلو بالمنصة؟! 🤔</h2>' +
        '<p class="scg-sub">خمّن الرقم.. واحد من هالأرقام الأربعة هو رقم تسجيلك، وإلك 3 محاولات. يلا نشوف حدسك 🎯</p>' +
        '<div class="scg-nums"></div>' +
        '<p class="scg-tries"></p>' +
        '<section class="scg-after">' +
          '<p class="scg-celeb">🎆 نحنا وصلنا لألف مشترك قبل نهاية السنة بمحبتكن 🎉</p>' +
          '<p class="scg-reveal"></p>' +
          '<div class="scg-stats" aria-label="إحصائية التخمين">' +
            '<div class="scg-stat"><b data-k="first">0</b><span>عرفوا من أول محاولة</span></div>' +
            '<div class="scg-stat"><b data-k="second">0</b><span>عرفوا من تاني محاولة</span></div>' +
            '<div class="scg-stat"><b data-k="third">0</b><span>عرفوا من تالت محاولة</span></div>' +
          '</div>' +
          '<label for="scg-idea">اكتب اقتراحك لتطوير المنصة</label>' +
          '<textarea id="scg-idea" placeholder="شو الفكرة يلي بتخلي دراستك أسهل؟"></textarea>' +
          '<label for="scg-phone">رقم هاتفك للتواصل مع الإدارة (اختياري)</label>' +
          '<input id="scg-phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="09xx xxx xxx">' +
          '<p class="scg-priv">رقمك بيوصل للإدارة فقط، وإذا حبيت نتواصل معك عن اقتراحك. ما بينعرض لحدا وما بيننشر بأي مكان.</p>' +
          '<button type="button" class="scg-send">ابعت الاقتراح</button>' +
          '<p class="scg-done">وصل اقتراحك، شكراً لأنك من أول ألف 💛</p>' +
        '</section>' +
      '</div>';
    document.body.appendChild(bg);
    var attempts = state.attempts || 0, finished = false;
    var triesEl = bg.querySelector(".scg-tries");
    function triesText() {
      triesEl.textContent = attempts >= 3 ? "خلصت المحاولات" : "المحاولة " + (attempts + 1) + " من 3";
    }
    triesText();
    function close() { bg.remove(); }
    bg.querySelector(".scg-x").onclick = close;
    bg.addEventListener("click", function (e) { if (e.target === bg) close(); });
    var nums = bg.querySelector(".scg-nums");
    (state.options || []).forEach(function (n) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "scg-num"; b.textContent = n; b.dataset.n = n;
      b.onclick = function () {
        if (finished || b.disabled) return;
        b.disabled = true;
        SCAuth.api("celeb1000Guess", { token: token, pick: n }).then(function (res) {
          if (!res || !res.ok) { b.disabled = false; return; }
          attempts = res.attempts;
          if (res.correct) b.classList.add("right");
          else { b.classList.add("wrong"); b.setAttribute("aria-label", n + " رقم غلط"); }
          if (!res.finished) {
            triesEl.textContent = "مو هاد الرقم، جرّب كمان. المحاولة " + (attempts + 1) + " من 3";
            return;
          }
          finished = true;
          ls("sc_celeb1000_done", "1");
          Array.prototype.forEach.call(nums.children, function (x) {
            x.disabled = true;
            if (Number(x.dataset.n) === res.regNumber) x.classList.add("right");
          });
          triesEl.textContent = res.correct ? "عرفتو من المحاولة " + attempts + " 🎯" : "خلصت المحاولات";
          bg.querySelector(".scg-reveal").textContent =
            (res.correct ? "برافو! " : "") + "مبروك، انت من أول ألف، ورقم تسجيلك هو " + res.regNumber + ".";
          var stats = res.stats || {};
          Array.prototype.forEach.call(bg.querySelectorAll(".scg-stat b"), function (el) {
            el.textContent = stats[el.dataset.k] || 0;
          });
          var after = bg.querySelector(".scg-after");
          after.classList.add("show");
          fireworks(4200);
          setTimeout(function () { after.scrollIntoView({ behavior: "smooth", block: "nearest" }); }, 350);
        }).catch(function () { b.disabled = false; });
      };
      nums.appendChild(b);
    });
    var send = bg.querySelector(".scg-send");
    send.onclick = function () {
      var idea = bg.querySelector("#scg-idea").value.trim();
      var phone = bg.querySelector("#scg-phone").value.trim();
      if (!idea && !phone) { bg.querySelector("#scg-idea").focus(); return; }
      send.disabled = true; send.textContent = "عم ينبعت..";
      SCAuth.api("celeb1000Suggest", { token: token, suggestion: idea, phone: phone }).then(function (res) {
        if (res && res.ok) {
          bg.querySelector(".scg-done").classList.add("show");
          send.textContent = "انبعت ✓";
        } else { send.disabled = false; send.textContent = "ابعت الاقتراح"; }
      }).catch(function () { send.disabled = false; send.textContent = "ابعت الاقتراح"; });
    };
  }

  function run() {
    if (C.game1000) { game1000(); return; }
    if (C.popup) {
      if (isExam() || isLogin() || ls("sc_celeb_pop_" + C.id) === "1") return;
      ls("sc_celeb_pop_" + C.id, "1");
      setTimeout(function () { popup(); fireworks(4200); }, 600);
      return;
    }
    banner();
    if (!isExam() && ls("sc_celeb_" + C.id) !== "1") {
      ls("sc_celeb_" + C.id, "1");
      setTimeout(function () { fireworks(4200); }, 600);
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run); else run();
})();
