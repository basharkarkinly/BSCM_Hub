/* بيان فصول BAC609 */
const COURSE_TITLE = "BAC609 — محاسبة متوسطة 2";
const COURSE_CHAPTERS = [
  {num:1, key:"ch1", title:"الالتزامات المتداولة", href:"chapters/chapter-1-lesson.html"},
  {num:2, key:"ch2", title:"الالتزامات غير المتداولة والسندات", href:"chapters/chapter-2-lesson.html"},
  {num:3, key:"ch3", title:"المحاسبة عن الاستثمارات المالية", href:"chapters/chapter-3-lesson.html"},
  {num:4, key:"ch4", title:"الاعتراف بالإيراد", href:"chapters/chapter-4-lesson.html"},
  {num:5, key:"ch5", title:"حقوق حملة الأسهم", href:"chapters/chapter-5-lesson.html"},
  {num:6, key:"ch6", title:"حصة السهم من الأرباح", href:"chapters/chapter-6-lesson.html"},
];
const COURSE_EXTRA_LINKS = [
  {title:"📝 الامتحان النهائي الشامل (50 سؤال)", href:"pages/final-exam.html"},
  {title:"📘 أسئلة المقرر", href:"pages/book-questions.html"},
  {title:"🧭 المرجع السريع ولعبة الوصل", href:"pages/quick-reference.html"},
  {title:"💡 إذا شفت هيك… معناتا هيك", href:"pages/cues.html"},
  {title:"📚 قاموس المادة", href:"pages/glossary.html"},
  {title:"📄 ورقة ليلة الامتحان", href:"pages/cheat-sheet.html"},
];
function computeChapterUnlockStatus(){
  let member = false;
  try { const s = window.SCAuth && SCAuth.getSession(); member = !!(s && s.token); } catch(e){}
  return COURSE_CHAPTERS.map((ch, i) => {
    const state = getChapterState(ch.key);
    const active = member || i === 0;
    return { ...ch, active, passed: active && !!state.passed, attempted: active && state.attempts > 0 };
  });
}
