/* بيان فصول المقرر — مصدر واحد يُستخدم بالصفحة الرئيسية وبالقائمة الجانبية معًا.
   الروابط هون root-relative (بدون بادئة) ولازم تُقرأ دائمًا مع SITE_PREFIX.
   الفصل التاسع محذوف من المقرر (حسب ملف الحلول)، فما إلو صفحة. */
const COURSE_TITLE = "BEC403 — الاقتصاد الكلي";

const COURSE_CHAPTERS = [
  {num:1, key:"ch1", title:"أساسيات في النماذج الاقتصادية الكلية", href:"chapters/chapter-1-lesson.html"},
  {num:2, key:"ch2", title:"مقاييس المؤشرات الكلية الأساسية", href:"chapters/chapter-2-lesson.html"},
  {num:3, key:"ch3", title:"الناتج في الأمد القصير وعلى الأمد الطويل", href:"chapters/chapter-3-lesson.html"},
  {num:4, key:"ch4", title:"نماذج توازن الإنفاق", href:"chapters/chapter-4-lesson.html"},
  {num:5, key:"ch5", title:"مدخل التوازن الآني في أسواق السلع والنقد IS-LM", href:"chapters/chapter-5-lesson.html"},
  {num:6, key:"ch6", title:"السياستان المالية والنقدية في اقتصاد مغلق", href:"chapters/chapter-6-lesson.html"},
  {num:7, key:"ch7", title:"السياستان المالية والنقدية في اقتصاد مفتوح", href:"chapters/chapter-7-lesson.html"},
  {num:8, key:"ch8", title:"العرض الكلي والطلب الكلي", href:"chapters/chapter-8-lesson.html"},
  {num:10, key:"ch10", title:"النظرية النقدية", href:"chapters/chapter-10-lesson.html"},
  {num:11, key:"ch11", title:"مشكلات الاقتصاد الكلي: التضخم والبطالة والنمو", href:"chapters/chapter-11-lesson.html"}
];

/* صفحات مساعدة تظهر بالقائمة الجانبية تحت الفصول (بتنضاف مع آخر دفعة: الفحص النهائي والمرجع السريع) */
const COURSE_EXTRA_LINKS = [
  {title:"📝 الفحص النهائي الشامل (50 سؤال)", href:"pages/final-exam.html"},
  {title:"📘 أسئلة المقرر (آخر الفصول)", href:"pages/book-questions.html"},
  {title:"🧭 المرجع السريع ولعبة الوصل", href:"pages/quick-reference.html"},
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
