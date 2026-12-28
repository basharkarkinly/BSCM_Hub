const COURSE_TITLE = "BHR606 — القيادة الإدارية";
const COURSE_CHAPTERS = [
  {num:1, key:"ch1", title:"مفهوم وأهمية القيادة وتطورها", href:"chapters/chapter-1-lesson.html"},
  {num:2, key:"ch2", title:"خصائص ومهارات القائد الفعال", href:"chapters/chapter-2-lesson.html"},
  {num:3, key:"ch3", title:"المداخل والنظريات التقليدية", href:"chapters/chapter-3-lesson.html"},
  {num:4, key:"ch4", title:"النظريات الحديثة في القيادة الإدارية", href:"chapters/chapter-4-lesson.html"},
  {num:5, key:"ch5", title:"نظريات قيادية حديثة: الخادمة والأصيلة والذكاء العاطفي", href:"chapters/chapter-5-lesson.html"},
  {num:6, key:"ch6", title:"تنمية مهارات القيادة وصناعة القادة", href:"chapters/chapter-6-lesson.html"},
  {num:7, key:"ch7", title:"القيادة بالثقافات المتعددة والدولية", href:"chapters/chapter-7-lesson.html"},
  {num:8, key:"ch8", title:"القيادة والنوع الاجتماعي", href:"chapters/chapter-8-lesson.html"},
  {num:9, key:"ch9", title:"صعوبات وتحديات القيادة", href:"chapters/chapter-9-lesson.html"},
];
const COURSE_EXTRA_LINKS = [
  {title:"📝 الامتحان النهائي الشامل (50 سؤال)", href:"pages/final-exam.html"},
  {title:"🧭 المرجع السريع ولعبة الوصل", href:"pages/quick-reference.html"},
  {title:"🎮 لعبة قود أو سيطر", href:"pages/quick-reference.html#g-sort"},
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
