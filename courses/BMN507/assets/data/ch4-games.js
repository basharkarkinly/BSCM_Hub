const CH4_GAMES = {
 "warmup": [
  {
   "en": "wireless",
   "ar": "لاسلكي"
  },
  {
   "en": "handheld",
   "ar": "محمول باليد"
  },
  {
   "en": "ubiquity",
   "ar": "الانتشار في كل مكان"
  },
  {
   "en": "flexibility",
   "ar": "مرونة"
  },
  {
   "en": "coupon",
   "ar": "كوبون خصم"
  },
  {
   "en": "auction",
   "ar": "مزاد"
  },
  {
   "en": "subscription",
   "ar": "اشتراك"
  },
  {
   "en": "wearable",
   "ar": "قابل للبس"
  },
  {
   "en": "gateway",
   "ar": "بوابة"
  },
  {
   "en": "tracking",
   "ar": "تتبّع"
  }
 ],
 "builddef": [
  {
   "title": "تعريف M-Commerce",
   "page": 76,
   "chunks": [
    "Mobile commerce (m-commerce),",
    "also known as m-business,",
    "refers to conducting e-commerce",
    "by using mobile devices",
    "and wireless networks."
   ],
   "ar": "التجارة عبر الموبايل، وتسمى أيضاً أعمال الموبايل، هي إجراء التجارة الإلكترونية بأجهزة موبايل وشبكات لاسلكية."
  },
  {
   "title": "تعريف Identifiability",
   "page": 80,
   "chunks": [
    "M-commerce has the ability",
    "to identify user of a service,",
    "as mobile devices are typically",
    "used by an individual."
   ],
   "ar": "التجارة عبر الموبايل قادرة تحدد هوية مستخدم الخدمة لأنو أجهزة الموبايل بيستعملها عادة فرد واحد."
  },
  {
   "title": "تعريف Business Apps",
   "page": 83,
   "chunks": [
    "Business Apps represent apps",
    "created by businesses",
    "to sell, buy, advertise,",
    "and maintain business operations."
   ],
   "ar": "تطبيقات الأعمال هي تطبيقات أنشأتها الشركات للبيع والشراء والإعلان وتسيير عمليات الأعمال."
  }
 ],
 "hunt": {
  "items": [
   {
    "s": "The flexibility provided by mobile devices offers greater advantages for m-commerce than other forms of e-commerce.",
    "keys": [
     "flexibility"
    ],
    "options": [
     "Ubiquity",
     "Convenience",
     "Localization",
     "Immediacy"
    ],
    "answer": 1
   },
   {
    "s": "Knowledge of the user's location enables information on nearby ATMs and turn-by-turn navigation.",
    "keys": [
     "nearby",
     "location"
    ],
    "options": [
     "Personalization",
     "Identifiability",
     "Localization",
     "Currentness"
    ],
    "answer": 2
   },
   {
    "s": "Mobile devices are typically used by an individual, so the user of a service can be identified.",
    "keys": [
     "individual",
     "identified"
    ],
    "options": [
     "Identifiability",
     "Convenience",
     "Accessibility",
     "Ubiquity"
    ],
    "answer": 0
   },
   {
    "s": "Businesses capitalize on supply chain management systems that connect them to their business partners.",
    "keys": [
     "supply chain",
     "business partners"
    ],
    "options": [
     "G2C",
     "C2C",
     "B2B",
     "B2C"
    ],
    "answer": 2
   },
   {
    "s": "Council tax, traffic penalty payments and tax calculators are moved to mobile devices.",
    "keys": [
     "traffic penalty",
     "tax calculators"
    ],
    "options": [
     "B2C",
     "G2C",
     "B2B",
     "C2C"
    ],
    "answer": 1
   },
   {
    "s": "Apps created by businesses to sell, buy, advertise, and maintain business operations.",
    "keys": [
     "sell, buy, advertise"
    ],
    "options": [
     "Game Apps",
     "App Stores",
     "Business Apps",
     "Educational Apps"
    ],
    "answer": 2
   }
  ]
 },
 "chat": {
  "title": "📱 اجتماع ديبة — أي خاصية هاي؟",
  "intro": "فريق ديبة عم يوصف مواقف من متجرها، وانت حدّد خاصية التجارة عبر الموبايل.",
  "options": [
   "Ubiquity",
   "Convenience",
   "Localization",
   "Identifiability"
  ],
  "msgs": [
   {
    "who": "ديبة",
    "av": "🫒",
    "text": "موبايلي بجيبتي طول النهار، وبشوف الأسعار والمخزون فوراً وين ما كنت.",
    "answer": 0,
    "why": "جهاز خفيف معك دايماً ومعلومة فورية = Ubiquity."
   },
   {
    "who": "سامر، مسؤول الطلبات",
    "av": "🧑",
    "text": "الزبونة بتطلب بالوقت والمكان يلي بيناسبوها، مرونة الجهاز هي السر.",
    "answer": 1,
    "why": "كلمة flexibility واختيار الوقت والمكان = Convenience."
   },
   {
    "who": "رنا، التسويق",
    "av": "👩",
    "text": "منبعت كوبون بس للزباين القريبين من نقطة الاستلام، منعرف موقعن بـGPS.",
    "answer": 2,
    "why": "معرفة الموقع وخدمة قريبة = Localization."
   },
   {
    "who": "ديبة",
    "av": "🫒",
    "text": "منعرف مين الزبونة لأنو موبايلها إلها وحدها وفيه معرّف مدمج.",
    "answer": 3,
    "why": "معرفة هوية المستخدم = Identifiability."
   },
   {
    "who": "سامر",
    "av": "🧑",
    "text": "حتى وهي مسافرة، الجهاز معها وبتوصلها معلومة لحظية عن طلبها.",
    "answer": 0,
    "why": "وجود الجهاز والمعلومة الفورية وين ما كانت = Ubiquity."
   }
  ]
 },
 "wrong": {
  "items": [
   {
    "s": "Ubiquity is the flexibility provided by mobile devices to use services at a chosen time and place.",
    "wrong": "Ubiquity",
    "right": "Convenience",
    "page": 79
   },
   {
    "s": "MMS is a short text message of up to 140 or 160 characters.",
    "wrong": "MMS",
    "right": "SMS",
    "page": 90
   },
   {
    "s": "Traffic penalty payments by mobile are an example of the B2C model.",
    "wrong": "B2C",
    "right": "G2C",
    "page": 81
   },
   {
    "s": "Apps created by businesses to sell, buy and advertise are called game apps.",
    "wrong": "game apps",
    "right": "business apps",
    "page": 83
   },
   {
    "s": "Bluetooth is a broadband cellular generation succeeding 4G.",
    "wrong": "Bluetooth",
    "right": "5G",
    "page": 88
   },
   {
    "s": "A desktop PC has a built-in identifier, whereas a mobile phone is anonymous.",
    "wrong": "desktop PC",
    "right": "mobile phone",
    "page": 80
   }
  ]
 }
};
