/* بيان فصول المقرر — مصدر واحد يُستخدم بالصفحة الرئيسية وبالقائمة الجانبية معًا.
   الروابط هون root-relative (بدون بادئة) ولازم تُقرأ دائمًا مع SITE_PREFIX. */
const COURSE_TITLE = "BEC402 — التحليل الاقتصادي الجزئي";

const COURSE_CHAPTERS = [
  {num:1, key:"ch1", title:"أساسيات في علم الاقتصاد", href:"chapters/chapter-1-lesson.html"},
  {num:2, key:"ch2", title:"العرض والطلب", href:"chapters/chapter-2-lesson.html"},
  {num:3, key:"ch3", title:"نظرية المستهلك", href:"chapters/chapter-3-lesson.html"},
  {num:4, key:"ch4", title:"النظرية المعاصرة في تفضيلات المستهلك", href:"chapters/chapter-4-lesson.html"},
  {num:5, key:"ch5", title:"نظرية الطلب", href:"chapters/chapter-5-lesson.html"},
  {num:6, key:"ch6", title:"مرونة العرض والطلب", href:"chapters/chapter-6-lesson.html"},
  {num:7, key:"ch7", title:"التدخل في السوق", href:"chapters/chapter-7-lesson.html"},
  {num:8, key:"ch8", title:"المقاييس النقدية للكسب والخسارة", href:"chapters/chapter-8-lesson.html"},
  {num:9, key:"ch9", title:"نظرية الإنتاج والتكلفة", href:"chapters/chapter-9-lesson.html"},
  {num:10, key:"ch10", title:"نموذج المنافسة التامة", href:"chapters/chapter-10-lesson.html"},
  {num:11, key:"ch11", title:"خصائص المنافسة التامة", href:"chapters/chapter-11-lesson.html"},
  {num:12, key:"ch12", title:"الاحتكار", href:"chapters/chapter-12-lesson.html"}
];

/* صفحات مساعدة تظهر بالقائمة الجانبية تحت الفصول */
const COURSE_EXTRA_LINKS = [
  {title:"📝 الفحص النهائي الشامل (40 سؤال)", href:"pages/final-exam.html"},
  {title:"📘 أسئلة المقرر (آخر الفصول)", href:"pages/book-questions.html"},
  {title:"⚡ المرجع السريع", href:"pages/quick-reference.html"}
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
