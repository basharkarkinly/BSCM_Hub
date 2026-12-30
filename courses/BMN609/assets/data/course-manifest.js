const COURSE_TITLE = "BMN609 — إدارة الأزمات";
const COURSE_CHAPTERS = [
  {num:1, key:"ch1", title:"مفهوم الأزمة", href:"chapters/chapter-1-lesson.html"},
  {num:2, key:"ch2", title:"إدارة الأزمات", href:"chapters/chapter-2-lesson.html"},
  {num:3, key:"ch3", title:"سيناريوهات الأزمات", href:"chapters/chapter-3-lesson.html"},
  {num:4, key:"ch4", title:"تخطيط الأزمات", href:"chapters/chapter-4-lesson.html"},
  {num:5, key:"ch5", title:"تدابير واستراتيجيات طويلة الأجل لمواجهة الأزمات", href:"chapters/chapter-5-lesson.html"},
  {num:6, key:"ch6", title:"إدارة سمعة المنظمة والعلاقات العامة في الأزمات", href:"chapters/chapter-6-lesson.html"},
  {num:7, key:"ch7", title:"التعافي من الأزمة واستمرارية الأعمال", href:"chapters/chapter-7-lesson.html"},
  {num:8, key:"ch8", title:"تجارب عالمية في إدارة الأزمات", href:"chapters/chapter-8-lesson.html"},
];
const COURSE_EXTRA_LINKS = [
  {title:"📝 الامتحان النهائي الشامل (50 سؤال)", href:"pages/final-exam.html"},
  {title:"🚨 المرجع السريع ولعبة الوصل", href:"pages/quick-reference.html"},
  {title:"🎮 لعبة أزمة ولا مشكلة؟", href:"pages/quick-reference.html#g-sort"},
  {title:"🧩 رتّب المراحل", href:"pages/order-stages.html"},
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
