/* بنك أسئلة الفصل 7 — الدفع الإلكتروني */
const CH7_POOL = [
 {
  "origin": "bank",
  "type": "tf",
  "question": "E-payment introduces digital circulation to realize information transmission, so all means of e-payment are digitalized.",
  "answer": true,
  "explanation": "✅ صح: التداول رقمي وكل وسائل الدفع الإلكتروني رقمية، عكس التداول المادي التقليدي. ❌ الغلط بيكون لو قلنا إنو بيعتمد على الكاش والشيكات.",
  "ar": {
   "q": "الدفع الإلكتروني بيدخل التداول الرقمي لتحقيق نقل المعلومات، فكل وسائلو رقمية."
  },
  "book": 1,
  "ref": {
   "url": "chapters/chapter-7-lesson.html#definition",
   "page": 139,
   "label": "تعريف الدفع الإلكتروني"
  }
 },
 {
  "origin": "bank",
  "type": "tf",
  "question": "Electronic currency models allow for payments via an existing personalized account, usually a bank or intermediary account.",
  "answer": false,
  "explanation": "❌ غلط: هاد وصف Account-Based Models. ✅ نماذج العملة الإلكترونية بتشترط إنو مع الدافع مبلغ كافٍ من العملة الإلكترونية.",
  "ar": {
   "q": "نماذج العملة الإلكترونية بتسمح بالدفع عبر حساب شخصي موجود، عادة حساب بنكي أو وسيط."
  },
  "book": 2,
  "ref": {
   "url": "chapters/chapter-7-lesson.html#models",
   "page": 142,
   "label": "نموذجا الدفع"
  }
 },
 {
  "origin": "bank",
  "type": "tf",
  "question": "A digital wallet can store credit card numbers, digital cash, owner identification and contact information, and provide them at checkout.",
  "answer": true,
  "explanation": "✅ صح: هاد تعريف المحفظة الرقمية بالكتاب حرفياً. ❌ هي مو بس لتخزين الكاش الورقي.",
  "ar": {
   "q": "المحفظة الرقمية بتخزّن أرقام البطاقات والنقد الرقمي وهوية المالك وبيانات تواصلو وبتقدمها عند الدفع."
  },
  "book": 3,
  "ref": {
   "url": "chapters/chapter-7-lesson.html#methods",
   "page": 147,
   "label": "المحفظة الرقمية"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "Which choice is NOT a feature of e-payment?",
  "options": [
   "Supported by computer technologies, it realizes storage, payment and circulation",
   "Multiple functions are integrated, including deposit, loan and non-cash settlement",
   "It is widely applied in production, exchange, distribution and consumption",
   "It is complex, unsecure, slow and not reliable"
  ],
  "answerIndex": 3,
  "explanation": "✅ الجواب الأخير مو ميزة: الكتاب بيقول بسيط وآمن وسريع وموثوق. ❌ الخيارات التلاتة الأولى ميزات مذكورة نصاً.",
  "ar": {
   "q": "شو الخيار يلي مو ميزة للدفع الإلكتروني؟",
   "o": {
    "Supported by computer technologies, it realizes storage, payment and circulation": "مدعوم بتقنيات الحاسوب وبيحقق التخزين والدفع والتداول",
    "Multiple functions are integrated, including deposit, loan and non-cash settlement": "وظائف متعددة متكاملة ومنها الودائع والقروض والتسوية غير النقدية",
    "It is widely applied in production, exchange, distribution and consumption": "بينتشر بالإنتاج والتبادل والتوزيع والاستهلاك",
    "It is complex, unsecure, slow and not reliable": "معقّد وغير آمن وبطيء وغير موثوق"
   }
  },
  "book": 4,
  "ref": {
   "url": "chapters/chapter-7-lesson.html#definition",
   "page": 140,
   "label": "ميزات الدفع الإلكتروني"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "______ represents the availability of an e-payment system at the online point of sale for various payment sizes and destinations.",
  "options": [
   "Applicability",
   "Ease to obtain",
   "Reliability",
   "Security"
  ],
  "answerIndex": 0,
  "explanation": "✅ Applicability هي التوفر عند نقطة البيع لأحجام ووجهات مختلفة. ❌ Ease to obtain للتسجيل السريع، ❌ Reliability للبساطة والشفافية، ❌ Security للمخاطرة والثقة.",
  "ar": {
   "q": "______ بتمثّل توفر نظام الدفع الإلكتروني عند نقطة البيع أونلاين لأحجام دفع ووجهات مختلفة.",
   "o": {
    "Applicability": "قابلية التطبيق",
    "Ease to obtain": "سهولة الحصول",
    "Reliability": "الموثوقية",
    "Security": "الأمن"
   }
  },
  "book": 5,
  "ref": {
   "url": "chapters/chapter-7-lesson.html#characteristics",
   "page": 141,
   "label": "خصائص الدفع الإلكتروني"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "A ______ has a spending limit based on the user's credit history; the user can pay the full balance or a minimum amount each billing period.",
  "options": [
   "Debit card",
   "Credit card",
   "Charge card",
   "Purchasing card"
  ],
  "answerIndex": 1,
  "explanation": "✅ البطاقة الائتمانية: حد حسب التاريخ الائتماني وحد أدنى وفائدة. ❌ الخصم بيخصم فوراً، ❌ الشحن بلا حد وبلا فائدة.",
  "ar": {
   "q": "______ إلها حد إنفاق حسب التاريخ الائتماني للمستخدم، وبيقدر يدفع الرصيد كامل أو حد أدنى كل فترة فوترة.",
   "o": {
    "Debit card": "بطاقة خصم",
    "Credit card": "بطاقة ائتمانية",
    "Charge card": "بطاقة شحن",
    "Purchasing card": "بطاقة شراء"
   }
  },
  "book": 6,
  "ref": {
   "url": "chapters/chapter-7-lesson.html#methods",
   "page": 143,
   "label": "البطاقة الائتمانية"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "In e-payment, the parties of the e-transaction include:",
  "options": [
   "Customers, vendors and financial institutions",
   "Only banks",
   "Only customers and governments",
   "Merchants and shipping companies"
  ],
  "answerIndex": 0,
  "explanation": "✅ الزبائن والبائعون والمؤسسات المالية حسب التعريف. ❌ البنوك وحدها أو الحكومات مو التعريف الكامل.",
  "ar": {
   "q": "أطراف العملية الإلكترونية بالدفع الإلكتروني بتشمل:",
   "o": {
    "Customers, vendors and financial institutions": "الزبائن والبائعين والمؤسسات المالية",
    "Only banks": "البنوك بس",
    "Only customers and governments": "الزبائن والحكومات بس",
    "Merchants and shipping companies": "التجار وشركات الشحن"
   }
  },
  "ref": {
   "url": "chapters/chapter-7-lesson.html#definition",
   "page": 139,
   "label": "تعريف الدفع الإلكتروني"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "Compared with traditional payment, e-payment works on an open system platform (the Internet).",
  "answer": true,
  "explanation": "✅ صح: بيئة مفتوحة هي الإنترنت، بينما التقليدي بنظام مغلق نسبياً. ❌ العكس غلط.",
  "ar": {
   "q": "مقارنة بالدفع التقليدي، الدفع الإلكتروني بيشتغل على منصة نظام مفتوح (الإنترنت)."
  },
  "ref": {
   "url": "chapters/chapter-7-lesson.html#definition",
   "page": 139,
   "label": "الدفع الإلكتروني مقابل التقليدي"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "Why are conventional payment instruments a bottleneck in e-commerce?",
  "options": [
   "They are too slow and costly, especially for micropayments",
   "They are too fast",
   "They need no banks",
   "They are fully digital"
  ],
  "answerIndex": 0,
  "explanation": "✅ الكاش والشيكات بطيئة وكلفة معالجتها عالية، خاصة للمبالغ الصغيرة. ❌ هي مو رقمية ولا سريعة.",
  "ar": {
   "q": "ليه وسائل الدفع التقليدية عنق زجاجة بالتجارة الإلكترونية؟",
   "o": {
    "They are too slow and costly, especially for micropayments": "بطيئة ومكلفة، خاصة للدفعات المصغّرة",
    "They are too fast": "سريعة زيادة",
    "They need no banks": "ما بتحتاج بنوك",
    "They are fully digital": "رقمية بالكامل"
   }
  },
  "ref": {
   "url": "chapters/chapter-7-lesson.html#definition",
   "page": 139,
   "label": "عنق زجاجة الدفع"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "The fifth and latest phase of e-payment development is:",
  "options": [
   "Bank-to-bank settlement by computer",
   "ATM cash withdrawal",
   "POS automatic deduction",
   "Direct transfer and settlement through the network, i.e. online payment"
  ],
  "answerIndex": 3,
  "explanation": "✅ المرحلة الخامسة هي الدفع أونلاين بأي مكان ووقت. ❌ الصرّاف مرحلة ثالثة ونقاط البيع رابعة.",
  "ar": {
   "q": "المرحلة الخامسة والأحدث بتطوّر الدفع الإلكتروني هي:",
   "o": {
    "Bank-to-bank settlement by computer": "تسوية بين البنوك بالحاسوب",
    "ATM cash withdrawal": "السحب من الصرّاف الآلي",
    "POS automatic deduction": "الخصم التلقائي بنقاط البيع",
    "Direct transfer and settlement through the network, i.e. online payment": "التحويل والتسوية المباشرة عبر الشبكة، أي الدفع أونلاين"
   }
  },
  "ref": {
   "url": "chapters/chapter-7-lesson.html#definition",
   "page": 141,
   "label": "مراحل تطوّر الدفع الإلكتروني"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "E-payment is usually accomplished through an exclusive network for banks.",
  "answer": true,
  "explanation": "✅ صح: هي الميزة الخامسة بالكتاب. ❌ مو عبر شبكات التواصل الاجتماعي.",
  "ar": {
   "q": "الدفع الإلكتروني عادة بيتم عبر شبكة خاصة بالبنوك."
  },
  "ref": {
   "url": "chapters/chapter-7-lesson.html#definition",
   "page": 140,
   "label": "ميزات الدفع الإلكتروني"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "Which characteristic means quick registration and easy navigation in the payment system?",
  "options": [
   "Applicability",
   "Ease to obtain",
   "Liability",
   "Anonymity"
  ],
  "answerIndex": 1,
  "explanation": "✅ Ease to obtain للتسجيل السريع والتنقل السهل. ❌ Applicability للتوفر، ❌ Liability للحماية من الخسارة، ❌ Anonymity للخصوصية.",
  "ar": {
   "q": "أي خاصية معناها تسجيل سريع وتنقّل سهل بنظام الدفع؟",
   "o": {
    "Applicability": "قابلية التطبيق",
    "Ease to obtain": "سهولة الحصول",
    "Liability": "المسؤولية",
    "Anonymity": "إخفاء الهوية"
   }
  },
  "ref": {
   "url": "chapters/chapter-7-lesson.html#characteristics",
   "page": 141,
   "label": "خصائص الدفع الإلكتروني"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "Liability as an e-payment characteristic is based on:",
  "options": [
   "Hiding personal information",
   "Protecting customers from potential monetary losses",
   "Fast registration",
   "Availability at the point of sale"
  ],
  "answerIndex": 1,
  "explanation": "✅ Liability حماية الزبائن من الخسائر المالية. ❌ إخفاء المعلومات هو Anonymity، ❌ التوفر هو Applicability.",
  "ar": {
   "q": "المسؤولية كخاصية للدفع الإلكتروني قائمة على:",
   "o": {
    "Hiding personal information": "إخفاء المعلومات الشخصية",
    "Protecting customers from potential monetary losses": "حماية الزبائن من الخسائر المالية المحتملة",
    "Fast registration": "التسجيل السريع",
    "Availability at the point of sale": "التوفر عند نقطة البيع"
   }
  },
  "ref": {
   "url": "chapters/chapter-7-lesson.html#characteristics",
   "page": 142,
   "label": "خصائص الدفع الإلكتروني"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "The transaction cost of e-payment should be relatively small to allow payments of any size.",
  "answer": true,
  "explanation": "✅ صح: رسم ثابت أو نسبة، ولازم يكون صغير ليصلح للكبير والمصغّر. ❌ كلفة كبيرة بتقتل الدفع المصغّر.",
  "ar": {
   "q": "كلفة عملية الدفع الإلكتروني لازم تكون صغيرة نسبياً لتسمح بدفعات بأي حجم."
  },
  "ref": {
   "url": "chapters/chapter-7-lesson.html#characteristics",
   "page": 141,
   "label": "كلفة العملية"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "Account-based e-payment models are based on all of the following EXCEPT:",
  "options": [
   "Credit and debit cards online",
   "Intermediary services",
   "Mobile/wireless payments and online banking",
   "Holding an amount of electronic currency"
  ],
  "answerIndex": 3,
  "explanation": "✅ امتلاك عملة إلكترونية هو نموذج العملة الإلكترونية. ❌ الباقي كلّو أمثلة حساب قائم على الحساب.",
  "ar": {
   "q": "النماذج القائمة على الحساب بتعتمد على كل التالي ما عدا:",
   "o": {
    "Credit and debit cards online": "البطاقات الائتمانية والخصم أونلاين",
    "Intermediary services": "خدمات الوسطاء",
    "Mobile/wireless payments and online banking": "الدفع بالموبايل والخدمات البنكية أونلاين",
    "Holding an amount of electronic currency": "امتلاك مبلغ من العملة الإلكترونية"
   }
  },
  "ref": {
   "url": "chapters/chapter-7-lesson.html#models",
   "page": 142,
   "label": "النماذج القائمة على الحساب"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "Electronic currency models are divided into payments based on:",
  "options": [
   "Smart cards, online cash systems and electronic transfer of funds",
   "Cash, checks and bank drafts",
   "SMS, WAP and SIM cards",
   "Credit, debit and charge cards"
  ],
  "answerIndex": 0,
  "explanation": "✅ بطاقات ذكية وأنظمة نقد أونلاين وتحويل أموال إلكتروني. ❌ الكاش والشيكات تقليدية، ❌ SMS وWAP طرق موبايل.",
  "ar": {
   "q": "نماذج العملة الإلكترونية بتنقسم لدفعات قائمة على:",
   "o": {
    "Smart cards, online cash systems and electronic transfer of funds": "البطاقات الذكية وأنظمة النقد أونلاين وتحويل الأموال إلكترونياً",
    "Cash, checks and bank drafts": "الكاش والشيكات والحوالات البنكية",
    "SMS, WAP and SIM cards": "الرسائل وWAP وشرائح SIM",
    "Credit, debit and charge cards": "بطاقات الائتمان والخصم والشحن"
   }
  },
  "ref": {
   "url": "chapters/chapter-7-lesson.html#models",
   "page": 143,
   "label": "نماذج العملة الإلكترونية"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "Most B2C online payments are made using credit or debit cards, with PayPal accounting for most of the remainder.",
  "answer": true,
  "explanation": "✅ صح: الكاش والشيكات صعبين أونلاين، فالبطاقات أساسية وPayPal أغلب الباقي. ❌ مو العكس.",
  "ar": {
   "q": "أغلب دفعات B2C أونلاين بالبطاقات الائتمانية أو الخصم، وPayPal بيشكّل أغلب الباقي."
  },
  "ref": {
   "url": "chapters/chapter-7-lesson.html#methods",
   "page": 143,
   "label": "وسائل الدفع"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "A debit card is also called:",
  "options": [
   "A charge card",
   "An EFTPOS card",
   "A single-use card",
   "A gift card"
  ],
  "answerIndex": 1,
  "explanation": "✅ بطاقة الخصم هي EFTPOS. ❌ الشحن والهدية والاستعمال الواحد أنواع تانية.",
  "ar": {
   "q": "بطاقة الخصم بينقالها كمان:",
   "o": {
    "A charge card": "بطاقة شحن",
    "An EFTPOS card": "بطاقة EFTPOS",
    "A single-use card": "بطاقة استعمال واحد",
    "A gift card": "بطاقة هدية"
   }
  },
  "ref": {
   "url": "chapters/chapter-7-lesson.html#methods",
   "page": 144,
   "label": "بطاقة الخصم"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "Online and telephone card purchases are called ______ transactions and carry extra risk.",
  "options": [
   "Card present",
   "Card not present",
   "Offline cash",
   "Stored-value"
  ],
  "answerIndex": 1,
  "explanation": "✅ card not present لأنو حامل البطاقة مو حاضر وما بيقدر يثبت هويتو بسهولة. ❌ card present عكسها.",
  "ar": {
   "q": "مشتريات البطاقة أونلاين وبالتلفون بينقالها عمليات ______ وفيها مخاطرة إضافية.",
   "o": {
    "Card present": "حضور البطاقة",
    "Card not present": "غياب البطاقة",
    "Offline cash": "نقد أوفلاين",
    "Stored-value": "قيمة مخزنة"
   }
  },
  "ref": {
   "url": "chapters/chapter-7-lesson.html#methods",
   "page": 144,
   "label": "البطاقة الائتمانية"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "A charge card involves a line of credit and accumulates interest charges.",
  "answer": false,
  "explanation": "❌ غلط: بطاقة الشحن بلا خط ائتمان وبلا فائدة، والمبلغ كلو آخر الفترة. ✅ الفائدة والحد الأدنى للبطاقة الائتمانية.",
  "ar": {
   "q": "بطاقة الشحن فيها خط ائتمان وبتتراكم عليها فوائد."
  },
  "ref": {
   "url": "chapters/chapter-7-lesson.html#methods",
   "page": 144,
   "label": "بطاقة الشحن"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "Prepaid cards sold to be given as gifts are called:",
  "options": [
   "Gift cards",
   "Charge cards",
   "Single-use cards",
   "Debit cards"
  ],
  "answerIndex": 0,
  "explanation": "✅ بطاقات الهدايا مسبقة الدفع وبتنعطى هدية. ❌ الاستعمال الواحد رقم مؤقت لعملية وحدة.",
  "ar": {
   "q": "البطاقات مسبقة الدفع يلي بتنباع لتنعطى هدايا اسمها:",
   "o": {
    "Gift cards": "بطاقات هدايا",
    "Charge cards": "بطاقات شحن",
    "Single-use cards": "بطاقات استعمال واحد",
    "Debit cards": "بطاقات خصم"
   }
  },
  "ref": {
   "url": "chapters/chapter-7-lesson.html#methods",
   "page": 144,
   "label": "بطاقة الهدية"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "Digital cash is created and issued by:",
  "options": [
   "Governments only",
   "A private, nongovernmental entity",
   "Central banks only",
   "Card networks"
  ],
  "answerIndex": 1,
  "explanation": "✅ جهة خاصة غير حكومية، وبديل عن عملة الحكومة المادية. ❌ مو إصدار حكومي.",
  "ar": {
   "q": "النقد الرقمي بينخلق وبيصدر عن:",
   "o": {
    "Governments only": "الحكومات بس",
    "A private, nongovernmental entity": "جهة خاصة غير حكومية",
    "Central banks only": "البنوك المركزية بس",
    "Card networks": "شبكات البطاقات"
   }
  },
  "ref": {
   "url": "chapters/chapter-7-lesson.html#methods",
   "page": 145,
   "label": "النقد الرقمي"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "Bitcoin was created in 2008 by an anonymous person and is independent of banks and government control.",
  "answer": true,
  "explanation": "✅ صح حسب الكتاب. ❌ بيتكوين مو عملة بنك مركزي.",
  "ar": {
   "q": "بيتكوين انخلق سنة ٢٠٠٨ من شخص مجهول ومستقل عن البنوك وسيطرة الحكومات."
  },
  "ref": {
   "url": "chapters/chapter-7-lesson.html#methods",
   "page": 145,
   "label": "بيتكوين"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "Two key characteristics of physical currency that digital cash must have are:",
  "options": [
   "It cannot be spent more than once, and it ought to be anonymous",
   "It must bear interest and expire",
   "It must be traceable and reusable",
   "It needs special hardware"
  ],
  "answerIndex": 0,
  "explanation": "✅ ما بينصرف مرتين ومجهول متل الكاش. ❌ التتبع وإعادة الاستعمال عكس المطلوب.",
  "ar": {
   "q": "خاصيتين أساسيتين للعملة المادية لازم يكونوا بالنقد الرقمي:",
   "o": {
    "It cannot be spent more than once, and it ought to be anonymous": "ما بينصرف أكتر من مرة، ولازم يكون مجهول الهوية",
    "It must bear interest and expire": "لازم يحمل فائدة وينتهي",
    "It must be traceable and reusable": "لازم يكون قابل للتتبع وإعادة الاستعمال",
    "It needs special hardware": "بيحتاج أجهزة خاصة"
   }
  },
  "ref": {
   "url": "chapters/chapter-7-lesson.html#methods",
   "page": 146,
   "label": "النقد الرقمي"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "In online cash storage:",
  "options": [
   "The customer holds the cash and no other party is involved",
   "A trusted third party holds the accounts and coordinates transfers",
   "Cash is kept in a physical wallet",
   "The merchant never contacts a bank"
  ],
  "answerIndex": 1,
  "explanation": "✅ التخزين أونلاين عند طرف ثالث موثوق بيأكد صحة النقد. ❌ احتفاظ الزبون بالنقد هو التخزين أوفلاين.",
  "ar": {
   "q": "بالتخزين النقدي أونلاين:",
   "o": {
    "The customer holds the cash and no other party is involved": "الزبون بيحتفظ بالنقد وما في طرف تاني",
    "A trusted third party holds the accounts and coordinates transfers": "طرف ثالث موثوق بيحتفظ بالحسابات وبينسّق التحويلات",
    "Cash is kept in a physical wallet": "النقد بينحفظ بمحفظة مادية",
    "The merchant never contacts a bank": "التاجر ما بيتصل ببنك أبداً"
   }
  },
  "ref": {
   "url": "chapters/chapter-7-lesson.html#methods",
   "page": 146,
   "label": "تخزين النقد الرقمي"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "A smart card can store more than 100 times the information of a magnetic strip card.",
  "answer": true,
  "explanation": "✅ صح: شريحة المعالج بتخزّن أكتر من ١٠٠ ضعف الشريط المغناطيسي. ❌ الشريط سلبي ومحدود.",
  "ar": {
   "q": "البطاقة الذكية بتقدر تخزّن أكتر من ١٠٠ ضعف معلومات بطاقة الشريط المغناطيسي."
  },
  "ref": {
   "url": "chapters/chapter-7-lesson.html#methods",
   "page": 148,
   "label": "البطاقة الذكية"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "Why are smart cards safer than magnetic strip cards?",
  "options": [
   "Their data can be encrypted and unlocked with a PIN",
   "They show the account number on the face",
   "They carry a visible signature",
   "They cannot store private data"
  ],
  "answerIndex": 0,
  "explanation": "✅ تشفير وPIN وبلا معلومات ظاهرة أو توقيع. ❌ إظهار الرقم والتوقيع نقطة ضعف البطاقات التقليدية.",
  "ar": {
   "q": "ليه البطاقات الذكية أأمن من بطاقات الشريط المغناطيسي؟",
   "o": {
    "Their data can be encrypted and unlocked with a PIN": "بياناتها مشفّرة وبتتفتح بـPIN",
    "They show the account number on the face": "بتعرض رقم الحساب على وجهها",
    "They carry a visible signature": "عليها توقيع ظاهر",
    "They cannot store private data": "ما بتقدر تخزّن بيانات خاصة"
   }
  },
  "ref": {
   "url": "chapters/chapter-7-lesson.html#methods",
   "page": 148,
   "label": "البطاقة الذكية"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "Stolen credit card information affects around 0.9% of online card transactions, less than users think.",
  "answer": true,
  "explanation": "✅ صح حسب الكتاب، والخوف أكبر من الواقع. ❌ مو أغلب العمليات مسروقة.",
  "ar": {
   "q": "سرقة معلومات البطاقات الائتمانية بتصيب حوالي ٠٫٩٪ من عمليات البطاقات أونلاين، أقل مما بيظن المستخدمين."
  },
  "ref": {
   "url": "chapters/chapter-7-lesson.html#methods",
   "page": 148,
   "label": "احتيال البطاقات"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "Micropayments are small online payments usually:",
  "options": [
   "Under $10",
   "Between $100 and $500",
   "Over $1,000",
   "Exactly $25"
  ],
  "answerIndex": 0,
  "explanation": "✅ عادة تحت ١٠ دولار. ❌ المبالغ الكبيرة مو دفع مصغّر.",
  "ar": {
   "q": "الدفعات المصغّرة هي دفعات صغيرة أونلاين عادة:",
   "o": {
    "Under $10": "تحت ١٠ دولار",
    "Between $100 and $500": "بين ١٠٠ و٥٠٠ دولار",
    "Over $1,000": "فوق ١٠٠٠ دولار",
    "Exactly $25": "٢٥ دولار بالضبط"
   }
  },
  "ref": {
   "url": "chapters/chapter-7-lesson.html#micropayment-paypal",
   "page": 149,
   "label": "الدفع المصغّر"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "In the aggregation micropayment model, payments are:",
  "options": [
   "Added to an existing monthly phone bill",
   "Accumulated and processed periodically or at a set level",
   "Paid per transaction with volume discounts",
   "One monthly payment for content access"
  ],
  "answerIndex": 1,
  "explanation": "✅ Aggregation تجميع ومعالجة دورية. ❌ الفاتورة الموجودة Direct، ❌ كل عملية لحظتها À la carte، ❌ الاشتراك Subscriptions.",
  "ar": {
   "q": "بنموذج التجميع للدفع المصغّر، الدفعات:",
   "o": {
    "Added to an existing monthly phone bill": "بتنضاف لفاتورة تلفون شهرية موجودة",
    "Accumulated and processed periodically or at a set level": "بتتجمع وبتتعالج دورياً أو عند حد معيّن",
    "Paid per transaction with volume discounts": "بتندفع كل عملية لحظتها مع خصومات حجم",
    "One monthly payment for content access": "دفعة شهرية وحدة مقابل الوصول للمحتوى"
   }
  },
  "ref": {
   "url": "chapters/chapter-7-lesson.html#micropayment-paypal",
   "page": 150,
   "label": "نماذج الدفع المصغّر"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "Which micropayment model fits vendors with a high volume of repeat business, like a transportation card?",
  "options": [
   "Aggregation",
   "À la carte",
   "Subscriptions",
   "Stored-value"
  ],
  "answerIndex": 0,
  "explanation": "✅ Aggregation بيناسب التكرار العالي متل بطاقة النقل. ❌ الباقي نماذج تانية بسياقات مختلفة.",
  "ar": {
   "q": "أي نموذج دفع مصغّر بيناسب بائعين بحجم تكرار عالٍ، متل بطاقة النقل؟",
   "o": {
    "Aggregation": "التجميع",
    "À la carte": "حسب الطلب",
    "Subscriptions": "الاشتراكات",
    "Stored-value": "القيمة المخزنة"
   }
  },
  "ref": {
   "url": "chapters/chapter-7-lesson.html#micropayment-paypal",
   "page": 150,
   "label": "نماذج الدفع المصغّر"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "PayPal eliminates the need for merchants to handle card information and for customers to provide financial information at every transaction.",
  "answer": true,
  "explanation": "✅ صح: بوابة طرف ثالث كاملة بتتولى التفويض والتسوية. ❌ البيانات المالية بتضل سرية مو مكشوفة.",
  "ar": {
   "q": "باي بال بيلغي حاجة التجار للتعامل مع معلومات البطاقات وحاجة الزبائن لتقديم معلوماتهم المالية بكل عملية."
  },
  "ref": {
   "url": "chapters/chapter-7-lesson.html#micropayment-paypal",
   "page": 151,
   "label": "باي بال"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "PayPal's initial success came from providing payments for:",
  "options": [
   "eBay transactions",
   "Airline tickets",
   "Government taxes",
   "ATM withdrawals"
  ],
  "answerIndex": 0,
  "explanation": "✅ مزادات eBay كانت بداية نجاحو. ❌ مو تذاكر طيران أو ضرائب.",
  "ar": {
   "q": "نجاح باي بال الأولي إجا من تقديم الدفع لـ:",
   "o": {
    "eBay transactions": "عمليات eBay",
    "Airline tickets": "تذاكر الطيران",
    "Government taxes": "ضرائب الحكومة",
    "ATM withdrawals": "سحوبات الصرّاف"
   }
  },
  "ref": {
   "url": "chapters/chapter-7-lesson.html#micropayment-paypal",
   "page": 150,
   "label": "باي بال"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "In SMS-based mobile payment, after the customer keys in the bank PIN, the whole process takes about:",
  "options": [
   "10–15 seconds",
   "10–15 minutes",
   "One business day",
   "One month"
  ],
  "answerIndex": 0,
  "explanation": "✅ ١٠–١٥ ثانية مع تأكيد SMS للطرفين. ❌ مو دقائق أو أيام.",
  "ar": {
   "q": "بالدفع عبر الرسائل النصية، بعد ما الزبون يدخّل PIN البنك، العملية كلها بتاخد حوالي:",
   "o": {
    "10–15 seconds": "١٠–١٥ ثانية",
    "10–15 minutes": "١٠–١٥ دقيقة",
    "One business day": "يوم عمل واحد",
    "One month": "شهر"
   }
  },
  "ref": {
   "url": "chapters/chapter-7-lesson.html#mobile",
   "page": 152,
   "label": "الدفع بالرسائل"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "In SIM card based payment, the purchase amount is added to the customer's monthly mobile bill or deducted from the prepaid account.",
  "answer": true,
  "explanation": "✅ صح، ولمنتجات رقمية متل النغمات والألعاب وبلا بطاقة. ❌ مو خصم بنكي بـPIN متل SMS.",
  "ar": {
   "q": "بالدفع القائم على شريحة SIM، مبلغ الشراء بينضاف لفاتورة موبايل الزبون الشهرية أو بينخصم من حسابو المسبق الدفع."
  },
  "ref": {
   "url": "chapters/chapter-7-lesson.html#mobile",
   "page": 152,
   "label": "الدفع بشريحة SIM"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "Mobile web payments through WAP are made via:",
  "options": [
   "Web pages in the mobile phone's micro browser",
   "A physical card reader only",
   "Bank cheques",
   "Paper invoices"
  ],
  "answerIndex": 0,
  "explanation": "✅ صفحات ويب بمتصفح الموبايل المصغّر عبر WAP. ❌ مو شيكات أو فواتير ورقية.",
  "ar": {
   "q": "الدفع عبر ويب الموبايل بتقنية WAP بيصير عبر:",
   "o": {
    "Web pages in the mobile phone's micro browser": "صفحات ويب بمتصفح الموبايل المصغّر",
    "A physical card reader only": "قارئ بطاقات مادي بس",
    "Bank cheques": "شيكات بنكية",
    "Paper invoices": "فواتير ورقية"
   }
  },
  "ref": {
   "url": "chapters/chapter-7-lesson.html#mobile",
   "page": 153,
   "label": "الدفع عبر ويب الموبايل"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "The three main objectives of information security are:",
  "options": [
   "Availability, confidentiality and integrity",
   "Speed, cost and anonymity",
   "Applicability, liability and reliability",
   "Authorization, aggregation and anonymity"
  ],
  "answerIndex": 0,
  "explanation": "✅ التوفر والسرية والسلامة. ❌ الباقي خصائص أو نماذج دفع مو أهداف أمن المعلومات.",
  "ar": {
   "q": "الأهداف الثلاثة الأساسية لأمن المعلومات هي:",
   "o": {
    "Availability, confidentiality and integrity": "التوفر والسرية والسلامة",
    "Speed, cost and anonymity": "السرعة والكلفة وإخفاء الهوية",
    "Applicability, liability and reliability": "قابلية التطبيق والمسؤولية والموثوقية",
    "Authorization, aggregation and anonymity": "التصريح والتجميع وإخفاء الهوية"
   }
  },
  "ref": {
   "url": "chapters/chapter-7-lesson.html#security",
   "page": 155,
   "label": "أهداف أمن المعلومات"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "Atomicity means either the whole transaction executes successfully or the system state does not change.",
  "answer": true,
  "explanation": "✅ صح: الكل أو لا شيء، مع كشف الانقطاع والتراجع. ❌ نصف عملية منفذة مو مقبولة.",
  "ar": {
   "q": "الذرّية معناها يا العملية كلها بتنفذ بنجاح يا حالة النظام ما بتتغير."
  },
  "ref": {
   "url": "chapters/chapter-7-lesson.html#security",
   "page": 156,
   "label": "الذرّية"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "Which set lists methods used to manage e-payment security issues?",
  "options": [
   "Anti-virus programs, firewalls, SSL, SET and PKI",
   "Cash, checks and bank drafts",
   "Aggregation, subscriptions and à la carte",
   "SMS, SIM and WAP"
  ],
  "answerIndex": 0,
  "explanation": "✅ مضادات فيروسات وجدران نارية وSSL وSET وPKI. ❌ الباقي وسائل أو نماذج دفع مو حلول أمن.",
  "ar": {
   "q": "أي مجموعة بتعدّد طرق إدارة قضايا أمن الدفع الإلكتروني؟",
   "o": {
    "Anti-virus programs, firewalls, SSL, SET and PKI": "مضادات الفيروسات والجدران النارية وSSL وSET وPKI",
    "Cash, checks and bank drafts": "الكاش والشيكات والحوالات البنكية",
    "Aggregation, subscriptions and à la carte": "التجميع والاشتراكات وحسب الطلب",
    "SMS, SIM and WAP": "الرسائل والشريحة وWAP"
   }
  },
  "ref": {
   "url": "chapters/chapter-7-lesson.html#security",
   "page": 157,
   "label": "حلول الأمن"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "In secure e-payment, the merchant does not need to know the customer's account information, and the bank does not need to know what the customer bought.",
  "answer": true,
  "explanation": "✅ صح: بعض البيانات لازم تضل مخفية حتى عن أطراف العملية. ❌ كشف كل شي للكل عكس السرية.",
  "ar": {
   "q": "بالدفع الإلكتروني الآمن، التاجر ما بيحتاج يعرف معلومات حساب الزبون، والبنك ما بيحتاج يعرف شو اشترى الزبون."
  },
  "ref": {
   "url": "chapters/chapter-7-lesson.html#security",
   "page": 156,
   "label": "متطلبات الأمن"
  }
 }
];
