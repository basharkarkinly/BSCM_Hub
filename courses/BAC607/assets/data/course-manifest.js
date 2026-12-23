/* بيان فصول BAC607 */
const COURSE_TITLE = "BAC607 — دراسة الجدوى الاقتصادية";
const COURSE_CHAPTERS = [
  {num:1, key:"ch1", title:"مدخل إلى دراسات الجدوى الاقتصادية", href:"chapters/chapter-1-lesson.html"},
  {num:2, key:"ch2", title:"دراسة الجدوى القانونية والإدارية والبيئية", href:"chapters/chapter-2-lesson.html", removedNote:"البيئية محذوفة"},
  {num:3, key:"ch3", title:"دراسة الجدوى التسويقية", href:"chapters/chapter-3-lesson.html"},
  {num:4, key:"ch4", title:"دراسة الجدوى الفنية", href:"chapters/chapter-4-lesson.html"},
  {num:5, key:"ch5", title:"دراسة الجدوى المالية", href:"chapters/chapter-5-lesson.html"},
  {num:6, key:"ch6", title:"أساليب تقييم الجدوى المالية في ظروف التأكد", href:"chapters/chapter-6-lesson.html", removedNote:"بعد فترة الاسترداد محذوف"},
  {num:7, key:"ch7", title:"أساليب تقييم الجدوى المالية في ظل المخاطرة وعدم التأكد", href:"chapters/chapter-7-lesson.html", removed:true},
  {num:8, key:"ch8", title:"دراسة الجدوى الاجتماعية", href:"chapters/chapter-8-lesson.html", removed:true},
];
const COURSE_EXTRA_LINKS = [
  {title:"📝 الامتحان النهائي الشامل (50 سؤال)", href:"pages/final-exam.html"},
  {title:"📘 أسئلة المقرر", href:"pages/book-questions.html"},
  {title:"🧭 المرجع السريع ولعبة الوصل", href:"pages/quick-reference.html"},
  {title:"💡 إذا شفت هيك… معناتا هيك", href:"pages/cues.html"},
  {title:"📚 قاموس المادة", href:"pages/glossary.html"},
  {title:"📄 ورقة ليلة الامتحان", href:"pages/cheat-sheet.html"},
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
