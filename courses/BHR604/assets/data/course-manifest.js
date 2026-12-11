/* بيان فصول المقرر — مصدر واحد يُستخدم بالصفحة الرئيسية وبالقائمة الجانبية معًا.
   الروابط هون root-relative (بدون بادئة) ولازم تُقرأ دائمًا مع SITE_PREFIX. */
const COURSE_TITLE = "BHR604 — التدريب والتطوير";

const COURSE_CHAPTERS = [
  {num:1, key:"ch1", title:"مدخل إلى التدريب والتطوير", href:"chapters/chapter-1-lesson.html"},
  {num:2, key:"ch2", title:"التدريب الاستراتيجي", href:"chapters/chapter-2-lesson.html"},
  {num:3, key:"ch3", title:"منظومة العملية التدريبية", href:"chapters/chapter-3-lesson.html"},
  {num:4, key:"ch4", title:"تحليل الاحتياجات التدريبية", href:"chapters/chapter-4-lesson.html"},
  {num:5, key:"ch5", title:"تصميم التدريب", href:"chapters/chapter-5-lesson.html"},
  {num:6, key:"ch6", title:"طرائق التدريب التقليدية", href:"chapters/chapter-6-lesson.html"},
  {num:7, key:"ch7", title:"التدريب المستند على التكنولوجيا", href:"chapters/chapter-7-lesson.html"},
  {num:8, key:"ch8", title:"تقييم التدريب", href:"chapters/chapter-8-lesson.html"},
  {num:9, key:"ch9", title:"التدريب والتطوير والمسار المهني", href:"chapters/chapter-9-lesson.html"}
];

/* صفحات مساعدة تظهر بالقائمة الجانبية تحت الفصول */
const COURSE_EXTRA_LINKS = [
  {title:"📝 الفحص النهائي الشامل (50 سؤال)", href:"pages/final-exam.html"},
  {title:"📘 أسئلة المقرر (آخر الفصول)", href:"pages/book-questions.html"},
  {title:"⚡ المرجع السريع", href:"pages/quick-reference.html"}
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
