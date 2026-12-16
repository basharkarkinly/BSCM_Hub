/* بيان فصول المقرر — مصدر واحد يُستخدم بالصفحة الرئيسية وبالقائمة الجانبية معًا.
   الروابط هون root-relative (بدون بادئة) ولازم تُقرأ دائمًا مع SITE_PREFIX. */
const COURSE_TITLE = "BQM502 — بحوث العمليات";

const COURSE_CHAPTERS = [
  {num:1, key:"ch1", title:"مدخل إلى بحوث العمليات والتحليل الكمي", href:"chapters/chapter-1-lesson.html"},
  {num:2, key:"ch2", title:"البرمجة الخطية والحل البياني", href:"chapters/chapter-2-lesson.html"},
  {num:3, key:"ch3", title:"حل البرنامج الخطي بطريقة Simplex", href:"chapters/chapter-3-lesson.html"},
  {num:4, key:"ch4", title:"البرمجة الخطية الثنائية", href:"chapters/chapter-4-lesson.html"},
  {num:5, key:"ch5", title:"نماذج النقل", href:"chapters/chapter-5-lesson.html"},
  {num:6, key:"ch6", title:"نماذج التخصيص والتعيين", href:"chapters/chapter-6-lesson.html"},
  {num:7, key:"ch7", title:"التخطيط الشبكي", href:"chapters/chapter-7-lesson.html"},
];

/* صفحات مساعدة تظهر بالقائمة الجانبية تحت الفصول (تنضاف لما تنبني) */
const COURSE_EXTRA_LINKS = [
  {title:"📝 الفحص النهائي الشامل", href:"pages/final-exam.html"},
  {title:"📐 ورقة المراجعة السريعة ولعبة الوصل", href:"pages/quick-reference.html"},
];

/* المسجّل: كل الفصول والامتحانات مفتوحة وقت ما بدو (بلا فتح متسلسل).
   الزائر (بلا حساب): الفصل الأول بس، والباقي بيطلعلو «🔑 سجّل دخول · مجاناً» */
function computeChapterUnlockStatus(){
  let member = false;
  try { const s = window.SCAuth && SCAuth.getSession(); member = !!(s && s.token); } catch(e){}
  return COURSE_CHAPTERS.map((ch, i) => {
    const state = getChapterState(ch.key);
    const active = member || i === 0;
    return { ...ch, active, passed: active && !!state.passed, attempted: active && state.attempts > 0 };
  });
}
