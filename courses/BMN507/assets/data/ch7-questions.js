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
  "explanation": "✅ «complex, unsecure, slow» مو ميزة: الكتاب بيقول بسيط وآمن وسريع وموثوق. ❌ الخيارات التلاتة الباقية ميزات مذكورة نصاً.",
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
  "question": "Which characteristic of e-payment means the system is available at the online point of sale for various payment sizes, from large sums to micropayments, and for destinations such as merchants or private persons?",
  "options": [
   "Applicability",
   "Ease to obtain",
   "Reliability / ease of use",
   "Security"
  ],
  "answerIndex": 0,
  "explanation": "✅ قابلية التطبيق هي توفر نظام الدفع عند نقطة البيع الإلكترونية لمبالغ متنوعة، من المبالغ الكبيرة إلى الدفعات المصغّرة، ولجهات كالتجار أو الأفراد. ❌ سهولة الحصول سرعة التسجيل والتنقل، والموثوقية بساطة الاستخدام وشفافيته، والأمان نقلٌ بأدنى مخاطرة؛ الكلمة المفتاحية هنا هي تنوّع المبالغ والجهات.",
  "ref": {
   "url": "chapters/chapter-7-lesson.html#characteristics",
   "page": 141,
   "label": "خصائص الدفع الإلكتروني"
  },
  "ar": {
   "q": "أيّ خاصية من خصائص الدفع الإلكتروني تعني توفر النظام عند نقطة البيع الإلكترونية لمبالغ متنوعة، من المبالغ الكبيرة إلى الدفعات المصغّرة، ولجهات مثل التجار أو الأفراد؟",
   "o": {
    "Applicability": "قابلية التطبيق",
    "Ease to obtain": "سهولة الحصول عليه",
    "Reliability / ease of use": "الموثوقية / سهولة الاستخدام",
    "Security": "الأمان"
   }
  },
  "family": "payment-characteristics",
  "familyId": "ch7-payment-characteristics",
  "familyTitle": "خصائص نظام الدفع الإلكتروني الجيد",
  "familyIntro": [
   "تعدد المجموعة خصائص الدفع الإلكتروني: قابلية التطبيق على مبالغ ووجهات متنوعة، وسهولة الحصول عليه واستخدامه، وكلفة المعاملة، والأمن، والمسؤولية عن الخسارة، وحماية الخصوصية.",
   "هدفها التمييز بين سهولة البدء وسهولة الاستعمال، وبين الأمن التقني وحماية المال من الخسارة وحماية البيانات الشخصية."
  ],
  "familyOrder": 1,
  "familySize": 7,
  "familyIndex": 1
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "Which characteristic of e-payment means the customer can register quickly to the payment system and navigate it easily?",
  "options": [
   "Applicability",
   "Anonymity",
   "Ease to obtain",
   "Liability"
  ],
  "answerIndex": 2,
  "explanation": "✅ سهولة الحصول عليه هي القدرة على التسجيل السريع في نظام الدفع وسهولة التنقل فيه. ❌ قابلية التطبيق تنوّع المبالغ والجهات عند نقطة البيع، وإخفاء الهوية حماية المعلومات الشخصية، والمسؤولية حماية الزبائن من الخسائر المالية المحتملة.",
  "ref": {
   "url": "chapters/chapter-7-lesson.html#characteristics",
   "page": 141,
   "label": "خصائص الدفع الإلكتروني"
  },
  "ar": {
   "q": "أيّ خاصية من خصائص الدفع الإلكتروني تعني أن الزبون يستطيع التسجيل بسرعة في نظام الدفع والتنقل فيه بسهولة؟",
   "o": {
    "Applicability": "قابلية التطبيق",
    "Anonymity": "إخفاء الهوية",
    "Ease to obtain": "سهولة الحصول عليه",
    "Liability": "المسؤولية"
   }
  },
  "family": "payment-characteristics",
  "familyId": "ch7-payment-characteristics",
  "familyTitle": "خصائص نظام الدفع الإلكتروني الجيد",
  "familyIntro": [
   "تعدد المجموعة خصائص الدفع الإلكتروني: قابلية التطبيق على مبالغ ووجهات متنوعة، وسهولة الحصول عليه واستخدامه، وكلفة المعاملة، والأمن، والمسؤولية عن الخسارة، وحماية الخصوصية.",
   "هدفها التمييز بين سهولة البدء وسهولة الاستعمال، وبين الأمن التقني وحماية المال من الخسارة وحماية البيانات الشخصية."
  ],
  "familyOrder": 1,
  "familySize": 7,
  "familyIndex": 2
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "Which characteristic of e-payment necessitates simplicity, ease of making payments, and transparency of use by customers and merchants?",
  "options": [
   "Security",
   "Reliability / ease of use",
   "Ease to obtain",
   "Cost of transaction"
  ],
  "answerIndex": 1,
  "explanation": "✅ الموثوقية/سهولة الاستخدام تتطلب البساطة وسهولة إتمام الدفع وشفافية الاستخدام للزبائن والتجار. ❌ سهولة الحصول عليه هي التسجيل السريع والتنقل، والأمان النقل بأدنى مخاطرة والثقة بتخزين المعلومات، وكلفة العملية رسم ثابت أو نسبة من قيمة المبيعات.",
  "ref": {
   "url": "chapters/chapter-7-lesson.html#characteristics",
   "page": 141,
   "label": "خصائص الدفع الإلكتروني"
  },
  "ar": {
   "q": "أيّ خاصية من خصائص الدفع الإلكتروني تتطلب البساطة وسهولة إتمام الدفع وشفافية الاستخدام للزبائن والتجار؟",
   "o": {
    "Security": "الأمان",
    "Reliability / ease of use": "الموثوقية / سهولة الاستخدام",
    "Ease to obtain": "سهولة الحصول عليه",
    "Cost of transaction": "كلفة العملية"
   }
  },
  "family": "payment-characteristics",
  "familyId": "ch7-payment-characteristics",
  "familyTitle": "خصائص نظام الدفع الإلكتروني الجيد",
  "familyIntro": [
   "تعدد المجموعة خصائص الدفع الإلكتروني: قابلية التطبيق على مبالغ ووجهات متنوعة، وسهولة الحصول عليه واستخدامه، وكلفة المعاملة، والأمن، والمسؤولية عن الخسارة، وحماية الخصوصية.",
   "هدفها التمييز بين سهولة البدء وسهولة الاستعمال، وبين الأمن التقني وحماية المال من الخسارة وحماية البيانات الشخصية."
  ],
  "familyOrder": 1,
  "familySize": 7,
  "familyIndex": 3
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "Which characteristic of e-payment is based on a fixed fee or a percentage of the sales value, and should be relatively small to allow payments of any size?",
  "options": [
   "Liability",
   "Applicability",
   "Anonymity",
   "Cost of transaction"
  ],
  "answerIndex": 3,
  "explanation": "✅ كلفة العملية رسم ثابت أو نسبة من قيمة المبيعات، ويجب أن تكون صغيرة نسبياً لتسمح بدفعات من أي حجم، كبيرة أو مصغّرة. ❌ قابلية التطبيق توفر النظام لمبالغ وجهات متنوعة، والمسؤولية حماية الزبائن من الخسائر، وإخفاء الهوية حماية المعلومات الشخصية.",
  "ref": {
   "url": "chapters/chapter-7-lesson.html#characteristics",
   "page": 141,
   "label": "خصائص الدفع الإلكتروني"
  },
  "ar": {
   "q": "أيّ خاصية من خصائص الدفع الإلكتروني تقوم على رسم ثابت أو نسبة من قيمة المبيعات، ويجب أن تكون صغيرة نسبياً لتسمح بدفعات من أي حجم؟",
   "o": {
    "Liability": "المسؤولية",
    "Applicability": "قابلية التطبيق",
    "Anonymity": "إخفاء الهوية",
    "Cost of transaction": "كلفة العملية"
   }
  },
  "family": "payment-characteristics",
  "familyId": "ch7-payment-characteristics",
  "familyTitle": "خصائص نظام الدفع الإلكتروني الجيد",
  "familyIntro": [
   "تعدد المجموعة خصائص الدفع الإلكتروني: قابلية التطبيق على مبالغ ووجهات متنوعة، وسهولة الحصول عليه واستخدامه، وكلفة المعاملة، والأمن، والمسؤولية عن الخسارة، وحماية الخصوصية.",
   "هدفها التمييز بين سهولة البدء وسهولة الاستعمال، وبين الأمن التقني وحماية المال من الخسارة وحماية البيانات الشخصية."
  ],
  "familyOrder": 1,
  "familySize": 7,
  "familyIndex": 4
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "Which characteristic of e-payment represents a transmission mechanism from buyer to seller with minimum risk, and customer confidence in storing proprietary information online?",
  "options": [
   "Anonymity",
   "Reliability / ease of use",
   "Security",
   "Ease to obtain"
  ],
  "answerIndex": 2,
  "explanation": "✅ الأمان آلية نقل من المشتري إلى البائع بأدنى مخاطرة، وثقة الزبون بتخزين معلوماته الخاصة على الإنترنت. ❌ إخفاء الهوية حماية المعلومات الشخصية من كشف صاحبها، والموثوقية بساطة الاستخدام وشفافيته، وسهولة الحصول سرعة التسجيل والتنقل.",
  "ref": {
   "url": "chapters/chapter-7-lesson.html#characteristics",
   "page": 141,
   "label": "خصائص الدفع الإلكتروني"
  },
  "ar": {
   "q": "أيّ خاصية من خصائص الدفع الإلكتروني تمثّل آلية نقل من المشتري إلى البائع بأدنى مخاطرة، وثقة الزبون بتخزين معلوماته الخاصة على الإنترنت؟",
   "o": {
    "Anonymity": "إخفاء الهوية",
    "Reliability / ease of use": "الموثوقية / سهولة الاستخدام",
    "Security": "الأمان",
    "Ease to obtain": "سهولة الحصول عليه"
   }
  },
  "family": "payment-characteristics",
  "familyId": "ch7-payment-characteristics",
  "familyTitle": "خصائص نظام الدفع الإلكتروني الجيد",
  "familyIntro": [
   "تعدد المجموعة خصائص الدفع الإلكتروني: قابلية التطبيق على مبالغ ووجهات متنوعة، وسهولة الحصول عليه واستخدامه، وكلفة المعاملة، والأمن، والمسؤولية عن الخسارة، وحماية الخصوصية.",
   "هدفها التمييز بين سهولة البدء وسهولة الاستعمال، وبين الأمن التقني وحماية المال من الخسارة وحماية البيانات الشخصية."
  ],
  "familyOrder": 1,
  "familySize": 7,
  "familyIndex": 5
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "Which characteristic of e-payment should be based on protecting customers from potential monetary losses?",
  "options": [
   "Security",
   "Liability",
   "Cost of transaction",
   "Applicability"
  ],
  "answerIndex": 1,
  "explanation": "✅ المسؤولية تقوم على حماية الزبائن من الخسائر المالية المحتملة. ❌ الأمان النقل بأدنى مخاطرة والثقة بتخزين المعلومات، وكلفة العملية الرسم الثابت أو النسبة، وقابلية التطبيق تنوّع المبالغ والجهات؛ فالحماية من الخسارة المالية هي كلمة المسؤولية المفتاحية.",
  "ref": {
   "url": "chapters/chapter-7-lesson.html#characteristics",
   "page": 142,
   "label": "خصائص الدفع الإلكتروني"
  },
  "ar": {
   "q": "أيّ خاصية من خصائص الدفع الإلكتروني يجب أن تقوم على حماية الزبائن من الخسائر المالية المحتملة؟",
   "o": {
    "Security": "الأمان",
    "Liability": "المسؤولية",
    "Cost of transaction": "كلفة العملية",
    "Applicability": "قابلية التطبيق"
   }
  },
  "family": "payment-characteristics",
  "familyId": "ch7-payment-characteristics",
  "familyTitle": "خصائص نظام الدفع الإلكتروني الجيد",
  "familyIntro": [
   "تعدد المجموعة خصائص الدفع الإلكتروني: قابلية التطبيق على مبالغ ووجهات متنوعة، وسهولة الحصول عليه واستخدامه، وكلفة المعاملة، والأمن، والمسؤولية عن الخسارة، وحماية الخصوصية.",
   "هدفها التمييز بين سهولة البدء وسهولة الاستعمال، وبين الأمن التقني وحماية المال من الخسارة وحماية البيانات الشخصية."
  ],
  "familyOrder": 1,
  "familySize": 7,
  "familyIndex": 6
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "Which characteristic of e-payment requires protection of the customer's personal information by the payment system?",
  "options": [
   "Ease to obtain",
   "Security",
   "Liability",
   "Anonymity"
  ],
  "answerIndex": 3,
  "explanation": "✅ إخفاء الهوية يتطلب حماية نظام الدفع للمعلومات الشخصية للزبون. ❌ الأمان أوسع: نقل بأدنى مخاطرة وثقة بتخزين المعلومات الخاصة، والمسؤولية حماية من الخسائر المالية، وسهولة الحصول تسجيل سريع وتنقل سهل؛ فحماية المعلومات الشخصية بحد ذاتها هي إخفاء الهوية.",
  "ref": {
   "url": "chapters/chapter-7-lesson.html#characteristics",
   "page": 142,
   "label": "خصائص الدفع الإلكتروني"
  },
  "ar": {
   "q": "أيّ خاصية من خصائص الدفع الإلكتروني تتطلب أن يحمي نظام الدفع المعلومات الشخصية للزبون؟",
   "o": {
    "Ease to obtain": "سهولة الحصول عليه",
    "Security": "الأمان",
    "Liability": "المسؤولية",
    "Anonymity": "إخفاء الهوية"
   }
  },
  "family": "payment-characteristics",
  "familyId": "ch7-payment-characteristics",
  "familyTitle": "خصائص نظام الدفع الإلكتروني الجيد",
  "familyIntro": [
   "تعدد المجموعة خصائص الدفع الإلكتروني: قابلية التطبيق على مبالغ ووجهات متنوعة، وسهولة الحصول عليه واستخدامه، وكلفة المعاملة، والأمن، والمسؤولية عن الخسارة، وحماية الخصوصية.",
   "هدفها التمييز بين سهولة البدء وسهولة الاستعمال، وبين الأمن التقني وحماية المال من الخسارة وحماية البيانات الشخصية."
  ],
  "familyOrder": 1,
  "familySize": 7,
  "familyIndex": 7
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "In e-payment, the parties of the e-transaction use secure electronic means to make payment or money circulation. These parties are:",
  "options": [
   "Customers, vendors and financial institutions",
   "Only banks and governments",
   "Merchants and shipping companies",
   "Customers and internet providers only"
  ],
  "answerIndex": 0,
  "explanation": "✅ أطراف العملية الإلكترونية هم الزبائن والبائعون والمؤسسات المالية يستخدمون وسائل إلكترونية آمنة للدفع أو تداول المال. ❌ الحكومات وشركات الشحن ومزوّدو الإنترنت ليسوا أطراف التعريف، والدفع الإلكتروني يعمل على منصة مفتوحة هي الإنترنت لا على نظام مغلق كالتقليدي.",
  "ref": {
   "url": "chapters/chapter-7-lesson.html#definition",
   "page": 139,
   "label": "تعريف الدفع الإلكتروني"
  },
  "ar": {
   "q": "في الدفع الإلكتروني، يستخدم أطراف العملية الإلكترونية وسائل إلكترونية آمنة لإتمام الدفع أو تداول المال. هؤلاء الأطراف هم:",
   "o": {
    "Customers, vendors and financial institutions": "الزبائن والبائعون والمؤسسات المالية",
    "Only banks and governments": "البنوك والحكومات فقط",
    "Merchants and shipping companies": "التجار وشركات الشحن",
    "Customers and internet providers only": "الزبائن ومزوّدو الإنترنت فقط"
   }
  },
  "family": "definition-and-phases",
  "familyId": "ch7-definition-and-phases",
  "familyTitle": "تعريف الدفع الإلكتروني ومراحل تطوره",
  "familyIntro": [
   "تعرّف المجموعة الدفع الإلكتروني بأطرافه — الزبائن والبائعون والمؤسسات المالية — يستخدمون وسائل إلكترونية آمنة للدفع وتداول المال، ثم تتتبع مراحل تطوره.",
   "هدفها تثبيت مَن هم الأطراف أولاً، ثم ترتيب المراحل بدقة حتى لا تُعدّ نقاط البيع POS أحدث مرحلة وهي ليست كذلك."
  ],
  "familyOrder": 2,
  "familySize": 2,
  "familyIndex": 1
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "The fifth and latest phase of e-payment development is the use of POS terminals to provide automatic deduction services for clients.",
  "answer": false,
  "explanation": "❌ خطأ: نقاط البيع POS للخصم التلقائي هي المرحلة الرابعة، وهي وسيلة الدفع الإلكتروني الرئيسة حالياً بحسب الكتاب. ✅ المرحلة الخامسة والأحدث هي التحويل والتسوية المباشران عبر الشبكة في أي مكان وأي وقت، وتسمى الدفع عبر الإنترنت، وأدواتها البطاقة الائتمانية والنقد الرقمي والشيك الإلكتروني والبطاقة الذكية.",
  "ref": {
   "url": "chapters/chapter-7-lesson.html#definition",
   "page": 141,
   "label": "مراحل تطوّر الدفع الإلكتروني"
  },
  "ar": {
   "q": "المرحلة الخامسة والأحدث في تطوّر الدفع الإلكتروني هي استخدام نقاط البيع POS لتقديم خدمات الخصم التلقائي للزبائن."
  },
  "family": "definition-and-phases",
  "familyId": "ch7-definition-and-phases",
  "familyTitle": "تعريف الدفع الإلكتروني ومراحل تطوره",
  "familyIntro": [
   "تعرّف المجموعة الدفع الإلكتروني بأطرافه — الزبائن والبائعون والمؤسسات المالية — يستخدمون وسائل إلكترونية آمنة للدفع وتداول المال، ثم تتتبع مراحل تطوره.",
   "هدفها تثبيت مَن هم الأطراف أولاً، ثم ترتيب المراحل بدقة حتى لا تُعدّ نقاط البيع POS أحدث مرحلة وهي ليست كذلك."
  ],
  "familyOrder": 2,
  "familySize": 2,
  "familyIndex": 2
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "A payment is made through an existing personalized bank or intermediary account, using online credit/debit cards, intermediary services, mobile payments or online banking. This is an example of:",
  "options": [
   "Electronic currency models",
   "Account-based models",
   "Offline cash storage",
   "Micropayment aggregation"
  ],
  "answerIndex": 1,
  "explanation": "✅ النماذج القائمة على الحساب تدفع عبر حساب شخصي قائم، مصرفي عادة أو حساب وسيط، وتشمل البطاقات والخدمات الوسيطة والدفع بالهاتف والمصرفية عبر الإنترنت. ❌ نماذج العملة الإلكترونية تشترط أن يملك الدافع مبلغاً مناسباً من العملة الإلكترونية، والتخزين دون اتصال طريقة حفظ نقد رقمي لا نموذج حساب.",
  "ref": {
   "url": "chapters/chapter-7-lesson.html#models",
   "page": 142,
   "label": "نماذج الدفع الإلكتروني"
  },
  "ar": {
   "q": "يُدفع مبلغ عبر حساب شخصي قائم، مصرفي أو حساب وسيط، باستخدام البطاقات عبر الإنترنت أو الخدمات الوسيطة أو الدفع بالهاتف أو المصرفية عبر الإنترنت. هذا مثال على:",
   "o": {
    "Electronic currency models": "نماذج العملة الإلكترونية",
    "Account-based models": "النماذج القائمة على الحساب",
    "Offline cash storage": "تخزين النقد دون اتصال",
    "Micropayment aggregation": "تجميع الدفعات المصغّرة"
   }
  },
  "family": "payment-models",
  "familyId": "ch7-payment-models",
  "familyTitle": "نموذجا الدفع: حساب أم عملة إلكترونية؟",
  "familyIntro": [
   "تقارن المجموعة نموذجين: الدفع عبر حساب مصرفي أو وسيط قائم بالبطاقات والدفع المحمول والبنوك الإلكترونية، والدفع بعملة إلكترونية يشترط حيازة قيمتها مسبقاً.",
   "هدفها أن يحسم سؤال واحد التمييز: هل يمر الدفع بحساب موجود، أم بقيمة إلكترونية يحملها الدافع معه؟"
  ],
  "familyOrder": 3,
  "familySize": 2,
  "familyIndex": 1
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "A payer can pay only if he holds an appropriate amount of electronic currency, in systems based on smart cards, online cash or electronic transfer of funds. This describes:",
  "options": [
   "Account-based models",
   "Intermediary services",
   "Electronic currency models",
   "Online banking payments"
  ],
  "answerIndex": 2,
  "explanation": "✅ نماذج العملة الإلكترونية تسمح بالدفع إذا امتلك الدافع مبلغاً مناسباً من العملة الإلكترونية، وتنقسم إلى دفع قائم على البطاقات الذكية وأنظمة النقد عبر الإنترنت والتحويل الإلكتروني للأموال. ❌ النماذج القائمة على الحساب والخدمات الوسيطة والمصرفية عبر الإنترنت كلها تدفع من حساب شخصي قائم، لا من عملة إلكترونية يملكها الدافع.",
  "ref": {
   "url": "chapters/chapter-7-lesson.html#models",
   "page": 142,
   "label": "نماذج الدفع الإلكتروني"
  },
  "ar": {
   "q": "لا يستطيع الدافع أن يدفع إلا إذا امتلك مبلغاً مناسباً من العملة الإلكترونية، في أنظمة قائمة على البطاقات الذكية أو النقد عبر الإنترنت أو التحويل الإلكتروني للأموال. هذا يصف:",
   "o": {
    "Account-based models": "النماذج القائمة على الحساب",
    "Intermediary services": "الخدمات الوسيطة",
    "Electronic currency models": "نماذج العملة الإلكترونية",
    "Online banking payments": "الدفع بالمصرفية عبر الإنترنت"
   }
  },
  "family": "payment-models",
  "familyId": "ch7-payment-models",
  "familyTitle": "نموذجا الدفع: حساب أم عملة إلكترونية؟",
  "familyIntro": [
   "تقارن المجموعة نموذجين: الدفع عبر حساب مصرفي أو وسيط قائم بالبطاقات والدفع المحمول والبنوك الإلكترونية، والدفع بعملة إلكترونية يشترط حيازة قيمتها مسبقاً.",
   "هدفها أن يحسم سؤال واحد التمييز: هل يمر الدفع بحساب موجود، أم بقيمة إلكترونية يحملها الدافع معه؟"
  ],
  "familyOrder": 3,
  "familySize": 2,
  "familyIndex": 2
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "A card has a spending limit based on the user's credit history; the user may pay the full balance or a minimum amount each billing period, and interest is charged on any unpaid balance. This card is a:",
  "options": [
   "Debit card",
   "Charge card",
   "Credit card",
   "Gift card"
  ],
  "answerIndex": 2,
  "explanation": "✅ البطاقة الائتمانية لها حد إنفاق بحسب التاريخ الائتماني، ويمكن سداد الرصيد كاملاً أو حد أدنى كل فترة فوترة، وتُفرض فائدة على الرصيد غير المسدد. ❌ بطاقة الخصم تسحب من حساب حاملها المصرفي، وبطاقة الشحن بلا حد إنفاق ويستحق مبلغها كاملاً دون فائدة، وبطاقة الهدية مسبقة الدفع للإهداء.",
  "ref": {
   "url": "chapters/chapter-7-lesson.html#methods",
   "page": 143,
   "label": "البطاقة الائتمانية"
  },
  "ar": {
   "q": "بطاقة لها حد إنفاق بحسب التاريخ الائتماني للمستخدم؛ ويمكنه سداد الرصيد كاملاً أو مبلغاً أدنى في كل فترة فوترة، وتُفرض فائدة على أي رصيد غير مسدد. هذه البطاقة هي:",
   "o": {
    "Debit card": "بطاقة الخصم",
    "Charge card": "بطاقة الشحن",
    "Credit card": "البطاقة الائتمانية",
    "Gift card": "بطاقة الهدية"
   }
  },
  "family": "payment-cards",
  "familyId": "ch7-payment-cards",
  "familyTitle": "أنواع بطاقات الدفع",
  "familyIntro": [
   "تستعرض المجموعة البطاقات الائتمانية وبطاقات الخصم الفوري EFTPOS وبطاقات الشحن وبطاقات الهدايا المدفوعة مسبقاً وبطاقات الاستخدام الواحد برقم مؤقت.",
   "هدفها التمييز بينها بحسب مصدر المال وتوقيت السداد: دين بفائدة، أم خصم فوري من الحساب، أم سداد كامل، أم رصيد مسبق، أم رقم لمرة واحدة."
  ],
  "familyOrder": 4,
  "familySize": 5,
  "familyIndex": 1
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "A card looks like a credit card but removes the amount of the sale from the cardholder's bank account and transfers it to the seller's bank account. It is also called an EFTPOS card. This card is a:",
  "options": [
   "Credit card",
   "Debit card",
   "Charge card",
   "Single-use card"
  ],
  "answerIndex": 1,
  "explanation": "✅ بطاقة الخصم تسحب مبلغ البيع من حساب حاملها المصرفي وتحوّله إلى حساب البائع، وتسمى بطاقة التحويل الإلكتروني للأموال عند نقطة البيع EFTPOS. ❌ الائتمانية تحمّل المشتريات على خط ائتمان بفائدة، وبطاقة الشحن يستحق مبلغها كاملاً نهاية الفترة، وبطاقة الاستخدام الواحد رقم يُستخدم مرة واحدة.",
  "ref": {
   "url": "chapters/chapter-7-lesson.html#methods",
   "page": 144,
   "label": "بطاقة الخصم"
  },
  "ar": {
   "q": "بطاقة تشبه البطاقة الائتمانية لكنها تسحب مبلغ البيع من حساب حاملها المصرفي وتحوّله إلى حساب البائع المصرفي، وتسمى أيضاً بطاقة EFTPOS. هذه البطاقة هي:",
   "o": {
    "Credit card": "البطاقة الائتمانية",
    "Debit card": "بطاقة الخصم",
    "Charge card": "بطاقة الشحن",
    "Single-use card": "بطاقة الاستخدام الواحد"
   }
  },
  "family": "payment-cards",
  "familyId": "ch7-payment-cards",
  "familyTitle": "أنواع بطاقات الدفع",
  "familyIntro": [
   "تستعرض المجموعة البطاقات الائتمانية وبطاقات الخصم الفوري EFTPOS وبطاقات الشحن وبطاقات الهدايا المدفوعة مسبقاً وبطاقات الاستخدام الواحد برقم مؤقت.",
   "هدفها التمييز بينها بحسب مصدر المال وتوقيت السداد: دين بفائدة، أم خصم فوري من الحساب، أم سداد كامل، أم رصيد مسبق، أم رقم لمرة واحدة."
  ],
  "familyOrder": 4,
  "familySize": 5,
  "familyIndex": 2
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "A charge card involves a line of credit, and any unpaid balance accumulates interest charges from one billing period to the next.",
  "answer": false,
  "explanation": "❌ خطأ: بطاقة الشحن لا تتضمن خط ائتمان ولا تتراكم عليها فوائد، ولا حد لإنفاقها، ويستحق المبلغ المحمّل عليها كاملاً في نهاية فترة الفوترة. ✅ خط الائتمان والفائدة على الرصيد غير المسدد من صفات البطاقة الائتمانية، لا بطاقة الشحن.",
  "ref": {
   "url": "chapters/chapter-7-lesson.html#methods",
   "page": 144,
   "label": "بطاقة الشحن"
  },
  "ar": {
   "q": "تتضمن بطاقة الشحن خط ائتمان، ويتراكم على أي رصيد غير مسدد فوائد من فترة فوترة إلى أخرى."
  },
  "family": "payment-cards",
  "familyId": "ch7-payment-cards",
  "familyTitle": "أنواع بطاقات الدفع",
  "familyIntro": [
   "تستعرض المجموعة البطاقات الائتمانية وبطاقات الخصم الفوري EFTPOS وبطاقات الشحن وبطاقات الهدايا المدفوعة مسبقاً وبطاقات الاستخدام الواحد برقم مؤقت.",
   "هدفها التمييز بينها بحسب مصدر المال وتوقيت السداد: دين بفائدة، أم خصم فوري من الحساب، أم سداد كامل، أم رصيد مسبق، أم رقم لمرة واحدة."
  ],
  "familyOrder": 4,
  "familySize": 5,
  "familyIndex": 3
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "Prepaid cards sold with the intention that they be given to others as gifts, and sometimes used by people who do not want to be tempted to spend more than they can afford, are:",
  "options": [
   "Purchasing cards",
   "Charge cards",
   "Debit cards",
   "Gift cards"
  ],
  "answerIndex": 3,
  "explanation": "✅ بطاقات الهدية بطاقات مسبقة الدفع تُباع بقصد إهدائها، ويستخدمها أحياناً من لا يريد أن يُغرى بإنفاق أكثر مما يستطيع. ❌ بطاقة الشحن يستحق مبلغها كاملاً نهاية الفترة دون فائدة، وبطاقة الخصم تسحب من الحساب المصرفي؛ كونها مسبقة الدفع ومقصودة للإهداء هو العلامة.",
  "ref": {
   "url": "chapters/chapter-7-lesson.html#methods",
   "page": 144,
   "label": "بطاقة الهدية"
  },
  "ar": {
   "q": "البطاقات مسبقة الدفع التي تُباع بقصد إهدائها للآخرين، ويستخدمها أحياناً من لا يريد أن يُغرى بإنفاق أكثر مما يستطيع، هي:",
   "o": {
    "Purchasing cards": "بطاقات الشراء",
    "Gift cards": "بطاقات الهدية",
    "Charge cards": "بطاقات الشحن",
    "Debit cards": "بطاقات الخصم"
   }
  },
  "family": "payment-cards",
  "familyId": "ch7-payment-cards",
  "familyTitle": "أنواع بطاقات الدفع",
  "familyIntro": [
   "تستعرض المجموعة البطاقات الائتمانية وبطاقات الخصم الفوري EFTPOS وبطاقات الشحن وبطاقات الهدايا المدفوعة مسبقاً وبطاقات الاستخدام الواحد برقم مؤقت.",
   "هدفها التمييز بينها بحسب مصدر المال وتوقيت السداد: دين بفائدة، أم خصم فوري من الحساب، أم سداد كامل، أم رصيد مسبق، أم رقم لمرة واحدة."
  ],
  "familyOrder": 4,
  "familySize": 5,
  "familyIndex": 4
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "A single-use card gives the consumer a unique disposable card number that is valid for one transaction only.",
  "answer": true,
  "explanation": "✅ صح: بطاقات الاستخدام الواحد أرقام تُستخدم مرة واحدة لمعالجة قلق المستهلكين من تقديم أرقام بطاقاتهم عبر الإنترنت، والرقم صالح لعملية واحدة فقط. ❌ ليست بطاقة هدية مسبقة الدفع ولا بطاقة خصم مرتبطة بالحساب؛ علامتها هي الرقم المؤقت لعملية واحدة.",
  "ref": {
   "url": "chapters/chapter-7-lesson.html#methods",
   "page": 145,
   "label": "بطاقة الاستخدام الواحد"
  },
  "ar": {
   "q": "تمنح بطاقة الاستخدام الواحد المستهلك رقم بطاقة فريداً مؤقتاً صالحاً لعملية واحدة فقط."
  },
  "family": "payment-cards",
  "familyId": "ch7-payment-cards",
  "familyTitle": "أنواع بطاقات الدفع",
  "familyIntro": [
   "تستعرض المجموعة البطاقات الائتمانية وبطاقات الخصم الفوري EFTPOS وبطاقات الشحن وبطاقات الهدايا المدفوعة مسبقاً وبطاقات الاستخدام الواحد برقم مؤقت.",
   "هدفها التمييز بينها بحسب مصدر المال وتوقيت السداد: دين بفائدة، أم خصم فوري من الحساب، أم سداد كامل، أم رصيد مسبق، أم رقم لمرة واحدة."
  ],
  "familyOrder": 4,
  "familySize": 5,
  "familyIndex": 5
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "A value storage and exchange system created by a private, nongovernmental entity, using no paper documents or coins, that can substitute for government-issued physical currency is:",
  "options": [
   "Digital cash",
   "A debit card",
   "Online banking",
   "A charge card"
  ],
  "answerIndex": 0,
  "explanation": "✅ النقد الرقمي نظام تخزين قيمة وتبادل أنشأته جهة خاصة غير حكومية بلا وثائق ورقية أو عملات معدنية، بديلاً عن العملة المادية الحكومية، ويجب ألا يُنفق أكثر من مرة وأن يكون مجهول الهوية كالنقد العادي. ❌ بطاقتا الخصم والشحن والمصرفية عبر الإنترنت تدفع من حسابات، لا عملة إلكترونية خاصة قائمة بذاتها.",
  "ref": {
   "url": "chapters/chapter-7-lesson.html#methods",
   "page": 145,
   "label": "النقد الرقمي"
  },
  "ar": {
   "q": "نظام لتخزين القيمة وتبادلها أنشأته جهة خاصة غير حكومية، بلا وثائق ورقية أو عملات معدنية، ويمكن أن يحل محل العملة المادية الصادرة عن الحكومة، هو:",
   "o": {
    "Digital cash": "النقد الرقمي",
    "A debit card": "بطاقة الخصم",
    "Online banking": "المصرفية عبر الإنترنت",
    "A charge card": "بطاقة الشحن"
   }
  },
  "family": "digital-cash-and-smart-cards",
  "familyId": "ch7-digital-cash-and-smart-cards",
  "familyTitle": "النقد الرقمي والبطاقات الذكية",
  "familyIntro": [
   "تتناول المجموعة النقد الرقمي كقيمة بلا ورق أو عملات معدنية تصدرها جهة خاصة — وبيتكوين مثالاً مستقلاً عن البنوك والحكومات — وطرق حفظه، والبطاقة الذكية بشريحتها المشفرة ورقمها السري.",
   "هدفها التمييز بين النقد نفسه ووسيلة تخزينه، وبين البطاقة الذكية وبطاقة الشريط المغناطيسي من حيث السعة والأمان."
  ],
  "familyOrder": 5,
  "familySize": 4,
  "familyIndex": 1
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "Bitcoin was created in 2008 by a person who remains anonymous, as a digital currency independent of banks and government control.",
  "answer": true,
  "explanation": "✅ صح: أنشأ شخص مجهول بيتكوين عام 2008 عملة رقمية مستقلة عن البنوك وسيطرة الحكومة، وسجلّها دفتر عبر الإنترنت أرصدة المشاركين فيه علنية ومعاملاته بين مجهولين. ❌ ليست عملة حكومية ولا صادرة عن بنك، وافتقارها للاستقرار وسند قانوني يحدّ من استخدامها اليومي بحسب الكتاب.",
  "ref": {
   "url": "chapters/chapter-7-lesson.html#methods",
   "page": 145,
   "label": "بيتكوين"
  },
  "ar": {
   "q": "أُنشئت بيتكوين عام 2008 على يد شخص ما زال مجهولاً، عملةً رقمية مستقلة عن البنوك وسيطرة الحكومة."
  },
  "family": "digital-cash-and-smart-cards",
  "familyId": "ch7-digital-cash-and-smart-cards",
  "familyTitle": "النقد الرقمي والبطاقات الذكية",
  "familyIntro": [
   "تتناول المجموعة النقد الرقمي كقيمة بلا ورق أو عملات معدنية تصدرها جهة خاصة — وبيتكوين مثالاً مستقلاً عن البنوك والحكومات — وطرق حفظه، والبطاقة الذكية بشريحتها المشفرة ورقمها السري.",
   "هدفها التمييز بين النقد نفسه ووسيلة تخزينه، وبين البطاقة الذكية وبطاقة الشريط المغناطيسي من حيث السعة والأمان."
  ],
  "familyOrder": 5,
  "familySize": 4,
  "familyIndex": 2
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "In offline cash storage, a trusted third party such as an online bank holds the consumer's cash account and coordinates all transfers of digital cash.",
  "answer": false,
  "explanation": "❌ خطأ: هذا وصف التخزين عبر الإنترنت، حيث لا يمتلك المستهلك النقد الرقمي بنفسه بل يحتفظ به طرف ثالث موثوق كالبنك الإلكتروني وينسّق التحويلات، فيتصل التاجر ببنك الزبون لقبض الدفع. ✅ التخزين دون اتصال يشبه النقود في المحفظة: الزبون نفسه يحتفظ بالنقد الرقمي ولا يشارك طرف آخر في العملية.",
  "ref": {
   "url": "chapters/chapter-7-lesson.html#methods",
   "page": 146,
   "label": "تخزين النقد الرقمي"
  },
  "ar": {
   "q": "في تخزين النقد دون اتصال، يحتفظ طرف ثالث موثوق مثل البنك الإلكتروني بحساب نقد المستهلك وينسّق كل تحويلات النقد الرقمي."
  },
  "family": "digital-cash-and-smart-cards",
  "familyId": "ch7-digital-cash-and-smart-cards",
  "familyTitle": "النقد الرقمي والبطاقات الذكية",
  "familyIntro": [
   "تتناول المجموعة النقد الرقمي كقيمة بلا ورق أو عملات معدنية تصدرها جهة خاصة — وبيتكوين مثالاً مستقلاً عن البنوك والحكومات — وطرق حفظه، والبطاقة الذكية بشريحتها المشفرة ورقمها السري.",
   "هدفها التمييز بين النقد نفسه ووسيلة تخزينه، وبين البطاقة الذكية وبطاقة الشريط المغناطيسي من حيث السعة والأمان."
  ],
  "familyOrder": 5,
  "familySize": 4,
  "familyIndex": 3
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "A smart card can store more than 100 times the information of a magnetic strip card, and it is safer because its stored information can be encrypted and unlocked with a PIN.",
  "answer": true,
  "explanation": "✅ صح: البطاقة الذكية بشريحة دقيقة تخزّن أكثر من مئة ضعف معلومات بطاقة الشريط المغناطيسي، ومعلوماتها قابلة للتشفير ويفتحها رقم سري PIN بلا رقم ظاهر أو توقيع يمكن تزويره. ❌ بطاقة الشريط المغناطيسي سلبية لا ترسل ولا تستقبل ولا تغيّر القيمة المخزنة، وتعالجها آلة خارجية.",
  "ref": {
   "url": "chapters/chapter-7-lesson.html#methods",
   "page": 148,
   "label": "البطاقة الذكية"
  },
  "ar": {
   "q": "تستطيع البطاقة الذكية تخزين أكثر من مئة ضعف المعلومات التي تخزّنها بطاقة الشريط المغناطيسي، وهي أكثر أماناً لأن معلوماتها المخزنة قابلة للتشفير وتُفتح برقم سري PIN."
  },
  "family": "digital-cash-and-smart-cards",
  "familyId": "ch7-digital-cash-and-smart-cards",
  "familyTitle": "النقد الرقمي والبطاقات الذكية",
  "familyIntro": [
   "تتناول المجموعة النقد الرقمي كقيمة بلا ورق أو عملات معدنية تصدرها جهة خاصة — وبيتكوين مثالاً مستقلاً عن البنوك والحكومات — وطرق حفظه، والبطاقة الذكية بشريحتها المشفرة ورقمها السري.",
   "هدفها التمييز بين النقد نفسه ووسيلة تخزينه، وبين البطاقة الذكية وبطاقة الشريط المغناطيسي من حيث السعة والأمان."
  ],
  "familyOrder": 5,
  "familySize": 4,
  "familyIndex": 4
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "Small online payments from a single consumer are accumulated and processed periodically, such as once a month or when a level like $100 is reached; this fits vendors with a high volume of repeat business, like a transportation card. This model is:",
  "options": [
   "Direct payment",
   "Aggregation",
   "Stored-value",
   "A la carte"
  ],
  "answerIndex": 1,
  "explanation": "✅ التجميع يراكم دفعات المستهلك الواحد المصغّرة، وهي عادة دون عشرة دولارات، ويعالجها دورياً أو عند بلوغ حد معين، ويناسب بائعين بحجم كبير من التعامل المتكرر كبطاقة النقل. ❌ الدفع المباشر يعالج التجميع مع فاتورة شهرية قائمة، والقيمة المخزنة رصيد محمّل يُخصم منه، والدفع عند كل عملية يكون وقت حدوثها.",
  "ref": {
   "url": "chapters/chapter-7-lesson.html#micropayment-paypal",
   "page": 150,
   "label": "نماذج الدفع المصغّر"
  },
  "ar": {
   "q": "تُجمَع الدفعات الصغيرة عبر الإنترنت من مستهلك واحد وتُعالج دورياً، كمرة في الشهر أو عند بلوغ حد مثل 100 دولار؛ ويناسب هذا بائعين بحجم كبير من التعامل المتكرر، كبطاقة النقل. هذا النموذج هو:",
   "o": {
    "Direct payment": "الدفع المباشر",
    "Aggregation": "التجميع",
    "Stored-value": "القيمة المخزنة",
    "A la carte": "الدفع عند كل عملية"
   }
  },
  "family": "micropayment-models",
  "familyId": "ch7-micropayment-models",
  "familyTitle": "نماذج الدفعات المصغرة",
  "familyIntro": [
   "تقارن المجموعة نماذج تحصيل المبالغ الصغيرة: التجميع الدوري، والإضافة إلى فاتورة شهرية قائمة، والقيمة المخزنة مسبقاً، والاشتراك الشامل، والدفع مقابل كل عنصر على حدة.",
   "هدفها التمييز بينها بحسب توقيت التحصيل وطريقته، فلا يختلط التجميع المؤجل بالدفع المباشر مع الفاتورة أو بالاشتراك."
  ],
  "familyOrder": 6,
  "familySize": 5,
  "familyIndex": 1
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "Micropayments are accumulated but processed together with an existing monthly bill, such as a mobile phone bill. This model is:",
  "options": [
   "Aggregation",
   "Subscriptions",
   "Direct payment",
   "Stored-value"
  ],
  "answerIndex": 2,
  "explanation": "✅ الدفع المباشر يستخدم التجميع لكنه يعالج الدفعات المصغّرة مع فاتورة شهرية قائمة كفاتورة الهاتف المحمول. ❌ التجميع وحده يعالجها دورياً أو عند بلوغ حد، والاشتراك دفعة واحدة للوصول إلى محتوى، والقيمة المخزنة رصيد محمّل في حساب خصم؛ علامة المباشر هي الفاتورة الشهرية القائمة.",
  "ref": {
   "url": "chapters/chapter-7-lesson.html#micropayment-paypal",
   "page": 150,
   "label": "نماذج الدفع المصغّر"
  },
  "ar": {
   "q": "تُجمَع الدفعات المصغّرة لكنها تُعالج مع فاتورة شهرية قائمة، مثل فاتورة الهاتف المحمول. هذا النموذج هو:",
   "o": {
    "Aggregation": "التجميع",
    "Subscriptions": "الاشتراكات",
    "Direct payment": "الدفع المباشر",
    "Stored-value": "القيمة المخزنة"
   }
  },
  "family": "micropayment-models",
  "familyId": "ch7-micropayment-models",
  "familyTitle": "نماذج الدفعات المصغرة",
  "familyIntro": [
   "تقارن المجموعة نماذج تحصيل المبالغ الصغيرة: التجميع الدوري، والإضافة إلى فاتورة شهرية قائمة، والقيمة المخزنة مسبقاً، والاشتراك الشامل، والدفع مقابل كل عنصر على حدة.",
   "هدفها التمييز بينها بحسب توقيت التحصيل وطريقته، فلا يختلط التجميع المؤجل بالدفع المباشر مع الفاتورة أو بالاشتراك."
  ],
  "familyOrder": 6,
  "familySize": 5,
  "familyIndex": 2
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "Funds are loaded into a debit account and the value of purchases is deducted from it when purchases are made, as used by online gaming and social media sites. This model is:",
  "options": [
   "Stored-value",
   "Direct payment",
   "A la carte",
   "Aggregation"
  ],
  "answerIndex": 0,
  "explanation": "✅ القيمة المخزنة تُحمَّل فيها الأموال في حساب خصم وتُخصم قيمة المشتريات منه عند الشراء، وتستخدمها شركات الألعاب عبر الإنترنت ومواقع التواصل. ❌ التجميع يراكم الدفعات لمعالجة دورية، والمباشر يلحقها بفاتورة شهرية، والدفع عند كل عملية يكون وقت حدوثها بلا رصيد محمّل مسبقاً.",
  "ref": {
   "url": "chapters/chapter-7-lesson.html#micropayment-paypal",
   "page": 150,
   "label": "نماذج الدفع المصغّر"
  },
  "ar": {
   "q": "تُحمَّل الأموال في حساب خصم وتُخصم منه قيمة المشتريات عند إتمامها، كما في مواقع الألعاب عبر الإنترنت ومواقع التواصل الاجتماعي. هذا النموذج هو:",
   "o": {
    "Stored-value": "القيمة المخزنة",
    "Direct payment": "الدفع المباشر",
    "A la carte": "الدفع عند كل عملية",
    "Aggregation": "التجميع"
   }
  },
  "family": "micropayment-models",
  "familyId": "ch7-micropayment-models",
  "familyTitle": "نماذج الدفعات المصغرة",
  "familyIntro": [
   "تقارن المجموعة نماذج تحصيل المبالغ الصغيرة: التجميع الدوري، والإضافة إلى فاتورة شهرية قائمة، والقيمة المخزنة مسبقاً، والاشتراك الشامل، والدفع مقابل كل عنصر على حدة.",
   "هدفها التمييز بينها بحسب توقيت التحصيل وطريقته، فلا يختلط التجميع المؤجل بالدفع المباشر مع الفاتورة أو بالاشتراك."
  ],
  "familyOrder": 6,
  "familySize": 5,
  "familyIndex": 3
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "In the subscriptions micropayment model, a single payment, such as a monthly one, provides access to content, as with online newspapers and journals.",
  "answer": true,
  "explanation": "✅ صح: الاشتراك دفعة واحدة، شهرية مثلاً، تمنح الوصول إلى المحتوى، وتستخدمه شركات الألعاب والصحف والمجلات عبر الإنترنت. ❌ ليس دفعاً عند كل عملية ولا رصيداً محمّلاً يُخصم منه؛ علامته دفعة واحدة مقابل وصول مستمر إلى المحتوى.",
  "ref": {
   "url": "chapters/chapter-7-lesson.html#micropayment-paypal",
   "page": 150,
   "label": "نماذج الدفع المصغّر"
  },
  "ar": {
   "q": "في نموذج الاشتراكات للدفع المصغّر، تمنح دفعة واحدة، كدفعة شهرية، الوصول إلى المحتوى، كما في الصحف والمجلات عبر الإنترنت."
  },
  "family": "micropayment-models",
  "familyId": "ch7-micropayment-models",
  "familyTitle": "نماذج الدفعات المصغرة",
  "familyIntro": [
   "تقارن المجموعة نماذج تحصيل المبالغ الصغيرة: التجميع الدوري، والإضافة إلى فاتورة شهرية قائمة، والقيمة المخزنة مسبقاً، والاشتراك الشامل، والدفع مقابل كل عنصر على حدة.",
   "هدفها التمييز بينها بحسب توقيت التحصيل وطريقته، فلا يختلط التجميع المؤجل بالدفع المباشر مع الفاتورة أو بالاشتراك."
  ],
  "familyOrder": 6,
  "familySize": 5,
  "familyIndex": 4
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "In the a la carte micropayment model, payments are accumulated and processed once a month when they reach a certain level.",
  "answer": false,
  "explanation": "❌ خطأ: التراكم والمعالجة الشهرية عند بلوغ حد هو نموذج التجميع. ✅ الدفع عند كل عملية a la carte يكون وقت حدوث العملية، وقد تُتفاوض فيه حسومات على الحجم، ويُستخدم في تداول الأسهم؛ فلا تراكم ولا معالجة دورية فيه.",
  "ref": {
   "url": "chapters/chapter-7-lesson.html#micropayment-paypal",
   "page": 150,
   "label": "نماذج الدفع المصغّر"
  },
  "ar": {
   "q": "في نموذج الدفع عند كل عملية a la carte، تُجمَع الدفعات وتُعالج مرة في الشهر عند بلوغها حداً معيناً."
  },
  "family": "micropayment-models",
  "familyId": "ch7-micropayment-models",
  "familyTitle": "نماذج الدفعات المصغرة",
  "familyIntro": [
   "تقارن المجموعة نماذج تحصيل المبالغ الصغيرة: التجميع الدوري، والإضافة إلى فاتورة شهرية قائمة، والقيمة المخزنة مسبقاً، والاشتراك الشامل، والدفع مقابل كل عنصر على حدة.",
   "هدفها التمييز بينها بحسب توقيت التحصيل وطريقته، فلا يختلط التجميع المؤجل بالدفع المباشر مع الفاتورة أو بالاشتراك."
  ],
  "familyOrder": 6,
  "familySize": 5,
  "familyIndex": 5
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "PayPal eliminates the need for merchants to handle card information and for customers to provide their financial information with every transaction.",
  "answer": true,
  "explanation": "✅ صح: باي بال بوابة دفع طرف ثالث كاملة الخدمة تلغي حاجة التاجر للتعامل مع معلومات البطاقة وحاجة الزبون لتقديم معلوماته المالية في كل عملية، وقد بدأ نجاحها من مدفوعات eBay. ❌ لا تعني أن الزبون يكشف رقم بطاقته لكل بائع؛ فحسابا البائع والمشتري لدى باي بال يبقيان الحسابات المصرفية والبطاقات سرية.",
  "ref": {
   "url": "chapters/chapter-7-lesson.html#micropayment-paypal",
   "page": 151,
   "label": "باي بال"
  },
  "ar": {
   "q": "يلغي باي بال حاجة التجار إلى التعامل مع معلومات البطاقات وحاجة الزبائن إلى تقديم معلوماتهم المالية في كل عملية."
  },
  "family": "paypal-gateway",
  "familyId": "ch7-paypal-gateway",
  "familyTitle": "باي بال كبوابة دفع وسيطة",
  "familyIntro": [
   "تركز المجموعة على دور باي بال وسيطاً يعالج الدفع فلا يتعامل التاجر مع بيانات البطاقة ولا يعيد الزبون إدخال بياناته المالية في كل معاملة.",
   "هدفها إبراز قيمة الوسيط في حماية البيانات وتقليل الاحتكاك، لا مجرد حفظ اسم خدمة دفع."
  ],
  "familyOrder": 7,
  "familySize": 1,
  "familyIndex": 1
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "A customer sends an SMS to the retailer, receives a payment request, keys in the bank PIN to approve, and the whole process takes only 10–15 seconds. This is:",
  "options": [
   "SIM card based payment",
   "SMS-based payment",
   "Mobile web payment through WAP",
   "Smart card based mobile payment"
  ],
  "answerIndex": 1,
  "explanation": "✅ الدفع بالرسائل النصية: يرسل الزبون رسالة للبائع، فيرد بطلب دفع، فيدخل الزبون الرقم السري المصرفي، ويُخصم المبلغ وتُرسل رسائل تأكيد، وكل ذلك في 10–15 ثانية. ❌ دفع SIM يضيف المبلغ إلى فاتورة الهاتف أو يخصمه من الرصيد المسبق، ودفع WAP عبر صفحات متصفح الهاتف المصغّر.",
  "ref": {
   "url": "chapters/chapter-7-lesson.html#mobile",
   "page": 152,
   "label": "الدفع بالهاتف المحمول"
  },
  "ar": {
   "q": "يرسل زبون رسالة نصية إلى البائع، فيتلقى طلب دفع، فيدخل الرقم السري المصرفي للموافقة، وتستغرق العملية كلها 10–15 ثانية فقط. هذا هو:",
   "o": {
    "SIM card based payment": "الدفع القائم على شريحة SIM",
    "SMS-based payment": "الدفع القائم على الرسائل النصية",
    "Mobile web payment through WAP": "الدفع عبر ويب الهاتف ببروتوكول WAP",
    "Smart card based mobile payment": "الدفع بالهاتف القائم على البطاقة الذكية"
   }
  },
  "family": "mobile-payments",
  "familyId": "ch7-mobile-payments",
  "familyTitle": "طرق الدفع بالهاتف المحمول",
  "familyIntro": [
   "تستعرض المجموعة الدفع بالرسائل النصية مع الرقم السري، والدفع عبر شريحة SIM يُضاف لفاتورة الهاتف أو يُخصم من الرصيد المسبق، والدفع عبر ويب المحمول ببروتوكول WAP وقناة مشفرة.",
   "هدفها التمييز بينها بحسب قناة الدفع وجهة التحصيل: رسالة وبنك، أم فاتورة مشغّل تتجاوز البنوك والبطاقات، أم صفحة ويب محمولة."
  ],
  "familyOrder": 8,
  "familySize": 3,
  "familyIndex": 1
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "In SIM card based payment, the purchase amount is added to the customer's monthly mobile bill or deducted from the prepaid account, bypassing bank and credit card companies.",
  "answer": true,
  "explanation": "✅ صح: في الدفع القائم على شريحة SIM لشراء مواد رقمية كالنغمات والألعاب، يضاف المبلغ إلى فاتورة الهاتف الشهرية أو يُخصم من الحساب مسبق الدفع، فيتجاوز البنوك وشركات البطاقات. ❌ ليس دفعاً بالرسائل النصية من حساب مصرفي برقم سري، ولا دفعاً عبر صفحات الويب ببروتوكول WAP.",
  "ref": {
   "url": "chapters/chapter-7-lesson.html#mobile",
   "page": 152,
   "label": "الدفع بالهاتف المحمول"
  },
  "ar": {
   "q": "في الدفع القائم على شريحة SIM، يضاف مبلغ الشراء إلى فاتورة هاتف الزبون الشهرية أو يُخصم من حسابه مسبق الدفع، متجاوزاً البنوك وشركات البطاقات الائتمانية."
  },
  "family": "mobile-payments",
  "familyId": "ch7-mobile-payments",
  "familyTitle": "طرق الدفع بالهاتف المحمول",
  "familyIntro": [
   "تستعرض المجموعة الدفع بالرسائل النصية مع الرقم السري، والدفع عبر شريحة SIM يُضاف لفاتورة الهاتف أو يُخصم من الرصيد المسبق، والدفع عبر ويب المحمول ببروتوكول WAP وقناة مشفرة.",
   "هدفها التمييز بينها بحسب قناة الدفع وجهة التحصيل: رسالة وبنك، أم فاتورة مشغّل تتجاوز البنوك والبطاقات، أم صفحة ويب محمولة."
  ],
  "familyOrder": 8,
  "familySize": 3,
  "familyIndex": 2
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "Payment is made through web pages displayed in the micro browser of the mobile phone following the Wireless Application Protocol, with card details sent through a secured encrypted channel or a PIN sent for verification. This is:",
  "options": [
   "SMS-based payment",
   "SIM card based payment",
   "Mobile web payment through WAP",
   "Credit card based mobile payment"
  ],
  "answerIndex": 2,
  "explanation": "✅ الدفع عبر ويب الهاتف ببروتوكول WAP يتم بصفحات متصفح الهاتف المصغّر: يكتب الزبون عنوان موقع التاجر ويطلب، ثم يدخل رقم البطاقة عبر قناة آمنة مشفرة أو الرقم السري للتحقق. ❌ الدفع بالرسائل بلا صفحات ويب، ودفع SIM على فاتورة الهاتف، والدفع القائم على البطاقة يجعل الهاتف نفسه بطاقة ائتمان برقم سري من البنك المصدِر.",
  "ref": {
   "url": "chapters/chapter-7-lesson.html#mobile",
   "page": 153,
   "label": "الدفع بالهاتف المحمول"
  },
  "ar": {
   "q": "يُدفع عبر صفحات ويب تظهر في متصفح الهاتف المصغّر وفق بروتوكول التطبيقات اللاسلكية WAP، وتُرسل بيانات البطاقة عبر قناة آمنة مشفرة أو يُرسل رقم سري للتحقق. هذا هو:",
   "o": {
    "SMS-based payment": "الدفع القائم على الرسائل النصية",
    "SIM card based payment": "الدفع القائم على شريحة SIM",
    "Mobile web payment through WAP": "الدفع عبر ويب الهاتف ببروتوكول WAP",
    "Credit card based mobile payment": "الدفع بالهاتف القائم على البطاقة الائتمانية"
   }
  },
  "family": "mobile-payments",
  "familyId": "ch7-mobile-payments",
  "familyTitle": "طرق الدفع بالهاتف المحمول",
  "familyIntro": [
   "تستعرض المجموعة الدفع بالرسائل النصية مع الرقم السري، والدفع عبر شريحة SIM يُضاف لفاتورة الهاتف أو يُخصم من الرصيد المسبق، والدفع عبر ويب المحمول ببروتوكول WAP وقناة مشفرة.",
   "هدفها التمييز بينها بحسب قناة الدفع وجهة التحصيل: رسالة وبنك، أم فاتورة مشغّل تتجاوز البنوك والبطاقات، أم صفحة ويب محمولة."
  ],
  "familyOrder": 8,
  "familySize": 3,
  "familyIndex": 3
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "Which objective of information security means information should be available and usable whenever it is required?",
  "options": [
   "Confidentiality",
   "Integrity",
   "Availability",
   "Authorization"
  ],
  "answerIndex": 2,
  "explanation": "✅ التوفر يعني أن المعلومات متاحة وقابلة للاستخدام متى احتيج إليها، وهو أحد أهداف أمن المعلومات الثلاثة. ❌ السرية أن تصل المعلومات لمن له حق الوصول فقط، والسلامة حمايتها من التعديل غير المصرح به، والتفويض أن يأذن الدافع بالدفع ويُتحقق من هويته.",
  "ref": {
   "url": "chapters/chapter-7-lesson.html#security",
   "page": 155,
   "label": "أهداف أمن المعلومات"
  },
  "ar": {
   "q": "أيّ هدف من أهداف أمن المعلومات يعني أن المعلومات يجب أن تكون متاحة وقابلة للاستخدام متى احتيج إليها؟",
   "o": {
    "Confidentiality": "السرية",
    "Integrity": "السلامة",
    "Availability": "التوفر",
    "Authorization": "التفويض"
   }
  },
  "family": "security-objectives-and-requirements",
  "familyId": "ch7-security-objectives-and-requirements",
  "familyTitle": "أهداف أمن المعلومات ومتطلبات أمن الدفع",
  "familyIntro": [
   "تجمع المجموعة أهداف أمن المعلومات — التوافر عند الحاجة، والسرية لأصحاب الحق، والسلامة من التعديل — ومتطلب ذرّية المعاملة بمبدأ الكل أو لا شيء، وأدوات كجدار الحماية وSSL وSET وPKI.",
   "هدفها التمييز بين الهدف الأمني ومتطلب تنفيذ المعاملة والأدوات المستخدمة لتحقيقهما."
  ],
  "familyOrder": 9,
  "familySize": 5,
  "familyIndex": 1
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "Which objective of information security means information should be available only to those who have the right to access it?",
  "options": [
   "Availability",
   "Confidentiality",
   "Integrity",
   "Atomicity"
  ],
  "answerIndex": 1,
  "explanation": "✅ السرية تعني أن المعلومات متاحة فقط لمن له حق الوصول إليها. ❌ التوفر إتاحتها متى احتيج إليها، والسلامة حمايتها من التعديل وسوء الاستخدام غير المصرح بهما، والذرّية تنفيذ العملية كلها أو عدم تغيّر حالة النظام؛ فتقييد الوصول بأصحاب الحق هو السرية.",
  "ref": {
   "url": "chapters/chapter-7-lesson.html#security",
   "page": 155,
   "label": "أهداف أمن المعلومات"
  },
  "ar": {
   "q": "أيّ هدف من أهداف أمن المعلومات يعني أن المعلومات يجب أن تكون متاحة فقط لمن له حق الوصول إليها؟",
   "o": {
    "Availability": "التوفر",
    "Confidentiality": "السرية",
    "Integrity": "السلامة",
    "Atomicity": "الذرّية"
   }
  },
  "family": "security-objectives-and-requirements",
  "familyId": "ch7-security-objectives-and-requirements",
  "familyTitle": "أهداف أمن المعلومات ومتطلبات أمن الدفع",
  "familyIntro": [
   "تجمع المجموعة أهداف أمن المعلومات — التوافر عند الحاجة، والسرية لأصحاب الحق، والسلامة من التعديل — ومتطلب ذرّية المعاملة بمبدأ الكل أو لا شيء، وأدوات كجدار الحماية وSSL وSET وPKI.",
   "هدفها التمييز بين الهدف الأمني ومتطلب تنفيذ المعاملة والأدوات المستخدمة لتحقيقهما."
  ],
  "familyOrder": 9,
  "familySize": 5,
  "familyIndex": 2
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "Integrity means information should be available only to those who have the right to access it.",
  "answer": false,
  "explanation": "❌ خطأ: إتاحة المعلومات لأصحاب حق الوصول فقط هي السرية. ✅ السلامة تعني حماية المعلومات من التعديل والتغيير وسوء الاستخدام غير المصرح بها؛ فالسرية عن «من يصل» والسلامة عن «ألا تُعدَّل دون إذن».",
  "ref": {
   "url": "chapters/chapter-7-lesson.html#security",
   "page": 155,
   "label": "أهداف أمن المعلومات"
  },
  "ar": {
   "q": "السلامة تعني أن المعلومات يجب أن تكون متاحة فقط لمن له حق الوصول إليها."
  },
  "family": "security-objectives-and-requirements",
  "familyId": "ch7-security-objectives-and-requirements",
  "familyTitle": "أهداف أمن المعلومات ومتطلبات أمن الدفع",
  "familyIntro": [
   "تجمع المجموعة أهداف أمن المعلومات — التوافر عند الحاجة، والسرية لأصحاب الحق، والسلامة من التعديل — ومتطلب ذرّية المعاملة بمبدأ الكل أو لا شيء، وأدوات كجدار الحماية وSSL وSET وPKI.",
   "هدفها التمييز بين الهدف الأمني ومتطلب تنفيذ المعاملة والأدوات المستخدمة لتحقيقهما."
  ],
  "familyOrder": 9,
  "familySize": 5,
  "familyIndex": 3
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "Atomicity of transactions follows the all-or-nothing principle: either the whole transaction is executed successfully or the state of the system does not change.",
  "answer": true,
  "explanation": "✅ صح: الذرّية مبدأ الكل أو لا شيء؛ إما تنفيذ العملية كاملة بنجاح أو بقاء حالة النظام دون تغيير، مع إمكان كشف الانقطاعات والتراجع عن الخطوات المنفذة. ❌ ليست سرية المعلومات ولا توفر البنية التحتية؛ علامتها مصير العملية الواحدة كاملة.",
  "ref": {
   "url": "chapters/chapter-7-lesson.html#security",
   "page": 156,
   "label": "متطلبات أمن الدفع الإلكتروني"
  },
  "ar": {
   "q": "تتبع ذرّية العمليات مبدأ الكل أو لا شيء: إما أن تُنفَّذ العملية كاملة بنجاح أو لا تتغير حالة النظام."
  },
  "family": "security-objectives-and-requirements",
  "familyId": "ch7-security-objectives-and-requirements",
  "familyTitle": "أهداف أمن المعلومات ومتطلبات أمن الدفع",
  "familyIntro": [
   "تجمع المجموعة أهداف أمن المعلومات — التوافر عند الحاجة، والسرية لأصحاب الحق، والسلامة من التعديل — ومتطلب ذرّية المعاملة بمبدأ الكل أو لا شيء، وأدوات كجدار الحماية وSSL وSET وPKI.",
   "هدفها التمييز بين الهدف الأمني ومتطلب تنفيذ المعاملة والأدوات المستخدمة لتحقيقهما."
  ],
  "familyOrder": 9,
  "familySize": 5,
  "familyIndex": 4
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "Which set lists methods generally used to manage e-payment security issues?",
  "options": [
   "Anti-virus programs, firewalls, SSL, SET and PKI",
   "Aggregation, direct payment, stored-value and subscriptions",
   "Applicability, liability, anonymity and ease to obtain",
   "Availability, confidentiality and integrity"
  ],
  "answerIndex": 0,
  "explanation": "✅ الطرق العامة لإدارة قضايا الأمن هي برامج مكافحة الفيروسات والجدران النارية وبروتوكول SSL ومعيار SET والبنية التحتية للمفتاح العام PKI، إضافة إلى الشهادات الرقمية ونظام إدارة دفع آمن. ❌ المجموعة الثانية نماذج دفع مصغّر، والثالثة خصائص دفع إلكتروني، والرابعة أهداف أمن المعلومات لا وسائل تحقيقها.",
  "ref": {
   "url": "chapters/chapter-7-lesson.html#security",
   "page": 157,
   "label": "حلول قضايا الأمن"
  },
  "ar": {
   "q": "أيّ مجموعة تسرد الطرق المستخدمة عموماً لإدارة قضايا أمن الدفع الإلكتروني؟",
   "o": {
    "Anti-virus programs, firewalls, SSL, SET and PKI": "برامج مكافحة الفيروسات والجدران النارية وSSL وSET وPKI",
    "Aggregation, direct payment, stored-value and subscriptions": "التجميع والدفع المباشر والقيمة المخزنة والاشتراكات",
    "Applicability, liability, anonymity and ease to obtain": "قابلية التطبيق والمسؤولية وإخفاء الهوية وسهولة الحصول عليه",
    "Availability, confidentiality and integrity": "التوفر والسرية والسلامة"
   }
  },
  "family": "security-objectives-and-requirements",
  "familyId": "ch7-security-objectives-and-requirements",
  "familyTitle": "أهداف أمن المعلومات ومتطلبات أمن الدفع",
  "familyIntro": [
   "تجمع المجموعة أهداف أمن المعلومات — التوافر عند الحاجة، والسرية لأصحاب الحق، والسلامة من التعديل — ومتطلب ذرّية المعاملة بمبدأ الكل أو لا شيء، وأدوات كجدار الحماية وSSL وSET وPKI.",
   "هدفها التمييز بين الهدف الأمني ومتطلب تنفيذ المعاملة والأدوات المستخدمة لتحقيقهما."
  ],
  "familyOrder": 9,
  "familySize": 5,
  "familyIndex": 5
 }
];
