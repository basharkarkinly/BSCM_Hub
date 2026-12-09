/* داتا ألعاب الفصل 1: قبل ما تبلّش، ركّب التعريف، صياد الكلمات، الشات، لاقي الكلمة الغلط، وألعاب الفصل الخاصة */
const CH1_GAMES = {
 "warmup": [
  {
   "en": "involvement",
   "ar": "انخراط / مشاركة"
  },
  {
   "en": "cultivation (of customers)",
   "ar": "السعي لكسب الزبائن"
  },
  {
   "en": "surplus",
   "ar": "فائض"
  },
  {
   "en": "continuing basis",
   "ar": "بشكل مستمر"
  },
  {
   "en": "superior",
   "ar": "أعلى / أفضل"
  },
  {
   "en": "subordinate",
   "ar": "تابع / أدنى"
  },
  {
   "en": "adaptation",
   "ar": "تكييف / تعديل"
  },
  {
   "en": "subsidiary",
   "ar": "شركة تابعة / فرع"
  },
  {
   "en": "leverage",
   "ar": "رافعة / ميزة"
  },
  {
   "en": "restraining",
   "ar": "معيق / كابح"
  }
 ],
 "builddef": [
  {
   "title": "تعريف AMA للتسويق الدولي",
   "page": 13,
   "chunks": [
    "International marketing is",
    "the multinational process",
    "of planning and executing",
    "the conception, pricing,",
    "promotion and distribution",
    "of ideas, goods and services",
    "to create exchanges",
    "that satisfy individual",
    "and organizational objectives."
   ],
   "ar": "التسويق الدولي هو العملية متعددة الجنسيات لتخطيط وتنفيذ تصميم وتسعير وترويج وتوزيع الأفكار والسلع والخدمات لخلق تبادلات ترضي أهداف الأفراد والمنظمات."
  },
  {
   "title": "تعريف Leverage",
   "page": 19,
   "chunks": [
    "Leverage means",
    "some type of advantage",
    "that a company enjoys",
    "by virtue of the fact",
    "that it has experience",
    "in more than one country."
   ],
   "ar": "الرافعة: ميزة بتتمتع فيها الشركة لأنو عندها خبرة بأكتر من بلد."
  },
  {
   "title": "تعريف Ethnocentric",
   "page": 15,
   "chunks": [
    "A person who assumes",
    "that his/her home country",
    "is superior",
    "to the rest of the world."
   ],
   "ar": "شخص بيفترض إنو بلدو الأم أحسن من باقي العالم."
  }
 ],
 "hunt": {
  "items": [
   {
    "s": "Temporary surpluses caused by variations in production levels or demand may result in occasional sales overseas.",
    "keys": [
     "Temporary surpluses"
    ],
    "options": [
     "No direct foreign marketing",
     "Infrequent foreign marketing",
     "Regular foreign marketing",
     "Global marketing"
    ],
    "answer": 1
   },
   {
    "s": "The firm has permanent productive capacity devoted to goods marketed on a continuing basis in foreign markets.",
    "keys": [
     "permanent productive capacity",
     "continuing basis"
    ],
    "options": [
     "Infrequent foreign marketing",
     "Regular foreign marketing",
     "International marketing",
     "Global marketing"
    ],
    "answer": 1
   },
   {
    "s": "There is no active cultivation of customers abroad, however the company's products may reach foreign markets.",
    "keys": [
     "no active cultivation"
    ],
    "options": [
     "No direct foreign marketing",
     "Infrequent foreign marketing",
     "Regular foreign marketing",
     "International marketing"
    ],
    "answer": 0
   },
   {
    "s": "The company becomes an international or multinational marketing firm dependent on foreign revenues.",
    "keys": [
     "dependent on foreign revenues"
    ],
    "options": [
     "Regular foreign marketing",
     "International marketing",
     "Global marketing",
     "Infrequent foreign marketing"
    ],
    "answer": 1
   },
   {
    "s": "Companies treat the world, including their home market, as their market.",
    "keys": [
     "including their home market"
    ],
    "options": [
     "International marketing",
     "Regular foreign marketing",
     "Global marketing",
     "No direct foreign marketing"
    ],
    "answer": 2
   },
   {
    "s": "Management believes products can be sold everywhere without adaptation.",
    "keys": [
     "without adaptation"
    ],
    "options": [
     "Ethnocentric orientation",
     "Polycentric orientation",
     "Regiocentric orientation",
     "Geocentric orientation"
    ],
    "answer": 0
   },
   {
    "s": "Each subsidiary develops its own unique strategy because products MUST be adapted to succeed.",
    "keys": [
     "MUST be adapted"
    ],
    "options": [
     "Ethnocentric orientation",
     "Polycentric orientation",
     "Regiocentric orientation",
     "Geocentric orientation"
    ],
    "answer": 1
   },
   {
    "s": "It is built on an information system that scans the world business environment to identify opportunities and threats.",
    "keys": [
     "information system"
    ],
    "options": [
     "Experience transfers",
     "Scale economies",
     "Resource utilization",
     "Global strategy"
    ],
    "answer": 3
   }
  ]
 },
 "wrong": {
  "items": [
   {
    "s": "Today ethnocentrism is one of the major internal strengths that must be overcome.",
    "wrong": "strengths",
    "right": "weaknesses",
    "page": 16
   },
   {
    "s": "The time and cost barriers associated with distance have risen tremendously over the past 100 years.",
    "wrong": "risen",
    "right": "fallen",
    "page": 18
   },
   {
    "s": "The pressure for globalization is intense when new products involve major investments and short periods of development.",
    "wrong": "short",
    "right": "long",
    "page": 19
   },
   {
    "s": "The smallest single market in the world in terms of national income is the United States.",
    "wrong": "smallest",
    "right": "largest",
    "page": 22
   },
   {
    "s": "Polycentric orientation leads to a standardized view that products can be sold everywhere without adaptation.",
    "wrong": "Polycentric",
    "right": "Ethnocentric",
    "page": 16
   },
   {
    "s": "Today, tariff barriers have been largely removed in the high-income countries.",
    "wrong": null,
    "right": null,
    "page": 21
   },
   {
    "s": "The best way to control inflation is to earn foreign exchange through imports.",
    "wrong": "imports",
    "right": "exports",
    "page": 23
   },
   {
    "s": "In infrequent foreign marketing, investments in overseas manufacturing are generally begun.",
    "wrong": "infrequent",
    "right": "regular",
    "page": 14
   },
   {
    "s": "A company that has adopted a geocentric orientation is known as a global or transnational company.",
    "wrong": null,
    "right": null,
    "page": 17
   },
   {
    "s": "Myopia is also a recipe for market success if headquarters attempts to dictate when it should listen.",
    "wrong": "success",
    "right": "disaster",
    "page": 21
   }
  ]
 },
 "chat": {
  "title": "☕ اجتماع إدارة «هاديا» — مين بيفكّر بأي توجه؟",
  "intro": "بعد نجاح السعودية، المدراء عم يتناقشوا كيف يفتحوا بأوروبا والخليج.",
  "options": [
   "Ethnocentric",
   "Polycentric",
   "Regiocentric",
   "Geocentric"
  ],
  "msgs": [
   {
    "who": "أبو سليم، المدير العام",
    "av": "🧔",
    "text": "قهوتنا أطيب قهوة بالعالم. منبعت نفس الخلطة ونفس الكيس، ويلي بيفضل من السوق المحلي منصرّفو برّا.",
    "answer": 0,
    "why": "بلدو أحسن (superior)، بلا تكييف، والخارج لتصريف الفائض."
   },
   {
    "who": "رنا، مديرة فرع ألمانيا",
    "av": "👩",
    "text": "كل بلد إلو ذوقو. بألمانيا لازم كبسولات وإعلان ألماني، وبالسعودية قهوة شقرا بالهال. كل فرع يعمل خطتو.",
    "answer": 1,
    "why": "كل بلد فريد، وكل فرع (subsidiary) بيعمل استراتيجيتو، والمنتج لازم يتكيّف."
   },
   {
    "who": "سامر، مدير التوسع",
    "av": "🧑",
    "text": "خلّونا نعمل خطة وحدة لكل دول الخليج سوا، وخطة وحدة لكل أوروبا.",
    "answer": 2,
    "why": "الوحدة هي الإقليم (region)، واستراتيجية إقليمية متكاملة."
   },
   {
    "who": "لين، مديرة الاستراتيجية",
    "av": "👩‍💼",
    "text": "العالم كلو سوقنا، سوريا معو. منشتري البن من وين ما كان أرخص وأحسن، ومنعمل استراتيجية عالمية وحدة.",
    "answer": 3,
    "why": "العالم كلو سوق محتمل، واستراتيجيات عالمية متكاملة."
   },
   {
    "who": "أبو سليم",
    "av": "🧔",
    "text": "شو بدنا بالأسواق برّا أصلاً؟ الفرص برّا ما بتهمنا، السوق المحلي بيكفينا.",
    "answer": 0,
    "why": "تجاهل الفرص برّا البلد بشكل روتيني = Ethnocentric."
   }
  ]
 }
};
