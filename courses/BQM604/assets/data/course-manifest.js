/* بيان فصول BQM604 */
const COURSE_TITLE = "BQM604 — تحليل البيانات";
const COURSE_CHAPTERS = [
  {num:1, key:"ch1", title:"مدخل إلى تحليل البيانات باستخدام SPSS", href:"chapters/chapter-1-lesson.html"},
  {num:2, key:"ch2", title:"التحليل الوصفي", href:"chapters/chapter-2-lesson.html"},
  {num:3, key:"ch3", title:"اختبار الفرضيات واختبار T", href:"chapters/chapter-3-lesson.html"},
  {num:4, key:"ch4", title:"تحليل التباين ANOVA", href:"chapters/chapter-4-lesson.html"},
  {num:5, key:"ch5", title:"تحليل الارتباط الخطي", href:"chapters/chapter-5-lesson.html"},
  {num:6, key:"ch6", title:"تحليل الانحدار الخطي", href:"chapters/chapter-6-lesson.html"},
  {num:7, key:"ch7", title:"الاختبارات اللامعلمية", href:"chapters/chapter-7-lesson.html"},
];
const COURSE_EXTRA_LINKS = [
  {title:"🌳 أي اختبار أختار؟", href:"pages/test-chooser.html"},
  {title:"📝 الفحص النهائي الشامل (50 سؤال)", href:"pages/final-exam.html"},
  {title:"📘 أسئلة الفصول وأجوبتها", href:"pages/book-questions.html"},
  {title:"📚 قاموس المادة", href:"pages/glossary.html"},
  {title:"📄 ورقة ليلة الامتحان", href:"pages/cheat-sheet.html"},
  {title:"🧭 المرجع السريع ولعبة الوصل", href:"pages/quick-reference.html"},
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
