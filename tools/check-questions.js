#!/usr/bin/env node
/* فحص الأسئلة: بيلعب كل سؤال بكل مادة على محرّك المادة نفسها (courses/<CODE>/assets/app.js)
   متل ما بيلعبو الطالب، وبيوقف إذا المحرّك ما بيقدر يصحّحو صح.
   الاستعمال: node tools/check-questions.js            كل المواد
              node tools/check-questions.js BAC607     مادة وحدة (أو أكتر) */
"use strict";
const fs = require("fs"), path = require("path"), vm = require("vm");

const COURSES = path.join(__dirname, "..", "courses");
const only = process.argv.slice(2);

/* ---------- صفحة وهمية بتكفي المحرّك ليرسم سؤال وينكبس عليه ---------- */
class El {
  constructor() {
    const classes = new Set();
    this.children = []; this.on = {}; this.style = {}; this.dataset = {};
    this.classList = {
      add: (...n) => n.forEach(x => classes.add(x)),
      remove: (...n) => n.forEach(x => classes.delete(x)),
      contains: n => classes.has(n)
    };
    Object.defineProperty(this, "className", {
      get: () => [...classes].join(" "),
      set: v => { classes.clear(); String(v).split(/\s+/).filter(Boolean).forEach(x => classes.add(x)); }
    });
  }
  appendChild(c) { this.children.push(c); return c; }
  addEventListener(type, fn) { (this.on[type] = this.on[type] || []).push(fn); }
  setAttribute() {}
  closest() { return null; }
  querySelector() { return null; }
  querySelectorAll() { return []; }
  click() { (this.on.click || []).forEach(fn => fn({ preventDefault() {}, stopPropagation() {} })); }
  all() { return this.children.reduce((a, c) => a.concat(c, c.all()), []); }
}
function newContext() {
  const store = { getItem: () => null, setItem() {}, removeItem() {} };
  const document = new El();
  Object.assign(document, { body: new El(), documentElement: new El(), createElement: () => new El(), getElementById: () => null });
  const ctx = { console, document, localStorage: store, sessionStorage: store, setTimeout() {}, setInterval() {}, clearInterval() {},
    location: { pathname: "/", search: "", hash: "", href: "" }, addEventListener() {}, __pools: [] };
  ctx.window = ctx;
  return vm.createContext(ctx);
}

/* ---------- لعب سؤال واحد: بيرجّع وصف المشكلة، أو null إذا سليم ---------- */
function play(ctx, q) {
  let result;
  ctx.__q = q; ctx.__cb = ok => { result = ok; };
  const card = () => { result = undefined; return vm.runInContext('buildQuestionCard(__q, 0, "exam", __cb)', ctx); };

  if (q.type === "fill") {
    if (!Array.isArray(q.acceptable) || !q.acceptable.length) return "سؤال فراغ بلا acceptable";
    const els = card().all(), input = els.find(e => e.classList.contains("fill-input")), btn = els.find(e => e.classList.contains("check-btn"));
    if (!input || !btn) return "المحرّك ما رسم خانة الجواب";
    input.value = q.acceptable[0]; btn.click();
    if (result !== true) return "الجواب المقبول بينحسب غلط";
    // حرف واحد من الجواب ما لازم ينحسب صح
    const letter = [...String(q.acceptable[0]).trim()][0];
    if (q.acceptable.some(a => String(a).trim().length === 1)) return null;
    const again = card().all();
    again.find(e => e.classList.contains("fill-input")).value = letter;
    again.find(e => e.classList.contains("check-btn")).click();
    return result === false ? null : "حرف واحد من الجواب بينحسب صح";
  }
  if (q.type !== "mcq" && q.type !== "tf") return "نوع سؤال ما بيعرفو المحرّك: " + JSON.stringify(q.type);

  // الجواب الصح حسب بيانات السؤال نفسو
  const hasIdx = Number.isInteger(q.answerIndex), hasBool = typeof q.answer === "boolean";
  if (q.type === "mcq" && !(hasIdx && Array.isArray(q.options))) return "اختيار من متعدد بلا options + answerIndex";
  if (!hasIdx && !hasBool) return "ما في جواب واضح (لازم answerIndex رقم، أو answer بوليني)";
  const count = Array.isArray(q.options) ? q.options.length : 2;
  const right = hasIdx ? q.answerIndex : (q.answer ? 0 : 1);
  if (right < 0 || right >= count) return "answerIndex برّا الخيارات";
  if (q.type === "tf" && hasIdx && hasBool && count === 2 && /^(صح|True)$/.test(q.options ? q.options[0] : "صح") && right !== (q.answer ? 0 : 1))
    return "answer و answerIndex متعارضين";

  // منكبس كل خيار لحالو: الصح لازم ينحسب صح، والباقي غلط، والصح يتعلّم بالأخضر
  for (let k = 0; k < count; k++) {
    const opts = card().all().filter(e => e.classList.contains("opt"));
    if (opts.length !== count) return `المحرّك بيعرض ${opts.length} خيارات والسؤال فيه ${count}`;
    opts[k].click();
    if (result !== (k === right)) return k === right ? "الجواب الصح بينحسب غلط" : `الخيار الغلط رقم ${k + 1} بينحسب صح`;
    if (!opts[right].classList.contains("correct")) return "الجواب الصح ما بيتعلّم بالأخضر";
  }
  return null;
}

/* ---------- كل صفحات المادة يلي فيها أسئلة ---------- */
function htmlFiles(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(e => {
    const p = path.join(dir, e.name);
    return e.isDirectory() ? htmlFiles(p) : e.name.endsWith(".html") ? [p] : [];
  });
}
const compiled = {};
function runFile(ctx, file) {
  compiled[file] = compiled[file] || new vm.Script(fs.readFileSync(file, "utf8"), { filename: file });
  compiled[file].runInContext(ctx);
}

const bad = [];
let total = 0, pages = 0, courses = 0;
const names = fs.readdirSync(COURSES).filter(c => fs.existsSync(path.join(COURSES, c, "index.html")));
only.filter(c => !names.includes(c)).forEach(c => bad.push(`${c}: ما في مادة بهالاسم`));

for (const course of names.filter(c => !only.length || only.includes(c))) {
  const dir = path.join(COURSES, course), done = new Set();
  let played = 0;
  for (const page of htmlFiles(dir)) {
    const html = fs.readFileSync(page, "utf8");
    if (!/\brenderQuiz\s*\(/.test(html)) continue;
    const where = path.relative(path.join(COURSES, ".."), page);
    const report = m => bad.push(`${where}: ${m}`);
    const ctx = newContext();
    pages++;
    try {
      for (const m of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)) {
        const src = (m[1].match(/\bsrc="([^"?#]+)/) || [])[1];
        if (src) {
          const file = path.resolve(path.dirname(page), src);
          if (/^https?:|^\/\//.test(src) || !file.startsWith(dir + path.sep)) continue;
          if (path.basename(file) === "app.js") {
            runFile(ctx, file);
            vm.runInContext("renderQuiz = function(id, pool){ __pools.push(pool); };", ctx);
          } else if (path.basename(path.dirname(file)) === "data") runFile(ctx, file);
        } else if (/\brenderQuiz\s*\(/.test(m[2])) vm.runInContext(m[2], ctx);
      }
    } catch (e) { report("الصفحة ما اشتغلت: " + e.message); continue; }
    if (!ctx.__pools.length) { report("ما وصل ولا سؤال للمحرّك"); continue; }
    for (const pool of ctx.__pools) {
      if (!pool || !pool.length) { report("بنك أسئلة فاضي"); continue; }
      for (const q of pool) {
        const key = JSON.stringify(q);
        if (done.has(key)) continue;
        done.add(key); played++;
        let problem;
        try {
          problem = play(ctx, q);
          // بالامتحان الخيارات بتنخلط: لازم يضل الجواب الصح نفسو
          if (!problem && q.type === "mcq") {
            ctx.__q = q;
            const x = vm.runInContext("prepQuestionForExam(__q)", ctx);
            if (x.options.length !== q.options.length || x.options[x.answerIndex] !== q.options[q.answerIndex]) problem = "خلط الخيارات بالامتحان بيغيّر الجواب الصح";
          }
        } catch (e) { problem = "المحرّك وقف: " + e.message; }
        if (problem) report(`${problem} ← «${String(q.question).replace(/<[^>]+>/g, "").slice(0, 90)}»`);
      }
    }
  }
  if (played) courses++;
  total += played;
}

if (bad.length) {
  bad.slice(0, 40).forEach(b => console.error(process.env.GITHUB_ACTIONS ? "::error::" + b : "❌ " + b));
  if (bad.length > 40) console.error(`… و${bad.length - 40} غيرها`);
  console.error(`\n❌ ${bad.length} مشكلة. صيغ الأسئلة المقبولة بـ AGENTS.md قسم 14.`);
  process.exit(1);
}
console.log(`✅ ${total} سؤال بـ${courses} مادة (${pages} صفحة) انلعبوا على محرّكاتهم، وكلهم بيتصحّحوا صح.`);
