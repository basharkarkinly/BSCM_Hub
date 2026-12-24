const COURSE_TITLE = "BAC603 — محاسبة شركات الأشخاص";
const COURSE_CHAPTERS = [
  {num:1, key:"ch1", title:"ظهور شركات الأشخاص وأنواعها", href:"chapters/chapter-1-lesson.html"},
  {num:2, key:"ch2", title:"المعالجة المحاسبية لتكوين شركات التضامن", href:"chapters/chapter-2-lesson.html"},
  {num:3, key:"ch3", title:"المعالجة المحاسبية للعمليات المتعلقة بحقوق الشركاء — ريتا المتضامنة", href:"chapters/chapter-3-lesson.html"},
  {num:4, key:"ch4", title:"التغيير في عقد شركات التضامن — ريتا المتضامنة", href:"chapters/chapter-4-lesson.html"},
  {num:5, key:"ch5", title:"تصفية شركات التضامن — ريتا المتضامنة بتسكّر الشركة على مهلها", href:"chapters/chapter-5-lesson.html"},
  {num:6, key:"ch6", title:"شركات التوصية البسيطة — ريتا المتضامنة ونور الموصية", href:"chapters/chapter-6-lesson.html"},
];
const COURSE_EXTRA_LINKS = [
  {title:"📝 الامتحان النهائي الشامل (50 سؤال)", href:"pages/final-exam.html"},
  {title:"📘 أسئلة المقرر", href:"pages/book-questions.html"},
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
