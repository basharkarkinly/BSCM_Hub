const CH6_GAMES = {
 "warmup": [
  {
   "en": "hardware",
   "ar": "أجهزة / عتاد"
  },
  {
   "en": "server",
   "ar": "خادم"
  },
  {
   "en": "network",
   "ar": "شبكة"
  },
  {
   "en": "browser",
   "ar": "متصفح"
  },
  {
   "en": "hyperlink",
   "ar": "رابط تشعبي"
  },
  {
   "en": "static",
   "ar": "ثابت"
  },
  {
   "en": "dynamic",
   "ar": "ديناميكي / لحظي"
  },
  {
   "en": "protocol",
   "ar": "بروتوكول / قواعد اتصال"
  },
  {
   "en": "wireless",
   "ar": "لاسلكي"
  },
  {
   "en": "hotspot",
   "ar": "نقطة ساخنة"
  }
 ],
 "builddef": [
  {
   "title": "تعريف البنية التحتية",
   "page": 120,
   "chunks": [
    "E-business infrastructure refers to",
    "the combination of hardware,",
    "the network used to link this hardware",
    "and the software applications",
    "used to deliver services to workers, partners and customers."
   ],
   "ar": "البنية التحتية للأعمال الإلكترونية هي مزيج الأجهزة والشبكة التي تربطها وتطبيقات البرمجيات التي تقدم الخدمات للعاملين والشركاء والزبائن."
  },
  {
   "title": "تعريف Intranet",
   "page": 131,
   "chunks": [
    "Intranet is a private network",
    "within a single company",
    "using Internet standards",
    "to enable employees to access and share information."
   ],
   "ar": "الإنترانت شبكة خاصة داخل شركة واحدة تستخدم معايير الإنترنت لتمكين الموظفين من الوصول للمعلومات ومشاركتها."
  },
  {
   "title": "تعريف Extranet",
   "page": 132,
   "chunks": [
    "Extranet is delivered by",
    "extending an intranet beyond a company",
    "to customers, suppliers and collaborators."
   ],
   "ar": "الإكسترانت يتم بتمديد الإنترانت خارج الشركة إلى الزبائن والموردين والمتعاونين."
  }
 ],
 "hunt": {
  "items": [
   {
    "s": "Discussion groups on the Internet classified by subject matter, not necessarily journalism or news.",
    "keys": [
     "discussion groups",
     "subject matter"
    ],
    "options": [
     "Newsgroups",
     "IRC",
     "Video conferencing",
     "E-mail"
    ],
    "answer": 0
   },
   {
    "s": "Allow users to move readily from one document or web site to another.",
    "keys": [
     "move readily",
     "document"
    ],
    "options": [
     "Websites",
     "Hyperlinks",
     "Domains",
     "Plug-ins"
    ],
    "answer": 1
   },
   {
    "s": "A specification for short-range radio communications among mobile devices.",
    "keys": [
     "short-range radio"
    ],
    "options": [
     "4G",
     "WAP",
     "Bluetooth",
     "Wi-Fi"
    ],
    "answer": 2
   },
   {
    "s": "A private network within a single company using Internet standards for employees.",
    "keys": [
     "private network",
     "within a single company"
    ],
    "options": [
     "Extranet",
     "Internet",
     "Intranet",
     "Web"
    ],
    "answer": 2
   },
   {
    "s": "Extending access to some suppliers and customers, but not everyone.",
    "keys": [
     "some suppliers",
     "not everyone"
    ],
    "options": [
     "Intranet",
     "Extranet",
     "Internet",
     "Newsgroup"
    ],
    "answer": 1
   },
   {
    "s": "Slicing data into small packets, routing node to node, and reassembling in order.",
    "keys": [
     "packets",
     "node to node"
    ],
    "options": [
     "HTTP",
     "FTP",
     "SMTP",
     "TCP/IP"
    ],
    "answer": 3
   }
  ]
 },
 "chat": {
  "title": "🖥️ اجتماع ديبة — إنترانت ولا إكسترانت ولا إنترنت؟",
  "intro": "فريق ديبة عم يوصف مين بيقدر يشوف شو، وانت حدّد نوع الشبكة.",
  "options": [
   "Intranet",
   "Extranet",
   "Internet"
  ],
  "msgs": [
   {
    "who": "ديبة",
    "av": "🫒",
    "text": "جدول الشحن ورواتب الفريق بس موظفينا بيقدروا يشوفوهن على شبكتنا الداخلية.",
    "answer": 0,
    "why": "جوّا شركة وحدة وللموظفين بس = Intranet."
   },
   {
    "who": "سامر، الطلبات",
    "av": "🧑",
    "text": "مورّد العبوات بيسجل دخول وبيشوف طلباتنا ومخزوننا، بس العامة ما بيقدروا.",
    "answer": 1,
    "why": "شريك محدد خارج الشركة = Extranet."
   },
   {
    "who": "رنا، التسويق",
    "av": "👩",
    "text": "أي حدا بالعالم بيقدر يفتح متجرنا ويشوف الزيت والصابون.",
    "answer": 2,
    "why": "مفتوح للكل = Internet."
   },
   {
    "who": "ديبة",
    "av": "🫒",
    "text": "وكيل الشحن الشريك بيتابع تسليماتنا بحساب خاص إلو عنا.",
    "answer": 1,
    "why": "متعاون محدد بوصول خاص = Extranet."
   },
   {
    "who": "سامر",
    "av": "🧑",
    "text": "دليل إجراءات التغليف الداخلي منشور بس لفريقنا بأدوات ويب.",
    "answer": 0,
    "why": "نشر داخلي للموظفين = Intranet."
   }
  ]
 },
 "wrong": {
  "items": [
   {
    "s": "A search engine is an electronic message sent from one computer to another.",
    "wrong": "search engine",
    "right": "e-mail",
    "page": 124
   },
   {
    "s": "Bluetooth is a broadband cellular generation with greater reach than Wi-Fi.",
    "wrong": "Bluetooth",
    "right": "WiMAX",
    "page": 129
   },
   {
    "s": "FTP is the protocol used for delivery of e-mail.",
    "wrong": "FTP",
    "right": "SMTP",
    "page": 130
   },
   {
    "s": "A dynamic web page is a page on the web server that is invariant.",
    "wrong": "dynamic",
    "right": "static",
    "page": 125
   },
   {
    "s": "Extending an intranet to selected suppliers creates a public Internet.",
    "wrong": "public Internet",
    "right": "extranet",
    "page": 132
   },
   {
    "s": "HTML is a standard for transferring structured data with extensible new tags.",
    "wrong": "HTML",
    "right": "XML",
    "page": 131
   }
  ]
 }
};
