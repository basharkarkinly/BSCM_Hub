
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
