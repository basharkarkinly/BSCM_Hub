/* داتا ألعاب الفصل 11: قبل ما تبلّش، ركّب التعريف، صياد الكلمات، الشات، لاقي الكلمة الغلط، وألعاب الفصل الخاصة */
const CH11_GAMES = {
 "warmup": [
  {
   "en": "noise",
   "ar": "تشويش"
  },
  {
   "en": "slogan",
   "ar": "شعار"
  },
  {
   "en": "literacy",
   "ar": "القدرة عالقراءة والكتابة"
  },
  {
   "en": "grief",
   "ar": "حزن"
  },
  {
   "en": "budget",
   "ar": "ميزانية"
  },
  {
   "en": "parity",
   "ar": "تكافؤ / مجاراة"
  },
  {
   "en": "voice-over",
   "ar": "صوت معلّق"
  },
  {
   "en": "sponsorship",
   "ar": "رعاية"
  },
  {
   "en": "endorsement",
   "ar": "تأييد / تزكية"
  },
  {
   "en": "ambush",
   "ar": "كمين"
  }
 ],
 "builddef": [
  {
   "title": "تعريف Advertising",
   "page": 207,
   "chunks": [
    "Advertising is non-personal",
    "mass communication",
    "using mass media",
    "the content of which",
    "is determined and paid for",
    "by a clearly identified sender."
   ],
   "ar": "اتصال جماهيري غير شخصي مدفوع من مرسل معروف."
  },
  {
   "title": "تعريف Public relations",
   "page": 212,
   "chunks": [
    "PR (or publicity) is",
    "the marketing communications function",
    "that carries out programs",
    "which are designed",
    "to earn public understanding",
    "and acceptance."
   ],
   "ar": "برامج لكسب فهم الجمهور وقبولو."
  },
  {
   "title": "تعريف Product placement",
   "page": 214,
   "chunks": [
    "Product placement is a form of advertisement,",
    "where branded products or services",
    "are placed in a context",
    "usually without ads,",
    "such as films."
   ],
   "ar": "المنتج بيظهر بفيلم أو برنامج بلا إعلان."
  }
 ],
 "hunt": {
  "items": [
   {
    "s": "Allocates a fixed percentage of sales to the advertising budget.",
    "keys": [
     "fixed percentage"
    ],
    "options": [
     "Percentage of sales",
     "Competitive parity",
     "Objective and task",
     "Cost-plus"
    ],
    "answer": 0
   },
   {
    "s": "Estimating and duplicating the amounts spent by major rivals.",
    "keys": [
     "duplicating",
     "rivals"
    ],
    "options": [
     "Competitive parity",
     "Objective and task",
     "Percentage of sales",
     "Ambush marketing"
    ],
    "answer": 0
   },
   {
    "s": "Associates with an event without any payments to the event organizer.",
    "keys": [
     "without any payments"
    ],
    "options": [
     "Ambush marketing",
     "Cause-related marketing",
     "Sponsorship",
     "Product placement"
    ],
    "answer": 0
   },
   {
    "s": "Contributes to a cause every time the customer undertakes some action.",
    "keys": [
     "Contributes to a cause"
    ],
    "options": [
     "Cause-related marketing",
     "Ambush marketing",
     "Celebrity endorsement",
     "Pull marketing"
    ],
    "answer": 0
   },
   {
    "s": "Branded products placed in films or TV storylines usually without ads.",
    "keys": [
     "without ads"
    ],
    "options": [
     "Product placement",
     "Advertising",
     "Sponsorship",
     "Direct marketing"
    ],
    "answer": 0
   },
   {
    "s": "Rival manufacturers making similar and contradictory claims.",
    "keys": [
     "contradictory claims"
    ],
    "options": [
     "Noise",
     "Language differences",
     "Clutter",
     "Ambush"
    ],
    "answer": 0
   },
   {
    "s": "Viewed as highly trustworthy, believable, persuasive and likeable.",
    "keys": [
     "trustworthy",
     "likeable"
    ],
    "options": [
     "Celebrity endorsers",
     "Agencies",
     "Distributors",
     "Town criers"
    ],
    "answer": 0
   },
   {
    "s": "Extends home-country PR activities into host countries.",
    "keys": [
     "home-country"
    ],
    "options": [
     "Ethnocentric PR",
     "Polycentric PR",
     "Geocentric PR",
     "Cause-related PR"
    ],
    "answer": 0
   }
  ]
 },
 "wrong": {
  "items": [
   {
    "s": "Advertising is personal mass communication using mass media.",
    "wrong": "personal",
    "right": "non-personal",
    "page": 207
   },
   {
    "s": "In many Asian countries, black is associated with grief.",
    "wrong": "black",
    "right": "white",
    "page": 207
   },
   {
    "s": "The competitive parity method is the most popular advertising budget method.",
    "wrong": "competitive",
    "right": "percentage of sales",
    "page": 208
   },
   {
    "s": "Testing advertising effectiveness is normally easier in international markets.",
    "wrong": "easier",
    "right": "more difficult",
    "page": 211
   },
   {
    "s": "Sweden bans advertising to children younger than 12 years of age.",
    "wrong": null,
    "right": null,
    "page": 210
   },
   {
    "s": "For the brand manufacturer, product placement is a type of push marketing.",
    "wrong": "push",
    "right": "pull",
    "page": 214
   },
   {
    "s": "A polycentric approach to PR extends home-country PR activities into host countries.",
    "wrong": "polycentric",
    "right": "ethnocentric",
    "page": 215
   },
   {
    "s": "Tobacco products and cars are the most heavily regulated in terms of promotion.",
    "wrong": "cars",
    "right": "alcoholic beverages",
    "page": 207
   }
  ]
 },
 "chat": {
  "title": "☕ قسم العلاقات العامة بـ«هاديا» — أفكار الموسم",
  "intro": "الفريق عم يقترح أفكار PR.",
  "options": [
   "Sponsorship",
   "Cause-related marketing",
   "Ambush marketing",
   "Celebrity endorsement",
   "Product placement"
  ],
  "ask": "هالفكرة شو اسمها حسب الكتاب؟",
  "msgs": [
   {
    "who": "أبو سليم",
    "av": "🧔",
    "text": "مندفع ونصير الراعي الرسمي لبطولة الخليج، واسمنا عالملعب كلو.",
    "answer": 0,
    "why": "رعاية حدث كبير = Sponsorship."
   },
   {
    "who": "رنا",
    "av": "👩",
    "text": "كل كيس بينباع، منتبرّع بدولار لمدارس بسوريا.",
    "answer": 1,
    "why": "تبرّع مع كل شراء = Cause-related marketing."
   },
   {
    "who": "سامر",
    "av": "🧑",
    "text": "ما بدنا ندفع للبطولة، بس منبعت 30 مشجع بتيشرتات «هاديا» عالمدرجات قدام الكاميرات.",
    "answer": 2,
    "why": "ربط بالحدث بلا دفع = Ambush marketing (متل Bavaria)."
   },
   {
    "who": "لين",
    "av": "👩‍💼",
    "text": "منجيب ممثل سوري مشهور يحكي إنو ما بيبلّش نهارو إلا بفنجان «هاديا».",
    "answer": 3,
    "why": "Celebrity endorsement."
   },
   {
    "who": "كريم",
    "av": "👨‍🍳",
    "text": "كيس «هاديا» بيبيّن بمشهد قهوة الصبح بمسلسل رمضاني، بلا أي إعلان.",
    "answer": 4,
    "why": "Product placement."
   }
  ]
 },
 "pick": {
  "title": "💰 كيف بدها «هاديا» تحدد ميزانية الإعلان؟",
  "hint": "اكبس على كل طريقة لتشوف شو هي، وبعدين اختار الطريقة اللي عم يحكي عنها المدير.",
  "options": [
   {
    "k": "Percentage of sales",
    "icon": "📊",
    "d": "نسبة ثابتة من المبيعات. الأشهر، عادلة وسهل تتبرّر، بس عالماضي، وما بتنفع لمنتج أو سوق جديد."
   },
   {
    "k": "Competitive parity",
    "icon": "⚖️",
    "d": "منقدّر قديش المنافسين بيصرفوا ومنعمل متلن، بس وضعنا مو متل وضعن بكل سوق."
   },
   {
    "k": "Objective and task",
    "icon": "🎯",
    "d": "منحدد الأهداف أول، وبعدين المهام وكلفتها. بدها معرفة منيحة بالسوق المحلي."
   }
  ],
  "cases": [
   {
    "s": "«كل سنة منحط 5% من مبيعات كل بلد للإعلان، هيك عادل وسهل نبرّرو.»",
    "a": 0,
    "why": "نسبة ثابتة من المبيعات = Percentage of sales."
   },
   {
    "s": "«الماركة المنافسة صرفت مليون بالسعودية، فنحنا منصرف مليون.»",
    "a": 1,
    "why": "تقليد صرف المنافسين = Competitive parity."
   },
   {
    "s": "«بدنا 40% من الناس بالإمارات يعرفوا «هاديا» خلال سنة: هاد بدو حملة إنستغرام + معارض، وكلفتها 300 ألف.»",
    "a": 2,
    "why": "هدف ← مهام ← ميزانية = Objective and task."
   },
   {
    "s": "«عم نطلق «هاديا» بألمانيا لأول مرة وما عنا مبيعات هناك.» أي طريقة ما بتنفع هون حسب الكتاب؟",
    "a": 0,
    "why": "Percentage of sales ما بتنفع لإطلاق منتج أو دخول سوق جديد."
   }
  ]
 }
};
