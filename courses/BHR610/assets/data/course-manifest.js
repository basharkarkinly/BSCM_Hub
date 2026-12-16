
/* بيان فصول المقرر — مصدر واحد يُستخدم بالصفحة الرئيسية وبالقائمة الجانبية معًا.
   الروابط هون root-relative (بدون بادئة) ولازم تُقرأ دائمًا مع SITE_PREFIX. */
const COURSE_TITLE = "BHR610 — إدارة فرق العمل";

const COURSE_CHAPTERS = [
  {num:1, key:"ch1", title:"مفهوم وأهمية فريق العمل", href:"chapters/chapter-1-lesson.html"},
  {num:2, key:"ch2", title:"عمليات بناء الفريق", href:"chapters/chapter-2-lesson.html"},
  {num:3, key:"ch3", title:"أنواع فرق العمل", href:"chapters/chapter-3-lesson.html"},
  {num:4, key:"ch4", title:"دور الذكاء العاطفي في فاعلية وإبداع الفريق", href:"chapters/chapter-4-lesson.html"},
  {num:5, key:"ch5", title:"تحفيز فريق العمل والتفويض ضمن الفريق", href:"chapters/chapter-5-lesson.html"},
  {num:6, key:"ch6", title:"قيادة أداء الفريق والبيئة الإيجابية", href:"chapters/chapter-6-lesson.html"},
  {num:7, key:"ch7", title:"إدارة الصراع في فريق العمل", href:"chapters/chapter-7-lesson.html"},
];

/* صفحات مساعدة تظهر بالقائمة الجانبية تحت الفصول (تنضاف لما تنبني) */
const COURSE_EXTRA_LINKS = [
  {title:"📝 الفحص النهائي الشامل (50 سؤال)", href:"pages/final-exam.html"},
  {title:"📘 أسئلة المقرر (آخر الفصول)", href:"pages/book-questions.html"},
  {title:"🎮 دراسة سريعة + لعبة وصل المفاهيم", href:"pages/quick-reference.html"},
];

/* يحسب حالة كل فصل. المسجّل: كل الفصول والامتحانات مفتوحة وقت ما بدو (بلا فتح متسلسل).
   الزائر (بلا حساب): الفصل الأول بس، والباقي بيطلعلو «🔑 سجّل دخول · مجاناً» (shell.js) */
function computeChapterUnlockStatus(){
  let member = false;
  try { const s = window.SCAuth && SCAuth.getSession(); member = !!(s && s.token); } catch(e){}
  return COURSE_CHAPTERS.map((ch, i) => {
    const state = getChapterState(ch.key);
    const active = member || i === 0;
    return { ...ch, active, passed: active && !!state.passed, attempted: active && state.attempts > 0 };
  });
}
