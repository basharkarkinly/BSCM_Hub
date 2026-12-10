/* بيان فصول المقرر — مصدر واحد يُستخدم بالصفحة الرئيسية وبالقائمة الجانبية معًا.
   الروابط هون root-relative (بدون بادئة) ولازم تُقرأ دائمًا مع SITE_PREFIX.
   كل فصول الكتاب الـ12 موجودة. */
const COURSE_TITLE = "BMK612 — التسويق الدولي";

const COURSE_CHAPTERS = [
  {num:1, key:"ch1", title:"طبيعة التسويق الدولي", href:"chapters/chapter-1-lesson.html"},
  {num:2, key:"ch2", title:"البيئة الاجتماعية والثقافية الدولية", href:"chapters/chapter-2-lesson.html"},
  {num:3, key:"ch3", title:"البيئة السياسية والقانونية", href:"chapters/chapter-3-lesson.html"},
  {num:4, key:"ch4", title:"نظام المعلومات الدولي وبحوث السوق", href:"chapters/chapter-4-lesson.html"},
  {num:5, key:"ch5", title:"التجزئة والاستهداف والتموضع الدولي", href:"chapters/chapter-5-lesson.html"},
  {num:6, key:"ch6", title:"الاستيراد والتصدير والتوريد", href:"chapters/chapter-6-lesson.html"},
  {num:7, key:"ch7", title:"استراتيجيات دخول الأسواق الخارجية", href:"chapters/chapter-7-lesson.html"},
  {num:8, key:"ch8", title:"قرارات المنتج في الأسواق الدولية", href:"chapters/chapter-8-lesson.html"},
  {num:9, key:"ch9", title:"التسعير في الأسواق الدولية", href:"chapters/chapter-9-lesson.html"},
  {num:10, key:"ch10", title:"قنوات التسويق الدولية والتوزيع المادي", href:"chapters/chapter-10-lesson.html"},
  {num:11, key:"ch11", title:"الاتصالات التسويقية الدولية: الإعلان والعلاقات العامة", href:"chapters/chapter-11-lesson.html"},
  {num:12, key:"ch12", title:"ترويج المبيعات والبيع الشخصي والأشكال الخاصة للاتصال التسويقي", href:"chapters/chapter-12-lesson.html"}
];

/* صفحات مساعدة تظهر بالقائمة الجانبية تحت الفصول */
const COURSE_EXTRA_LINKS = [
  {title:"📝 الفحص النهائي الشامل (50 سؤال)", href:"pages/final-exam.html"},
  {title:"📘 أسئلة المقرر (آخر الفصول)", href:"pages/book-questions.html"},
  {title:"📚 قاموس المادة", href:"pages/glossary.html"},
  {title:"📄 ورقة ليلة الامتحان", href:"pages/cheat-sheet.html"},
  {title:"🧭 المرجع السريع ولعبة الوصل", href:"pages/quick-reference.html"},
];

/* يحسب حالة الفتح لكل فصل بالترتيب (فتح متسلسل: كل فصل بينفتح بعد ما يخلص الطالب امتحان الفصل اللي قبلو) */
function computeChapterUnlockStatus(){
  let unlocked = true;
  return COURSE_CHAPTERS.map(ch => {
    const state = getChapterState(ch.key);
    // فصل الطالب جرّب امتحانو قبل (قبل ما ينضاف الفصل 5 والفصول 9–12) بيضل مفتوح، حتى ما يخسر تقدّمو
    const own = !!state.passed || state.attempts > 0;
    const withActive = { ...ch, active: unlocked || own };
    if(unlocked || own){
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
