/* داتا ألعاب الفصل 7: قبل ما تبلّش، ركّب التعريف، صياد الكلمات، الشات، لاقي الكلمة الغلط، وألعاب الفصل الخاصة */
const CH7_GAMES = {
 "warmup": [
  {
   "en": "entry mode",
   "ar": "طريقة الدخول"
  },
  {
   "en": "resource commitment",
   "ar": "التزام بالموارد"
  },
  {
   "en": "perishability",
   "ar": "قابلية التلف"
  },
  {
   "en": "prohibitive",
   "ar": "مرتفع لدرجة المنع"
  },
  {
   "en": "licensor / licensee",
   "ar": "المرخِّص / المرخَّص له"
  },
  {
   "en": "royalties",
   "ar": "إتاوات"
  },
  {
   "en": "franchisee",
   "ar": "صاحب الفرع (الممنوح)"
  },
  {
   "en": "equity",
   "ar": "حصة ملكية"
  },
  {
   "en": "synergy",
   "ar": "تآزر"
  },
  {
   "en": "coalition",
   "ar": "تحالف"
  }
 ],
 "builddef": [
  {
   "title": "تعريف Licensing",
   "page": 129,
   "chunks": [
    "Licensing is",
    "a contractual arrangement",
    "whereby one company (the licensor)",
    "makes a legally protected asset",
    "available to another company (the licensee)",
    "in exchange for royalties, license fees,",
    "or some other form of compensation."
   ],
   "ar": "ترتيب تعاقدي بتعطي فيه شركة أصل محمي لشركة تانية مقابل إتاوات أو رسوم."
  },
  {
   "title": "تعريف Joint venture",
   "page": 134,
   "chunks": [
    "A joint venture is",
    "an entry strategy",
    "for a single target country",
    "in which the partners share ownership",
    "of a newly created business entity."
   ],
   "ar": "شركاء بيتقاسموا ملكية كيان جديد ببلد واحد."
  },
  {
   "title": "تعريف Franchising",
   "page": 130,
   "chunks": [
    "Franchising is",
    "a marketing-oriented method",
    "of selling a business service,",
    "often to small independent investors",
    "who have working capital",
    "but little or no prior business experience."
   ],
   "ar": "طريقة تسويقية لبيع خدمة عمل لمستثمرين صغار."
  }
 ],
 "hunt": {
  "items": [
   {
    "s": "Enables the firm to have foreign production without making a final commitment.",
    "keys": [
     "without making a final commitment"
    ],
    "options": [
     "Contract manufacturing",
     "Licensing",
     "Joint venture",
     "FDI"
    ],
    "answer": 0
   },
   {
    "s": "Makes a legally protected asset available to another company in exchange for royalties.",
    "keys": [
     "legally protected asset"
    ],
    "options": [
     "Licensing",
     "Franchising",
     "Contract manufacturing",
     "Strategic alliance"
    ],
    "answer": 0
   },
   {
    "s": "A marketing-oriented method of selling a business service to small independent investors.",
    "keys": [
     "selling a business service"
    ],
    "options": [
     "Licensing",
     "Franchising",
     "Management contracting",
     "Joint venture"
    ],
    "answer": 1
   },
   {
    "s": "Partners share ownership of a newly created business entity in a single target country.",
    "keys": [
     "newly created business entity"
    ],
    "options": [
     "Joint venture",
     "Strategic alliance",
     "Acquisition",
     "Licensing"
    ],
    "answer": 0
   },
   {
    "s": "A broader form of partnerships to achieve strategically significant goals.",
    "keys": [
     "broader form of partnerships"
    ],
    "options": [
     "Joint venture",
     "Strategic alliances",
     "Franchising",
     "FDI"
    ],
    "answer": 1
   },
   {
    "s": "A knowledge-based service of management in which a foreign firm acquires operational management services.",
    "keys": [
     "knowledge-based service of management"
    ],
    "options": [
     "Management contracting",
     "Contract manufacturing",
     "Licensing",
     "Franchising"
    ],
    "answer": 0
   },
   {
    "s": "Represents the most extensive form of market entry, with 100 percent ownership.",
    "keys": [
     "100 percent ownership"
    ],
    "options": [
     "Joint venture",
     "Wholly owned subsidiary",
     "Licensing",
     "Exporting"
    ],
    "answer": 1
   },
   {
    "s": "Boeing and Japanese partners linked their design operations in the 777 project.",
    "keys": [
     "design operations"
    ],
    "options": [
     "Distribution alliance",
     "Manufacturing alliance",
     "R&D alliance",
     "Franchising"
    ],
    "answer": 2
   }
  ]
 },
 "wrong": {
  "items": [
   {
    "s": "International experience reduces the profit and uncertainty of serving a market.",
    "wrong": "profit",
    "right": "cost",
    "page": 125
   },
   {
    "s": "If decision-makers are risk-averse they will prefer wholly owned subsidiaries.",
    "wrong": "wholly",
    "right": "export modes or licensing",
    "page": 127
   },
   {
    "s": "Hierarchical modes are the most flexible and easiest to change in the short run.",
    "wrong": "most",
    "right": "least (flexible)",
    "page": 128
   },
   {
    "s": "A wholly owned subsidiary represents the most extensive form of market entry in global markets.",
    "wrong": null,
    "right": null,
    "page": 133
   },
   {
    "s": "An advantage of licensing is the limited contact with customers.",
    "wrong": "advantage",
    "right": "disadvantage",
    "page": 130
   },
   {
    "s": "Increased exposure to local political risks is an advantage of foreign direct investment.",
    "wrong": "advantage",
    "right": "disadvantage",
    "page": 134
   },
   {
    "s": "In the soft drinks industry, companies use direct exporting because shipment costs are low.",
    "wrong": "low.",
    "right": "prohibitive (so: licensing / local bottling)",
    "page": 126
   },
   {
    "s": "Political risks for the franchisor are very limited.",
    "wrong": null,
    "right": null,
    "page": 132
   },
   {
    "s": "When country risk is high, firms favour entry modes with high resource commitments.",
    "wrong": "high",
    "right": "low",
    "page": 126
   }
  ]
 },
 "chat": {
  "title": "☕ مجلس إدارة «هاديا» — كل واحد عم يقترح طريقة دخول",
  "intro": "نقاش التوسع بعد نجاح التصدير.",
  "options": [
   "Licensing",
   "Franchising",
   "Joint venture",
   "Wholly owned subsidiary (FDI)",
   "Contract manufacturing"
  ],
  "ask": "الاقتراح هاد أي طريقة دخول؟",
  "msgs": [
   {
    "who": "أبو سليم",
    "av": "🧔",
    "text": "منبني محمصة إلنا 100% بدبي من الصفر، منتحكم بكل شي حتى لو كلّفت كتير.",
    "answer": 3,
    "why": "ملكية 100% وgreen-field = Wholly owned subsidiary (FDI)."
   },
   {
    "who": "رنا",
    "av": "👩",
    "text": "منعطي شركة ألمانية حق تستعمل اسم «هاديا» وخلطتها مقابل نسبة من المبيعات.",
    "answer": 0,
    "why": "أصل محمي مقابل royalties = Licensing."
   },
   {
    "who": "سامر",
    "av": "🧑",
    "text": "منبيع لمستثمرين صغار «كافيه هاديا» كامل: ديكور ومنيو وتدريب واختيار موقع.",
    "answer": 1,
    "why": "حزمة كاملة = Business format franchising."
   },
   {
    "who": "لين",
    "av": "👩‍💼",
    "text": "منأسّس شركة جديدة مع شريك سعودي، منتقاسم الملكية والخطر.",
    "answer": 2,
    "why": "ملكية مشتركة لكيان جديد ببلد واحد = Joint venture."
   },
   {
    "who": "المدير المالي",
    "av": "👨‍💼",
    "text": "معمل بتركيا بيحمّصلنا بالطن ومندفعلو بالكيلو، ونحنا منسوّق ومنوزّع.",
    "answer": 4,
    "why": "إنتاج برّا بلا التزام نهائي = Contract manufacturing."
   }
  ]
 }
};
