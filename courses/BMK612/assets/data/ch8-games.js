/* داتا ألعاب الفصل 8: قبل ما تبلّش، ركّب التعريف، صياد الكلمات، الشات، لاقي الكلمة الغلط، وألعاب الفصل الخاصة */
const CH8_GAMES = {
 "warmup": [
  {
   "en": "tangible",
   "ar": "ملموس"
  },
  {
   "en": "intangible",
   "ar": "غير ملموس"
  },
  {
   "en": "labeling",
   "ar": "الملصقات"
  },
  {
   "en": "warranties",
   "ar": "كفالات"
  },
  {
   "en": "durable",
   "ar": "معمّر"
  },
  {
   "en": "individualization",
   "ar": "تكييف / تخصيص"
  },
  {
   "en": "mourning",
   "ar": "حداد"
  },
  {
   "en": "brand equity",
   "ar": "قيمة العلامة"
  },
  {
   "en": "cannibalize",
   "ar": "ياكل من حصة منتج تاني للشركة"
  },
  {
   "en": "umbrella",
   "ar": "مظلة"
  }
 ],
 "builddef": [
  {
   "title": "تعريف Brand (AMA)",
   "page": 151,
   "chunks": [
    "A brand is",
    "a name, term, sign, symbol, or design,",
    "or a combination of them,",
    "intended to identify the goods or services",
    "of one seller or group of sellers",
    "and to differentiate them",
    "from those of competitors."
   ],
   "ar": "اسم أو رمز أو تصميم بيعرّف المنتج وبيميّزو عن المنافسين."
  },
  {
   "title": "تعريف Brand equity",
   "page": 152,
   "chunks": [
    "Brand equity represents",
    "the total value",
    "that accrues to a product",
    "as a result of a company's",
    "cumulative investments",
    "in the marketing of the brand."
   ],
   "ar": "القيمة الكلية من الاستثمار التراكمي بتسويق العلامة."
  },
  {
   "title": "تعريف Standardization",
   "page": 145,
   "chunks": [
    "Standardization means",
    "offering by the company",
    "the same or similar product",
    "on all foreign markets."
   ],
   "ar": "نفس المنتج أو منتج مشابه بكل الأسواق."
  }
 ],
 "hunt": {
  "items": [
   {
    "s": "Sell the same product with virtually no adaptation, using the same advertising, in two or more markets.",
    "keys": [
     "same product",
     "same advertising"
    ],
    "options": [
     "Dual extension",
     "Dual adaptation",
     "Product extension / communication adaptation",
     "Innovation"
    ],
    "answer": 0
   },
   {
    "s": "Both the product and one or more promotional elements are adapted for a particular country.",
    "keys": [
     "Both the product"
    ],
    "options": [
     "Dual extension",
     "Dual adaptation",
     "Product adaptation / communication extension",
     "Innovation"
    ],
    "answer": 1
   },
   {
    "s": "The product fits the market and needs an adjustment in marketing communications only.",
    "keys": [
     "communications only"
    ],
    "options": [
     "Product extension / communication adaptation",
     "Product adaptation / communication extension",
     "Dual extension",
     "Dual adaptation"
    ],
    "answer": 0
   },
   {
    "s": "The total value that accrues to a product as a result of cumulative investments in marketing the brand.",
    "keys": [
     "total value"
    ],
    "options": [
     "Brand image",
     "Brand equity",
     "Brand name",
     "Trademark"
    ],
    "answer": 1
   },
   {
    "s": "Perceptions about a brand as reflected by brand associations that consumers hold in their memories.",
    "keys": [
     "brand associations"
    ],
    "options": [
     "Brand image",
     "Brand equity",
     "Brand extension",
     "Co-branding"
    ],
    "answer": 0
   },
   {
    "s": "The intermediaries' own branded products or store brands.",
    "keys": [
     "store brands"
    ],
    "options": [
     "Private label",
     "Co-branding",
     "Global brand",
     "Single brand"
    ],
    "answer": 0
   },
   {
    "s": "Adjustment of product features irrespective of whether the firm wants it, usually due to legal regulations.",
    "keys": [
     "legal regulations"
    ],
    "options": [
     "Market-driven individualization",
     "Voluntary individualization",
     "Standardization",
     "Innovation"
    ],
    "answer": 0
   },
   {
    "s": "Repair and maintenance, instructions, installation, warranties and spare parts.",
    "keys": [
     "warranties"
    ],
    "options": [
     "Core component",
     "Product attributes",
     "Support services",
     "Packaging"
    ],
    "answer": 2
   }
  ]
 },
 "wrong": {
  "items": [
   {
    "s": "Among consumer goods, non-durable products are easier to standardize than durable ones.",
    "wrong": "non-durable",
    "right": "durable",
    "page": 146
   },
   {
    "s": "Strengthening consumer loyalty is a factor encouraging adaptation.",
    "wrong": "adaptation.",
    "right": "standardization",
    "page": 146
   },
   {
    "s": "Private labeling is most developed in the United States.",
    "wrong": "United",
    "right": "UK",
    "page": 154
   },
   {
    "s": "German is synonymous with style, Italian with quality engineering, and French with chic.",
    "wrong": "style,",
    "right": "German = engineering, Italian = style",
    "page": 158,
    "why": "الصح: German = quality engineering، Italian = style، French = chic."
   },
   {
    "s": "Labeling laws vary from country to country and do not seem to follow any predictable pattern.",
    "wrong": null,
    "right": null,
    "page": 144
   },
   {
    "s": "Co-branding works most effectively when the products involved compete with each other.",
    "wrong": "compete",
    "right": "complement",
    "page": 156
   },
   {
    "s": "Weak loyalty is one of the benefits of strong brand equity.",
    "wrong": "Weak",
    "right": "Greater",
    "page": 153
   },
   {
    "s": "In South-Eastern Asia, white teeth are the sign of social prestige.",
    "wrong": "white",
    "right": "yellow",
    "page": 148
   },
   {
    "s": "The car industry provides a good illustration of using multiple brands in a single market.",
    "wrong": "car",
    "right": "watch",
    "page": 157
   }
  ]
 },
 "chat": {
  "title": "☕ فريق تسويق «هاديا» — كل واحد عم يقترح استراتيجية للمنتج",
  "intro": "اجتماع إطلاق «هاديا» بأسواق جديدة.",
  "options": [
   "Dual extension",
   "Product extension / Communication adaptation",
   "Product adaptation / Communication extension",
   "Dual adaptation"
  ],
  "ask": "الاقتراح هاد أي استراتيجية؟",
  "msgs": [
   {
    "who": "أبو سليم",
    "av": "🧔",
    "text": "نفس الكيس ونفس الإعلان «قهوة الضيافة الشامية» بالكويت وقطر متل دمشق.",
    "answer": 0,
    "why": "نفس المنتج ونفس الترويج = Dual extension."
   },
   {
    "who": "رنا",
    "av": "👩",
    "text": "نفس القهوة بالضبط ببرلين، بس الإعلان بيحكي عن «لحظة دفا بالشتا» بدل الضيافة.",
    "answer": 1,
    "why": "المنتج نفسو والترويج متعدّل = Product extension / Communication adaptation."
   },
   {
    "who": "سامر",
    "av": "🧑",
    "text": "منعمل كبسولات للألمان، بس منخلّي نفس الشعار والإعلان «هاديا: أصالة الشام».",
    "answer": 2,
    "why": "المنتج متعدّل والترويج نفسو = Product adaptation / Communication extension."
   },
   {
    "who": "لين",
    "av": "👩‍💼",
    "text": "لليابان: عبوات صغيرة جداً بنكهة أخف، وإعلان جديد كلياً بيناسب ذوقن وسعر أقل.",
    "answer": 3,
    "why": "المنتج والترويج متعدّلين = Dual adaptation."
   }
  ]
 }
};
