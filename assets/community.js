/*
 * Support Channel — "مجتمعنا": عدد المشتركين + أول 5 بالنجوم ⭐ + أول 5 بالدعوات 📣
 * الصفحة الرئيسية: #cm-stars (يمين) · #cm-members (بالنص) · #cm-inv (يسار)
 * صفحة الدخول: مربع واحد <section id="community" class="community" hidden></section>
 *   <script src="assets/community.js"></script>   (بعد config.js و auth.js)
 *
 * البيانات من السيرفر (getPublicStats) وبتنحفظ عالجهاز 10 دقايق حتى ما نطلبها بكل فتحة.
 */
(function () {
  var KEY = "sc_public_stats3", TTL = 10 * 60 * 1000;
  var MEDALS = ["🥇", "🥈", "🥉", "4", "5"];

  function esc(t) { return (t == null ? "" : String(t)).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;"); }
  function num(n) { try { return Number(n).toLocaleString("en-US"); } catch (e) { return String(n); } }
  function peopleWord(n) { return n === 1 ? "صديق" : (n === 2 ? "صديقين" : (n >= 3 && n <= 10 ? "أصدقاء" : "صديق")); }
  function starsWord(n) { return n === 1 ? "نجمة" : (n === 2 ? "نجمتين" : (n >= 3 && n <= 10 ? "نجوم" : "نجمة")); }

  function read() {
    try { var c = JSON.parse(localStorage.getItem(KEY) || "null"); if (c && Date.now() - c.t < TTL) return c.d; } catch (e) {}
    return null;
  }
  function write(d) { try { localStorage.setItem(KEY, JSON.stringify({ t: Date.now(), d: d })); } catch (e) {} }

  function rows(list, kind) {
    return (list || []).map(function (u, i) {
      var lvl = (u.level && u.level.icon) ? ' <span class="cm-lvl" title="المستوى ' + u.level.n + ': ' + esc(u.level.name) + '">' + esc(u.level.icon) + '</span>' : '';
      var val = kind === "inv"
        ? '<span class="cm-stars cm-invn">' + num(u.invited) + ' <small>' + peopleWord(u.invited) + '</small> 👥</span>'
        : '<span class="cm-stars">' + num(u.stars) + ' <small>' + starsWord(u.stars) + '</small> ⭐</span>';
      return '<li class="cm-row' + (i < 3 ? " cm-podium" : "") + '"><span class="cm-rank" aria-hidden="true">' + MEDALS[i] + '</span>' +
        '<span class="cm-name">' + esc(u.name) + lvl + '</span>' + val + '</li>';
    }).join("");
  }
  function starsBox(d) {
    var r = rows(d.top, "stars");
    return '<div class="cm-top"><h3>⭐ الأوائل بالنجوم</h3>' +
      (r ? '<ol class="cm-list">' + r + '</ol>' : '<p class="cm-empty">لسا ما في حدا عندو نجوم — كون أول اسم هون!</p>') +
      '<p class="cm-how">النجوم بتجي من مساعدة غيرك: جواب بيحل مشكلة، صوت 👍، نجاح بالامتحانات، ودعوة أصحابك. ومع النجوم بيطلع مستواك 🌱→👑</p></div>';
  }
  function invBox(d) {
    var r = rows(d.inviters, "inv");
    return '<div class="cm-top cm-inviters"><h3>📣 الأوائل بالدعوات</h3>' +
      (r ? '<ol class="cm-list">' + r + '</ol>' : '<p class="cm-empty">لسا ما حدا دعا أصحابو — ادعِ صديق وكون أول اسم هون!</p>') +
      '<p class="cm-how">كل صديق بيسجّل برابط دعوتك بيعدّلك هون، وبتاخد عليه نجوم ⭐</p></div>';
  }
  function membersBox(d) {
    return '<div class="cm-members"><div class="cm-num">' + num(d.members || 0) + '</div><div class="cm-lbl">طالب مشترك بالمنصة 👥</div></div>';
  }

  function render(d) {
    var s = document.getElementById("cm-stars"), v = document.getElementById("cm-inv"), m = document.getElementById("cm-members");
    if (s || v || m) {   // الصفحة الرئيسية: النجوم يمين، الدعوات يسار، العدد بالنص
      if (s) { s.innerHTML = starsBox(d); s.hidden = false; }
      if (v) { v.innerHTML = invBox(d); v.hidden = false; }
      if (m) { m.innerHTML = membersBox(d); m.hidden = false; }
      return;
    }
    var el = document.getElementById("community");   // صفحة الدخول: مربع واحد
    if (!el) return;
    el.innerHTML = membersBox(d) + starsBox(d) + invBox(d);
    el.hidden = false;
  }

  function load() {
    if (!document.getElementById("community") && !document.getElementById("cm-stars") && !document.getElementById("cm-members")) return;
    var cached = read();
    if (cached) render(cached);
    if (cached || !window.SCAuth || !SCAuth.api) return;
    SCAuth.api("getPublicStats", {}).then(function (res) {
      if (res && res.ok) { write(res); render(res); }
    }).catch(function () { /* بدون اتصال: المربع بيضل مخفي */ });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", load);
  else load();
})();
