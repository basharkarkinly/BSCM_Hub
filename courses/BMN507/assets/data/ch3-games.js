const CH3_GAMES = {
 "warmup": [
  {
   "en": "value proposition",
   "ar": "عرض القيمة"
  },
  {
   "en": "revenue",
   "ar": "إيراد"
  },
  {
   "en": "storefront",
   "ar": "واجهة متجر"
  },
  {
   "en": "auction",
   "ar": "مزاد"
  },
  {
   "en": "procurement",
   "ar": "شراء / تأمين موارد"
  },
  {
   "en": "sourcing",
   "ar": "تعهيد / اختيار مورّدين"
  },
  {
   "en": "portal",
   "ar": "بوابة"
  },
  {
   "en": "logistics",
   "ar": "لوجستيات / نقل"
  },
  {
   "en": "perishable",
   "ar": "قابل للتلف"
  },
  {
   "en": "telecommuting",
   "ar": "عمل عن بعد"
  }
 ],
 "builddef": [
  {
   "title": "تعريف Business Model",
   "page": 58,
   "chunks": [
    "A business model is",
    "a tool/method by which a company",
    "would like to generate revenue/profit",
    "and serve the customer needs."
   ],
   "ar": "نموذج الأعمال: أداة أو طريقة تولّد فيها الشركة إيراداً وربحاً وتخدم حاجات الزبائن."
  },
  {
   "title": "تعريف Revenue Model",
   "page": 63,
   "chunks": [
    "The revenue model describes",
    "how a company will generate revenue/profit",
    "through e-commerce",
    "to build and sustain",
    "a competitive advantage."
   ],
   "ar": "نموذج الإيراد يصف كيف تولّد الشركة إيراداً وربحاً عبر التجارة الإلكترونية لبناء ميزة تنافسية والحفاظ عليها."
  },
  {
   "title": "تعريف Reverse Auction",
   "page": 66,
   "chunks": [
    "A buyer opens an electronic marketplace",
    "and invites potential suppliers",
    "to bid on",
    "the announced request for quotation (RFQ)."
   ],
   "ar": "المزاد العكسي: مشترٍ يفتح سوقاً إلكترونياً ويدعو مورّدين محتملين للمزايدة على طلب عرض الأسعار المعلن."
  }
 ],
 "hunt": {
  "items": [
   {
    "s": "A seller opens an electronic marketplace to sell products to end consumers.",
    "keys": [
     "seller opens",
     "sell products"
    ],
    "options": [
     "Reverse Auction",
     "Storefront",
     "E-sourcing",
     "Web Portal"
    ],
    "answer": 1
   },
   {
    "s": "A buyer invites potential suppliers to bid on the announced RFQ.",
    "keys": [
     "suppliers to bid",
     "RFQ"
    ],
    "options": [
     "Forward Auction",
     "Storefront",
     "Reverse Auction",
     "Infomediary"
    ],
    "answer": 2
   },
   {
    "s": "A web site that provides a starting point (gateway) to other resources.",
    "keys": [
     "starting point",
     "gateway"
    ],
    "options": [
     "E-logistics",
     "Web Portal",
     "E-payment",
     "Exchange"
    ],
    "answer": 1
   },
   {
    "s": "Provides logistics/transportation capabilities for online businesses.",
    "keys": [
     "logistics/transportation"
    ],
    "options": [
     "Web Portal",
     "E-payment",
     "E-logistics",
     "E-sourcing"
    ],
    "answer": 2
   },
   {
    "s": "The way an organization attains competitive advantage through e-commerce.",
    "keys": [
     "attains competitive advantage"
    ],
    "options": [
     "Value Creation",
     "Value Proposition",
     "Cost Model",
     "Supporting Resources"
    ],
    "answer": 1
   },
   {
    "s": "Charging a percentage of the transaction sum for facilitating a customer-seller transaction.",
    "keys": [
     "percentage of the transaction sum"
    ],
    "options": [
     "Subscription Fees",
     "Affiliate Fees",
     "Transaction Fees",
     "Licensing Fees"
    ],
    "answer": 2
   }
  ]
 },
 "chat": {
  "title": "اجتماع ديبة",
  "intro": "فريق ديبة عم يصنّف نماذج شغلها. اختر التصنيف الصح لكل رسالة.",
  "options": [
   "جهة طلب",
   "جهة عرض",
   "خدمة إلكترونية",
   "تعاوني"
  ],
  "msgs": [
   {
    "who": "ديبة",
    "av": "🌿",
    "text": "متجرنا بيبيع زيت وصابون لزبايننا.",
    "answer": 0,
    "why": "Storefront بجهة الطلب."
   },
   {
    "who": "المشتريات",
    "av": "🧾",
    "text": "طلبنا عروض تغليف من مورّدين متنافسين.",
    "answer": 1,
    "why": "Reverse Auction بجهة العرض."
   },
   {
    "who": "مسؤولة الطلبات",
    "av": "📦",
    "text": "شركة التوصيل رح تستلم طلبات اليوم.",
    "answer": 2,
    "why": "E-logistics خدمة إلكترونية داعمة."
   },
   {
    "who": "مسؤولة التسويق",
    "av": "📣",
    "text": "عم نصمم عبوة الصابون الجديدة سوا مع المنتج.",
    "answer": 3,
    "why": "Collaborative Design تعاوني."
   },
   {
    "who": "ديبة",
    "av": "🌿",
    "text": "رح نعمل مزاداً لتصريف مخزون حرف فائض.",
    "answer": 0,
    "why": "Forward Auction بقيادة البائع جهة طلب."
   }
  ]
 },
 "wrong": {
  "items": [
   {
    "s": "Reverse Auction is a demand (sell)-side model.",
    "wrong": "demand (sell)-side",
    "right": "supply (buy)-side",
    "page": 66
   },
   {
    "s": "Self-configuration is a benefit of e-commerce to organizations.",
    "wrong": "organizations",
    "right": "consumers",
    "page": 54
   },
   {
    "s": "Emerging of social business and economy is a limitation of e-commerce.",
    "wrong": "limitation",
    "right": "driver",
    "page": 55
   },
   {
    "s": "A basic technical knowledge is not required for e-commerce consumers.",
    "wrong": "not required",
    "right": "required",
    "page": 57
   },
   {
    "s": "Web Portal provides logistics and transportation capabilities.",
    "wrong": "Web Portal",
    "right": "E-logistics",
    "page": 67
   },
   {
    "s": "For supply-side e-commerce, the revenue model is the only relevant model.",
    "wrong": "revenue",
    "right": "cost",
    "page": 64
   }
  ]
 }
};
