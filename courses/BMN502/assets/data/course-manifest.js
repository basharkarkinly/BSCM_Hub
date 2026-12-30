const COURSE_TITLE = "BMN502 — إدارة التفاوض";
const COURSE_CHAPTERS = [
  {num:1, key:"ch1", title:"مدخل إلى مفهوم التفاوض — Introducing Negotiation Concept (مدخل إلى مفهوم التفاوض)", href:"chapters/chapter-1-lesson.html"},
  {num:2, key:"ch2", title:"مفاهيم أساسية في التفاوض — Key Concepts in Negotiation (مفاهيم أساسية في التفاوض)", href:"chapters/chapter-2-lesson.html"},
  {num:3, key:"ch3", title:"مقاربات وأنواع التفاوض — Negotiation Approaches and Types (مقاربات وأنواع التفاوض)", href:"chapters/chapter-3-lesson.html"},
  {num:4, key:"ch4", title:"مكونات التفاوض — Components of Negotiation (مكونات التفاوض)", href:"chapters/chapter-4-lesson.html"},
  {num:5, key:"ch5", title:"نماذج التفاوض والألعاب — Negotiation Models and Games (نماذج التفاوض والألعاب)", href:"chapters/chapter-5-lesson.html"},
  {num:6, key:"ch6", title:"عملية التفاوض ومراحلها — Negotiation Process and Stages (عملية التفاوض ومراحلها)", href:"chapters/chapter-6-lesson.html"},
  {num:7, key:"ch7", title:"تكتيكات واستراتيجيات عملية التفاوض — Tactics and Strategies of Negotiation Process (تكتيكات واستراتيجيات عملية التفاوض)", href:"chapters/chapter-7-lesson.html"},
  {num:8, key:"ch8", title:"مهارات التفاوض — Negotiation Skills (مهارات التفاوض)", href:"chapters/chapter-8-lesson.html"},
  {num:9, key:"ch9", title:"قضايا الثقافات والتفاوض — Cultures Issues and Negotiation (قضايا الثقافات والتفاوض)", href:"chapters/chapter-9-lesson.html"},
  {num:10, key:"ch10", title:"التفاوض والأزمات — Negotiation and Crises (التفاوض والأزمات)", href:"chapters/chapter-10-lesson.html"},
  {num:11, key:"ch11", title:"حالات دراسية في التفاوض — Case Studies in Negotiation (حالات دراسية في التفاوض)", href:"chapters/chapter-11-lesson.html"},
];
const COURSE_EXTRA_LINKS = [
  {title:"📝 الامتحان النهائي الشامل (50 سؤال)", href:"pages/final-exam.html"},
  {title:"🤝 المرجع السريع ولعبة الوصل", href:"pages/quick-reference.html"},
  {title:"🧩 رتّب المراحل", href:"pages/order-stages.html"},
];
function computeChapterUnlockStatus(){
  let member=false;
  try{const s=window.SCAuth&&SCAuth.getSession();member=!!(s&&s.token);}catch(e){}
  return COURSE_CHAPTERS.map((ch,i)=>{const state=getChapterState(ch.key);const active=member||i===0;
    return {...ch,active,passed:active&&!!state.passed,attempted:active&&state.attempts>0};});
}
