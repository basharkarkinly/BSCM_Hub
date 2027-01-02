const COURSE_TITLE = "BEC401 — تاريخ الفكر الاقتصادي";
const COURSE_CHAPTERS = [
  {num:1, key:"ch1", title:"بواكير الفكر الاقتصادي: من العصور القديمة حتى القرون الوسطى", href:"chapters/chapter-1-lesson.html"},
  {num:2, key:"ch2", title:"الفكر الاقتصادي في مرحلة الانتقال: القمرية والميركانتيلية", href:"chapters/chapter-2-lesson.html"},
  {num:3, key:"ch3", title:"بدايات نشوء الأنظمة الفكرية الاقتصادية: كانتيون والفيزيوقراطية وهيوم", href:"chapters/chapter-3-lesson.html"},
  {num:4, key:"ch4", title:"الاقتصاد الكلاسيكي (المدرسة الاقتصادية التقليدية)", href:"chapters/chapter-4-lesson.html"},
  {num:5, key:"ch5", title:"الفكر الاقتصادي المعارض للكلاسيكية (التاريخية والإصلاحية والماركسية)", href:"chapters/chapter-5-lesson.html"},
  {num:6, key:"ch6", title:"نشوء الاقتصاد النيوكلاسيكي (المدرسة الحدية ومدرسة التوازن العام)", href:"chapters/chapter-6-lesson.html"},
  {num:7, key:"ch7", title:"الفكر الاقتصادي النيوكلاسيكي: مارشال وباريتو وفيشر", href:"chapters/chapter-7-lesson.html"},
  {num:8, key:"ch8", title:"كينز والثورة الكينزية", href:"chapters/chapter-8-lesson.html"},
  {num:9, key:"ch9", title:"المدارس الحديثة والمعاصرة في الفكر الاقتصادي", href:"chapters/chapter-9-lesson.html"}
];
const COURSE_EXTRA_LINKS = [
  {title:"📝 الامتحان النهائي الشامل (50 سؤال)", href:"pages/final-exam.html"},
  {title:"🧭 المرجع السريع ولعبة الوصل", href:"pages/quick-reference.html"},
  {title:"🌙 مراجعة ليلة الامتحان", href:"pages/exam-night.html"},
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
