/* داتا ألعاب الفصل 2: قبل ما تبلّش، ركّب التعريف، صياد الكلمات، الشات، لاقي الكلمة الغلط، وألعاب الفصل الخاصة */
const CH2_GAMES = {
 "warmup": [
  {
   "en": "prescriptive",
   "ar": "توجيهي / بيحدد المقبول"
  },
  {
   "en": "enduring",
   "ar": "دائم"
  },
  {
   "en": "cumulative",
   "ar": "تراكمي"
  },
  {
   "en": "artifacts",
   "ar": "مصنوعات / أدوات"
  },
  {
   "en": "mourning",
   "ar": "حداد"
  },
  {
   "en": "punctual",
   "ar": "دقيق بالمواعيد"
  },
  {
   "en": "explicit",
   "ar": "صريح"
  },
  {
   "en": "inequality",
   "ar": "عدم مساواة"
  },
  {
   "en": "ambiguous",
   "ar": "غامض"
  },
  {
   "en": "laggards",
   "ar": "المتأخرين"
  }
 ],
 "builddef": [
  {
   "title": "تعريف الثقافة",
   "page": 30,
   "chunks": [
    "Culture is the sum of",
    "the values, rituals, symbols,",
    "beliefs, and thought processes",
    "that are learned and shared",
    "by a group of people,",
    "then transmitted",
    "from generation to generation."
   ],
   "ar": "الثقافة مجموع القيم والطقوس والرموز والمعتقدات وطرق التفكير المتعلّمة والمشتركة، اللي بتنتقل من جيل لجيل."
  },
  {
   "title": "تعريف Attitude",
   "page": 33,
   "chunks": [
    "An attitude is",
    "a learned tendency",
    "to respond in a consistent way",
    "to a given object or entity."
   ],
   "ar": "الموقف ميل متعلَّم للاستجابة بشكل ثابت تجاه شي معيّن."
  },
  {
   "title": "تعريف SRC",
   "page": 43,
   "chunks": [
    "The SRC refers to",
    "people's unconscious tendency",
    "to resort to their own",
    "cultural experience and value systems",
    "to interpret",
    "a given business situation."
   ],
   "ar": "ميل لاواعي لتفسير موقف العمل من خلال تجربتنا وقيمنا الثقافية."
  }
 ],
 "hunt": {
  "items": [
   {
    "s": "It refers to the degree of inequality among people that is viewed as being acceptable.",
    "keys": [
     "degree of inequality"
    ],
    "options": [
     "Power distance",
     "Uncertainty avoidance",
     "Masculinity",
     "Individualism"
    ],
    "answer": 0
   },
   {
    "s": "This dimension reflects the degree to which individuals in a society are integrated into groups.",
    "keys": [
     "integrated into groups"
    ],
    "options": [
     "Power distance",
     "Individualism / collectivism",
     "Long-term orientation",
     "Masculinity"
    ],
    "answer": 1
   },
   {
    "s": "In some cultures people try to control the future, while others just let the future happen.",
    "keys": [
     "control the future"
    ],
    "options": [
     "Uncertainty avoidance",
     "Power distance",
     "Masculinity",
     "Individualism"
    ],
    "answer": 0
   },
   {
    "s": "Messages are explicit and specific and the words carry most of the communication power.",
    "keys": [
     "explicit and specific"
    ],
    "options": [
     "High-context culture",
     "Low-context culture",
     "Collectivist culture",
     "Feminine culture"
    ],
    "answer": 1
   },
   {
    "s": "Less information is contained in the verbal part of a message.",
    "keys": [
     "Less information"
    ],
    "options": [
     "High-context culture",
     "Low-context culture",
     "Material culture",
     "Subculture"
    ],
    "answer": 0
   },
   {
    "s": "An enduring belief or feeling that a specific mode of conduct is preferable to another mode of conduct.",
    "keys": [
     "enduring belief"
    ],
    "options": [
     "Attitude",
     "Belief",
     "Value",
     "Aesthetics"
    ],
    "answer": 2
   },
   {
    "s": "An organized pattern of knowledge that an individual holds to be true about the world.",
    "keys": [
     "organized pattern of knowledge"
    ],
    "options": [
     "Attitude",
     "Belief",
     "Value",
     "Culture"
    ],
    "answer": 1
   },
   {
    "s": "The mental stages from the first knowledge of an innovation to product adoption or purchase.",
    "keys": [
     "mental stages"
    ],
    "options": [
     "Adopter categories",
     "Characteristics of innovations",
     "Adoption process",
     "SRC"
    ],
    "answer": 2
   }
  ]
 },
 "wrong": {
  "items": [
   {
    "s": "Culture is inherited genetically and does not need to be learned.",
    "wrong": "inherited",
    "right": "learned (not inherited)",
    "page": 31
   },
   {
    "s": "Russian negotiators tend to skip the non-task activities and go directly to the agreement stage.",
    "wrong": "Russian",
    "right": "American",
    "page": 38
   },
   {
    "s": "White is considered the color of mourning in the United States and Europe.",
    "wrong": "White",
    "right": "Black",
    "page": 35
   },
   {
    "s": "The distinctive white color is used on Caterpillar's earthmoving equipment in all countries.",
    "wrong": "white",
    "right": "yellow",
    "page": 35
   },
   {
    "s": "Hindus do not eat pork, while Jews and Muslims do not eat beef.",
    "wrong": "Hindus",
    "right": "Jews and Muslims (pork) / Hindus (beef)",
    "page": 34,
    "why": "الصح: Jews and Muslims ما بياكلوا pork، وHindus ما بياكلوا beef."
   },
   {
    "s": "In Iran, all ads need to be cleared by Islamic censors, which can take up to 3 months.",
    "wrong": null,
    "right": null,
    "page": 34
   },
   {
    "s": "Germany and the UK are high power distance countries.",
    "wrong": "high",
    "right": "low",
    "page": 42
   },
   {
    "s": "The first 16 percent to purchase a product are innovators.",
    "wrong": "16",
    "right": "2.5",
    "page": 45
   },
   {
    "s": "Spain, Taiwan and the Netherlands are classified as masculine cultures.",
    "wrong": "masculine",
    "right": "feminine",
    "page": 43
   },
   {
    "s": "Americans seem to have no difficulty in developing friendship in a very short time.",
    "wrong": null,
    "right": null,
    "page": 40
   }
  ]
 },
 "chat": {
  "title": "☕ فريق «هاديا» برحلة السوق — مين عم يحكي بأي بعد من هوفستيد؟",
  "intro": "الفريق رجع من زيارة لمكاتب الموزعين بالخليج وألمانيا والصين، وكل واحد عم يحكي شو لاحظ.",
  "options": [
   "Individualism / collectivism",
   "Power distance",
   "Uncertainty avoidance",
   "Masculinity",
   "Long-term orientation"
  ],
  "ask": "الملاحظة بتنتمي لأي بعد؟",
  "msgs": [
   {
    "who": "رنا",
    "av": "👩",
    "text": "بالموزع الصيني الموظف ما بيحكي كلمة قبل المدير، والكل شايف هالشي طبيعي.",
    "answer": 1,
    "why": "قبول عدم المساواة = Power distance (الصين عالية)."
   },
   {
    "who": "سامر",
    "av": "🧑",
    "text": "الألمان بدّهن عقد مفصّل لكل احتمال، ما بيحبوا يتركوا شي للصدفة.",
    "answer": 2,
    "why": "محاولة السيطرة عالمستقبل = Uncertainty avoidance."
   },
   {
    "who": "لين",
    "av": "👩‍💼",
    "text": "الموزع الياباني قال: ما بيهمنا ربح هالربع، بدنا حصة سوقية بعد عشر سنين.",
    "answer": 4,
    "why": "التركيز عالمستقبل = Long-term orientation (الشركات اليابانية)."
   },
   {
    "who": "أبو سليم",
    "av": "🧔",
    "text": "بأمريكا كل واحد همّو حالو وعيلتو القريبة، وبالشرق القرار بيطلع من الجماعة.",
    "answer": 0,
    "why": "اندماج الأفراد بمجموعات = Individualism / collectivism."
   },
   {
    "who": "رنا",
    "av": "👩",
    "text": "بهولندا ما حدا بيتباهى بالنجاح، الكل بيحكي عن جودة الحياة والبيئة.",
    "answer": 3,
    "why": "قيم «أنثوية» (جودة الحياة) = بعد Masculinity، وهولندا feminine."
   }
  ]
 },
 "colors": [
  {
   "color": "#111111",
   "name": "Black",
   "q": "الأسود لون الحداد وين؟",
   "options": [
    "أمريكا وأوروبا",
    "الصين والهند والشرق الأقصى",
    "البرازيل",
    "كل العالم"
   ],
   "answer": 0,
   "why": "Black = mourning in the United States and Europe."
  },
  {
   "color": "#FFFFFF",
   "name": "White",
   "q": "الأبيض لون الحداد وين؟",
   "options": [
    "أمريكا وأوروبا",
    "الصين والهند وأغلب الشرق الأقصى",
    "أستراليا",
    "المكسيك"
   ],
   "answer": 1,
   "why": "White has the same symbolic value in China, India, and most of the Far East."
  },
  {
   "color": "#D7263D",
   "name": "Red",
   "q": "شو بيعني الأحمر بالثقافة الصينية؟",
   "options": [
    "حداد",
    "حظ",
    "خطر",
    "حب"
   ],
   "answer": 1,
   "why": "Red = lucky color in Chinese cultures (Beijing 2008، Pepsi الحمرا)."
  },
  {
   "color": "#F4C20D",
   "name": "Yellow",
   "q": "الأصفر مثال على شو بالكتاب؟",
   "options": [
    "لون موحّد بكل الدول (Caterpillar)",
    "لون حداد بأفريقيا",
    "لون الحظ باليابان",
    "لون ممنوع بالإعلان"
   ],
   "answer": 0,
   "why": "standardized color in all countries: Caterpillar's distinctive yellow."
  },
  {
   "color": "#1E66D0",
   "name": "Blue",
   "q": "شركات متل Bluetooth وJetBlue بتعكس شو؟",
   "options": [
    "case of the «blues»: شركات كتيرة عم تختار الأزرق",
    "لون الحداد بأوروبا",
    "لون ممنوع دينياً",
    "لون الحظ بالصين"
   ],
   "answer": 0,
   "why": "A number of companies seem to be experiencing a case of the «blues»."
  }
 ]
};
