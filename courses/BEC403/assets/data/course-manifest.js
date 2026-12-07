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

/* يحسب حالة الفتح لكل فصل بالترتيب (فتح متسلسل: كل فصل بينفتح بعد ما يخلص الطالب امتحان الفصل اللي قبلو) */
function computeChapterUnlockStatus(){
  let unlocked = true;
  return COURSE_CHAPTERS.map(ch => {
    const withActive = { ...ch, active: unlocked };
    if(unlocked){
      const state = getChapterState(ch.key);
      withActive.passed = !!state.passed;
      withActive.attempted = state.attempts > 0;
      // الفصل اللي بعدو بينفتح أول ما الطالب يخلّص امتحان هالفصل (أي علامة)، و90%+ = إتقان
      unlocked = !!state.passed || state.attempts > 0;
    } else {
      withActive.passed = false;
    }
    return withActive;
  });
}
