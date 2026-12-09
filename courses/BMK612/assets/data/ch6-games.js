/* داتا ألعاب الفصل 6: قبل ما تبلّش، ركّب التعريف، صياد الكلمات، الشات، لاقي الكلمة الغلط، وألعاب الفصل الخاصة */
const CH6_GAMES = {
 "warmup": [
  {
   "en": "tailoring",
   "ar": "تفصيل / تعديل"
  },
  {
   "en": "unsolicited order",
   "ar": "طلب ما انطلب"
  },
  {
   "en": "incentives",
   "ar": "حوافز"
  },
  {
   "en": "deterrent",
   "ar": "رادع / عائق"
  },
  {
   "en": "intermediary",
   "ar": "وسيط"
  },
  {
   "en": "commission",
   "ar": "عمولة"
  },
  {
   "en": "creditworthiness",
   "ar": "جدارة ائتمانية"
  },
  {
   "en": "negotiable",
   "ar": "قابل للتداول"
  },
  {
   "en": "tangible obligation",
   "ar": "التزام ملموس"
  },
  {
   "en": "volatility",
   "ar": "تقلّب"
  }
 ],
 "builddef": [
  {
   "title": "تعريف Export marketing",
   "page": 109,
   "chunks": [
    "Export marketing is",
    "the integrated marketing",
    "of goods and services",
    "that are destined for customers",
    "in international markets."
   ],
   "ar": "التسويق المتكامل لسلع وخدمات لزبائن دوليين."
  },
  {
   "title": "تعريف Letter of credit",
   "page": 116,
   "chunks": [
    "A letter of credit is",
    "essentially a document",
    "stating that a bank",
    "has substituted its creditworthiness",
    "for that of the import-buyer."
   ],
   "ar": "البنك بيحط جدارتو مكان المستورد."
  },
  {
   "title": "تعريف Outsourcing",
   "page": 118,
   "chunks": [
    "Outsourcing is",
    "shifting production jobs",
    "or work assignments",
    "to another company",
    "to cut costs."
   ],
   "ar": "نقل الشغل لشركة تانية لتخفيف الكلفة."
  }
 ],
 "hunt": {
  "items": [
   {
    "s": "The only marketing mix element that differs is the place, that is, the country where the product is sold.",
    "keys": [
     "only marketing mix element"
    ],
    "options": [
     "Export selling",
     "Export marketing",
     "Licensing",
     "Franchising"
    ],
    "answer": 0
   },
   {
    "s": "Retains its own identity by operating in its own name and is paid a straight commission.",
    "keys": [
     "its own name",
     "straight commission"
    ],
    "options": [
     "EMC",
     "Manufacturer's export agent",
     "Export merchant",
     "Cooperative exporter"
    ],
    "answer": 1
   },
   {
    "s": "Acts as the export department for two or more manufacturers whose product lines do not compete.",
    "keys": [
     "export department for two or more manufacturers"
    ],
    "options": [
     "EMC",
     "ECH",
     "Broker",
     "Export merchant"
    ],
    "answer": 0
   },
   {
    "s": "Brings a buyer and a seller together and receives a fee, without handling the products.",
    "keys": [
     "receives a fee"
    ],
    "options": [
     "Export/import broker",
     "Export merchant",
     "EMC",
     "MEA"
    ],
    "answer": 0
   },
   {
    "s": "A payment instrument that transfers all the risk of nonpayment onto the exporter.",
    "keys": [
     "all the risk of nonpayment"
    ],
    "options": [
     "Letter of credit",
     "Draft",
     "Cash in advance",
     "Open account"
    ],
    "answer": 1
   },
   {
    "s": "Payment is due when the importer receives the goods.",
    "keys": [
     "receives the goods"
    ],
    "options": [
     "Sight draft",
     "Date draft",
     "Arrival draft",
     "Letter of credit"
    ],
    "answer": 2
   },
   {
    "s": "Prevail when exchange controls are minimal and exporters have long-standing relations with buyers.",
    "keys": [
     "long-standing relations"
    ],
    "options": [
     "Open accounts",
     "Cash in advance",
     "Letter of credit",
     "Sight draft"
    ],
    "answer": 0
   },
   {
    "s": "A government-imposed limit on the number of units or the total value that can be imported.",
    "keys": [
     "number of units"
    ],
    "options": [
     "Quota",
     "Duty",
     "Customs procedures",
     "Subsidy"
    ],
    "answer": 0
   }
  ]
 },
 "wrong": {
  "items": [
   {
    "s": "The manufacturer's export agent does engage in buy-and-sell arrangements with the manufacturers represented.",
    "wrong": "does",
    "right": "does not",
    "page": 114
   },
   {
    "s": "The political risk of the Triad countries is substantial compared to that of a less-developed country.",
    "wrong": "substantial",
    "right": "quite limited",
    "page": 119
   },
   {
    "s": "The export commission house assumes all the financial risk.",
    "wrong": "all",
    "right": "no",
    "page": 113
   },
   {
    "s": "A draft transfers all the risk of nonpayment onto the importer.",
    "wrong": "importer.",
    "right": "exporter/seller",
    "page": 116
   },
   {
    "s": "An arrival draft requires payment on a particular date.",
    "wrong": "arrival",
    "right": "date",
    "page": 117
   },
   {
    "s": "Export selling is the integrated marketing of goods and services destined for international customers.",
    "wrong": "selling",
    "right": "marketing",
    "page": 109
   },
   {
    "s": "Unlike a subsidiary, a foreign sales branch is not a separate legal entity.",
    "wrong": null,
    "right": null,
    "page": 115
   },
   {
    "s": "The greater the distance between the source and the market, the lower the transportation cost.",
    "wrong": "lower",
    "right": "higher",
    "page": 119
   },
   {
    "s": "Most companies start their international expansion by exporting.",
    "wrong": null,
    "right": null,
    "page": 109
   }
  ]
 },
 "chat": {
  "title": "☕ «هاديا» عم تختار كيف تقبض — مين بيقترح أي طريقة دفع؟",
  "intro": "اجتماع المالية قبل الشحنة الأولى.",
  "options": [
   "Letter of credit",
   "Draft (documentary collection)",
   "Cash in advance",
   "Open account"
  ],
  "ask": "الاقتراح هاد أي طريقة دفع؟",
  "msgs": [
   {
    "who": "المدير المالي",
    "av": "🧔",
    "text": "الشاري بدبي جديد والخطر عالي. خلّي بنكو يتعهّد إنو بيدفع لما نسلّم المستندات المطابقة.",
    "answer": 0,
    "why": "البنك بيحط جدارتو مكان المستورد = Letter of credit."
   },
   {
    "who": "رنا",
    "av": "👩",
    "text": "الصفقة صغيرة، خلّينا نعمل سند عن طريق البنك، رسومو أقل، بس الخطر علينا نحنا.",
    "answer": 1,
    "why": "رسوم أقل والخطر عالمصدّر = Draft."
   },
   {
    "who": "سامر",
    "av": "🧑",
    "text": "البلد التاني عندو قيود صرف بتأخّر المصاري شهور. بدنا ندفعو قبل ما نشحن.",
    "answer": 2,
    "why": "قيود صرف وخطر عالي = Cash in advance."
   },
   {
    "who": "لين",
    "av": "👩‍💼",
    "text": "هاد فرعنا ببرلين ومنتعامل معو من سنين، يدفع بعد ما يستلم.",
    "answer": 3,
    "why": "علاقة قديمة ومبيعات داخلية = Open account."
   }
  ]
 }
};
