/* داتا ألعاب الفصل 3: قبل ما تبلّش، ركّب التعريف، صياد الكلمات، الشات، لاقي الكلمة الغلط، وألعاب الفصل الخاصة */
const CH3_GAMES = {
 "warmup": [
  {
   "en": "sovereignty",
   "ar": "سيادة"
  },
  {
   "en": "compensation",
   "ar": "تعويض"
  },
  {
   "en": "seizure",
   "ar": "استيلاء"
  },
  {
   "en": "repatriation of profits",
   "ar": "تحويل الأرباح للبلد الأم"
  },
  {
   "en": "upheaval",
   "ar": "انتفاضة / اضطراب"
  },
  {
   "en": "adversaries",
   "ar": "خصوم"
  },
  {
   "en": "precedent",
   "ar": "سابقة قضائية"
  },
  {
   "en": "binding",
   "ar": "ملزم"
  },
  {
   "en": "unauthorized",
   "ar": "غير مخوّل / بلا إذن"
  },
  {
   "en": "consent",
   "ar": "موافقة"
  }
 ],
 "builddef": [
  {
   "title": "تعريف Political risk",
   "page": 51,
   "chunks": [
    "Political risk is",
    "the risk of loss",
    "when investing in a given country",
    "caused by changes",
    "in a country's political structure or policies,",
    "such as tax laws, tariffs,",
    "expropriation of assets,",
    "or restriction in repatriation of profits."
   ],
   "ar": "خطر الخسارة بسبب تغيّر بنية البلد السياسية أو سياساتو."
  },
  {
   "title": "تعريف Patent",
   "page": 64,
   "chunks": [
    "A patent is",
    "a formal legal document",
    "that gives an inventor",
    "the exclusive right",
    "to make, use, and sell an invention",
    "for a specified period of time."
   ],
   "ar": "براءة الاختراع حق حصري لفترة محددة."
  },
  {
   "title": "تعريف Trade sanctions",
   "page": 61,
   "chunks": [
    "Trade sanctions are",
    "governmental actions",
    "that distort the free flow of trade",
    "in goods, services, or ideas",
    "for adversarial and political,",
    "rather than strictly economic, purposes."
   ],
   "ar": "إجراءات حكومية بتعطّل التجارة لأهداف سياسية."
  }
 ],
 "hunt": {
  "items": [
   {
    "s": "A government takes ownership of a property without compensation.",
    "keys": [
     "without compensation"
    ],
    "options": [
     "Confiscation",
     "Expropriation",
     "Nationalization",
     "Domestication"
    ],
    "answer": 0
   },
   {
    "s": "There is some compensation, though not necessarily just compensation.",
    "keys": [
     "some compensation"
    ],
    "options": [
     "Confiscation",
     "Expropriation",
     "Nationalization",
     "Domestication"
    ],
    "answer": 1
   },
   {
    "s": "Foreign companies hand over control and ownership to the nationals.",
    "keys": [
     "to the nationals"
    ],
    "options": [
     "Confiscation",
     "Expropriation",
     "Nationalization",
     "Domestication"
    ],
    "answer": 3
   },
   {
    "s": "An instant upheaval on a massive scale against a regime.",
    "keys": [
     "instant upheaval"
    ],
    "options": [
     "Turmoil",
     "Internal war",
     "Conspiracy",
     "Sanctions"
    ],
    "answer": 0
   },
   {
    "s": "These systems reduce the volume of imports accepted by a country.",
    "keys": [
     "reduce the volume"
    ],
    "options": [
     "Tariffs",
     "Quota systems",
     "Voluntary restraint agreements",
     "Exchange controls"
    ],
    "answer": 1
   },
   {
    "s": "Every circumstance is clearly spelt out, with a strict and literal interpretation of law.",
    "keys": [
     "clearly spelt out"
    ],
    "options": [
     "Common law",
     "Civil law",
     "Islamic law",
     "International law"
    ],
    "answer": 1
   },
   {
    "s": "Disputes are decided by reliance on past judicial decisions, a concept called stare decisis.",
    "keys": [
     "past judicial decisions"
    ],
    "options": [
     "Common law",
     "Civil law",
     "Private international law",
     "Jurisdiction"
    ],
    "answer": 0
   },
   {
    "s": "Commercial use without the owner's consent with the intent of confusing or deceiving the public.",
    "keys": [
     "without the owner's consent"
    ],
    "options": [
     "Piracy",
     "Counterfeiting",
     "Infringement",
     "Copyright"
    ],
    "answer": 2
   }
  ]
 },
 "wrong": {
  "items": [
   {
    "s": "Nations with advanced stages of economic development declare that any practice that restrains free trade is legal.",
    "wrong": "legal.",
    "right": "illegal",
    "page": 51
   },
   {
    "s": "Expropriation is the process of a government's taking ownership of a property without compensation.",
    "wrong": "Expropriation",
    "right": "Confiscation",
    "page": 51
   },
   {
    "s": "In civil-law countries, disputes are decided by reliance on the authority of past judicial decisions.",
    "wrong": "civil-law",
    "right": "common-law",
    "page": 63
   },
   {
    "s": "It has been estimated that 90 percent of the foreign cigarettes sold in China are smuggled in.",
    "wrong": null,
    "right": null,
    "page": 60
   },
   {
    "s": "Tariffs reduce the volume of imports accepted by a country.",
    "wrong": "Tariffs",
    "right": "Quota systems",
    "page": 59
   },
   {
    "s": "Nationalization generally affects a single company rather than a whole industry.",
    "wrong": "single",
    "right": "whole industry (not single company)",
    "page": 52,
    "why": "الصح: affects a whole industry rather than only a single company."
   },
   {
    "s": "EU countries gave up their currencies in exchange for improved market access.",
    "wrong": null,
    "right": null,
    "page": 51
   },
   {
    "s": "History indicates that sanctions are almost always successful in reaching desired goals.",
    "wrong": "successful",
    "right": "unsuccessful",
    "page": 61
   },
   {
    "s": "Piracy is the unauthorized copying and production of a product.",
    "wrong": "Piracy",
    "right": "Counterfeiting",
    "page": 64
   },
   {
    "s": "In a single-party-dominant country, government policies tend to be unstable and unpredictable.",
    "wrong": "unstable",
    "right": "stable (and predictable)",
    "page": 61
   }
  ]
 },
 "chat": {
  "title": "☕ مكالمات طارئة لمكتب «هاديا» القانوني — شو نوع المشكلة؟",
  "intro": "مدير الشؤون القانونية عم يستقبل مكالمات من الفروع.",
  "options": [
   "Exchange controls",
   "Market control",
   "Price control",
   "Labor control",
   "Tax control"
  ],
  "ask": "المشكلة من أي نوع من المخاطر الاقتصادية؟",
  "msgs": [
   {
    "who": "فرع بلد أ",
    "av": "📞",
    "text": "البنك المركزي منعنا نحوّل الأرباح بالدولار للمركز، ونستورد قطع غيار المكنات صار بدو موافقات.",
    "answer": 0,
    "why": "منع إرجاع الأرباح + تقييد استيراد قطع الغيار = Exchange controls."
   },
   {
    "who": "فرع بلد ب",
    "av": "📞",
    "text": "الحكومة حددت سعر أعلى للقهوة والسكر لأنو التضخم عالي.",
    "answer": 2,
    "why": "تحديد أسعار المنتجات الأساسية = Price control."
   },
   {
    "who": "فرع بلد ج",
    "av": "📞",
    "text": "النقابة ضغطت عالحكومة وطلع قانون بيمنع أي تسريح بالشركات الأجنبية.",
    "answer": 3,
    "why": "قوة النقابات = Labor control."
   },
   {
    "who": "فرع بلد د",
    "av": "📞",
    "text": "فجأة رفعوا الضريبة علينا بس لأننا شركة أجنبية ناجحة، ومخالفين الاتفاق.",
    "answer": 4,
    "why": "ضريبة لتتحكم بالاستثمار الأجنبي = Tax control (political risk)."
   },
   {
    "who": "فرع بلد هـ",
    "av": "📞",
    "text": "ما بيسمحولنا نبيع للجهات الحكومية أبداً، بس للشركات المحلية.",
    "answer": 1,
    "why": "منع الأجانب من سوق معيّن = Market control."
   }
  ]
 }
};
