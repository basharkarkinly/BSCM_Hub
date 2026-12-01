// إعدادات الموقع — عدّل هالقيم فقط
window.SC_CONFIG = {
  // رابط الـ Web App بعد النشر من Apps Script (ينتهي بـ /exec)
  API_URL: "https://script.google.com/macros/s/AKfycbxDXKsYorHj5FUM2zEdKIcyBH0cL-Y8jDBPp9pfNOcrSb-GJPecX0ZmWKliRusJqu0A/exec",
  // اتركه فاضي لإخفاء زر غوغل حالياً
  GOOGLE_CLIENT_ID: "142441825704-6jg03gb655dsh3kkk3r1utkgr74k26sl.apps.googleusercontent.com",
  // رقم نسخة الخصوصية وشروط الاستخدام. ارفعو (2، 3...) لما تعدّل assets/policy.js تعديل جوهري،
  // وكل طالب بيوافق من جديد عند أول دخول. التعديلات البسيطة ما بتحتاج تغيّرو.
  TERMS_VERSION: 3,
  // احتفال بالموقع (assets/celebrate.js): ألعاب نارية مرة بكل جهاز + شريط بالصفحة الرئيسية.
  // بيختفي لحالو بعد until. لاحتفال جديد غيّر id (حتى تطلع الألعاب النارية من جديد)، أو امسح الكتلة كلها لتوقفو.
  CELEBRATION: {
    id: "100",
    until: "2026-12-08T21:00:00Z",
    title: "🎉 حققنا أول أهدافنا القريبة: صرنا <b><bdi dir=\"ltr\">100+</bdi> طالب</b> ببداية كانون الأول!",
    sub: "شكراً إلكن ولمحبتكن 💛 وهلق عالـ 200 🚀",
    share: "صرنا 100+ طالب على Support Channel 🎉 منصة مجانية بتشرح موادنا بلهجتنا: شرح بسيط، وأسئلة دورات، وامتحانات فصل فصل 👌 تعا كون منّا، وخلّينا نوصل لـ 200 🚀"
  }
};
