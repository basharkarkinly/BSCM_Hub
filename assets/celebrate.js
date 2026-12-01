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
    cv.style.cssText = "position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:97";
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

  function run() {
    banner();
    if (!isExam() && ls("sc_celeb_" + C.id) !== "1") {
      ls("sc_celeb_" + C.id, "1");
      setTimeout(function () { fireworks(4200); }, 600);
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run); else run();
})();
