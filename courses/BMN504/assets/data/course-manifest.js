/* بيان فصول BMN504 */
const COURSE_TITLE = "BMN504 — نظم المعلومات الإدارية";
const COURSE_CHAPTERS = [
  {num:1, key:"ch1", title:"أساسيات نظم المعلومات الإدارية — مقدمة في نظم المعلومات", href:"chapters/chapter-1-lesson.html"},
  {num:2, key:"ch2", title:"أساسيات نظم المعلومات الإدارية — نظم المعلومات في المنظمات", href:"chapters/chapter-2-lesson.html"},
  {num:3, key:"ch3", title:"البنية التحتية لتكنولوجيا المعلومات — التجهيزات والبرمجيات", href:"chapters/chapter-3-lesson.html"},
  {num:4, key:"ch4", title:"البنية التحتية لتكنولوجيا المعلومات – قواعد البيانات", href:"chapters/chapter-4-lesson.html"},
  {num:5, key:"ch5", title:"البنية التحتية لتكنولوجيا المعلومات – الشبكات", href:"chapters/chapter-5-lesson.html"},
  {num:6, key:"ch6", title:"تطبيقات نظم المعلومات الإدارية – ذكاء الأعمال", href:"chapters/chapter-6-lesson.html"},
  {num:7, key:"ch7", title:"الأعمال الإلكترونية والتجارة الإلكترونية", href:"chapters/chapter-7-lesson.html"},
  {num:8, key:"ch8", title:"تطبيقات المؤسسات", href:"chapters/chapter-8-lesson.html"},
  {num:9, key:"ch9", title:"إدارة المعرفة", href:"chapters/chapter-9-lesson.html"},
  {num:10, key:"ch10", title:"تطوير نظم المعلومات", href:"chapters/chapter-10-lesson.html"},
  {num:11, key:"ch11", title:"أمن نظم المعلومات", href:"chapters/chapter-11-lesson.html"},
];
const COURSE_EXTRA_LINKS = [
  {title:"🗺️ خريطة المادة الحية", href:"pages/concept-map.html"},
  {title:"📝 الفحص النهائي الشامل (50 سؤال)", href:"pages/final-exam.html"},
  {title:"📘 أسئلة الفصول وأجوبتها", href:"pages/book-questions.html"},
  {title:"📚 قاموس المادة", href:"pages/glossary.html"},
  {title:"📄 ورقة ليلة الامتحان", href:"pages/cheat-sheet.html"},
  {title:"🧭 المرجع السريع ولعبة الوصل", href:"pages/quick-reference.html"},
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
