/* BAC401 — بنك أسئلة الفصل 6: المحاسبة عن الأوراق التجارية (مولّد من build.py) */
const CH6_POOL = [
 {book:1, 
  "origin": "bank",
  "type": "mcq",
  "question": "يعتبر السند الأذني الذي يستلمه الزبون (الدائن) مقابل حساب المدينين:",
  "options": [
   "النقدية المعادلة بالنسبة لمستلم السند",
   "حساب المدينين بالنسبة لمستلم السند",
   "ورقة القبض بالنسبة لمستلم السند",
   "ورقة الدفع بالنسبة لمستلم السند"
  ],
  "answerIndex": 2,
  "explanation": "اللي بيستلم السند (الدائن) عندو <b>ورقة قبض</b>.",
  "ref": {
   "url": "chapters/chapter-6-lesson.html#parties", "page": 379,
   "label": "أطراف الكمبيالة والسند"
  }
 },
 {book:2, 
  "origin": "bank",
  "type": "mcq",
  "question": "الشخص الذي يوقّع ورقة القبض (بالقبول) ويعد بسداد المبلغ الأساسي مضافاً إليه الفائدة:",
  "options": [
   "الساحب",
   "المستفيد",
   "حامل ورقة القبض",
   "المسحوب عليه",
   "مالك ورقة القبض"
  ],
  "answerIndex": 3,
  "explanation": "<b>المسحوب عليه</b> (المدين).",
  "ref": {
   "url": "chapters/chapter-6-lesson.html#parties", "page": 378,
   "label": "أطراف الكمبيالة والسند"
  }
 },
 {book:3, 
  "origin": "bank",
  "type": "mcq",
  "question": "استلمت الشركة ورقة قبض بمعدل فائدة 10% لغاية 90 يوماً وبمبلغ 150,000. الفائدة على ورقة القبض:",
  "options": [
   "3,750",
   "1,500",
   "750",
   "500",
   "8,750"
  ],
  "answerIndex": 0,
  "explanation": "150,000 × 10% × 90/360 = <b>3,750</b>.",
  "ref": {
   "url": "chapters/chapter-6-lesson.html#maturity", "page": 411,
   "label": "تاريخ الاستحقاق والفائدة"
  }
 },
 {book:4, 
  "origin": "bank",
  "type": "mcq",
  "question": "القيمة الاسمية لورقة القبض مضافاً إليها الفائدة في تاريخ الاستحقاق يطلق عليها:",
  "options": [
   "القيمة المتحققة",
   "القيمة الاسمية",
   "صافي القيمة المتحققة",
   "القيمة المستحقة"
  ],
  "answerIndex": 3,
  "explanation": "<b>القيمة المستحقة</b>.",
  "ref": {
   "url": "chapters/chapter-6-lesson.html#maturity", "page": 405,
   "label": "تاريخ الاستحقاق والفائدة"
  }
 },
 {book:5, 
  "origin": "bank",
  "type": "mcq",
  "question": "عندما يتم رفض سداد ورقة قبض بمبلغ 7,000 ومعدل فائدة 12% لمدة 30 يوماً، يكون القيد:",
  "options": [
   "النقدية 7,070 مدين وورقة القبض 7,070 دائن",
   "المدينين 7,070 مدين، وورقة القبض 7,000 وإيراد الفائدة 70 دائن",
   "ورقة القبض 7,070 مدين والمدينين 7,070 دائن",
   "المدينين 7,070 مدين، وورقة القبض 7,000 والفائدة المستحقة القبض 70 دائن"
  ],
  "answerIndex": 1,
  "explanation": "الفائدة = 70 (إيراد اتحقق). الزبون مدين 7,070.",
  "ref": {
   "url": "chapters/chapter-6-lesson.html#dishonor", "page": 416,
   "label": "رفض السداد"
  }
 },
 {book:6, 
  "origin": "bank",
  "type": "mcq",
  "question": "ورقة القبض قصيرة الأجل تُسجّل:",
  "options": [
   "بالقيمة الاسمية",
   "بالقيمة السوقية العادلة",
   "بالقيمة الحالية",
   "بالقيمة المستحقة (المبلغ الأساسي + الفائدة)"
  ],
  "answerIndex": 0,
  "explanation": "<b>بالقيمة الاسمية</b>.",
  "ref": {
   "url": "chapters/chapter-6-lesson.html#maturity", "page": 416,
   "label": "تاريخ الاستحقاق والفائدة"
  }
 },
 {book:7, 
  "origin": "bank",
  "type": "mcq",
  "question": "ورقة القبض التي تستحق بعد 90 يوماً ابتداءً من 13 نيسان يكون تاريخ استحقاقها:",
  "options": [
   "10 تموز",
   "11 تموز",
   "12 تموز",
   "13 تموز"
  ],
  "answerIndex": 2,
  "explanation": "17 (نيسان) + 31 (أيار) + 30 (حزيران) = 78 ← الباقي 12 ← <b>12 تموز</b>.",
  "ref": {
   "url": "chapters/chapter-6-lesson.html#maturity", "page": 421,
   "label": "تاريخ الاستحقاق والفائدة"
  }
 },
 {book:8, 
  "origin": "bank",
  "type": "mcq",
  "question": "الفائدة على ورقة قبض بمبلغ 6,000 وبمعدل فائدة 8% لفترة 240 يوماً:",
  "options": [
   "320",
   "480",
   "32",
   "84"
  ],
  "answerIndex": 0,
  "explanation": "6,000 × 8% × 240/360 = <b>320</b>.",
  "ref": {
   "url": "chapters/chapter-6-lesson.html#maturity", "page": 407,
   "label": "تاريخ الاستحقاق والفائدة"
  }
 },
 {book:9, 
  "origin": "bank",
  "type": "mcq",
  "question": "إذا قبلت الشركة ورقة قبض بمبلغ 3,000 لمدة 120 يوماً بمعدل فائدة 10% مقابل سداد ديون زبون، فالقيد عند استلام ورقة القبض:",
  "options": [
   "ورقة القبض 3,100 مدين والمدينين 3,100 دائن",
   "ورقة القبض 3,100 مدين والمدينين 3,000 دائن",
   "ورقة القبض 3,000 والفائدة المستحقة 100 مدين، والمدينين 3,000 وإيراد الفائدة 100 دائن",
   "ورقة القبض 3,000 مدين والمدينين 3,000 دائن"
  ],
  "answerIndex": 3,
  "explanation": "منسجّلها <b>بالقيمة الاسمية</b>، والفائدة لسا ما تحققت.",
  "ref": {
   "url": "chapters/chapter-6-lesson.html#entries", "page": 417,
   "label": "قيود أوراق القبض والدفع"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "قبلت شركة ورقة قبض بمبلغ 30,000 لمدة 120 يوماً ومعدل فائدة 10% في 15 تشرين الثاني. مبلغ الفائدة الواجب تسجيله في 31/12:",
  "options": [
   "250",
   "375",
   "1,125",
   "500"
  ],
  "answerIndex": 1,
  "explanation": "شهر ونص (45 يوم): 30,000 × 10% × 45/360 = <b>375</b>.",
  "ref": {
   "url": "chapters/chapter-6-lesson.html#accrued-interest", "page": 417,
   "label": "الفائدة المستحقة آخر السنة"
  }
 },
 {book:10, 
  "origin": "bank",
  "type": "mcq",
  "question": "في 31/12 تسجل الشركة للفائدة المستحقة على ورقة قبض:",
  "options": [
   "ورقة القبض مدين وإيراد الفائدة دائن",
   "الفائدة المستحقة مدين وإيراد الفائدة دائن",
   "إيراد الفائدة مدين والفائدة المستحقة دائن",
   "النقدية مدين وإيراد الفائدة دائن"
  ],
  "answerIndex": 1,
  "explanation": "من ح/ الفائدة المستحقة القبض إلى ح/ إيراد الفائدة.",
  "ref": {
   "url": "chapters/chapter-6-lesson.html#accrued-interest", "page": 418,
   "label": "الفائدة المستحقة آخر السنة"
  }
 },
 {book:11, 
  "origin": "bank",
  "type": "mcq",
  "question": "في 18/7/2010 استلمت شركة تجارية من أحد زبائنها سنداً أذنياً كسداد عن بضاعة، قيمته 1,200 بمعدل 12% ويستحق 17/9/2010. أي من الآتي صحيح؟",
  "options": [
   "الزبون هو المستفيد من السند الأذني",
   "الشركة هي الساحب للسند الأذني",
   "الشركة هي المظهّر للسند",
   "الزبون هو الساحب للسند"
  ],
  "answerIndex": 3,
  "explanation": "بالسند الأذني <b>المدين هو الساحب</b> (هو اللي كتبو وتعهد)، والشركة هي المستفيد. ⚠️ مفتاح الكتاب كاتب (ب)، بس هاد بيعارض تعريف الكتاب للسند الأذني صفحة 373؛ اعتمدنا التعريف.",
  "ref": {
   "url": "chapters/chapter-6-lesson.html#parties", "page": 418,
   "label": "أطراف الكمبيالة والسند"
  }
 },
 {book:12, 
  "origin": "bank",
  "type": "mcq",
  "question": "سند أذني لمدة 90 يوماً بمعدل فائدة 11% وحُرّر بتاريخ 13/6، سوف يستحق في:",
  "options": [
   "11/9",
   "10/9",
   "9/9",
   "8/9"
  ],
  "answerIndex": 0,
  "explanation": "17 + 31 + 31 = 79 ← الباقي 11 ← <b>11/9</b>.",
  "ref": {
   "url": "chapters/chapter-6-lesson.html#maturity", "page": 418,
   "label": "تاريخ الاستحقاق والفائدة"
  }
 },
 {book:13, 
  "origin": "bank",
  "type": "mcq",
  "question": "الفائدة على ورقة قبض بمبلغ 1,500 بمعدل 15% لمدة 4 شهور:",
  "options": [
   "7.50",
   "75",
   "1,575",
   "225"
  ],
  "answerIndex": 1,
  "explanation": "1,500 × 15% × 4/12 = <b>75</b>.",
  "ref": {
   "url": "chapters/chapter-6-lesson.html#maturity", "page": 419,
   "label": "تاريخ الاستحقاق والفائدة"
  }
 },
 {book:14, 
  "origin": "bank",
  "type": "mcq",
  "question": "ورقة قبض بمبلغ 3,000 ومعدل فائدة 14% لمدة 90 يوماً رُفض سدادها من المسحوب عليه في تاريخ الاستحقاق. أي من الآتي صحيح؟",
  "options": [
   "الجانب المدين: حساب المدينين بقيمة الورقة + الفائدة",
   "الجانب الدائن: الفائدة المستحقة على ورقة القبض",
   "الجانب الدائن: حساب المدينين بقيمة الورقة + الفائدة",
   "الفائدة تحسب على رصيد ورقة القبض بتاريخ الاستحقاق"
  ],
  "answerIndex": 0,
  "explanation": "المدينين مدين بالمبلغ + الفائدة.",
  "ref": {
   "url": "chapters/chapter-6-lesson.html#dishonor", "page": 419,
   "label": "رفض السداد"
  }
 },
 {book:15, 
  "origin": "bank",
  "type": "mcq",
  "question": "ورقة قبض بمبلغ 10,000 ومعدل فائدة 12% لمدة 90 يوماً، حُرّرت في 21/1/2011 وتم خصمها في المصرف بمعدل 12% في 21/2/2011. المبلغ الصافي بعد الخصم:",
  "options": [
   "9,800",
   "10,200",
   "10,300",
   "9,200"
  ],
  "answerIndex": 0,
  "explanation": "باقي شهرين للاستحقاق: 10,000 × 12% × 2/12 = 200 ← <b>9,800</b>.",
  "ref": {
   "url": "chapters/chapter-6-lesson.html#discount", "page": 419,
   "label": "خصم الكمبيالة"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "ورقة قبض بمبلغ 7,000 ومعدل فائدة 12% لمدة 60 يوماً حُرّرت 15/4 واستُلمت من زبون. القيمة الاسمية لورقة القبض:",
  "options": [
   "7,140",
   "6,860",
   "7,840",
   "7,000"
  ],
  "answerIndex": 3,
  "explanation": "الاسمية = المبلغ المكتوب <b>7,000</b> (7,140 هي المستحقة).",
  "ref": {
   "url": "chapters/chapter-6-lesson.html#maturity", "page": 420,
   "label": "تاريخ الاستحقاق والفائدة"
  }
 },
 {book:16, 
  "origin": "bank",
  "type": "mcq",
  "question": "في 1/2/2018 استلمت الشركة ورقة قبض بمبلغ 9,000 ومعدل فائدة 10% لمدة 4 أشهر. النقدية المستلمة في تاريخ الاستحقاق:",
  "options": [
   "300",
   "9,000",
   "9,300",
   "990"
  ],
  "answerIndex": 2,
  "explanation": "الفائدة = 9,000 × 10% × 4/12 = 300 ← <b>9,300</b>. (إجا بالدورات.)",
  "ref": {
   "url": "chapters/chapter-6-lesson.html#maturity", "page": 420,
   "label": "تاريخ الاستحقاق والفائدة"
  }
 },
 {book:17, 
  "origin": "bank",
  "type": "mcq",
  "question": "تاريخ الاستحقاق لورقة قبض حُرّرت بتاريخ 14/6/2018 لمدة 90 يوماً:",
  "options": [
   "14/9",
   "12/9",
   "13/9",
   "15/9"
  ],
  "answerIndex": 1,
  "explanation": "16 + 31 + 31 = 78 ← الباقي 12 ← <b>12/9</b>.",
  "ref": {
   "url": "chapters/chapter-6-lesson.html#maturity", "page": 420,
   "label": "تاريخ الاستحقاق والفائدة"
  }
 },
 {book:18, 
  "origin": "bank",
  "type": "mcq",
  "question": "الفائدة على ورقة قبض بمبلغ 5,000 ومعدل فائدة 10% لمدة سنة واحدة:",
  "options": [
   "5,000",
   "500",
   "5,050",
   "5,500"
  ],
  "answerIndex": 1,
  "explanation": "5,000 × 10% = <b>500</b>.",
  "ref": {
   "url": "chapters/chapter-6-lesson.html#maturity", "page": 421,
   "label": "تاريخ الاستحقاق والفائدة"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "ورقة قبض حُرّرت في 13/6 لمدة 60 يوماً، تستحق في:",
  "options": [
   "13/8",
   "12/8",
   "11/8",
   "10/8"
  ],
  "answerIndex": 1,
  "explanation": "17 + 31 = 48 ← الباقي 12 ← <b>12/8</b>.",
  "ref": {
   "url": "chapters/chapter-6-lesson.html#maturity", "page": 421,
   "label": "تاريخ الاستحقاق والفائدة"
  }
 },
 {book:19, 
  "origin": "bank",
  "type": "mcq",
  "question": "القيمة المستحقة على ورقة قبض بمبلغ 90,000 ومعدل فائدة 10% لغاية 60 يوماً، حُرّرت في 3/7:",
  "options": [
   "90,000",
   "99,000",
   "105,000",
   "91,500"
  ],
  "answerIndex": 3,
  "explanation": "الفائدة = 90,000 × 10% × 60/360 = 1,500 ← <b>91,500</b>.",
  "ref": {
   "url": "chapters/chapter-6-lesson.html#maturity", "page": 421,
   "label": "تاريخ الاستحقاق والفائدة"
  }
 },
 {book:20, 
  "origin": "bank",
  "type": "mcq",
  "question": "قامت شركة بخصم ورقة قبض بمبلغ 50,000 في 1/2/2010 مقابل مصاريف خصم بمعدل 9%، وتاريخ الاستحقاق بعد 3 أشهر من تاريخ التحرير 1/1/2010. صافي المبلغ المستلم بعد الخصم:",
  "options": [
   "49,000",
   "49,250",
   "49,200",
   "49,350"
  ],
  "answerIndex": 1,
  "explanation": "الاستحقاق 1/4 ← باقي شهرين: 50,000 × 9% × 2/12 = 750 ← <b>49,250</b>.",
  "ref": {
   "url": "chapters/chapter-6-lesson.html#discount", "page": 422,
   "label": "خصم الكمبيالة"
  }
 },
 {book:21, 
  "origin": "bank",
  "type": "mcq",
  "question": "تم تحصيل ورقة قبض بمبلغ 50,000 في المصرف التجاري مقابل مصاريف تحصيل 500، فيكون صافي المبلغ المحصّل:",
  "options": [
   "50,000",
   "45,000",
   "49,500",
   "49,000"
  ],
  "answerIndex": 2,
  "explanation": "50,000 − 500 = <b>49,500</b>.",
  "ref": {
   "url": "chapters/chapter-6-lesson.html#dealing", "page": 422,
   "label": "طرق التصرف بورقة القبض"
  }
 },
 {book:22, 
  "origin": "bank",
  "type": "mcq",
  "question": "عند الاتفاق مع الدائن على تجديد الكمبيالة في تاريخ لاحق واحتساب فوائد التجديد:",
  "options": [
   "يتم إثبات فوائد التجديد والكمبيالة الجديدة بإجمالي المبلغ المستحق",
   "يتم إثبات الكمبيالة بالقيمة الاسمية",
   "يتم إثبات الكمبيالة بالقيمة المتحققة",
   "يتم إثبات الكمبيالة بالقيمة المتجددة"
  ],
  "answerIndex": 0,
  "explanation": "حسب مفتاح الكتاب (أ).",
  "ref": {
   "url": "chapters/chapter-6-lesson.html#renewal", "page": 423,
   "label": "تجديد الكمبيالة"
  }
 },
 {book:23, 
  "origin": "bank",
  "type": "mcq",
  "question": "عند رفض سداد ورقة الدفع بمبلغ 60,000 وتحقق مصاريف دعوى قضائية بمبلغ 300، فإن المبلغ الجديد لورقة الدفع:",
  "options": [
   "60,300",
   "60,000",
   "60,600",
   "63,000"
  ],
  "answerIndex": 0,
  "explanation": "60,000 + 300 = <b>60,300</b>.",
  "ref": {
   "url": "chapters/chapter-6-lesson.html#dishonor", "page": 423,
   "label": "رفض السداد"
  }
 },
 {book:24, 
  "origin": "bank",
  "type": "mcq",
  "question": "تم الاتفاق في 1/4 على تأجيل سداد ورقة قبض بمبلغ 50,000 لمدة شهرين مع احتساب فوائد تجديد 9% ومصاريف دعوى قضائية 200، وتم سحب ورقة قبض جديدة بإجمالي المبلغ:",
  "options": [
   "50,950",
   "50,000",
   "59,500",
   "59,000"
  ],
  "answerIndex": 0,
  "explanation": "50,000 × 9% × 2/12 = 750 + 200 = 950 ← <b>50,950</b>.",
  "ref": {
   "url": "chapters/chapter-6-lesson.html#renewal", "page": 423,
   "label": "تجديد الكمبيالة"
  }
 },
 {book:25, 
  "origin": "bank",
  "type": "mcq",
  "question": "عند تظهير ورقة قبض بمبلغ 60,000 سداداً لمشتريات من الدائنين تسجل الشركة القيد:",
  "options": [
   "60,000 من ح/ الدائنون إلى ح/ أوراق القبض",
   "60,000 من ح/ أوراق القبض إلى ح/ الدائنون",
   "60,000 من ح/ المدينين إلى ح/ أوراق القبض",
   "60,000 من ح/ أوراق الدفع إلى ح/ الدائنون"
  ],
  "answerIndex": 0,
  "explanation": "الدين نقص (مدين) والورقة طلعت (دائن).",
  "ref": {
   "url": "chapters/chapter-6-lesson.html#entries", "page": 381,
   "label": "قيود أوراق القبض والدفع"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "عند الشراء بموجب كمبيالة أو سند نستخدم حساب:",
  "options": [
   "أوراق قبض",
   "مدينون",
   "المصرف",
   "أوراق دفع"
  ],
  "answerIndex": 3,
  "explanation": "المشتري مدين ← <b>أوراق دفع</b>.",
  "ref": {
   "url": "chapters/chapter-6-lesson.html#entries", "page": 375,
   "label": "قيود أوراق القبض والدفع"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "عند البيع بموجب كمبيالة أو سند نستخدم حساب:",
  "options": [
   "أوراق قبض",
   "مدينون",
   "المصرف",
   "أوراق دفع"
  ],
  "answerIndex": 0,
  "explanation": "البائع دائن ← <b>أوراق قبض</b>.",
  "ref": {
   "url": "chapters/chapter-6-lesson.html#entries", "page": 379,
   "label": "قيود أوراق القبض والدفع"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "الأوراق التجارية هي عبارة عن:",
  "options": [
   "أسهم",
   "سندات مشتراة في شركات أخرى",
   "كمبيالات (وسندات أذنية)",
   "أسهم وسندات"
  ],
  "answerIndex": 2,
  "explanation": "الأوراق <b>التجارية</b> = كمبيالات وسندات أذنية. (الأسهم والسندات المشتراة أوراق <b>مالية</b>.)",
  "ref": {
   "url": "chapters/chapter-6-lesson.html#credit-tools", "page": 378,
   "label": "الكمبيالة والسند الأذني"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "الكمبيالة تحتوي على طلب غير مشروط، بينما السند الأذني يحتوي على وعد غير مشروط.",
  "answer": true,
  "explanation": "صح.",
  "ref": {
   "url": "chapters/chapter-6-lesson.html#credit-tools", "page": 369,
   "label": "الكمبيالة والسند الأذني"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "السند الأذني يحتاج إلى قبول من المسحوب عليه.",
  "answer": false,
  "explanation": "خطأ، ما بيحتاج قبول لأن الساحب نفسو بيتعهد.",
  "ref": {
   "url": "chapters/chapter-6-lesson.html#credit-tools", "page": 375,
   "label": "الكمبيالة والسند الأذني"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "تسمى الكمبيالة قبل قبولها من المسحوب عليه بالمسودة.",
  "answer": true,
  "explanation": "صح.",
  "ref": {
   "url": "chapters/chapter-6-lesson.html#credit-tools", "page": 372,
   "label": "الكمبيالة والسند الأذني"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "للكمبيالة ثلاثة أطراف وللسند الأذني طرفان.",
  "answer": true,
  "explanation": "صح.",
  "ref": {
   "url": "chapters/chapter-6-lesson.html#compare", "page": 375,
   "label": "الفرق بين الكمبيالة والسند وفوائدها"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "السند الأذني يستخدم في الديون التجارية والمدنية، والكمبيالة في الديون التجارية.",
  "answer": true,
  "explanation": "صح.",
  "ref": {
   "url": "chapters/chapter-6-lesson.html#compare", "page": 375,
   "label": "الفرق بين الكمبيالة والسند وفوائدها"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "أوراق القبض تعتبر خصوماً وأوراق الدفع تعتبر أصولاً.",
  "answer": false,
  "explanation": "خطأ، العكس: أوراق القبض أصول وأوراق الدفع خصوم.",
  "ref": {
   "url": "chapters/chapter-6-lesson.html#qn-6-36", "page": 379,
   "label": "أطراف الكمبيالة والسند"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "إذا خصم الساحب الكمبيالة لدى المصرف يصبح المصرف هو المستفيد.",
  "answer": true,
  "explanation": "صح.",
  "ref": {
   "url": "chapters/chapter-6-lesson.html#parties", "page": 372,
   "label": "أطراف الكمبيالة والسند"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "عند خصم ورقة القبض لا يُسجّل أي قيد في دفاتر الساحب بتاريخ الاستحقاق.",
  "answer": true,
  "explanation": "صح، الملكية صارت للمصرف.",
  "ref": {
   "url": "chapters/chapter-6-lesson.html#discount", "page": 381,
   "label": "خصم الكمبيالة"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "يمكن خصم وتظهير أوراق الدفع.",
  "answer": false,
  "explanation": "خطأ، الخصم والتظهير لأوراق <b>القبض</b> بس.",
  "ref": {
   "url": "chapters/chapter-6-lesson.html#entries", "page": 366,
   "label": "قيود أوراق القبض والدفع"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "عمولة التحصيل التي يتقاضاها المصرف تعتبر مصروفاً بالنسبة للمشروع.",
  "answer": true,
  "explanation": "صح.",
  "ref": {
   "url": "chapters/chapter-6-lesson.html#dealing", "page": 377,
   "label": "طرق التصرف بورقة القبض"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "تحسب فوائد التجديد من تاريخ التجديد لتاريخ استحقاق الورقة الجديدة.",
  "answer": true,
  "explanation": "صح.",
  "ref": {
   "url": "chapters/chapter-6-lesson.html#renewal", "page": 378,
   "label": "تجديد الكمبيالة"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "من فوائد الكمبيالة أنها دليل قانوني على العملية الائتمانية.",
  "answer": true,
  "explanation": "صح، ومن فوايدها كمان سهولة التحويل بالتظهير.",
  "ref": {
   "url": "chapters/chapter-6-lesson.html#compare", "page": 376,
   "label": "الفرق بين الكمبيالة والسند وفوائدها"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "القيد في دفاتر الساحب عند إرسال ورقة القبض للمصرف لتحصيلها:",
  "options": [
   "من ح/ أوراق قبض برسم التحصيل إلى ح/ أوراق القبض",
   "من ح/ المصرف إلى ح/ أوراق القبض",
   "من ح/ أوراق القبض إلى ح/ المصرف",
   "من ح/ المصرف إلى ح/ أوراق قبض برسم التحصيل"
  ],
  "answerIndex": 0,
  "explanation": "لسا ما انحصّلت؛ صارت «برسم التحصيل».",
  "ref": {
   "url": "chapters/chapter-6-lesson.html#entries", "page": 380,
   "label": "قيود أوراق القبض والدفع"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "القيد في دفاتر المسحوب عليه عند قبول الكمبيالة:",
  "options": [
   "من ح/ الدائنون (المورد) إلى ح/ أوراق الدفع",
   "من ح/ أوراق الدفع إلى ح/ الدائنون",
   "من ح/ أوراق القبض إلى ح/ المدينين",
   "من ح/ المشتريات إلى ح/ أوراق الدفع"
  ],
  "answerIndex": 0,
  "explanation": "الدين المفتوح صار ورقة دفع.",
  "ref": {
   "url": "chapters/chapter-6-lesson.html#entries", "page": 396,
   "label": "قيود أوراق القبض والدفع"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "ورقة قبض 20,000 لمدة 3 أشهر خُصمت يوم تحريرها بمعدل 12%. مصاريف الخصم:",
  "options": [
   "600",
   "2,400",
   "200",
   "1,200"
  ],
  "answerIndex": 0,
  "explanation": "20,000 × 12% × 3/12 = <b>600</b>.",
  "ref": {
   "url": "chapters/chapter-6-lesson.html#discount", "page": 422,
   "label": "خصم الكمبيالة"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "أنهت محلات الراجحي ورقة قبض 10,000 قبل استحقاقها بشهر بمعدل خصم 6% سنوياً. النقدية المستلمة عند الساحب:",
  "options": [
   "9,950",
   "9,400",
   "10,050",
   "9,500"
  ],
  "answerIndex": 0,
  "explanation": "10,000 × 6% × 1/12 = 50 ← <b>9,950</b>.",
  "ref": {
   "url": "chapters/chapter-6-lesson.html#retire", "page": 402,
   "label": "إنهاء الكمبيالة"
  }
 },
 {
  "origin": "gen",
  "type": "fill",
  "question": "نقل ملكية ورقة القبض لشخص آخر سداداً لدين يسمى ______",
  "acceptable": [
   "التظهير",
   "تظهير",
   "التظهير الكمبيالة"
  ],
  "explanation": "<b>التظهير</b>.",
  "ref": {
   "url": "chapters/chapter-6-lesson.html#dealing", "page": 378,
   "label": "طرق التصرف بورقة القبض"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "تاجر عطى مورّدو كمبيالة عندو (مسحوبة على زبون) ليسدّ دين إلو. هالتصرف اسمو:",
  "options": [
   "التظهير",
   "الخصم",
   "التجديد",
   "التحصيل"
  ],
  "answerIndex": 0,
  "explanation": "التظهير: تحويل ملكية الورقة لدائن عندنا سداداً لدين، بالكتابة على ضهرها.",
  "ref": {
   "url": "chapters/chapter-6-lesson.html#dealing", "page": 422,
   "label": "التعامل بورقة القبض"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "بالكمبيالة المدين هو يلي بيكتبها وبيوقّعها كساحب.",
  "answer": false,
  "explanation": "بالكمبيالة الساحب هو الدائن (البائع)، والمدين هو المسحوب عليه وبيوقّع بالقبول. أما بالسند الأذني المدين هو يلي بيكتب.",
  "ref": {
   "url": "chapters/chapter-6-lesson.html#parties", "page": 379,
   "label": "أطراف الأوراق"
  }
 }
];
