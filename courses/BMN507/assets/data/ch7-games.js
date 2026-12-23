const CH7_GAMES = {
 "warmup": [
  {
   "en": "bottleneck",
   "ar": "عنق زجاجة"
  },
  {
   "en": "circulation",
   "ar": "تداول"
  },
  {
   "en": "settlement",
   "ar": "تسوية"
  },
  {
   "en": "spending limit",
   "ar": "حد الإنفاق"
  },
  {
   "en": "billing period",
   "ar": "فترة الفوترة"
  },
  {
   "en": "dispute",
   "ar": "اعتراض / نزاع"
  },
  {
   "en": "counterfeit",
   "ar": "مزوّر"
  },
  {
   "en": "anonymous",
   "ar": "مجهول الهوية"
  },
  {
   "en": "gateway",
   "ar": "بوابة"
  },
  {
   "en": "fraud",
   "ar": "احتيال"
  }
 ],
 "builddef": [
  {
   "title": "تعريف الدفع الإلكتروني",
   "page": 139,
   "chunks": [
    "The parties of e-transaction,",
    "including customers, vendors",
    "and financial institutions,",
    "use secure and electronic means",
    "to make payment",
    "or money circulation."
   ],
   "ar": "أطراف العملية الإلكترونية، ومنهن الزبائن والبائعون والمؤسسات المالية، بيستعملوا وسائل إلكترونية آمنة للدفع أو تدوير المال."
  },
  {
   "title": "تعريف المحفظة الرقمية",
   "page": 147,
   "chunks": [
    "A digital wallet is",
    "an electronic device or software",
    "that can store credit card numbers,",
    "digital cash, owner identification,",
    "and owner contact information",
    "and provide that information",
    "to an online business at checkout."
   ],
   "ar": "المحفظة الرقمية جهاز أو برنامج بيخزّن أرقام البطاقات والنقد الرقمي وهوية المالك وبيانات تواصلو وبيقدمها للمتجر عند الدفع."
  },
  {
   "title": "تعريف الدفع بالموبايل",
   "page": 151,
   "chunks": [
    "Mobile payment is",
    "an alternative payment system",
    "where the mobile user",
    "makes payment using the mobile device",
    "for a wide range of services or goods."
   ],
   "ar": "الدفع بالموبايل نظام دفع بديل بيستعمل فيه المستخدم جهاز الموبايل للدفع مقابل خدمات أو بضائع متنوعة."
  }
 ],
 "hunt": {
  "items": [
   {
    "s": "Availability of an e-payment system at the online point of sale for large sums or micropayments.",
    "keys": [
     "online point of sale",
     "large sums or micropayments"
    ],
    "options": [
     "Applicability",
     "Ease to obtain",
     "Anonymity",
     "Liability"
    ],
    "answer": 0
   },
   {
    "s": "A spending limit based on the user's credit history, with interest on any unpaid balance.",
    "keys": [
     "credit history",
     "interest on any unpaid balance"
    ],
    "options": [
     "Debit card",
     "Charge card",
     "Credit card",
     "Gift card"
    ],
    "answer": 2
   },
   {
    "s": "No spending limit, and the entire amount is due at the end of the billing period.",
    "keys": [
     "no spending limit",
     "entire amount is due"
    ],
    "options": [
     "Credit card",
     "Charge card",
     "Debit card",
     "Single-use card"
    ],
    "answer": 1
   },
   {
    "s": "Small payments made online, usually under $10, because card fees are too expensive.",
    "keys": [
     "under $10"
    ],
    "options": [
     "Micropayment",
     "Aggregation",
     "Digital cash",
     "Charge card"
    ],
    "answer": 0
   },
   {
    "s": "Payments from a single consumer are accumulated and processed periodically, e.g. once a month.",
    "keys": [
     "accumulated",
     "processed periodically"
    ],
    "options": [
     "Direct payment",
     "À la carte",
     "Aggregation",
     "Subscriptions"
    ],
    "answer": 2
   },
   {
    "s": "Either the whole transaction is executed successfully or the state of the system does not change.",
    "keys": [
     "whole transaction",
     "does not change"
    ],
    "options": [
     "Confidentiality",
     "Atomicity",
     "Availability",
     "Authorization"
    ],
    "answer": 1
   }
  ]
 },
 "chat": {
  "title": "💬 اجتماع ديبة — كل وحدة شو بدها تدفع؟",
  "intro": "زبونات ديبة عم يحكوا كيف بيفضلوا يدفعوا. خمّن وسيلة الدفع.",
  "options": [
   "Credit Card",
   "Debit Card",
   "Charge Card",
   "Digital Wallet"
  ],
  "msgs": [
   {
    "who": "رنا، زبونة",
    "av": "👩",
    "text": "بدي اشتري زيت هلأ وأدفع جزء هالشهر والباقي بعدين، حتى لو في فائدة.",
    "answer": 0,
    "why": "حد ائتماني وحد أدنى وفائدة على الباقي = بطاقة ائتمانية."
   },
   {
    "who": "سامر، زبون",
    "av": "🧑",
    "text": "ما بحب الديون. خصموا المبلغ من حسابي البنكي فوراً وحوّلوه لديبة.",
    "answer": 1,
    "why": "خصم فوري من الحساب البنكي = بطاقة خصم EFTPOS."
   },
   {
    "who": "لين، زبونة",
    "av": "👩‍💼",
    "text": "بطاقتي بلا حد، بس لازم سدّد كل شي آخر الشهر وبلا فائدة.",
    "answer": 2,
    "why": "بلا حد ودفع كامل آخر الفترة وبلا فائدة = بطاقة شحن."
   },
   {
    "who": "هبة، زبونة",
    "av": "🧕",
    "text": "تعبت أكتب اسمي وعنواني ورقم بطاقتي بكل موقع. بدي دخّلن مرة وحدة.",
    "answer": 3,
    "why": "تخزين البيانات وإدخالها مرة وحدة = محفظة رقمية."
   },
   {
    "who": "ديبة",
    "av": "🧕",
    "text": "وأنا بدي وسيلة بتحمي زبونتي ٣٠ يوم إذا اعترضت على عملية أونلاين.",
    "answer": 0,
    "why": "حماية الاعتراض ٣٠ يوم من ميزات البطاقة الائتمانية."
   }
  ]
 },
 "wrong": {
  "items": [
   {
    "s": "Electronic currency models allow payments via an existing personalized bank account.",
    "wrong": "Electronic currency",
    "right": "Account-based",
    "page": 142
   },
   {
    "s": "A debit card has a spending limit based on the user's credit history and charges interest on unpaid balances.",
    "wrong": "debit",
    "right": "credit",
    "page": 143
   },
   {
    "s": "A charge card accumulates interest charges on the unpaid balance.",
    "wrong": "accumulates",
    "right": "does not accumulate",
    "page": 144
   },
   {
    "s": "Micropayments are small online payments, usually over $100.",
    "wrong": "over $100",
    "right": "under $10",
    "page": 149
   },
   {
    "s": "In offline cash storage, a trusted third party holds the consumer's cash accounts.",
    "wrong": "offline",
    "right": "online",
    "page": 146
   },
   {
    "s": "Magnetic strip cards can send and receive information and increment stored value by themselves.",
    "wrong": "can",
    "right": "cannot (they are passive)",
    "page": 147
   }
  ]
 }
};
