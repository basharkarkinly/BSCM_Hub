const CH2_GAMES = {
 "warmup": [
  {
   "en": "pure / partial",
   "ar": "خالصة / جزئية"
  },
  {
   "en": "fulfillment",
   "ar": "تنفيذ الطلب"
  },
  {
   "en": "brick-and-mortar",
   "ar": "فيزيائي بحت"
  },
  {
   "en": "virtual",
   "ar": "افتراضي"
  },
  {
   "en": "marketplace",
   "ar": "سوق / مكان بيع"
  },
  {
   "en": "ubiquity",
   "ar": "انتشار بكل مكان ووقت"
  },
  {
   "en": "richness",
   "ar": "غنى المحتوى"
  },
  {
   "en": "density",
   "ar": "كثافة"
  },
  {
   "en": "transparency",
   "ar": "شفافية"
  },
  {
   "en": "customization",
   "ar": "تخصيص المنتج"
  }
 ],
 "builddef": [
  {
   "title": "تعريف Electronic Commerce",
   "page": 32,
   "chunks": [
    "Electronic commerce refers to",
    "using the Internet and other networks",
    "to purchase, sell, transport, or trade",
    "data, goods, or services."
   ],
   "ar": "التجارة الإلكترونية: استخدام الإنترنت وشبكات أخرى لشراء وبيع ونقل أو تبادل بيانات وبضائع وخدمات."
  },
  {
   "title": "تعريف Intranet",
   "page": 34,
   "chunks": [
    "An intranet is",
    "a corporate or government internal network",
    "that uses Internet tools,",
    "such as Web browsers",
    "and Internet protocols."
   ],
   "ar": "الإنترانت: شبكة داخلية لشركة أو حكومة تستخدم أدوات الإنترنت مثل المتصفحات والبروتوكولات."
  },
  {
   "title": "تعريف Information Density",
   "page": 45,
   "chunks": [
    "Information density is",
    "the total amount and quality of information",
    "available to all market participants,",
    "consumers, and merchants alike."
   ],
   "ar": "كثافة المعلومات: الكمية الكلية وجودة المعلومات المتاحة لكل أطراف السوق، زبائن وتجار."
  }
 ],
 "hunt": {
  "items": [
   {
    "s": "All three activities — ordering and payments, fulfillment, and delivery — are digital.",
    "keys": [
     "All three activities",
     "are digital"
    ],
    "options": [
     "Partial EC",
     "Pure EC",
     "No EC",
     "Brick-and-mortar"
    ],
    "answer": 1
   },
   {
    "s": "People use the Internet to sell products or services to organizations.",
    "keys": [
     "sell",
     "to organizations"
    ],
    "options": [
     "B2C",
     "C2C",
     "C2B",
     "B2E"
    ],
    "answer": 2
   },
   {
    "s": "Online activities and communications by parties working to attain the same goal.",
    "keys": [
     "same goal"
    ],
    "options": [
     "Collaborative Commerce",
     "Intrabusiness EC",
     "B2E",
     "E-Government"
    ],
    "answer": 0
   },
   {
    "s": "It is available just about everywhere, at all times.",
    "keys": [
     "everywhere, at all times"
    ],
    "options": [
     "Richness",
     "Ubiquity",
     "Global Reach",
     "Interactivity"
    ],
    "answer": 1
   },
   {
    "s": "The complexity and content of a message.",
    "keys": [
     "complexity and content"
    ],
    "options": [
     "Information Density",
     "Universal Standards",
     "Richness",
     "Personalization"
    ],
    "answer": 2
   },
   {
    "s": "Targeting marketing messages to specific individuals by name, interests, and past purchases.",
    "keys": [
     "specific individuals",
     "past purchases"
    ],
    "options": [
     "Customization",
     "Personalization",
     "Price Transparency",
     "Social Technology"
    ],
    "answer": 1
   }
  ]
 },
 "chat": {
  "title": "اجتماع ديبة",
  "intro": "فريق ديبة عم يصنّف معاملات اليوم. اختر التصنيف الصح لكل رسالة.",
  "options": [
   "B2B",
   "B2C",
   "C2C",
   "B2E"
  ],
  "msgs": [
   {
    "who": "ديبة",
    "av": "🌿",
    "text": "طلبت تغليفاً من الشركة المورّدة.",
    "answer": 0,
    "why": "شركة لشركة = B2B."
   },
   {
    "who": "مسؤولة الطلبات",
    "av": "📦",
    "text": "زبونة اشترت صابون غار من المتجر.",
    "answer": 1,
    "why": "شركة لمتسوقة فرد = B2C."
   },
   {
    "who": "مسؤولة التسويق",
    "av": "📣",
    "text": "زبونتين تبادلوا حرفاً يدوية على المنصة.",
    "answer": 2,
    "why": "مستهلكة لمستهلكة = C2C."
   },
   {
    "who": "ديبة",
    "av": "🌿",
    "text": "بعتت جداول التوصيل لموظفينا المتنقلين.",
    "answer": 3,
    "why": "شركة لموظفيها = B2E."
   },
   {
    "who": "المحاسبة",
    "av": "🧾",
    "text": "مطعم طلب زيت زيتون بالجملة منا.",
    "answer": 0,
    "why": "شركة تشتري من شركة = B2B."
   }
  ]
 },
 "wrong": {
  "items": [
   {
    "s": "B2C refers to transactions between and among organizations.",
    "wrong": "B2C",
    "right": "B2B",
    "page": 40
   },
   {
    "s": "An extranet is a corporate internal network.",
    "wrong": "extranet",
    "right": "intranet",
    "page": 34
   },
   {
    "s": "Richness is the total amount and quality of information available to all market participants.",
    "wrong": "Richness",
    "right": "Information density",
    "page": 45
   },
   {
    "s": "E-commerce needs to maintain a large number of employees.",
    "wrong": "E-commerce",
    "right": "Traditional commerce",
    "page": 35
   },
   {
    "s": "Personalization means changing the delivered product based on user preferences.",
    "wrong": "Personalization",
    "right": "Customization",
    "page": 45
   },
   {
    "s": "Virtual organizations are purely physical old-economy companies.",
    "wrong": "Virtual",
    "right": "Brick-and-mortar",
    "page": 33
   }
  ]
 }
};
