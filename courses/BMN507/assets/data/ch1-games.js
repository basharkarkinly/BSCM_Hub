const CH1_GAMES = {
 "warmup": [
  {
   "en": "subset",
   "ar": "جزء من كل أكبر"
  },
  {
   "en": "procure",
   "ar": "يؤمّن / يشتري موارد"
  },
  {
   "en": "stakeholders",
   "ar": "أصحاب المصلحة"
  },
  {
   "en": "tangible",
   "ar": "ملموس / قابل للحساب بالمال"
  },
  {
   "en": "intangible",
   "ar": "غير ملموس"
  },
  {
   "en": "drivers",
   "ar": "محركات / دوافع"
  },
  {
   "en": "limitations",
   "ar": "قيود"
  },
  {
   "en": "worldwide",
   "ar": "حول العالم"
  },
  {
   "en": "hand-held devices",
   "ar": "أجهزة محمولة باليد"
  },
  {
   "en": "user-generated content",
   "ar": "محتوى من إنشاء المستخدمين"
  }
 ],
 "builddef": [
  {
   "title": "تعريف E-Business",
   "page": 14,
   "chunks": [
    "E-business is the use of the internet",
    "to network and empower business processes,",
    "electronic commerce,",
    "organizational communication and collaboration",
    "within a company",
    "and with its customers, suppliers,",
    "and other stakeholders."
   ],
   "ar": "الأعمال الإلكترونية: استخدام الإنترنت لربط وتقوية عمليات الشركة والتجارة الإلكترونية والتواصل والتعاون داخل الشركة ومع الزبائن والمورّدين وأصحاب المصلحة."
  },
  {
   "title": "تعريف E-Commerce",
   "page": 14,
   "chunks": [
    "E-commerce is",
    "the buying and selling,",
    "marketing and servicing",
    "of products and services",
    "via computer networks."
   ],
   "ar": "التجارة الإلكترونية: البيع والشراء والتسويق وخدمة المنتجات والخدمات عبر شبكات الحاسوب."
  },
  {
   "title": "تعريف Social Commerce",
   "page": 17,
   "chunks": [
    "Social commerce is the use of the social web",
    "to deliver e-commerce activities and transactions,",
    "particularly the use of",
    "user-generated content",
    "and content sharing."
   ],
   "ar": "التجارة الاجتماعية: استخدام الويب الاجتماعي لتنفيذ أنشطة ومعاملات التجارة الإلكترونية، خاصة محتوى المستخدمين ومشاركته."
  }
 ],
 "hunt": {
  "items": [
   {
    "s": "Transactions to procure resources needed by an organization from its suppliers.",
    "keys": [
     "procure resources",
     "from its suppliers"
    ],
    "options": [
     "Sell-side e-commerce",
     "Buy-side e-commerce",
     "Social commerce",
     "M-commerce"
    ],
    "answer": 1
   },
   {
    "s": "Limited to mobile telecommunication networks, accessed through wireless hand-held devices.",
    "keys": [
     "wireless hand-held devices"
    ],
    "options": [
     "E-business",
     "Social commerce",
     "M-commerce",
     "Buy-side e-commerce"
    ],
    "answer": 2
   },
   {
    "s": "Use of the social web, particularly user-generated content and content sharing.",
    "keys": [
     "social web",
     "user-generated content"
    ],
    "options": [
     "Social commerce",
     "M-commerce",
     "Tangible benefits",
     "Drivers"
    ],
    "answer": 0
   },
   {
    "s": "Benefits for which monetary savings or revenues can be identified.",
    "keys": [
     "monetary savings or revenues"
    ],
    "options": [
     "Intangible benefits",
     "Tangible benefits",
     "Limitations",
     "Competitiveness drivers"
    ],
    "answer": 1
   },
   {
    "s": "A lack of trust because they are interacting with faceless computers.",
    "keys": [
     "faceless computers"
    ],
    "options": [
     "Limitation to organizations",
     "Limitation to consumers",
     "Limitation to society",
     "Tangible benefit"
    ],
    "answer": 1
   },
   {
    "s": "Avoiding losing market share to businesses already using e-commerce.",
    "keys": [
     "losing market share"
    ],
    "options": [
     "Cost/efficiency driver",
     "Competitiveness driver",
     "Consumer limitation",
     "Intangible benefit"
    ],
    "answer": 1
   }
  ]
 },
 "chat": {
  "title": "اجتماع ديبة",
  "intro": "فريق ديبة عم يصنّف مواقف الأسبوع. اختر التصنيف الصح لكل رسالة.",
  "options": [
   "Buy-side",
   "Sell-side / M-Commerce",
   "Social Commerce",
   "قيد مستهلكين"
  ],
  "msgs": [
   {
    "who": "ديبة",
    "av": "🌿",
    "text": "طلبت علب تغليف من المورّد أونلاين اليوم.",
    "answer": 0,
    "why": "شراء موارد من مورّد = Buy-side."
   },
   {
    "who": "مسؤولة الطلبات",
    "av": "📦",
    "text": "زبونة اشترت صابون غار من تطبيق الموبايل.",
    "answer": 1,
    "why": "بيع للزبونة عبر موبايل = Sell-side وM-Commerce."
   },
   {
    "who": "مسؤولة التسويق",
    "av": "📣",
    "text": "منشور تقييمات الزباين جاب ثلاث طلبات جديدة.",
    "answer": 2,
    "why": "محتوى مستخدمين ومشاركة = Social Commerce."
   },
   {
    "who": "خدمة الزباين",
    "av": "💬",
    "text": "زبونة خايفة تدفع لأنو ما بتقدر تلمس المنتج.",
    "answer": 3,
    "why": "غياب اللمس ونقص الثقة قيد مستهلكين."
   },
   {
    "who": "ديبة",
    "av": "🌿",
    "text": "رح نطلب زيت الزيتون الجاي من المورّد عبر المنصة.",
    "answer": 0,
    "why": "تأمين موارد من مورّد = Buy-side."
   }
  ]
 },
 "wrong": {
  "items": [
   {
    "s": "E-business can best be conceived of as a subset of e-commerce.",
    "wrong": "E-business",
    "right": "E-commerce",
    "page": 16
   },
   {
    "s": "Faster product development is a tangible benefit of e-business.",
    "wrong": "tangible",
    "right": "intangible",
    "page": 19
   },
   {
    "s": "A lack of trust is a limitation of e-commerce to organizations.",
    "wrong": "organizations",
    "right": "consumers",
    "page": 21
   },
   {
    "s": "M-commerce is wider than e-commerce.",
    "wrong": "wider",
    "right": "a subset of",
    "page": 16
   },
   {
    "s": "Avoiding losing market share is a cost/efficiency driver.",
    "wrong": "cost/efficiency",
    "right": "competitiveness",
    "page": 24
   },
   {
    "s": "Buy-side e-commerce is selling products to customers.",
    "wrong": "selling products to customers",
    "right": "procuring resources from suppliers",
    "page": 14
   }
  ]
 }
};
