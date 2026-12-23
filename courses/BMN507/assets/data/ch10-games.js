const CH10_GAMES = {
 "warmup": [
  {
   "en": "Opt-In Audience",
   "ar": "جمهور وافق على الاستقبال"
  },
  {
   "en": "Spam",
   "ar": "بريد مزعج"
  },
  {
   "en": "Personalization",
   "ar": "الشخصنة"
  },
  {
   "en": "Promotional Email",
   "ar": "إيميل ترويجي"
  },
  {
   "en": "Relational Email",
   "ar": "إيميل علائقي"
  },
  {
   "en": "Transactional Email",
   "ar": "إيميل معاملاتي"
  },
  {
   "en": "Social Media Marketing",
   "ar": "التسويق عبر السوشيال ميديا"
  },
  {
   "en": "Social Marketing",
   "ar": "التسويق الاجتماعي"
  },
  {
   "en": "Fan Acquisition",
   "ar": "اكتساب المعجبين"
  },
  {
   "en": "Engagement",
   "ar": "الانخراط"
  }
 ],
 "builddef": [
  {
   "title": "تعريف Spam",
   "page": 209,
   "chunks": [
    "unsolicited",
    "commercial e-mail",
    "to a mass audience",
    "that has not expressed interest"
   ],
   "ar": "إيميل تجاري غير مرغوب لجمهور واسع لم يعبّر عن اهتمام"
  },
  {
   "title": "تعريف e-CRM",
   "page": 215,
   "chunks": [
    "use of the Internet",
    "and IT applications",
    "to manage",
    "customer relationships"
   ],
   "ar": "استخدام الإنترنت وتطبيقات تقنية المعلومات لإدارة علاقات الزبائن"
  },
  {
   "title": "تعريف Brand",
   "page": 213,
   "chunks": [
    "sum of the characteristics",
    "of a product or service",
    "perceived by a user"
   ],
   "ar": "مجموع خصائص المنتج أو الخدمة كما يدركها المستخدم"
  }
 ],
 "hunt": {
  "items": [
   {
    "s": "Free content: welcomes, newsletters, surveys and contest announcements.",
    "keys": [
     "Free content",
     "newsletters"
    ],
    "options": [
     "Relational emails",
     "Transactional emails",
     "Amplification",
     "Customer retention"
    ],
    "answer": 0
   },
   {
    "s": "Sent in response to an action: order confirmation, shipping notification.",
    "keys": [
     "in response to an action"
    ],
    "options": [
     "Relational emails",
     "Transactional emails",
     "Amplification",
     "Customer retention"
    ],
    "answer": 1
   },
   {
    "s": "Encouraging visitors to share Likes and comments with friends.",
    "keys": [
     "share",
     "with friends"
    ],
    "options": [
     "Relational emails",
     "Transactional emails",
     "Amplification",
     "Customer retention"
    ],
    "answer": 2
   },
   {
    "s": "Turning one-time customers into repeat-purchase customers.",
    "keys": [
     "one-time",
     "repeat-purchase"
    ],
    "options": [
     "Relational emails",
     "Transactional emails",
     "Amplification",
     "Customer retention"
    ],
    "answer": 3
   },
   {
    "s": "Small files written to the hard drive, used to personalize on return.",
    "keys": [
     "Small files",
     "hard drive"
    ],
    "options": [
     "Cookies",
     "Relational emails",
     "Transactional emails",
     "Amplification"
    ],
    "answer": 0
   },
   {
    "s": "Promise provided by online communities.",
    "keys": [
     "online communities"
    ],
    "options": [
     "Relational emails",
     "Belonging",
     "Transactional emails",
     "Amplification"
    ],
    "answer": 1
   }
  ]
 },
 "chat": {
  "title": "اجتماع ديبة",
  "intro": "فريق ديبة عم يصنّف الإيميلات وخطوات العلاقة. اختر الصح لكل رسالة.",
  "options": [
   "Promotional",
   "Relational",
   "Transactional",
   "Extension"
  ],
  "msgs": [
   {
    "who": "ديبة",
    "av": "🌿",
    "text": "نشرة مجانية: كيف تحفظ زيت الزيتون؟",
    "answer": 1,
    "why": "قيمة مجانية لبناء علاقة = علائقي."
   },
   {
    "who": "مسؤولة التسويق",
    "av": "📣",
    "text": "خصم 20% على سلة الهدايا هالأسبوع.",
    "answer": 0,
    "why": "عرض للبيع = ترويجي."
   },
   {
    "who": "مسؤولة الطلبات",
    "av": "📦",
    "text": "تم تأكيد طلبك وانشحن اليوم.",
    "answer": 2,
    "why": "رد على فعل = معاملاتي والأعلى فتحاً."
   },
   {
    "who": "ديبة",
    "av": "🌿",
    "text": "عرضنا صابون غار مع الزيت لزبونة دائمة.",
    "answer": 3,
    "why": "بيع متقاطع بيوسّع العلاقة = extension."
   },
   {
    "who": "خدمة الزباين",
    "av": "💬",
    "text": "بعتنا مقالاً مجانياً عن الحرف السورية.",
    "answer": 1,
    "why": "محتوى مجاني = علائقي."
   }
  ]
 },
 "wrong": {
  "items": [
   {
    "s": "E-mail works well for acquiring new customers but poorly for maintaining relationships.",
    "wrong": "acquiring new customers but poorly for maintaining relationships",
    "right": "It works well for maintaining relationships, poorly for acquiring.",
    "page": 209
   },
   {
    "s": "Transactional emails have the lowest open rates.",
    "wrong": "lowest",
    "right": "They have the highest open rates.",
    "page": 211
   },
   {
    "s": "Unique visitors measure engagement.",
    "wrong": "engagement",
    "right": "They measure reach; engagement is involvement intensity/time.",
    "page": 212
   },
   {
    "s": "e-CRM elements are search, revenue, loyalty and satisfaction.",
    "wrong": "search, revenue, loyalty and satisfaction",
    "right": "Selection, acquisition, retention, extension.",
    "page": 216
   },
   {
    "s": "Belonging is provided by personalization services.",
    "wrong": "personalization services",
    "right": "Belonging comes from online communities.",
    "page": 214
   },
   {
    "s": "Cookies extract hidden predictive information statistically.",
    "wrong": "Cookies",
    "right": "Data mining does that; cookies personalize on return.",
    "page": 221
   }
  ]
 }
};
