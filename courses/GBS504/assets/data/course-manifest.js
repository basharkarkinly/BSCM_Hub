
/* بيان فصول المقرر — مصدر واحد يُستخدم بالصفحة الرئيسية وبالقائمة الجانبية معًا.
   الروابط هون root-relative (بدون بادئة) ولازم تُقرأ دائمًا مع SITE_PREFIX. */
const COURSE_TITLE = "GBS504 — تطبيقات حاسوبية في الإدارة";

const COURSE_CHAPTERS = [
  {num:1, key:"ch1", title:"الحاسوب وأتمتة المكاتب", href:"chapters/chapter-1-lesson.html", book:"الفصل 1 + الفصل 2 <span class='pg'>(ص 4 لـ 40)</span>"},
  {num:2, key:"ch2", title:"Excel", href:"chapters/chapter-2-lesson.html", book:"الفصل 3 <span class='pg'>(ص 41 لـ 111)</span>"},
  {num:3, key:"ch3", title:"نظم إدارة قواعد البيانات", href:"chapters/chapter-3-lesson.html", book:"أول الفصل 4 <span class='pg'>(ص 115 لـ 132)</span>"},
  {num:4, key:"ch4", title:"نماذج تصميم قواعد البيانات", href:"chapters/chapter-4-lesson.html", book:"آخر الفصل 4، تقنيات التصميم <span class='pg'>(ص 133 لـ 159)</span>"},
  {num:5, key:"ch5", title:"Access وSQL", href:"chapters/chapter-5-lesson.html", book:"الفصل 5 <span class='pg'>(ص 163 لـ 222)</span>"},
];

/* صفحات مساعدة تظهر بالقائمة الجانبية تحت الفصول (تنضاف لما تنبني) */
const COURSE_EXTRA_LINKS = [
  {title:"📝 الفحص النهائي الشامل (50 سؤال)", href:"pages/final-exam.html"},
  {title:"📘 أسئلة المقرر (آخر الفصول)", href:"pages/book-questions.html"},
  {title:"⚡ دراسة سريعة واختصارات", href:"pages/quick-reference.html"},
  {title:"🎯 تدريبات عملية: عمليات، دالات، استعلامات، روابط", href:"pages/practical-drills.html"},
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
