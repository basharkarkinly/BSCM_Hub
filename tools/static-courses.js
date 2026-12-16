#!/usr/bin/env node
/*
 * بيكتب قائمة المقررات جوّا index.html كـ HTML ثابت (كرمال غوغل يشوفها قبل ما يشتغل الجافاسكريبت).
 * الجافاسكريبت بالصفحة بيضل يحدّث القائمة من السيرفر متل قبل، فالشكل ما بيتغيّر.
 *
 * الاستعمال:  node tools/static-courses.js courses.json
 *   courses.json = مصفوفة المقررات متل ما بيرجّعها getCourses
 *   (course_id, code, title, description, url) — أو انسخها من تاب courses بالشيت.
 * السكربت بيستعمل نفس دوال render() يلي بالصفحة، فالـ HTML بيطلع مطابق للي بيرسمو الموقع.
 */
const fs = require("fs");
const path = require("path");

const src = process.argv[2];
if (!src) { console.error("الاستعمال: node tools/static-courses.js courses.json"); process.exit(1); }
const list = JSON.parse(fs.readFileSync(src, "utf8"))
  .filter(c => !c.status || c.status === "active");

const page = path.join(__dirname, "..", "index.html");
let html = fs.readFileSync(page, "utf8");

// منقتطع دوال القائمة من سكربت الصفحة نفسها (من esc لحد loadCourses)
const a = html.indexOf("function esc(t)"), b = html.indexOf("function loadCourses()");
if (a < 0 || b < 0) throw new Error("ما لقيت دوال القائمة بـ index.html");
const grid = { innerHTML: "" };
new Function("grid", "coursesById", html.slice(a, b) + "\nrender(arguments[2]);")(grid, {}, list);

const START = /<!-- static-courses:[^>]*-->/, END = "<!-- /static-courses -->";
const m = html.match(START), e = html.indexOf(END);
if (!m || e < 0) throw new Error("ما لقيت علامات static-courses بـ index.html");
const s = m.index + m[0].length;
html = html.slice(0, s) + "\n" + grid.innerHTML.replace(/(<\/section>)/g, "$1\n") + html.slice(e);
fs.writeFileSync(page, html);
console.log("✓ انكتبت " + list.length + " مادة بـ index.html");
