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
    id: "1000",
    until: "2027-01-10T20:00:00Z",   // لآخر يوم 10 كانون الثاني 2027 بتوقيت دبي
    game1000: true   // بطاقة تخمين رقم التسجيل لأول 1000 مسجل (assets/celebrate.js + server/Celebrate.gs)
  }
};
