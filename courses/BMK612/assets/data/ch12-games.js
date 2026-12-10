/* داتا ألعاب الفصل 12: قبل ما تبلّش، ركّب التعريف، صياد الكلمات، الشات، لاقي الكلمة الغلط، وألعاب الفصل الخاصة */
const CH12_GAMES = {
 "warmup": [
  {
   "en": "sampling",
   "ar": "عينات مجانية"
  },
  {
   "en": "coupon",
   "ar": "كوبون / قسيمة"
  },
  {
   "en": "premium",
   "ar": "هدية مع الشراء"
  },
  {
   "en": "sweepstakes",
   "ar": "سحب على جوائز"
  },
  {
   "en": "expatriate",
   "ar": "مغترب"
  },
  {
   "en": "turnover",
   "ar": "دوران الموظفين"
  },
  {
   "en": "empathy",
   "ar": "تعاطف"
  },
  {
   "en": "lead",
   "ar": "زبون محتمل"
  },
  {
   "en": "toll-free",
   "ar": "رقم مجاني"
  },
  {
   "en": "word-of-mouth",
   "ar": "الكلام المتناقل"
  }
 ],
 "builddef": [
  {
   "title": "تعريف Sales promotion",
   "page": 221,
   "chunks": [
    "Sales promotions are marketing activities",
    "that stimulate consumer purchases",
    "and improve retailer",
    "or middlemen effectiveness",
    "and cooperation."
   ],
   "ar": "نشاطات بتحرّك الشراء وبتحسّن تعاون الوسطاء."
  },
  {
   "title": "تعريف Coupon",
   "page": 223,
   "chunks": [
    "A coupon is a printed certificate",
    "that entitles the bearer",
    "to a price reduction",
    "or some other special consideration",
    "for purchasing a particular product or service."
   ],
   "ar": "ورقة مطبوعة بتعطي خصم أو ميزة."
  },
  {
   "title": "تعريف Direct marketing",
   "page": 229,
   "chunks": [
    "any communication",
    "with a consumer or business recipient",
    "that is designed to generate a response",
    "in the form of an order,",
    "a request for further information,",
    "and/or a visit to a store."
   ],
   "ar": "تواصل هدفو ردّ: طلب، استفسار، أو زيارة."
  }
 ],
 "hunt": {
  "items": [
   {
    "s": "Provides potential customers with the opportunity to try a product at no cost.",
    "keys": [
     "try",
     "no cost"
    ],
    "options": [
     "Sampling",
     "Couponing",
     "Sweepstakes",
     "Infomercial"
    ],
    "answer": 0
   },
   {
    "s": "Distributed with one product but redeemable for a different product.",
    "keys": [
     "different product"
    ],
    "options": [
     "Cross coupons",
     "In-pack coupons",
     "On-pack coupons",
     "FSI"
    ],
    "answer": 0
   },
   {
    "s": "A two-way flow of communication between a potential buyer and a salesperson.",
    "keys": [
     "two-way"
    ],
    "options": [
     "Personal selling",
     "Advertising",
     "Direct mail",
     "Sales promotion"
    ],
    "answer": 0
   },
   {
    "s": "Born in one country, employed by a firm based in another and working in a third.",
    "keys": [
     "working in a third"
    ],
    "options": [
     "Third-country national",
     "Expatriate",
     "Host-country national",
     "Purchasing agent"
    ],
    "answer": 0
   },
   {
    "s": "Someone whose probability of wanting to buy the product is high.",
    "keys": [
     "probability",
     "high"
    ],
    "options": [
     "Qualified lead",
     "Prospect base",
     "Heavy user",
     "Global elite"
    ],
    "answer": 0
   },
   {
    "s": "Treating different customers differently based on their previous purchase history.",
    "keys": [
     "different customers differently"
    ],
    "options": [
     "One-to-one marketing",
     "Mass marketing",
     "Direct mail",
     "Teleshopping"
    ],
    "answer": 0
   },
   {
    "s": "Paid television programming; viewers call a toll-free number.",
    "keys": [
     "toll-free"
    ],
    "options": [
     "Infomercial",
     "Teleshopping",
     "Product placement",
     "Social media"
    ],
    "answer": 0
   },
   {
    "s": "Uses the postal service to deliver a personally addressed offer.",
    "keys": [
     "postal service"
    ],
    "options": [
     "Direct mail",
     "Catalog",
     "Coupon",
     "FSI"
    ],
    "answer": 0
   }
  ]
 },
 "wrong": {
  "items": [
   {
    "s": "Sales promotions are long-term efforts directed to the consumer or retailer.",
    "wrong": "long-term",
    "right": "short-term",
    "page": 221
   },
   {
    "s": "In France, a gift cannot be worth more than 10 percent of the retail value of the product.",
    "wrong": "10",
    "right": "4",
    "page": 222
   },
   {
    "s": "Consumer sampling and coupons are appropriate in mature markets.",
    "wrong": "mature",
    "right": "growing",
    "page": 223
   },
   {
    "s": "Nearly 90 percent of all coupons are distributed in a free-standing insert.",
    "wrong": null,
    "right": null,
    "page": 224
   },
   {
    "s": "Expatriates are very cheap and turnover is low.",
    "wrong": "cheap",
    "right": "expensive (and turnover is high)",
    "page": 225
   },
   {
    "s": "The consultative selling model consists of three independent steps.",
    "wrong": "three",
    "right": "five",
    "page": 227
   },
   {
    "s": "Mailing list availability in Europe and Japan is much greater than in the United States.",
    "wrong": "greater",
    "right": "more limited",
    "page": 230
   },
   {
    "s": "Since 2009, official brand websites have typically been gaining audience.",
    "wrong": "gaining",
    "right": "losing",
    "page": 232
   }
  ]
 },
 "chat": {
  "title": "☕ فريق «هاديا» — أي أداة هي؟",
  "intro": "كل واحد بالفريق عم يقترح طريقة يوصل للزبون.",
  "options": [
   "Sampling",
   "Couponing",
   "Direct mail",
   "Catalog",
   "Infomercial",
   "Social media"
  ],
  "ask": "هالاقتراح أي أداة حسب الكتاب؟",
  "msgs": [
   {
    "who": "أبو سليم",
    "av": "🧔",
    "text": "منحط ستاند بحفلة موسيقية ومنعطي فناجين قهوة ببلاش.",
    "answer": 0,
    "why": "تجربة ببلاش بحدث = Sampling."
   },
   {
    "who": "رنا",
    "av": "👩",
    "text": "منحط بجريدة الأحد ورقة فيها خصم 3$ عكيس «هاديا».",
    "answer": 1,
    "why": "ورقة مطبوعة بتعطي خصم (FSI) = Couponing."
   },
   {
    "who": "سامر",
    "av": "🧑",
    "text": "منبعت بالبريد رسالة باسم كل مدير بنك فيها عرض قهوة للمكاتب.",
    "answer": 2,
    "why": "عرض باسم الشخص بالبريد = Direct mail."
   },
   {
    "who": "لين",
    "av": "👩‍💼",
    "text": "منطبع منشور متل المجلة فيه صور كل أنواع القهوة ومعلوماتها للفنادق.",
    "answer": 3,
    "why": "Magazine-style publication = Catalog."
   },
   {
    "who": "كريم",
    "av": "👨‍🍳",
    "text": "منشتري نص ساعة عالتلفزيون، منعرض الماكينة ومنشرحها، والناس بتتصل برقم مجاني.",
    "answer": 4,
    "why": "برنامج مدفوع + رقم مجاني = Infomercial."
   },
   {
    "who": "هبة",
    "av": "👩‍🎨",
    "text": "منعمل تحدي وصفات قهوة عالإنستغرام وتيك توك والناس بتشارك وبتقيّم.",
    "answer": 5,
    "why": "محادثات وكلام متناقل أونلاين = Social media."
   }
  ]
 },
 "pick": {
  "title": "🧑‍💼 مين رجل البيع؟",
  "hint": "اكبس على كل نوع لتشوف ميزتو وعيبو، وبعدين حدد نوع كل موظف عند «هاديا».",
  "options": [
   {
    "k": "Expatriate",
    "icon": "✈️",
    "d": "من بلد الشركة وعم يشتغل برّا. معرفة عالية بالمنتج وتحكم من المركز، بس غالي ودوران عالي."
   },
   {
    "k": "Host-country national",
    "icon": "🏠",
    "d": "ابن البلد عم يشتغل لشركة أجنبية ببلدو. بيعرف السوق والثقافة وبيبلّش أسرع، بس بدو تدريب والولاء صعب."
   },
   {
    "k": "Third-country national",
    "icon": "🌍",
    "d": "من بلد، شركتو من بلد تاني، وشغلو ببلد تالت. حساس ثقافياً وأرخص وتغطية إقليمية، بس مشاكل هوية وترقيات."
   }
  ],
  "cases": [
   {
    "s": "سامر، سوري، «هاديا» بعتتو يبيع بدبي.",
    "a": 0,
    "why": "من بلد الشركة (سوريا) وعم يشتغل برّا = Expatriate."
   },
   {
    "s": "خالد، إماراتي، «هاديا» وظّفتو يبيع بدبي.",
    "a": 1,
    "why": "ابن البلد عم يشتغل لشركة أجنبية = Host-country national."
   },
   {
    "s": "راجيف، هندي، «هاديا» وظّفتو يغطي الإمارات وعُمان وقطر.",
    "a": 2,
    "why": "من بلد تالت = Third-country national (تغطية إقليمية واقتصادي)."
   },
   {
    "s": "«هاديا» بدها حدا بيبلّش بسرعة بألمانيا لأنو بيعرف السوق والعادات من زمان.",
    "a": 1,
    "why": "فترة التأقلم بالحد الأدنى = Host-country national."
   }
  ]
 }
};
