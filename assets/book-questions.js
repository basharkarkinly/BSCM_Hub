/* Support Channel — صفحة «أسئلة المقرر» (أسئلة آخر كل فصل من كتاب المقرر)
   مشتركة لكل المقررات. بتعتمد على buildQuestionCard من app.js تبع المقرر،
   وبتعرض الأسئلة اللي إلها حقل book (ترتيبها بالكتاب) من كل chN-questions.js.
   الاستخدام:  SCBookQ.render("bq-container");                                */
(function(){
  var CSS = ''
    + '.bq-nav{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 18px}'
    + '.bq-nav a{text-decoration:none}'
    + '.bq-nav a.done{background:#d9f5ea;border-color:#2bb58a}'
    + '.bq-head{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;margin-bottom:6px}'
    + '.bq-score{font-weight:700;font-size:.95rem;opacity:.85}'
    + '.bq-total{margin-bottom:16px}'
    + '.bq-sec{scroll-margin-top:80px}'
    + '.bq-empty{opacity:.7}';

  function poolFor(num){
    // const بالـ global scope ما بتصير خاصية على window، فمنقراها هيك
    var p; try { p = (new Function('return typeof CH' + num + '_POOL !== "undefined" ? CH' + num + '_POOL : null'))(); } catch(e){ p = null; }
    return Array.isArray(p) ? p : [];
  }

  function render(containerId, opts){
    opts = opts || {};
    var root = document.getElementById(containerId);
    if(!root || typeof buildQuestionCard !== "function") return;
    var st = document.createElement("style"); st.textContent = CSS; document.head.appendChild(st);

    var chapters = (opts.chapters || (typeof COURSE_CHAPTERS !== "undefined" ? COURSE_CHAPTERS : [])).map(function(c){
      // book = رقم السؤال بترتيب الكتاب (أو true إذا البنك أصلاً مرتّب متل الكتاب)
      var qs = poolFor(c.num).map(function(q, i){ return { q: q, k: typeof q.book === "number" ? q.book : i }; })
        .filter(function(o){ return o.q.book; })
        .sort(function(a, b){ return a.k - b.k; })
        .map(function(o){ return o.q; });
      return { num: c.num, title: c.title, qs: qs };
    }).filter(function(c){ return c.qs.length; });

    var all = chapters.reduce(function(n, c){ return n + c.qs.length; }, 0);
    var state = {};

    root.innerHTML = '';
    var total = document.createElement("div");
    total.className = "resource-box bq-total";
    root.appendChild(total);

    var nav = document.createElement("div");
    nav.className = "bq-nav";
    nav.innerHTML = chapters.map(function(c){
      return '<a class="keyword-chip" id="bq-chip-' + c.num + '" href="#ch-' + c.num + '">الفصل ' + c.num + ' · ' + c.qs.length + '</a>';
    }).join("");
    root.appendChild(nav);

    function updateTotal(){
      var a = 0, r = 0;
      Object.keys(state).forEach(function(k){ a += state[k].answered; r += state[k].right; });
      total.innerHTML = '<b>📘 أسئلة المقرر:</b> ' + all + ' سؤال من آخر فصول الكتاب، بنفس ترتيبها. '
        + 'جاوبت <b>' + a + '</b> من ' + all + (a ? ' · الصح <b>' + r + '</b> (' + Math.round(r * 100 / a) + '%)' : '') + '.';
    }

    function buildChapter(c, sec){
      var body = sec.querySelector(".bq-body");
      var score = sec.querySelector(".bq-score");
      body.innerHTML = "";
      state[c.num] = { answered: 0, right: 0 };
      function upd(){
        var s = state[c.num];
        score.textContent = "جاوبت " + s.answered + " من " + c.qs.length + (s.answered ? " · الصح " + s.right : "");
        var chip = document.getElementById("bq-chip-" + c.num);
        if(chip) chip.classList.toggle("done", s.answered === c.qs.length);
        updateTotal();
      }
      c.qs.forEach(function(q, i){
        body.appendChild(buildQuestionCard(q, i, "practice", function(ok){
          state[c.num].answered++; if(ok) state[c.num].right++; upd();
        }));
      });
      upd();
    }

    chapters.forEach(function(c){
      var sec = document.createElement("div");
      sec.className = "block bq-sec";
      sec.id = "ch-" + c.num;
      sec.innerHTML = '<div class="bq-head"><h2 style="margin:0"><span class="idx">' + c.num + '</span> ' + c.title + '</h2>'
        + '<button class="btn btn-teal" type="button" style="padding:6px 14px;font-size:.85rem">🔄 أعد أسئلة هالفصل</button></div>'
        + '<div class="bq-score"></div><div class="bq-body"></div>';
      sec.querySelector("button").addEventListener("click", function(){ buildChapter(c, sec); sec.scrollIntoView({behavior:"smooth"}); });
      root.appendChild(sec);
      buildChapter(c, sec);
    });

    if(!chapters.length){
      root.innerHTML = '<p class="bq-empty">لسا ما انضافت أسئلة المقرر لهالمادة.</p>';
      return;
    }
    updateTotal();
    if(location.hash){
      var t = document.getElementById(location.hash.slice(1));
      if(t) setTimeout(function(){ t.scrollIntoView(); }, 50);
    }
  }

  window.SCBookQ = { render: render };
})();
