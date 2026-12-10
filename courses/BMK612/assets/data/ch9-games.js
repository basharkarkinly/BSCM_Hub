/* داتا ألعاب الفصل 9: قبل ما تبلّش، ركّب التعريف، صياد الكلمات، الشات، لاقي الكلمة الغلط، وألعاب الفصل الخاصة */
const CH9_GAMES = {
 "warmup": [
  {
   "en": "escalation",
   "ar": "تصاعد"
  },
  {
   "en": "mark-up",
   "ar": "هامش / زيادة سعر"
  },
  {
   "en": "skimming",
   "ar": "كشط (سعر عالي)"
  },
  {
   "en": "penetration",
   "ar": "اختراق (سعر قليل)"
  },
  {
   "en": "barter",
   "ar": "مقايضة"
  },
  {
   "en": "offset",
   "ar": "أوفست / تعويض"
  },
  {
   "en": "ship's rail",
   "ar": "حافة السفينة"
  },
  {
   "en": "duty",
   "ar": "رسم جمركي"
  },
  {
   "en": "dumping",
   "ar": "إغراق"
  },
  {
   "en": "unauthorized",
   "ar": "غير مرخّص"
  }
 ],
 "builddef": [
  {
   "title": "تعريف Price escalation",
   "page": 168,
   "chunks": [
    "Price escalation:",
    "disproportionate difference in price",
    "between the exporting country",
    "and the importing country",
    "due to added costs incurred",
    "as a result of moving goods",
    "from one country to another."
   ],
   "ar": "فرق كبير بالسعر بين البلدين بسبب تكاليف نقل البضاعة."
  },
  {
   "title": "تعريف Countertrade",
   "page": 173,
   "chunks": [
    "Countertrade deals represent",
    "a less conventional form",
    "of trading arrangement",
    "where payments, either partially or in full,",
    "are made in the form",
    "of goods and services."
   ],
   "ar": "الدفع جزئياً أو كلياً ببضائع وخدمات."
  },
  {
   "title": "تعريف Dumping (GATT 1979)",
   "page": 178,
   "chunks": [
    "the sale of an imported product",
    "at a price lower",
    "than that normally charged",
    "in a domestic market",
    "or country of origin."
   ],
   "ar": "بيع المستورد بأقل من سعرو العادي ببلدو."
  }
 ],
 "hunt": {
  "items": [
   {
    "s": "Reach a segment that is relatively price insensitive and willing to pay a premium price.",
    "keys": [
     "price insensitive",
     "premium"
    ],
    "options": [
     "Skimming",
     "Penetration",
     "Cost-plus",
     "Dumping"
    ],
    "answer": 0
   },
   {
    "s": "Deliberately offering products at low prices to capture market share.",
    "keys": [
     "low prices",
     "market share"
    ],
    "options": [
     "Penetration",
     "Skimming",
     "Market holding",
     "Transfer at cost"
    ],
    "answer": 0
   },
   {
    "s": "Each delivery in an exchange is paid for in cash.",
    "keys": [
     "paid for in cash"
    ],
    "options": [
     "Counter purchase",
     "Simple barter",
     "Clearing agreement",
     "Buyback"
    ],
    "answer": 0
   },
   {
    "s": "Supplier takes payment in the form of the plant's output.",
    "keys": [
     "plant's output"
    ],
    "options": [
     "Compensation trade (buyback)",
     "Offset",
     "Switch trading",
     "Barter"
    ],
    "answer": 0
   },
   {
    "s": "A third party steps in when one party won't accept all the goods.",
    "keys": [
     "third party"
    ],
    "options": [
     "Switch trading",
     "Clearing agreement",
     "Counter purchase",
     "Offset"
    ],
    "answer": 0
   },
   {
    "s": "The international division is charged the same as any buyer outside the firm.",
    "keys": [
     "same as any buyer outside"
    ],
    "options": [
     "Arm's length",
     "Transfer at cost",
     "Cost plus",
     "Rigid cost-plus"
    ],
    "answer": 0
   },
   {
    "s": "Aims at eliminating the competition to monopolize the market.",
    "keys": [
     "eliminating the competition"
    ],
    "options": [
     "Predatory dumping",
     "Tactical dumping",
     "Over-capacity dumping",
     "Government-supported dumping"
    ],
    "answer": 0
   },
   {
    "s": "Local subsidiaries set prices with no coordination; lack of headquarters control.",
    "keys": [
     "no coordination",
     "headquarters control"
    ],
    "options": [
     "Polycentric pricing",
     "Ethnocentric pricing",
     "Geocentric pricing",
     "Cost-plus"
    ],
    "answer": 0
   }
  ]
 },
 "wrong": {
  "items": [
   {
    "s": "A strengthening of the home-country currency is favorable for the typical exporter.",
    "wrong": "favorable",
    "right": "unfavorable",
    "page": 166
   },
   {
    "s": "To safeguard against inflation, companies should lengthen credit terms.",
    "wrong": "lengthen",
    "right": "Shorten",
    "page": 167
   },
   {
    "s": "Ethnocentric pricing is a high-risk strategy because the firm takes the exchange rate risk.",
    "wrong": "high-risk",
    "right": "low-risk (the buyer takes the risk)",
    "page": 170
   },
   {
    "s": "IKEA takes a geocentric approach to pricing.",
    "wrong": "geocentric",
    "right": "polycentric",
    "page": 170
   },
   {
    "s": "Skimming pricing is the most commonly used international pricing strategy.",
    "wrong": "Skimming",
    "right": "Cost-plus",
    "page": 173
   },
   {
    "s": "Rigid cost-plus pricing is frequently used by experienced exporters.",
    "wrong": "Rigid",
    "right": "Flexible",
    "page": 173
   },
   {
    "s": "Barter is a one-time direct and simultaneous exchange of products of equal value.",
    "wrong": null,
    "right": null,
    "page": 174
   },
   {
    "s": "Tactical dumping is most likely to cause destructive injury to the country where the product is dumped.",
    "wrong": "Tactical",
    "right": "Predatory",
    "page": 179
   }
  ]
 },
 "chat": {
  "title": "☕ صفقات «هاديا» برّا — شو نوع الصفقة؟",
  "intro": "مدير التصدير عم يحكي عن صفقات الشهر.",
  "options": [
   "Simple barter",
   "Counter purchase",
   "Offset",
   "Compensation trade (buyback)",
   "Switch trading",
   "Clearing agreement"
  ],
  "ask": "هالصفقة أي نوع من التجارة المتكافئة؟",
  "msgs": [
   {
    "who": "أبو سليم",
    "av": "🧔",
    "text": "بعنا 10 طن قهوة لتاجر بالبصرة، وأخدنا بدالها تمر بنفس القيمة، مرة وحدة وبنفس الوقت.",
    "answer": 0,
    "why": "تبادل مباشر لمرة وحدة بنفس القيمة بلا مصاري = Barter."
   },
   {
    "who": "رنا",
    "av": "👩",
    "text": "بنبيع للمورّد الهندي كاش، وبالمقابل تعهّدنا نشتري منو هيل كاش بنفس المبلغ على سنة.",
    "answer": 1,
    "why": "كل شحنة بتندفع كاش مع تعهّد بالشراء = Counter purchase."
   },
   {
    "who": "سامر",
    "av": "🧑",
    "text": "الحكومة هناك قالت: إذا بدكن تبيعوا، لازم تجمّعوا ماكينات التحميص عنا وتشتروا أكياس محلية.",
    "answer": 2,
    "why": "تصنيع/تجميع محلي وشراء مكونات محلية مقابل حق البيع = Offset."
   },
   {
    "who": "لين",
    "av": "👩‍💼",
    "text": "بنينا محمصة بكينيا بدفعة مقدمة، وباقي حقنا منتقبّضو بن من إنتاجها على 10 سنين.",
    "answer": 3,
    "why": "معمل مقابل إنتاجو لسنين = Buyback."
   },
   {
    "who": "كريم",
    "av": "👨‍🍳",
    "text": "ما بدنا كل التمر، فدخل بنك بدبي واشترى الباقي منا.",
    "answer": 4,
    "why": "طرف تالت بيشتري الباقي = Switch trading."
   },
   {
    "who": "هبة",
    "av": "👩‍🎨",
    "text": "حكومتين فتحوا حسابات ببنوكن المركزية وعم يتبادلوا بوحدات حساب، والفرق آخر السنة بيتسدّد بضاعة.",
    "answer": 5,
    "why": "بين حكومتين بلا عملة = Clearing agreement."
   }
  ]
 }
};
