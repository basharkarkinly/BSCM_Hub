/* داتا ألعاب الفصل 10: قبل ما تبلّش، ركّب التعريف، صياد الكلمات، الشات، لاقي الكلمة الغلط، وألعاب الفصل الخاصة */
const CH10_GAMES = {
 "warmup": [
  {
   "en": "middleman",
   "ar": "وسيط"
  },
  {
   "en": "title",
   "ar": "ملكية البضاعة"
  },
  {
   "en": "utility",
   "ar": "منفعة"
  },
  {
   "en": "coverage",
   "ar": "تغطية"
  },
  {
   "en": "broker",
   "ar": "سمسار"
  },
  {
   "en": "commission",
   "ar": "عمولة"
  },
  {
   "en": "retainer",
   "ar": "أجر ثابت مقدّم"
  },
  {
   "en": "warehousing",
   "ar": "تخزين"
  },
  {
   "en": "perishable",
   "ar": "قابل للتلف"
  },
  {
   "en": "reliability",
   "ar": "موثوقية"
  }
 ],
 "builddef": [
  {
   "title": "تعريف Physical distribution",
   "page": 197,
   "chunks": [
    "Physical distribution consists of",
    "activities involved",
    "in moving finished goods",
    "from manufacturers",
    "to customers."
   ],
   "ar": "نقل البضاعة الجاهزة من المصنّع للزبون."
  },
  {
   "title": "تعريف Logistics",
   "page": 197,
   "chunks": [
    "Logistics is the management process",
    "that integrates the activities of all companies",
    "—both upstream and downstream—",
    "to ensure an efficient flow of goods",
    "through the supply chain."
   ],
   "ar": "إدارة تدفق البضاعة بكفاءة بكل السلسلة."
  },
  {
   "title": "تعريف Multi-channel retailing",
   "page": 194,
   "chunks": [
    "The use of a variety of channels",
    "in a customer's shopping experience,",
    "including research",
    "before a purchase."
   ],
   "ar": "كذا قناة بتجربة الشراء."
  }
 ],
 "hunt": {
  "items": [
   {
    "s": "Cannot conclude the transaction without the approval of the principal; does not take title.",
    "keys": [
     "cannot conclude",
     "does not take"
    ],
    "options": [
     "Export broker",
     "Export merchant",
     "Export distributor",
     "Foreign distributor"
    ],
    "answer": 0
   },
   {
    "s": "Represents the foreign buyer and resides in the exporter's country.",
    "keys": [
     "foreign buyer"
    ],
    "options": [
     "Purchasing agent",
     "Export agent",
     "EMC",
     "Cooperative exporter"
    ],
    "answer": 0
   },
   {
    "s": "Manages under contract the entire export programme of a manufacturer.",
    "keys": [
     "entire export programme"
    ],
    "options": [
     "EMC",
     "Trading company",
     "Export merchant",
     "Export broker"
    ],
    "answer": 0
   },
   {
    "s": "Resells the goods in his name and assumes all risks associated with ownership.",
    "keys": [
     "in his name",
     "all risks"
    ],
    "options": [
     "Export merchant",
     "Export agent",
     "Export broker",
     "Buying agent"
    ],
    "answer": 0
   },
   {
    "s": "Choosing only one intermediary in a market.",
    "keys": [
     "only one"
    ],
    "options": [
     "Exclusive coverage",
     "Selective coverage",
     "Intensive coverage",
     "Direct channel"
    ],
    "answer": 0
   },
   {
    "s": "Availability of a product when desired by a customer.",
    "keys": [
     "when desired"
    ],
    "options": [
     "Time utility",
     "Place utility",
     "Form utility",
     "Information utility"
    ],
    "answer": 0
   },
   {
    "s": "The fastest mode and the carrier of choice for flowers and fresh fish.",
    "keys": [
     "fastest",
     "fresh fish"
    ],
    "options": [
     "Air",
     "Ocean",
     "Truck",
     "Rail"
    ],
    "answer": 0
   },
   {
    "s": "Locating, assembling, and moving products into distribution.",
    "keys": [
     "locating, assembling"
    ],
    "options": [
     "Order handling",
     "Order entry",
     "Order delivery",
     "Inventory management"
    ],
    "answer": 0
   }
  ]
 },
 "wrong": {
  "items": [
   {
    "s": "Consumer product channels tend to be shorter than industrial product channels.",
    "wrong": "shorter",
    "right": "longer",
    "page": 186
   },
   {
    "s": "Amazon pioneered peer-to-peer marketing.",
    "wrong": "Amazon",
    "right": "eBay",
    "page": 186
   },
   {
    "s": "The use of intermediaries will automatically lead to more control over marketing.",
    "wrong": "more",
    "right": "loss of some",
    "page": 189
   },
   {
    "s": "An export broker takes the title of the goods.",
    "wrong": "takes",
    "right": "does not take",
    "page": 192
   },
   {
    "s": "The purchasing agent represents a seller or manufacturer.",
    "wrong": "seller",
    "right": "foreign buyer",
    "page": 193
   },
   {
    "s": "Distribution agreements should be for a relatively long period of five to ten years.",
    "wrong": "long",
    "right": "short (one or two years)",
    "page": 196
   },
   {
    "s": "Rail provides an extremely cost-effective means for moving large quantities of merchandise long distances.",
    "wrong": null,
    "right": null,
    "page": 199
   },
   {
    "s": "Air is the cheapest transport mode.",
    "wrong": "cheapest",
    "right": "fastest (and most expensive)",
    "page": 200
   }
  ]
 },
 "chat": {
  "title": "☕ مين رح يصدّر «هاديا»؟ — اجتماع اختيار الوسيط",
  "intro": "كل واحد بالفريق جاب عرض من وسيط شكل.",
  "options": [
   "Export broker",
   "Manufacturer's export agent",
   "Export Management Company (EMC)",
   "Cooperative exporter",
   "Purchasing/buying agent",
   "Export merchant"
  ],
  "ask": "هالعرض من أي نوع وسيط؟",
  "msgs": [
   {
    "who": "أبو سليم",
    "av": "🧔",
    "text": "في واحد بدو يلاقينا شاري بالكويت ويفاوض عنا، بس الصفقة ما بتسكر إلا بموافقتنا، وبياخد عمولة.",
    "answer": 0,
    "why": "بيفاوض بس ما بيسكّر، وما بيملك البضاعة = Export broker."
   },
   {
    "who": "رنا",
    "av": "👩",
    "text": "مندوب مستقل باسمو هو، بيدفع مصاريفو، بيمثّل كمان شركة شاي (مو منافسة)، وبدو عقد طويل بعمولة.",
    "answer": 1,
    "why": "مستقل، مصاريفو عليه، منتجات مرتبطة غير متنافسة، علاقة دائمة = Export agent."
   },
   {
    "who": "سامر",
    "av": "🧑",
    "text": "شركة بحلب بدها تدير كل برنامج التصدير تبعنا بعقد، مقابل retainer وعمولة.",
    "answer": 2,
    "why": "بتدير كل البرنامج بعقد = EMC."
   },
   {
    "who": "لين",
    "av": "👩‍💼",
    "text": "معمل حلويات عندو قسم تصدير، بدو يبيع قهوتنا مع حلوياتو ليقسم تكاليفو الثابتة.",
    "answer": 3,
    "why": "مصنّع بقسم تصدير بيستأجرو غيرو = Cooperative exporter."
   },
   {
    "who": "كريم",
    "av": "👨‍🍳",
    "text": "واحد ساكن بدمشق شغلو يشتري لسلسلة فنادق سعودية بأحسن سعر، وهي بتدفعلو عمولة.",
    "answer": 4,
    "why": "بيمثّل الشاري الأجنبي = Purchasing/buying agent."
   },
   {
    "who": "هبة",
    "av": "👩‍🎨",
    "text": "تاجر بدو يشتري منا الكمية كلها، يغلّفها ويبيعها باسمو بالأردن، وكل الخطر عليه.",
    "answer": 5,
    "why": "بيشتري وبيبيع باسمو وبيتحمّل المخاطر = Export merchant."
   }
  ]
 },
 "pick_cov": {
  "title": "🗺️ قديش بدها «هاديا» تنتشر؟",
  "hint": "اكبس على كل مستوى تغطية لتشوف شو هو، وبعدين اختار الأنسب لكل منتج.",
  "options": [
   {
    "k": "Intensive coverage",
    "icon": "🌊",
    "d": "أكبر عدد من أنواع الوسطاء وأكبر عدد من كل نوع. للمنتجات الرخيصة سريعة الدوران."
   },
   {
    "k": "Selective coverage",
    "icon": "🎯",
    "d": "عدد مختار من الوسطاء بكل منطقة."
   },
   {
    "k": "Exclusive coverage",
    "icon": "👑",
    "d": "وسيط واحد بس بالسوق. للمنتجات الفخمة، والزبون بيدوّر بنفسو."
   }
  ],
  "cases": [
   {
    "s": "كيس «هاديا» الصغير بـ2$ لازم يكون بكل دكانة وسوبرماركت ومحطة.",
    "a": 0,
    "why": "منتج رخيص سريع الدوران = Intensive."
   },
   {
    "s": "علبة «Hadia Reserve» الفخمة بـ80$، بمحل واحد فخم بدبي مول.",
    "a": 2,
    "why": "منتج فخم، والزبون بيدوّر = Exclusive (قناة أقصر وأضيق)."
   },
   {
    "s": "ماكينات تحضير القهوة بالفنادق: كم موزع مختار بكل مدينة خليجية.",
    "a": 1,
    "why": "عدد مختار لكل منطقة = Selective."
   }
  ]
 },
 "pick_tr": {
  "title": "🚚 اختار وسيلة النقل",
  "hint": "اكبس على كل وسيلة لتشوف ميزتها وعيبها حسب الكتاب، وبعدين اختار الأنسب.",
  "options": [
   {
    "k": "Rail",
    "icon": "🚆",
    "d": "فعّال جداً بالكلفة للكميات الكبيرة والمسافات الطويلة."
   },
   {
    "k": "Truck",
    "icon": "🚚",
    "d": "مسافات طويلة وتوصيل محلي، وأعلى accessibility بالطرقات المنيحة."
   },
   {
    "k": "Ocean",
    "icon": "🚢",
    "d": "أوفر من الجو للكميات الكبيرة، بس أبطأ، والموثوقية low."
   },
   {
    "k": "Air",
    "icon": "✈️",
    "d": "الأسرع والأغلى، للمنتجات القابلة للتلف."
   },
   {
    "k": "Internet",
    "icon": "🌐",
    "d": "لأي شي رقمي: كلفة قليلة وموثوقية عالية، بس القدرة قليلة."
   }
  ],
  "cases": [
   {
    "s": "عينات ورد شامي طازة لمعرض بباريس بكرا.",
    "a": 3,
    "why": "قابل للتلف ومستعجل = Air (الأسرع والأغلى)."
   },
   {
    "s": "40 حاوية بن أخضر من البرازيل لمحمصة «هاديا»، وما في عجلة.",
    "a": 2,
    "why": "كمية كبيرة جداً عبر المحيط بأوفر كلفة = Ocean."
   },
   {
    "s": "كتالوج «هاديا» الرقمي وفيديو الإعلان للموزعين.",
    "a": 4,
    "why": "شي رقمي = Internet (رخيص وموثوق)."
   },
   {
    "s": "توصيل الأكياس من مستودع دبي لسوبرماركتات الإمارات.",
    "a": 1,
    "why": "توصيل محلي بطرقات منيحة = Truck."
   },
   {
    "s": "نقل كميات كبيرة من مرفأ هامبورغ لمستودع بميونخ، مسافة طويلة وبأقل كلفة.",
    "a": 0,
    "why": "كميات كبيرة ومسافة طويلة بكلفة قليلة = Rail."
   }
  ]
 }
};
