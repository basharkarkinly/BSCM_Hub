const COURSE_TITLE = "BMN606 — الإدارة الاستراتيجية";
const COURSE_CHAPTERS = [
  {num:1, key:"ch1", title:"مقدمة في الإدارة الاستراتيجية", href:"chapters/chapter-1-lesson.html"},
  {num:2, key:"ch2", title:"مفاهيم تأسيسية في الاستراتيجية", href:"chapters/chapter-2-lesson.html"},
  {num:3, key:"ch3", title:"تحليل بيئة الأعمال الخارجية", href:"chapters/chapter-3-lesson.html"},
  {num:4, key:"ch4", title:"تحليل البيئة الداخلية للمنظمة", href:"chapters/chapter-4-lesson.html"},
  {num:5, key:"ch5", title:"الميزة التنافسية واستراتيجياتها", href:"chapters/chapter-5-lesson.html"},
  {num:6, key:"ch6", title:"تحليل الخيارات الاستراتيجية", href:"chapters/chapter-6-lesson.html"},
  {num:7, key:"ch7", title:"البدائل الاستراتيجية", href:"chapters/chapter-7-lesson.html"},
  {num:8, key:"ch8", title:"عملية تنفيذ الاستراتيجية", href:"chapters/chapter-8-lesson.html"},
  {num:9, key:"ch9", title:"الرقابة والتقويم الاستراتيجي", href:"chapters/chapter-9-lesson.html"},
  {num:10, key:"ch10", title:"التحالفات الاستراتيجية", href:"chapters/chapter-10-lesson.html"},
  {num:11, key:"ch11", title:"مفاهيم معاصرة في الفكر الاستراتيجي", href:"chapters/chapter-11-lesson.html"},
];
const COURSE_EXTRA_LINKS = [
  {title:"📝 الامتحان النهائي الشامل (50 سؤال)", href:"pages/final-exam.html"},
  {title:"📘 أسئلة المقرر", href:"pages/book-questions.html"},
  {title:"🧭 المرجع السريع ولعبة الوصل", href:"pages/quick-reference.html"},
  {title:"🎮 لعبة رتّب المراحل", href:"pages/order-stages.html"},
  {title:"🔗 لعبة وصّل المصطلح", href:"pages/quick-reference.html#g-match"},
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
