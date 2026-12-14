// إعدادات الموقع — عدّل هالقيم فقط
window.SC_CONFIG = {
  // رابط الـ Web App بعد النشر من Apps Script (ينتهي بـ /exec)
  API_URL: "https://script.google.com/macros/s/AKfycbxDXKsYorHj5FUM2zEdKIcyBH0cL-Y8jDBPp9pfNOcrSb-GJPecX0ZmWKliRusJqu0A/exec",
  // اتركه فاضي لإخفاء زر غوغل حالياً
  GOOGLE_CLIENT_ID: "142441825704-6jg03gb655dsh3kkk3r1utkgr74k26sl.apps.googleusercontent.com",
  // رقم نسخة الخصوصية وشروط الاستخدام. ارفعو (2، 3...) لما تعدّل assets/policy.js تعديل جوهري،
  // وكل طالب بيوافق من جديد عند أول دخول. التعديلات البسيطة ما بتحتاج تغيّرو.
  TERMS_VERSION: 3,
  // احتفال بالموقع (assets/celebrate.js). بيختفي لحالو بعد until.
  // popup: نافذة بنص الشاشة مرة وحدة بكل جهاز + ألعاب نارية (بدونها: شريط بالصفحة الرئيسية متل احتفال الـ100).
  // لاحتفال جديد غيّر id (حتى تطلع من جديد)، أو امسح الكتلة كلها لتوقفو.
  CELEBRATION: {
    id: "500",
    until: "2026-12-22T21:00:00Z",   // 8 أيام: لآخر يوم 22/12 بتوقيت دمشق
    popup: {
      label: "احتفال 500 طالب",
      kick: "Support Channel · كانون الأول 2026",
      num: "500",
      title: "🎉 صرنا 500 طالب وطالبة!",
      sub: "بأقل من شهر صرنا من 100 لـ 500<br>شكراً إلكن من القلب 💛",
      road: '<span>100</span><i></i><span class="now">500 ✓</span><i></i><b>1000 🚀</b>',
      hero: {
        badge: "🏅 سفيرة الدعم",
        title: "مبروك يا هبة! 🎉",
        stars: 100,
        invites: 44,
        note: "وهبة طبّقت الشعار بالحرف،<br>لهيك بتستحق وسام «سفيرة الدعم» 🏅"
      }
    },
    share: "صرنا 500 طالب على Support Channel 🎉 منصة مجانية بتشرح موادنا بلهجتنا: شرح بسيط، وأسئلة دورات، وامتحانات فصل فصل 👌 تعا كون منّا، وخلّينا نوصل لـ 1000 🚀"
  }
};
