const COURSE_TITLE = "BMK502 — سلوك المستهلك";
const COURSE_CHAPTERS = [
  {num:1, key:"ch1", title:"مقدمة في سلوك المستهلك", href:"chapters/chapter-1-lesson.html"},
  {num:2, key:"ch2", title:"الدوافع", href:"chapters/chapter-2-lesson.html"},
  {num:3, key:"ch3", title:"الإدراك / مراحل عملية الإدراك", href:"chapters/chapter-3-lesson.html"},
  {num:4, key:"ch4", title:"الإدراك / عوائق الإدراك وتطبيقاته التسويقية", href:"chapters/chapter-4-lesson.html"},
  {num:5, key:"ch5", title:"التعلم", href:"chapters/chapter-5-lesson.html"},
  {num:6, key:"ch6", title:"الاتجاهات", href:"chapters/chapter-6-lesson.html"},
  {num:7, key:"ch7", title:"الشخصية", href:"chapters/chapter-7-lesson.html"},
  {num:8, key:"ch8", title:"الثقافة", href:"chapters/chapter-8-lesson.html"},
  {num:9, key:"ch9", title:"الجماعات المرجعية", href:"chapters/chapter-9-lesson.html"},
  {num:10, key:"ch10", title:"قرار الشراء — مرحلة ما قبل الشراء", href:"chapters/chapter-10-lesson.html"},
  {num:11, key:"ch11", title:"قرار الشراء — الشراء ومرحلة ما بعد الشراء", href:"chapters/chapter-11-lesson.html"},
  {num:12, key:"ch12", title:"التبني وانتشار المنتجات الجديدة", href:"chapters/chapter-12-lesson.html"},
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
