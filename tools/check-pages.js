#!/usr/bin/env node
/* فحص صفحات المواد: بيمسك الأخطاء يلي الطالب بيشوفها وما بيمسكها html-validate:
   دالة ناقصة (صفحة فاضية)، قسم بلا محتوى، كود ظاهر كنص، مفتاح تخزين تبع مادة تانية،
   زر امتحان لصفحة مو موجودة، لعبة ما بتنحل، وسؤال أو شرح بيأشّر لترتيب الخيارات.
   الاستعمال: node tools/check-pages.js            كل المواد
              node tools/check-pages.js BAC607     مادة وحدة (أو أكتر) */
"use strict";
const fs = require("fs"), path = require("path"), vm = require("vm");

const COURSES = path.join(__dirname, "..", "courses");
const only = process.argv.slice(2);
const bad = new Set();
const cache = {};
const read = f => cache[f] = cache[f] || fs.readFileSync(f, "utf8");
const plain = s => String(s == null ? "" : s).replace(/<[^>]+>/g, "").trim();

/* الخيارات بالامتحان بتنخلط، فالشرح بيذكر نص الخيار مو ترتيبو */
const BY_ORDER = /(الخيار|الجواب)\s*[«"(]?(الأول|الثاني|التاني|الثالث|التالت|الرابع|الأخير)(?=[\s.،:)»]|$)|الخيار\s+[أبجد](?=[\s.،:)»]|$)|\(أضف إلى/;
const OTHER_OPTIONS = /^(كل من |الجواب |الإجابة )?(الأول|الأولى|الثاني|الثانية)\s*و\s*(الثاني|الثانية|الثالث|الثالثة)(\s|$)/;
const BACK_REF = /(المثال|السؤال|التمرين|المسألة) السابقة?|بنفس المعطيات/;

function htmlFiles(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(e => {
    const p = path.join(dir, e.name);
    return e.isDirectory() ? htmlFiles(p) : e.name.endsWith(".html") ? [p] : [];
  });
}
/* بيشغّل بيانات الصفحة مع دوال render وهمية، وبيرجّع شو انبعت لكل دالة */
function gameCalls(dataFiles, scripts) {
  const calls = [], none = () => {};
  const ctx = { console, document: { addEventListener: none, getElementById: () => null, querySelector: () => null, querySelectorAll: () => [] },
    addEventListener: none, setTimeout: none, location: { hash: "", search: "", pathname: "" }, localStorage: { getItem: () => null, setItem: none } };
  ctx.window = ctx;
  for (const m of scripts.join("\n").matchAll(/\b((?:render|lab)[A-Z]\w*)\s*\(/g)) ctx[m[1]] = (...args) => { calls.push({ fn: m[1], args }); };
  vm.createContext(ctx);
  for (const f of dataFiles) vm.runInContext(read(f), ctx);
  for (const s of scripts) try { vm.runInContext(s, ctx); } catch (e) { /* كود بيحتاج صفحة حقيقية: منكتفي بيلي انجمع */ }
  return calls;
}
const token = w => String(w).toLowerCase().replace(/[^a-z0-9%$\-']/g, "");
function hasPhrase(sentence, phrase) {
  const w = sentence.split(/\s+/).map(token), p = phrase.split(/\s+/).map(token);
  return w.some((_, i) => p.every((x, j) => w[i + j] === x));
}

function checkCourse(course) {
  const dir = path.join(COURSES, course), app = path.join(dir, "assets", "app.js");
  const engine = fs.existsSync(app) ? read(app) : "";
  const inCourse = f => path.relative(COURSES, f);
  for (const m of engine.matchAll(/["']([a-z]+\d+)_(progress|seen|final_result)_v1["']/g))
    if (m[1] !== course.toLowerCase()) bad.add(`${inCourse(app)}: مفتاح التخزين ${m[1]}_${m[2]}_v1 تبع مادة تانية`);
  for (const name of ["app.js", "extras.js"]) {
    const f = path.join(dir, "assets", name), seen = new Set();
    if (!fs.existsSync(f)) continue;
    for (const m of read(f).matchAll(/^function (\w+)\(/gm)) {
      if (seen.has(m[1])) bad.add(`${inCourse(f)}: الدالة ${m[1]} مكتوبة مرتين، والتانية بتلغي الأولى`);
      seen.add(m[1]);
    }
    for (const m of read(f).matchAll(/(?<![.\w])(bmk[A-Z]\w*)\(/g))
      if (!new RegExp(`function ${m[1]}\\b|\\b${m[1]}\\s*=`).test(read(f) + engine)) bad.add(`${inCourse(f)}: بينادي ${m[1]} وهي مو موجودة`);
  }
  const questions = new Map(), pages = htmlFiles(dir);
  const dataDir = path.join(dir, "assets", "data");
  const everything = pages.map(read).join("\n") + (fs.existsSync(dataDir) ? fs.readdirSync(dataDir).map(f => read(path.join(dataDir, f))).join("\n") : "");
  // معرّف بينبنى بالكود متل "quiz-" + key
  const byPrefix = (code, id) => id.includes("-") && new RegExp(`["'\`]${id.slice(0, id.indexOf("-") + 1)}(["'\`]\\s*\\+|\\$\\{)`).test(code);
  for (const page of pages) {
    const html = read(page), report = m => bad.add(`${inCourse(page)}: ${m}`);
    const files = [], scripts = [];
    for (const m of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)) {
      const src = (m[1].match(/\bsrc="([^"?#]+)/) || [])[1];
      if (!src) scripts.push(m[2]);
      else if (!/^https?:|^\/\//.test(src)) files.push(path.resolve(path.dirname(page), src));
    }
    const inline = scripts.join("\n;\n"), loaded = files.filter(fs.existsSync).map(read).join("\n");
    const body = html.replace(/<(script|style)\b[\s\S]*?<\/\1>/g, "");

    for (const m of inline.matchAll(/\b((?:render|lab)[A-Z]\w*)\s*\(/g))
      if (!new RegExp(`function ${m[1]}\\b|\\b${m[1]}\\s*=`).test(loaded + inline)) report(`الدالة ${m[1]} مو موجودة، فمكانها بيطلع فاضي`);
    for (const m of body.matchAll(/<(div|section)\b[^>]*\bid="([^"]+)"[^>]*>\s*<\/\1>/g))
      if (!(inline + loaded).includes(m[2]) && !everything.includes("#" + m[2]) && !byPrefix(inline + loaded, m[2])) report(`القسم #${m[2]} فاضي وما في كود بيعبّيه`);
    const raw = body.match(/&lt;\/?(bdi|b|i|br|span|div|sup|sub|p|strong)\b.{0,30}/) || body.match(/\\\((?:(?!\\\)).)*?(\\\\[a-zA-Z]{2,}).{0,20}/);
    if (raw) report(`كود ظاهر بالنص: ${raw[0].slice(0, 60)}`);
    if (/-practice\.html$/.test(page) && engine.includes('"-exam.html"') && !fs.existsSync(page.replace("-practice", "-exam"))) report("زر «روح عامتحان الفصل» بيودي لصفحة مو موجودة");

    for (const { fn, args } of gameCalls(files.filter(f => fs.existsSync(f) && path.basename(path.dirname(f)) === "data"), scripts)) {
      const d = args[1];
      if (fn === "renderQuiz") (d || []).forEach(q => {
        const text = plain(q.question), short = `«${text.slice(0, 80)}»`;
        if (BY_ORDER.test(plain(q.explanation)) || (q.options || []).some(o => BY_ORDER.test(plain(o)) || OTHER_OPTIONS.test(plain(o)))) report(`شرح أو خيار بيأشّر لترتيب الخيارات، والامتحان بيخلطها ← ${short}`);
        if (BACK_REF.test(text)) report(`السؤال بيعتمد على سؤال تاني ← ${short}`);
        const key = q.type + "|" + q.question, same = JSON.stringify([q.options, q.answer, q.answerIndex]);
        if (questions.has(key) && questions.get(key) !== same) bad.add(`${course}: سؤالين مختلفين بنفس النص ← ${short}`);
        questions.set(key, same);
      });
      if (fn === "renderWrongWord") d.items.forEach(i => { if (i.wrong && !hasPhrase(i.s, i.wrong)) report(`«لاقي الكلمة الغلط» ما بتنحل: «${i.wrong}» مو موجودة بالجملة`); });
      if (fn === "renderKeywordHunt") d.items.forEach(i => i.keys.forEach(k => { if (!hasPhrase(i.s, k)) report(`«صياد الكلمات» ما بتنحل: «${k}» مو موجودة بالجملة`); }));
      if (fn === "renderMatchGame" && /a\.id === b\.id/.test(engine)) for (const side of ["left", "right"]) {
        const t = d.map(p => plain(p[side])), twice = t.find((x, i) => t.indexOf(x) !== i);
        if (twice) report(`لعبة التوصيل فيها بطاقتين بنفس النص: «${twice}»`);
      }
    }
  }
}

const names = fs.readdirSync(COURSES).filter(c => fs.existsSync(path.join(COURSES, c, "index.html")) && (!only.length || only.includes(c)));
if (!names.length) bad.add("ما في مادة بهالاسم");
names.forEach(checkCourse);
if (bad.size) {
  const list = [...bad];
  list.slice(0, 60).forEach(b => console.error(process.env.GITHUB_ACTIONS ? "::error::" + b : "❌ " + b));
  if (list.length > 60) console.error(`… و${list.length - 60} غيرها`);
  console.error(`\n❌ ${list.length} مشكلة بالصفحات.`);
  process.exit(1);
}
console.log(`✅ صفحات ${names.length} مادة سليمة: ما في قسم فاضي ولا كود ظاهر ولا لعبة ما بتنحل.`);
