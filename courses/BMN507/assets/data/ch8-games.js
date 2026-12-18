const CH8_GAMES = {
 "warmup": [
  {
   "en": "scope",
   "ar": "نطاق"
  },
  {
   "en": "stakeholder",
   "ar": "صاحب مصلحة"
  },
  {
   "en": "trade-off",
   "ar": "مفاضلة"
  },
  {
   "en": "sustainable",
   "ar": "مستدام"
  },
  {
   "en": "commoditization",
   "ar": "تحويل لسلعة عادية"
  },
  {
   "en": "niche",
   "ar": "شريحة متخصصة"
  },
  {
   "en": "switching costs",
   "ar": "كلفة التبديل"
  },
  {
   "en": "recession",
   "ar": "ركود"
  },
  {
   "en": "forecast",
   "ar": "تنبؤ"
  },
  {
   "en": "silos",
   "ar": "جزر منعزلة"
  }
 ],
 "builddef": [
  {
   "title": "تعريف الاستراتيجية",
   "page": 163,
   "chunks": [
    "A strategy is",
    "the direction and scope",
    "of an organisation",
    "over the long-term,",
    "which achieves advantage",
    "through its configuration of resources",
    "within a changing environment."
   ],
   "ar": "الاستراتيجية هي اتجاه المنظمة ونطاقها على المدى الطويل، وبتحقق ميزة عبر تشكيل مواردها ضمن بيئة متغيرة."
  },
  {
   "title": "تعريف استراتيجية الأعمال الإلكترونية",
   "page": 173,
   "chunks": [
    "E-business strategy is",
    "the definition of the approach",
    "by which applications of internal",
    "and external electronic communications",
    "can support and influence",
    "business strategy."
   ],
   "ar": "استراتيجية الأعمال الإلكترونية هي تعريف النهج يلي بتقدر فيه تطبيقات الاتصالات الإلكترونية الداخلية والخارجية تدعم استراتيجية العمل وتأثر فيها."
  },
  {
   "title": "تعريف التحليل الاستراتيجي",
   "page": 178,
   "chunks": [
    "Strategic analysis is",
    "the collection and review of information",
    "about an organisation's internal processes",
    "and resources",
    "and external marketplace factors",
    "in order to inform strategy definition."
   ],
   "ar": "التحليل الاستراتيجي هو جمع ومراجعة معلومات عن عمليات المنظمة ومواردها الداخلية وعوامل السوق الخارجية لتوجيه تعريف الاستراتيجية."
  }
 ],
 "hunt": {
  "items": [
   {
    "s": "The overall purpose and scope of the firm, allocating resources between business units.",
    "keys": [
     "overall purpose and scope"
    ],
    "options": [
     "Business unit strategy",
     "Corporate-level strategy",
     "Operational strategy",
     "Focus strategy"
    ],
    "answer": 1
   },
   {
    "s": "Compete in all markets around the globe, rather than merely local or national markets.",
    "keys": [
     "all markets around the globe"
    ],
    "options": [
     "Scope strategy",
     "Focus strategy",
     "Differentiation",
     "Customer intimacy"
    ],
    "answer": 0
   },
   {
    "s": "Strong ties with customers increase the costs of switching to a competing product.",
    "keys": [
     "strong ties",
     "switching"
    ],
    "options": [
     "Cost competition",
     "Scope strategy",
     "Customer intimacy",
     "Differentiation"
    ],
    "answer": 2
   },
   {
    "s": "What leaders want the organization to look like in ideal terms in the future.",
    "keys": [
     "ideal terms in the future"
    ],
    "options": [
     "Mission statement",
     "Vision statement",
     "SWOT analysis",
     "Portfolio analysis"
    ],
    "answer": 1
   },
   {
    "s": "Political, economic, social, technological, environmental and legal factors.",
    "keys": [
     "political",
     "legal"
    ],
    "options": [
     "SWOT",
     "PESTEL",
     "BPR",
     "TQM"
    ],
    "answer": 1
   },
   {
    "s": "Internal strengths and weaknesses matched against external opportunities and threats.",
    "keys": [
     "strengths and weaknesses",
     "opportunities and threats"
    ],
    "options": [
     "Demand analysis",
     "Resource analysis",
     "SWOT analysis",
     "Competitor analysis"
    ],
    "answer": 2
   }
  ]
 },
 "chat": {
  "title": "💬 اجتماع ديبة — كل واحد شو استراتيجيتو؟",
  "intro": "فريق ديبة عم يقترح اتجاهات. خمّن الاستراتيجية العامة.",
  "options": [
   "Differentiation",
   "Cost Competition",
   "Scope Strategy",
   "Focus Strategy"
  ],
  "msgs": [
   {
    "who": "رنا، التسويق",
    "av": "👩",
    "text": "صابوننا أصلي وبحرفة نادرة. خلّينا نبرز قصتو ونخليه مختلف عن كل السوق.",
    "answer": 0,
    "why": "منتج فريد مميز عن المنافسين = تميّز."
   },
   {
    "who": "سامر، العمليات",
    "av": "🧑",
    "text": "إذا أتمتنا الطلبات والتغليف، كلفتنا بتنزل ومنقدر نبيع أرخص ونضل نربح.",
    "answer": 1,
    "why": "عمليات فريدة بتخفض الكلفة والسعر = منافسة بالكلفة."
   },
   {
    "who": "لين، التوسع",
    "av": "👩‍💼",
    "text": "ليه بس سوريا والخليج؟ الإنترنت بيخلينا نبيع بكل أسواق العالم.",
    "answer": 2,
    "why": "المنافسة عالمياً = استراتيجية النطاق."
   },
   {
    "who": "هبة، المنتجات",
    "av": "🧕",
    "text": "ركّزوا بس على محبي الحرفة الأصيلة واصيروا الأفضل عند هالشريحة الصغيرة.",
    "answer": 3,
    "why": "شريحة ضيقة وتخصص = تركيز."
   },
   {
    "who": "ديبة",
    "av": "🧕",
    "text": "وأنا بدي منتج ما حدا بيقدر ينسخو: خلطة غار عائلية وتجربة شراء شخصية.",
    "answer": 0,
    "why": "تفرد وتجربة مميزة = تميّز."
   }
  ]
 },
 "wrong": {
  "items": [
   {
    "s": "Strategy of cost competition refers to making products unique and distinguished from competitors.",
    "wrong": "cost competition",
    "right": "differentiation",
    "page": 166
   },
   {
    "s": "The vision statement is an enduring declaration of principles, purposes and scope in product and market terms.",
    "wrong": "vision",
    "right": "mission",
    "page": 170
   },
   {
    "s": "Corporate-level strategy is concerned with how to compete within individual markets.",
    "wrong": "Corporate-level",
    "right": "Business unit",
    "page": 165
   },
   {
    "s": "The e-business strategy framework consists of analysis, formulation and design.",
    "wrong": "design",
    "right": "implementation",
    "page": 174
   },
   {
    "s": "PESTEL stands for political, economic, social, technological, environmental and loyalty factors.",
    "wrong": "loyalty",
    "right": "legal",
    "page": 175
   },
   {
    "s": "Tactics deal with the overarching formulation affecting all activities over an extended time horizon.",
    "wrong": "Tactics",
    "right": "Strategy",
    "page": 164
   }
  ]
 }
};
