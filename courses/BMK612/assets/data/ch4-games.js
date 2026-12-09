/* داتا ألعاب الفصل 4: قبل ما تبلّش، ركّب التعريف، صياد الكلمات، الشات، لاقي الكلمة الغلط، وألعاب الفصل الخاصة */
const CH4_GAMES = {
 "warmup": [
  {
   "en": "orderly flow",
   "ar": "تدفق منظم"
  },
  {
   "en": "simultaneously",
   "ar": "بنفس الوقت"
  },
  {
   "en": "sequentially",
   "ar": "بالتتابع"
  },
  {
   "en": "reliability",
   "ar": "موثوقية"
  },
  {
   "en": "comparability",
   "ar": "قابلية المقارنة"
  },
  {
   "en": "exploratory",
   "ar": "استكشافي"
  },
  {
   "en": "respondents",
   "ar": "المستجيبين"
  },
  {
   "en": "latent",
   "ar": "كامن / مخفي"
  },
  {
   "en": "incipient",
   "ar": "ناشئ / بادئ"
  },
  {
   "en": "subset",
   "ar": "جزء / مجموعة جزئية"
  }
 ],
 "builddef": [
  {
   "title": "تعريف International marketing research",
   "page": 74,
   "chunks": [
    "International marketing research is",
    "market research conducted",
    "either simultaneously",
    "or sequentially",
    "to facilitate marketing decisions",
    "in more than one country."
   ],
   "ar": "بحث سوق بنفس الوقت أو بالتتابع لقرارات بأكتر من بلد."
  },
  {
   "title": "رتّب خطوات البحث",
   "page": 75,
   "chunks": [
    "Problem formulation →",
    "Unit of analysis →",
    "Data availability →",
    "Value of research →",
    "Research design →",
    "Data analysis →",
    "Interpretation and presentation"
   ],
   "ar": "المشكلة ← الوحدة ← البيانات ← القيمة ← التصميم ← التحليل ← العرض."
  },
  {
   "title": "تعريف Back translation",
   "page": 80,
   "chunks": [
    "After a questionnaire",
    "is translated",
    "into a target language,",
    "it is translated once again",
    "into the original language",
    "by a different translator."
   ],
   "ar": "مترجم تاني بيرجّع الاستبيان للغة الأصلية."
  }
 ],
 "hunt": {
  "items": [
   {
    "s": "It is in essence an undiscovered segment where demand would materialize if a product were available.",
    "keys": [
     "undiscovered segment"
    ],
    "options": [
     "Latent market",
     "Incipient market",
     "Existing market",
     "Gray market"
    ],
    "answer": 0
   },
   {
    "s": "A market that will emerge if a particular economic or demographic trend continues.",
    "keys": [
     "trend continues"
    ],
    "options": [
     "Latent market",
     "Incipient market",
     "Existing market",
     "Potential customer"
    ],
    "answer": 1
   },
   {
    "s": "A sample of respondents whose behavior is tracked over time.",
    "keys": [
     "tracked over time"
    ],
    "options": [
     "Consumer panel",
     "Focus group",
     "Observation",
     "Survey"
    ],
    "answer": 0
   },
   {
    "s": "A trained moderator facilitates discussion with a group of 6 to 10 people.",
    "keys": [
     "trained moderator"
    ],
    "options": [
     "Survey",
     "Focus group",
     "Consumer panel",
     "Observation"
    ],
    "answer": 1
   },
   {
    "s": "Each member of the population has an equal chance of being included in the sample.",
    "keys": [
     "equal chance"
    ],
    "options": [
     "Probability sample",
     "Convenience sample",
     "Quota sample",
     "Nonprobability sample"
    ],
    "answer": 0
   },
   {
    "s": "Researchers select people who are easy to reach.",
    "keys": [
     "easy to reach"
    ],
    "options": [
     "Quota sample",
     "Convenience sample",
     "Probability sample",
     "Consumer panel"
    ],
    "answer": 1
   },
   {
    "s": "Group variables into clusters that maximize within-group similarities.",
    "keys": [
     "within-group similarities"
    ],
    "options": [
     "Factor analysis",
     "Cluster analysis",
     "Likert scale",
     "Scalar equivalence"
    ],
    "answer": 1
   },
   {
    "s": "Transform large amounts of data into manageable units.",
    "keys": [
     "manageable units"
    ],
    "options": [
     "Factor analysis",
     "Cluster analysis",
     "Cross tabulation",
     "Sampling"
    ],
    "answer": 0
   }
  ]
 },
 "wrong": {
  "items": [
   {
    "s": "The international information system can be used to scan the local environment.",
    "wrong": "local",
    "right": "international",
    "page": 72
   },
   {
    "s": "Racial differences refer to the differences in cultural features of people in different countries.",
    "wrong": "cultural",
    "right": "physical",
    "page": 74
   },
   {
    "s": "Focus group research yields quantitative data.",
    "wrong": "quantitative",
    "right": "qualitative",
    "page": 81
   },
   {
    "s": "In countries like England and Germany it is possible to do national samples.",
    "wrong": null,
    "right": null,
    "page": 75
   },
   {
    "s": "Qualitative research is exploratory and uses structured techniques based on large samples.",
    "wrong": "structured",
    "right": "unstructured (… small samples)",
    "page": 78,
    "why": "الصح: unstructured techniques based on small samples."
   },
   {
    "s": "Observational techniques are more suited to investigating why people do things rather than what they do.",
    "wrong": "why",
    "right": "what (not why)",
    "page": 81
   },
   {
    "s": "The results of a nonprobability sample can be projected with statistical reliability.",
    "wrong": "can",
    "right": "cannot",
    "page": 82
   },
   {
    "s": "Factor analysis is well suited to international marketing research because it groups local, national and regional markets.",
    "wrong": "Factor",
    "right": "Cluster",
    "page": 83
   },
   {
    "s": "One of the advantages of online surveys is the saving on travelling costs.",
    "wrong": null,
    "right": null,
    "page": 80
   }
  ]
 },
 "chat": {
  "title": "☕ فريق بحث «هاديا» — شو الطريقة اللي عم يوصفها كل واحد؟",
  "intro": "اجتماع لاختيار طريقة البحث قبل الفتح ببرلين.",
  "options": [
   "Survey",
   "Focus group",
   "Consumer panel",
   "Observation"
  ],
  "ask": "هاد وصف أي طريقة؟",
  "msgs": [
   {
    "who": "سامر",
    "av": "🧑",
    "text": "منبعت استبيان بأسئلة مرتّبة لـ1000 شخص عن عاداتن بشرب القهوة وقديش بيصرفوا.",
    "answer": 0,
    "why": "أسئلة منظمة بترتيب محدد لعدد كبير = Survey."
   },
   {
    "who": "رنا",
    "av": "👩",
    "text": "منجيب 8 محبي قهوة مع ميسّر يحكوا عن انطباعهن عن الهال.",
    "answer": 1,
    "why": "ميسّر + 6–10 أشخاص = Focus group (qualitative)."
   },
   {
    "who": "لين",
    "av": "👩‍💼",
    "text": "منختار 200 بيت ومنتابع شو بيشتروا من قهوة كل شهر لمدة سنة.",
    "answer": 2,
    "why": "عينة بتنراقب مع الوقت = Consumer panel."
   },
   {
    "who": "أبو سليم",
    "av": "🧔",
    "text": "منبعت حدا عالسوبرماركت يشوف كم رف عند المنافسين وشو أسعارن، بلا ما يسأل حدا.",
    "answer": 3,
    "why": "store checks = Observation (شو بيعملوا مو ليش)."
   }
  ]
 }
};
