#!/usr/bin/env node
/*
 * فحص الروابط المحلية: كل href/src بصفحات HTML لازم يوصل لملف موجود بالريبو.
 * الروابط الخارجية (https://، mailto:، tel:…) والروابط جوّا نفس الصفحة (#…) ما بتنفحص.
 * الاستعمال: node tools/check-links.js   (بيطلع بكود 1 إذا في رابط مكسور)
 */
const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");
const SITE = "https://basharkarkinly.github.io/BSCM_Hub/";
const SKIP_DIRS = new Set([".git", "node_modules", "server", "tools", ".github"]);

function walk(dir, out) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.isDirectory()) { if (!SKIP_DIRS.has(e.name)) walk(path.join(dir, e.name), out); }
    else if (e.name.endsWith(".html")) out.push(path.join(dir, e.name));
  }
  return out;
}

function exists(p) {
  try {
    const st = fs.statSync(p);
    return st.isFile() || fs.existsSync(path.join(p, "index.html"));
  } catch (e) { return false; }
}

const files = walk(ROOT, []);
const ATTR = /\s(?:href|src)\s*=\s*("([^"]*)"|'([^']*)')/gi;
let bad = 0, checked = 0;

for (const f of files) {
  // منشيل السكربتات والتعليقات: الروابط جوّاها بتنبنى بالجافاسكريبت
  const html = fs.readFileSync(f, "utf8")
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, m => m.replace(/[^\n]/g, " "))
    .replace(/<!--[\s\S]*?-->/g, m => m.replace(/[^\n]/g, " "));
  let m;
  while ((m = ATTR.exec(html))) {
    let url = (m[2] != null ? m[2] : m[3]).trim();
    if (!url || url.startsWith("#") || /\$\{|\{\{|'\s*\+|"\s*\+/.test(url)) continue;
    if (url.startsWith(SITE)) url = path.relative(path.dirname(f), path.join(ROOT, url.slice(SITE.length))) || ".";
    else if (/^[a-z][a-z0-9+.-]*:|^\/\//i.test(url)) continue;   // خارجي
    const clean = decodeURIComponent(url.split("#")[0].split("?")[0]);
    if (!clean) continue;
    const target = clean.startsWith("/") ? path.join(ROOT, clean.replace(/^\/BSCM_Hub\//, "/")) : path.resolve(path.dirname(f), clean);
    checked++;
    if (!exists(target)) {
      bad++;
      const line = html.slice(0, m.index).split("\n").length;
      console.log(`❌ ${path.relative(ROOT, f)}:${line} → ${url}`);
    }
  }
}

console.log(`\n${files.length} صفحة، ${checked} رابط محلي، ${bad} مكسور.`);
process.exit(bad ? 1 : 0);
