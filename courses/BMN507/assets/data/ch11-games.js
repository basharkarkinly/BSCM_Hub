const CH11_GAMES = {
 "warmup": [
  {
   "en": "B2B",
   "ar": "شركة لشركة"
  },
  {
   "en": "Supply Chain",
   "ar": "سلسلة التوريد"
  },
  {
   "en": "Online Intermediary",
   "ar": "وسيط إلكتروني"
  },
  {
   "en": "Direct Materials",
   "ar": "مواد مباشرة"
  },
  {
   "en": "Indirect Materials",
   "ar": "مواد غير مباشرة"
  },
  {
   "en": "Vertical Marketplace",
   "ar": "سوق عمودي"
  },
  {
   "en": "Horizontal Marketplace",
   "ar": "سوق أفقي"
  },
  {
   "en": "Sell-Side",
   "ar": "جانب البيع"
  },
  {
   "en": "Buy-Side",
   "ar": "جانب الشراء"
  },
  {
   "en": "Marketplace / Exchange",
   "ar": "سوق / بورصة"
  }
 ],
 "builddef": [
  {
   "title": "تعريف B2B",
   "page": 228,
   "chunks": [
    "exchange of products, services or information",
    "between businesses",
    "rather than businesses and consumers"
   ],
   "ar": "تبادل منتجات أو خدمات أو معلومات بين الشركات لا بين الشركات والمستهلكين"
  },
  {
   "title": "تعريف Online Intermediary",
   "page": 230,
   "chunks": [
    "third-party entity",
    "serving as transaction broker",
    "between buyer and seller"
   ],
   "ar": "كيان طرف ثالث يعمل وسيط معاملات بين المشتري والبائع"
  },
  {
   "title": "تعريف E-Procurement",
   "page": 243,
   "chunks": [
    "online purchase",
    "of supplies, materials, energy, work and services",
    "via Internet or EDI"
   ],
   "ar": "شراء أونلاين لمستلزمات ومواد وطاقة وأعمال وخدمات عبر الإنترنت أو EDI"
  }
 ],
 "hunt": {
  "items": [
   {
    "s": "One seller to many buyers.",
    "keys": [
     "One seller",
     "many buyers"
    ],
    "options": [
     "Sell-side",
     "Reverse auction",
     "Systematic sourcing",
     "Spot sourcing"
    ],
    "answer": 0
   },
   {
    "s": "Suppliers compete against each other in bidding for the buyer.",
    "keys": [
     "Suppliers compete"
    ],
    "options": [
     "Sell-side",
     "Reverse auction",
     "Systematic sourcing",
     "Spot sourcing"
    ],
    "answer": 1
   },
   {
    "s": "Negotiated long-term contracts built on mutual trust.",
    "keys": [
     "long-term",
     "mutual trust"
    ],
    "options": [
     "Sell-side",
     "Reverse auction",
     "Systematic sourcing",
     "Spot sourcing"
    ],
    "answer": 2
   },
   {
    "s": "Immediate need at the lowest possible price.",
    "keys": [
     "immediate",
     "lowest possible price"
    ],
    "options": [
     "Sell-side",
     "Reverse auction",
     "Systematic sourcing",
     "Spot sourcing"
    ],
    "answer": 3
   },
   {
    "s": "Computer-to-computer invoices and purchase orders among few firms.",
    "keys": [
     "Computer-to-computer",
     "few firms"
    ],
    "options": [
     "EDI",
     "Sell-side",
     "Reverse auction",
     "Systematic sourcing"
    ],
    "answer": 0
   },
   {
    "s": "Eliminating the distributor or retailer.",
    "keys": [
     "Eliminating"
    ],
    "options": [
     "Sell-side",
     "Disintermediation",
     "Reverse auction",
     "Systematic sourcing"
    ],
    "answer": 1
   }
  ]
 },
 "chat": {
  "title": "اجتماع ديبة",
  "intro": "فريق ديبة عم يصنّف معاملات الشركات. اختر الصح لكل رسالة.",
  "options": [
   "Sell-side",
   "Buy-side / Reverse auction",
   "Systematic sourcing",
   "Channel conflict"
  ],
  "msgs": [
   {
    "who": "ديبة",
    "av": "🌿",
    "text": "فندق طلب 200 سلة هدايا جملة.",
    "answer": 0,
    "why": "بائع واحد لمشترين شركات = sell-side."
   },
   {
    "who": "مسؤول المشتريات",
    "av": "🧾",
    "text": "المورّدون عم يتنافسوا نزولاً بسعر التغليف.",
    "answer": 1,
    "why": "مزاد عكسي = buy-side."
   },
   {
    "who": "ديبة",
    "av": "🌿",
    "text": "عقدنا السنوي مع المعصرة بثقة ومشاركة توقعات.",
    "answer": 2,
    "why": "علاقة طويلة = توريد منهجي."
   },
   {
    "who": "مسؤولة الجملة",
    "av": "📦",
    "text": "متاجر الجملة غضبت لأنو بعنا لزبائنن مباشرة.",
    "answer": 3,
    "why": "هاد صراع قنوات."
   },
   {
    "who": "مسؤول المشتريات",
    "av": "🧾",
    "text": "طلبنا عروض تغليف من خمسة مورّدين.",
    "answer": 1,
    "why": "مشتري واحد من بائعين كتار = buy-side."
   }
  ]
 },
 "wrong": {
  "items": [
   {
    "s": "Horizontal marketplaces serve one particular industry.",
    "wrong": "Horizontal",
    "right": "Vertical marketplaces serve one industry.",
    "page": 230
   },
   {
    "s": "Reverse auction is a sell-side model.",
    "wrong": "sell-side",
    "right": "It is a buy-side procurement tool.",
    "page": 234
   },
   {
    "s": "Operation based is a B2B implementation model.",
    "wrong": "Operation based",
    "right": "Models are transaction, process and strategic relationship based.",
    "page": 232
   },
   {
    "s": "EDI is seller-owned and seller-biased.",
    "wrong": "seller-owned and seller-biased",
    "right": "EDI is buyer-owned and buyer-biased.",
    "page": 237
   },
   {
    "s": "Systematic sourcing aims only at the lowest immediate price.",
    "wrong": "lowest immediate price",
    "right": "That is spot sourcing; systematic builds trust and service.",
    "page": 241
   },
   {
    "s": "Transfers between subsidiaries of one firm are B2B commerce.",
    "wrong": "are B2B commerce",
    "right": "They are excluded; B2B crosses organizational boundaries.",
    "page": 228
   }
  ]
 }
};
