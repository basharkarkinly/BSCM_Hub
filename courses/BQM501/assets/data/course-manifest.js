/* بيان فصول BQM501 */
const COURSE_TITLE = "BQM501 — إدارة العمليات";
const COURSE_CHAPTERS = [
  {num:1, key:"ch1", title:"مقدمة في إدارة الإنتاج والعمليات", href:"chapters/chapter-1-lesson.html"},
  {num:2, key:"ch2", title:"نظم الإنتاج ووظائف واستراتيجيات إدارة العمليات", href:"chapters/chapter-2-lesson.html"},
  {num:3, key:"ch3", title:"تصميم المنتجات والخدمات والعمليات وتطوير منتج جديد", href:"chapters/chapter-3-lesson.html"},
  {num:4, key:"ch4", title:"قرار اختيار الموقع", href:"chapters/chapter-4-lesson.html"},
  {num:5, key:"ch5", title:"تخطيط الطاقة وتنظيم الموقع", href:"chapters/chapter-5-lesson.html"},
  {num:6, key:"ch6", title:"تخطيط الإنتاج، الجدولة، التحكم", href:"chapters/chapter-6-lesson.html"},
  {num:7, key:"ch7", title:"تحسين العمليات باستخدام التنبؤ بالطلب وإدارة الطاقات", href:"chapters/chapter-7-lesson.html"},
  {num:8, key:"ch8", title:"نظام فقط في الوقت المناسب JIT ونظام الإنتاج الرشيق", href:"chapters/chapter-8-lesson.html"},
  {num:9, key:"ch9", title:"الجودة والتخطيط والرقابة", href:"chapters/chapter-9-lesson.html"},
  {num:10, key:"ch10", title:"إدارة المخزون والمواد", href:"chapters/chapter-10-lesson.html"},
  {num:11, key:"ch11", title:"إدارة الصيانة والسلامة المهنية", href:"chapters/chapter-11-lesson.html"},
  {num:12, key:"ch12", title:"نظم التصنيع المتقدمة", href:"chapters/chapter-12-lesson.html"},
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
