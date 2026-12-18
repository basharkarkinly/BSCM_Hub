/* بيان فصول BMN507 */
const COURSE_TITLE = "BMN507 — إدارة الأعمال الإلكترونية";
const COURSE_CHAPTERS = [
  {num:1, key:"ch1", title:"مدخل إلى الأعمال والتجارة الإلكترونية", href:"chapters/chapter-1-lesson.html"},
  {num:2, key:"ch2", title:"التجارة الإلكترونية – الجزء الأول", href:"chapters/chapter-2-lesson.html"},
  {num:3, key:"ch3", title:"التجارة الإلكترونية – الجزء الثاني", href:"chapters/chapter-3-lesson.html"},
  {num:4, key:"ch4", title:"الأعمال والتجارة عبر الموبايل", href:"chapters/chapter-4-lesson.html"},
  {num:5, key:"ch5", title:"التجارة الاجتماعية", href:"chapters/chapter-5-lesson.html"},
  {num:6, key:"ch6", title:"البنية التحتية للأعمال الإلكترونية", href:"chapters/chapter-6-lesson.html"},
  {num:7, key:"ch7", title:"الدفع الإلكتروني", href:"chapters/chapter-7-lesson.html"},
  {num:8, key:"ch8", title:"استراتيجية الأعمال الإلكترونية", href:"chapters/chapter-8-lesson.html"},
  {num:9, key:"ch9", title:"التسويق الإلكتروني — الجزء الأول", href:"chapters/chapter-9-lesson.html"},
  {num:10, key:"ch10", title:"التسويق الإلكتروني — الجزء الثاني", href:"chapters/chapter-10-lesson.html"},
  {num:11, key:"ch11", title:"إدارة الأعمال بين الشركات B2B", href:"chapters/chapter-11-lesson.html"}];
const COURSE_EXTRA_LINKS = [
  {title:"📝 الفحص النهائي الشامل (50 سؤال)", href:"pages/final-exam.html"},
  {title:"📘 أسئلة المقرر (آخر الفصول)", href:"pages/book-questions.html"},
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
