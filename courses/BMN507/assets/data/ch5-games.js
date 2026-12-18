const CH5_GAMES = {
 "warmup": [
  {
   "en": "profile",
   "ar": "ملف شخصي"
  },
  {
   "en": "recommendation",
   "ar": "توصية"
  },
  {
   "en": "review",
   "ar": "مراجعة / تقييم"
  },
  {
   "en": "loyalty",
   "ar": "ولاء"
  },
  {
   "en": "reputation",
   "ar": "سمعة"
  },
  {
   "en": "fraud",
   "ar": "احتيال"
  },
  {
   "en": "privacy",
   "ar": "خصوصية"
  },
  {
   "en": "discount",
   "ar": "خصم"
  },
  {
   "en": "dialogue",
   "ar": "حوار"
  },
  {
   "en": "monologue",
   "ar": "مونولوج / كلام من طرف واحد"
  }
 ],
 "builddef": [
  {
   "title": "تعريف Social Commerce",
   "page": 99,
   "chunks": [
    "Social commerce,",
    "also known as social business,",
    "refers to e-commerce transactions",
    "delivered via social media."
   ],
   "ar": "التجارة الاجتماعية، وتسمى أيضاً الأعمال الاجتماعية، هي معاملات تجارة إلكترونية عبر وسائل التواصل الاجتماعي."
  },
  {
   "title": "تعريف Social Media",
   "page": 102,
   "chunks": [
    "Social media is a group of",
    "internet-based applications",
    "that build on the foundations of Web 2.0",
    "and allow the creation and exchange",
    "of user-generated content."
   ],
   "ar": "وسائل التواصل الاجتماعي مجموعة تطبيقات إنترنت مبنية على أسس الويب 2.0 وتتيح إنشاء وتبادل محتوى المستخدمين."
  },
  {
   "title": "تعريف Viral Marketing",
   "page": 113,
   "chunks": [
    "Viral marketing refers to",
    "electronic word-of-mouth",
    "by which people tell others",
    "about a product they like or dislike."
   ],
   "ar": "التسويق الفيروسي هو تسويق كلامي إلكتروني يخبر فيه الناس غيرهم عن منتج يعجبهم أو لا يعجبهم."
  }
 ],
 "hunt": {
  "items": [
   {
    "s": "E-commerce transactions delivered via social media.",
    "keys": [
     "transactions",
     "via social media"
    ],
    "options": [
     "Social media",
     "Social commerce",
     "Social shopping",
     "E-business"
    ],
    "answer": 1
   },
   {
    "s": "Internet-based applications built on Web 2.0 allowing creation and exchange of user-generated content.",
    "keys": [
     "applications",
     "user-generated content"
    ],
    "options": [
     "Social commerce",
     "Social shopping",
     "Social media",
     "Social advertising"
    ],
    "answer": 2
   },
   {
    "s": "Online shopping with social media tools, sharing shopping experiences with friends.",
    "keys": [
     "sharing shopping experiences"
    ],
    "options": [
     "Social shopping",
     "Social commerce",
     "Viral marketing",
     "Group buying"
    ],
    "answer": 0
   },
   {
    "s": "Vendors get free word-of-mouth marketing and improved customer loyalty.",
    "keys": [
     "vendors",
     "free word-of-mouth"
    ],
    "options": [
     "Benefits to customers",
     "Benefits to retailers",
     "Limitations",
     "Drivers"
    ],
    "answer": 1
   },
   {
    "s": "Companies risk loss of control over brand images in review sites.",
    "keys": [
     "loss of control",
     "brand"
    ],
    "options": [
     "Benefit to customers",
     "Benefit to retailers",
     "Limitation of social commerce",
     "Social shopping model"
    ],
    "answer": 2
   },
   {
    "s": "People tell their friends about a product they like, and it spreads rapidly at minimal cost.",
    "keys": [
     "tell their friends",
     "spreads rapidly"
    ],
    "options": [
     "Social ads",
     "Viral marketing",
     "Social sign-on",
     "Flash sales"
    ],
    "answer": 1
   }
  ]
 },
 "chat": {
  "title": "💬 اجتماع ديبة — أي مفهوم هاد؟",
  "intro": "فريق ديبة عم يوصف مواقف من صفحات المتجر، وانت حدّد المفهوم.",
  "options": [
   "Social Commerce",
   "Social Shopping",
   "Viral Marketing",
   "Social Advertising"
  ],
  "msgs": [
   {
    "who": "ديبة",
    "av": "🫒",
    "text": "زبونة اشترت علبة صابون مباشرة عبر رابط بمنشورنا الاجتماعي.",
    "answer": 0,
    "why": "معاملة بيع عبر السوشيال ميديا = Social Commerce."
   },
   {
    "who": "رنا، التسويق",
    "av": "👩",
    "text": "زبونتين اختاروا هدايا سوا بنفس الوقت، وحدة بحلب ووحدة بالشام، وتبادلوا الآراء.",
    "answer": 1,
    "why": "تسوق معاً لحظياً ومشاركة التجربة = Social Shopping."
   },
   {
    "who": "سامر، الطلبات",
    "av": "🧑",
    "text": "فيديو فتح العلبة انتشر بين الصديقات بلا ما ندفع إعلان.",
    "answer": 2,
    "why": "انتشار كلامي إلكتروني سريع = Viral Marketing."
   },
   {
    "who": "رنا",
    "av": "👩",
    "text": "حطينا بانر مدفوع بلوحة نقاش وبألعاب اجتماعية لنوصل لزوار الشبكة.",
    "answer": 3,
    "why": "إعلان مدفوع بالشبكات = Social Advertising (Social Ads)."
   },
   {
    "who": "ديبة",
    "av": "🫒",
    "text": "عرضنا الجماعي خلّى عشر زباين يشتروا سوا ويشاركوا تجربتن.",
    "answer": 1,
    "why": "شراء جماعي ومشاركة تجربة التسوق = Social Shopping."
   }
  ]
 },
 "wrong": {
  "items": [
   {
    "s": "Social media refers to e-commerce transactions delivered via social networks.",
    "wrong": "Social media",
    "right": "Social commerce",
    "page": 99
   },
   {
    "s": "Vendors getting free word-of-mouth marketing is a benefit to customers.",
    "wrong": "customers",
    "right": "retailers",
    "page": 106
   },
   {
    "s": "Shoppers cannot invite friends to shop online at the same time from different locations.",
    "wrong": "cannot",
    "right": "can",
    "page": 111
   },
   {
    "s": "Social ads support social interactions and user contributions and are more complex than social apps.",
    "wrong": "Social ads",
    "right": "Social apps",
    "page": 113
   },
   {
    "s": "The term social commerce was first used by Facebook in 2005.",
    "wrong": "Facebook",
    "right": "Yahoo",
    "page": 100
   },
   {
    "s": "LinkedIn is mainly devoted to expiring photos and drawings.",
    "wrong": "LinkedIn",
    "right": "Snapchat",
    "page": 105
   }
  ]
 }
};
