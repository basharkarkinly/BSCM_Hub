#!/usr/bin/env node
/*
 * بناء فهرس بحث المنصة الكامل (assets/search-index-*.json)
 *
 * بيقرأ صفحات الملخصات وبنوك الأسئلة والقواميس وبيطلّع فهرساً واحداً
 * بنص الملخصات كاملاً، مقسّماً على فقرات الملخص (h2) مع روابطها (anchors).
 * البحث بيشتغل كلو على جهاز الطالب، والفهرس بيتحمّل عند أول كبسة بحث بس.
 *
 * الاستخدام:
 *   node tools/build-search-index.js          ← بيكتب assets/search-index-*.json
 *   node tools/build-search-index.js --check  ← بيفحص إنو الفهرس المرفوع محدّث (CI)
 *
 * قاعدة: أي ملخص جديد أو تعديل فقرات ملخص، منعيد توليد الفهرس بنفس الـPR.
 */
"use strict";
const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const OUT = path.join(ROOT, "assets", "search-index.json");
const { TRENDING, SYNONYMS, COURSE_TAGS } = require("./search-tags.js");

/* كلمات مفتاحية يدوية لأهم الصفحات: بحث بالفكرة بلغة الطالب */
const IDEA_TAGS = [
  [/test-chooser\.html$/, "أي اختبار أختار كيف بعرف أي اختبار استخدم اختيار الاختبار المناسب شجرة قرار"],
  [/practical-drills\.html$/, "تدريبات عملية استعلامات دالات عمليات روابط بين الجداول"],
  [/cheat-sheet\.html$/, "ورقة ليلة الامتحان ملخص سريع قبل الامتحان"],
  [/quick-reference\.html$/, "مرجع سريع قوانين ملخص"],
  [/book-questions\.html$/, "أسئلة الكتاب محلولة أسئلة الفصول"],
  [/glossary\.html$/, "قاموس مصطلحات معاني الكلمات"],
  [/cues\.html$/, "إذا شفت هيك معناتا هيك إشارات"],
  [/final-exam\.html$/, "الامتحان النهائي فحص شامل"]
];

function decodeEntities(s) {
  return s
    .replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'")
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n));
}
function stripTags(html) {
  let s = html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<!--[\s\S]*?-->/g, " ")
    .replace(/<br\s*\/?>/gi, " ")
    .replace(/<\/(p|div|li|tr|h[1-6]|section|table)>/gi, " ")
    .replace(/<[^>]+>/g, " ");
  s = decodeEntities(s).replace(/\s+/g, " ").trim();
  // سطر العلامة المشترك ما إلو قيمة بالبحث
  s = s.replace(/📚 Support Channel — منصة مراجعة مقررات BSCM/g, "").replace(/\s+/g, " ").trim();
  // الفهرسة على الملخصات: واجهة البحث ما بتسمّي الشغل مقرراً
  return summaryWording(s);
}
function summaryWording(s) {
  return String(s)
    .replace(/المقررات/g, "الملخصات").replace(/مقررات/g, "ملخصات")
    .replace(/المقرر/g, "الملخص").replace(/مقرر/g, "ملخص");
}
function pageTitle(html, fallback) {
  const m = /<title>([\s\S]*?)<\/title>/i.exec(html);
  return m ? stripTags(m[1]).replace(/\s*\|\s*[A-Z0-9_]+\s*$/, "") : fallback;
}
function bodyHtml(html) {
  const m = /<body[^>]*>([\s\S]*?)<\/body>/i.exec(html);
  let s = m ? m[1] : html;
  s = s.replace(/<div class="topbar">[\s\S]*?<\/nav>\s*<\/div>/i, " ");
  s = s.replace(/<footer[\s\S]*?<\/footer>/gi, " ");
  s = s.replace(/<aside[\s\S]*?<\/aside>/gi, " ");
  return s;
}
function ideaTags(url) {
  for (const [re, tags] of IDEA_TAGS) if (re.test(url)) return " " + tags;
  return "";
}
function chapterOf(url) {
  const m = /chapter-(\d+)-/.exec(url);
  return m ? +m[1] : 0;
}

/* مدخل: [النوع, رقم الملخص بقائمة courses, العنوان, الرابط داخل مجلد الملخص, النص الكامل, مقفل للزائر؟]
   الأنواع: c ملخص · t مصطلح · l فقرة ملخص · q سؤال (نص السؤال بالعنوان، بلا جواب) */
const entries = [];
const coursesDir = path.join(ROOT, "courses");
const codes = fs.readdirSync(coursesDir, { withFileTypes: true })
  .filter(d => d.isDirectory()).map(d => d.name).sort();

codes.forEach((code, ci) => {
  const cdir = path.join(coursesDir, code);
  const indexPath = path.join(cdir, "index.html");
  if (!fs.existsSync(indexPath)) return;
  const indexHtml = fs.readFileSync(indexPath, "utf8");
  const courseTitle = pageTitle(indexHtml, code);
  entries.push(["c", ci, courseTitle, "index.html",
    (code + " " + stripTags(bodyHtml(indexHtml))).slice(0, 6000), 0,
    code + " " + (COURSE_TAGS[code] || "")]);

  // صفحات فقرات الملخص والإضافية: تقسيم على فقرات h2 مع anchor كل فقرة
  const pageFiles = [];
  for (const sub of ["chapters", "pages"]) {
    const dir = path.join(cdir, sub);
    if (!fs.existsSync(dir)) continue;
    for (const f of fs.readdirSync(dir).sort()) {
      if (!f.endsWith(".html")) continue;
      if (/-practice\.html$|-exam\.html$/.test(f)) continue; // الأسئلة من بنوكها تحت
      pageFiles.push(`${sub}/${f}`);
    }
  }
  for (const rel of pageFiles) {
    const url = rel;
    const html = fs.readFileSync(path.join(cdir, rel), "utf8");
    const title = pageTitle(html, rel);
    const body = bodyHtml(html);
    const ch = chapterOf(rel);
    const locked = (ch > 1 || rel.startsWith("pages/")) ? 1 : 0;
    const tags = ideaTags(rel);

    const heads = [...body.matchAll(/<h2([^>]*)>([\s\S]*?)<\/h2>/gi)];
    if (!heads.length) {
      const text = stripTags(body);
      if (text) entries.push(["l", ci, title, url, (text + tags).slice(0, 16000), locked, (COURSE_TAGS[code] || "") + tags]);
      continue;
    }
    // مقدمة الصفحة قبل أول فقرة
    const intro = stripTags(body.slice(0, heads[0].index));
    if (intro.length > 40) {
      entries.push(["l", ci, title, url, (intro + tags).slice(0, 16000), locked, (COURSE_TAGS[code] || "") + tags]);
    }
    heads.forEach((h, i) => {
      const headTitle = stripTags(h[2]).replace(/^[0-9٠-٩]+\s+/, "");
      let anchor = (/id="([^"]+)"/.exec(h[1]) || [])[1] || "";
      if (!anchor) {
        const before = body.slice(Math.max(0, h.index - 300), h.index);
        const ids = [...before.matchAll(/id="([^"]+)"/g)];
        if (ids.length && />\s*$/.test(before)) anchor = ids[ids.length - 1][1];
      }
      const end = i + 1 < heads.length ? heads[i + 1].index : body.length;
      const text = stripTags(body.slice(h.index + h[0].length, end));
      if (!headTitle && !text) return;
      entries.push(["l", ci, headTitle || title,
        url + (anchor ? "#" + anchor : ""),
        (text + tags).slice(0, 16000), locked, (COURSE_TAGS[code] || "") + tags]);
    });
  }

  // القاموس: مصطلح إنجليزي ↔ عربي
  const glossPath = path.join(cdir, "assets", "data", "glossary.js");
  if (fs.existsSync(glossPath)) {
    const src = fs.readFileSync(glossPath, "utf8");
    for (const m of src.matchAll(/"en"\s*:\s*"((?:[^"\\]|\\.)*)"\s*,\s*"ar"\s*:\s*"((?:[^"\\]|\\.)*)"/g)) {
      const en = JSON.parse('"' + m[1] + '"'), ar = JSON.parse('"' + m[2] + '"');
      const tail = src.slice(m.index, m.index + 1500);
      const def = (/"defAr"\s*:\s*"((?:[^"\\]|\\.)*)"/.exec(tail) || [])[1] || "";
      const ref = (/"ref"\s*:\s*"([^"]+)"/.exec(tail) || [])[1] || "pages/glossary.html";
      const chRef = chapterOf(ref);
      entries.push(["t", ci, summaryWording(`${en} — ${ar}`), ref,
        def ? summaryWording(JSON.parse('"' + def + '"')) : "", chRef > 1 ? 1 : 0,
        summaryWording(en + " " + ar + " " + (COURSE_TAGS[code] || ""))]);
    }
  }

  // بنوك الأسئلة: نص السؤال بس (بلا خيارات وبلا جواب، حتى ما تصير النتيجة غش جاهز)
  const dataDir = path.join(cdir, "assets", "data");
  if (fs.existsSync(dataDir)) {
    for (const f of fs.readdirSync(dataDir).sort()) {
      if (!/questions.*\.js$/.test(f)) continue;
      const src = fs.readFileSync(path.join(dataDir, f), "utf8");
      const chFile = (/^ch(\d+)-/.exec(f) || [])[1];
      for (const m of src.matchAll(/"question"\s*:\s*"((?:[^"\\]|\\.)*)"/g)) {
        let q;
        try { q = JSON.parse('"' + m[1] + '"'); } catch (e) { continue; }
        q = stripTags(q);
        if (q.length < 8) continue;
        /* رابط الفقرة من ref تبع نفس السؤال، وترتيب الحقول بيختلف:
           في بنوك حقل question آخر حقل، فالـref بيكون قبله. مناخد أقرب
           url قبل السؤال إذا ما في حدّ كائن بيناتن (}, {)، وإلا أول url
           بعده قبل حدّ الكائن الجاي — حتى ما ناخد فقرة السؤال الجار. */
        const BOUND = /\}\s*,\s*(?:\/\*[\s\S]*?\*\/\s*)?\{/;
        let ref = "";
        const pre = src.slice(Math.max(0, m.index - 2500), m.index);
        const preUrls = [...pre.matchAll(/"url"\s*:\s*"([^"]+)"/g)];
        if (preUrls.length) {
          const last = preUrls[preUrls.length - 1];
          if (!BOUND.test(pre.slice(last.index + last[0].length))) ref = last[1];
        }
        if (!ref) {
          const tail = src.slice(m.index, m.index + 2500);
          const tm = /"url"\s*:\s*"([^"]+)"/.exec(tail);
          if (tm && !BOUND.test(tail.slice(0, tm.index))) ref = tm[1];
        }
        const url = ref || `chapters/chapter-${chFile || 1}-practice.html`;
        const ch = chapterOf(url) || (chFile ? +chFile : 0);
        entries.push(["q", ci, q, url, "", ch > 1 ? 1 : 0]);
      }
    }
  }
});

// إزالة تكرار الأسئلة نفسها (بنك النهائي بيكرر بنوك الفصول)
const seen = new Set();
const deduped = entries.filter(e => {
  if (e[0] !== "q") return true;
  const k = e[1] + "|" + e[2];
  if (seen.has(k)) return false;
  seen.add(k); return true;
});

// الفهرس بينقسم 5 أجزاء حتى يقدر ينرفع وينحمّل على دفعات صغيرة
const PARTS = 5;
const per = Math.ceil(deduped.length / PARTS);
const partJson = [];
for (let i = 0; i < PARTS; i++) {
  const chunk = deduped.slice(i * per, (i + 1) * per);
  partJson.push(JSON.stringify(i === 0
    ? { v: 3, courses: codes, trending: TRENDING, synonyms: SYNONYMS, entries: chunk }
    : { entries: chunk }));
}
const partPath = i => path.join(ROOT, "assets", `search-index-${i}.json`);

if (process.argv.includes("--check")) {
  const stale = partJson.some((json, i) =>
    !fs.existsSync(partPath(i)) || fs.readFileSync(partPath(i), "utf8") !== json);
  if (stale) {
    console.error("❌ فهرس البحث مو محدّث. شغّل: node tools/build-search-index.js وارفعه بنفس الـPR.");
    process.exit(1);
  }
  console.log(`✅ فهرس البحث محدّث (${deduped.length} مدخلاً).`);
} else {
  let kb = 0;
  partJson.forEach((json, i) => { fs.writeFileSync(partPath(i), json); kb += Buffer.byteLength(json); });
  console.log(`انكتبت أجزاء الفهرس الخمسة: ${deduped.length} مدخلاً، ${Math.round(kb / 1024)}KB خاماً.`);
}
