/* BQM607 — بنك أسئلة الفصل 9: إدارة المخاطر في المشروع (مولّد من build.py) */
const CH9_POOL = [
 {book:1, 
  "origin": "bank",
  "type": "mcq",
  "question": "تتكون عملية إدارة المخاطر في المشروع من أربع مراحل ضمن التسلسل التالي:",
  "options": [
   "تقييم - تحديد - استجابة - مراقبة",
   "تحديد - تقييم - مراقبة - استجابة",
   "استجابة - تقييم - تحديد - مراقبة",
   "تحديد - تقييم - استجابة - مراقبة الاستجابة"
  ],
  "answerIndex": 3,
  "explanation": "تحديد ← تقييم ← استجابة ← مراقبة الاستجابة.",
  "ref": {
   "url": "chapters/chapter-9-lesson.html#process", "page": 247,
   "label": "عملية إدارة المخاطر"
  }
 },
 {book:2, 
  "origin": "bank",
  "type": "mcq",
  "question": "تحتوي مصفوفة تقييم المخاطر على ثلاث مناطق. ما المنطقة التي لا تحتويها؟",
  "options": [
   "الخضراء: المخاطر الصغيرة أسفل اليسار",
   "الزرقاء: المخاطر ما تحت المتوسطة في الربع الأول",
   "الصفراء: المخاطر المتوسطة في المنتصف",
   "الحمراء: المخاطر الكبيرة أعلى اليمين"
  ],
  "answerIndex": 1,
  "explanation": "ما في <b>منطقة زرقاء</b>.",
  "ref": {
   "url": "chapters/chapter-9-lesson.html#matrix", "page": 247,
   "label": "مصفوفة الشدة وFMEA"
  }
 },
 {book:3, 
  "origin": "bank",
  "type": "mcq",
  "question": "يمدّد نظام FMEA مصفوفة شدة المخاطر ببعد ثالث من خلال المعادلة:",
  "options": [
   "Risk Value = Impact × Probability × Detection",
   "Risk Value = Impact × Probability × Perception",
   "Risk Value = Impact × Probability × Discovery",
   "Risk Value = Impact × Probability × Exposure"
  ],
  "answerIndex": 0,
  "explanation": "البعد التالت: <b>Detection</b> (الكشف).",
  "ref": {
   "url": "chapters/chapter-9-lesson.html#matrix", "page": 247,
   "label": "مصفوفة الشدة وFMEA"
  }
 },
 {book:4, 
  "origin": "bank",
  "type": "mcq",
  "question": "ما استراتيجية الاستجابة التي تتألف من خطوات لتقليل احتمال حدوث المخاطرة أو الحد من تأثيرها؟",
  "options": [
   "التجنب",
   "النقل والتحويل",
   "التخفيف",
   "القبول"
  ],
  "answerIndex": 2,
  "explanation": "<b>التخفيف</b>.",
  "ref": {
   "url": "chapters/chapter-9-lesson.html#strategies", "page": 248,
   "label": "استراتيجيات الاستجابة"
  }
 },
 {book:5, 
  "origin": "bank",
  "type": "mcq",
  "question": "ما استراتيجية الاستجابة التي تقوم على تحويل بعض المخاطر إلى طرف آخر عن طريق دفع قسط التأمين؟",
  "options": [
   "التجنب",
   "النقل والتحويل",
   "التخفيف",
   "القبول"
  ],
  "answerIndex": 1,
  "explanation": "<b>النقل والتحويل</b>.",
  "ref": {
   "url": "chapters/chapter-9-lesson.html#strategies", "page": 248,
   "label": "استراتيجيات الاستجابة"
  }
 },
 {book:6, 
  "origin": "bank",
  "type": "mcq",
  "question": "ما استراتيجية الاستجابة التي نستخدمها عندما يكون احتمال المخاطرة ضعيفاً جداً، أو تأثيرها محدوداً جداً، أو تكلفة تخفيفها كبيرة؟",
  "options": [
   "التجنب",
   "النقل والتحويل",
   "التخفيف",
   "القبول"
  ],
  "answerIndex": 3,
  "explanation": "<b>القبول</b>.",
  "ref": {
   "url": "chapters/chapter-9-lesson.html#strategies", "page": 248,
   "label": "استراتيجيات الاستجابة"
  }
 },
 {book:7, 
  "origin": "bank",
  "type": "mcq",
  "question": "ما الخيار الذي لا يُعتبر من مخرجات خطة الاستجابة؟",
  "options": [
   "خطة إدارة المخاطر",
   "خطط طوارئ",
   "مصفوفة الاحتمالات",
   "الاحتياطيات"
  ],
  "answerIndex": 2,
  "explanation": "مصفوفة الاحتمالات أداة <b>تقييم</b>، مو مخرج من خطة الاستجابة.",
  "ref": {
   "url": "chapters/chapter-9-lesson.html#response", "page": 248,
   "label": "الاستجابة للمخاطر"
  }
 },
 {book:8, 
  "origin": "bank",
  "type": "mcq",
  "question": "ما اسم الوثيقة التي تلخّص نتائج الخطوات الثلاث الأولى من إدارة المخاطر وتتضمن تفاصيل جميع المخاطر والاستجابات والمسؤول عنها وحالتها؟",
  "options": [
   "سجل المخاطر Risk Register",
   "قاعدة المخاطر Risk Base",
   "ملف المخاطر Risk File",
   "قرص المخاطر Risk Disk"
  ],
  "answerIndex": 0,
  "explanation": "<b>سجل المخاطر</b>.",
  "ref": {
   "url": "chapters/chapter-9-lesson.html#control", "page": 244,
   "label": "مراقبة المخاطر وسجلها"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "ما نوع مصادر المخاطر التي تتعلق بعدم القدرة على توفير المواد لمكان العمل في الوقت المناسب؟",
  "options": [
   "مخاطر السوق",
   "المخاطر اللوجستية",
   "مخاطر توافر الموارد",
   "المخاطر البشرية"
  ],
  "answerIndex": 1,
  "explanation": "<b>اللوجستية</b>.",
  "ref": {
   "url": "chapters/chapter-9-lesson.html#sources", "page": 232,
   "label": "مصادر المخاطر"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "ضمن إدارة المخاطر، ما المتحولات الثلاثة التي يعتمدها نظام FMEA لتقييم المخاطرة من خلال حاصل ضربها؟",
  "options": [
   "التأثير والاحتمال والكشف",
   "التأثير والتكلفة والزمن",
   "الاحتمال والتكرار والمدة",
   "الشدة والنطاق والجودة"
  ],
  "answerIndex": 0,
  "explanation": "Impact × Probability × Detection.",
  "ref": {
   "url": "chapters/chapter-9-lesson.html#matrix", "page": 247,
   "label": "مصفوفة الشدة وFMEA"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "جميع المخاطر سلبية.",
  "answer": false,
  "explanation": "مو كلها: اللي بتساعد اسمها <b>فرصة</b>، ومنتعامل معها كمخاطرة.",
  "ref": {
   "url": "chapters/chapter-9-lesson.html#risk", "page": 226,
   "label": "شو هي المخاطرة؟"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "الغرض من إدارة المخاطر هو تعظيم النتائج للأحداث الإيجابية وتقليل النتائج للأحداث السلبية.",
  "answer": true,
  "explanation": "صح.",
  "ref": {
   "url": "chapters/chapter-9-lesson.html#risk", "page": 225,
   "label": "شو هي المخاطرة؟"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "المخاطرة يمكن أن تكون:",
  "options": ["«حدثاً مثل عاصفة ثلجية» و«أمراً مؤكد الحدوث»", "«حدثاً مثل عاصفة ثلجية» و«حالة مثل عدم توفر مادة مهمة»", "«حالة مثل عدم توفر مادة مهمة» و«أثراً سلبياً فقط ولا يمكن أن تكون فرصة»", "«أمراً مؤكد الحدوث» و«أثراً سلبياً فقط ولا يمكن أن تكون فرصة»"],
  "answerIndex": 1,
  "explanation": "المخاطرة حدث أو حالة غير مؤكدة، وأثرها ممكن يكون إيجابي (فرصة) أو سلبي.",
  "ref": {
   "url": "chapters/chapter-9-lesson.html#risk", "page": 226,
   "label": "شو هي المخاطرة؟"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "يكفي التخطيط للمخاطر مرة واحدة في بداية المشروع.",
  "answer": false,
  "explanation": "لازم نخطط من البداية <b>ونرجع نخطط على طول المشروع</b>.",
  "ref": {
   "url": "chapters/chapter-9-lesson.html#risk", "page": 226,
   "label": "شو هي المخاطرة؟"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "الوثيقة التي تخبرنا بكيفية التعامل مع المخاطر (كيف نقيّم، من المسؤول، كم مرة نخطط):",
  "options": [
   "خطة إدارة المخاطر",
   "سجل المخاطر",
   "ملف المخاطر",
   "RBS"
  ],
  "answerIndex": 0,
  "explanation": "<b>خطة إدارة المخاطر</b>.",
  "ref": {
   "url": "chapters/chapter-9-lesson.html#risk", "page": 226,
   "label": "شو هي المخاطرة؟"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "إدارة المخاطر نهج استباقي ووقائي وليس رد فعل.",
  "answer": true,
  "explanation": "صح.",
  "ref": {
   "url": "chapters/chapter-9-lesson.html#process", "page": 227,
   "label": "عملية إدارة المخاطر"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "المخاطر الخارجية مثل التضخم وأسعار الصرف واللوائح الحكومية يُشار إليها غالباً بـ:",
  "options": [
   "التهديدات",
   "الفرص",
   "الأعطال",
   "القيود"
  ],
  "answerIndex": 0,
  "explanation": "<b>تهديدات</b>، لأنها برّا منطقة مسؤولية المدير والفريق.",
  "ref": {
   "url": "chapters/chapter-9-lesson.html#process", "page": 227,
   "label": "عملية إدارة المخاطر"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "أيّ مما يلي مصدر داخلي للمخاطر؟",
  "options": [
   "غياب أحد الأعضاء المهمين في المشروع",
   "التضخم",
   "أسعار الصرف",
   "اللوائح الحكومية"
  ],
  "answerIndex": 0,
  "explanation": "الغياب داخلي، والباقي خارجي.",
  "ref": {
   "url": "chapters/chapter-9-lesson.html#process", "page": 227,
   "label": "عملية إدارة المخاطر"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "في جلسات العصف الذهني لتحديد المخاطر يتم تقييم الأفكار فوراً ورفض الضعيفة منها.",
  "answer": false,
  "explanation": "كل الأفكار <b>مرحّب فيها</b> بهالمرحلة، والتقييم <b>لاحقاً</b>.",
  "ref": {
   "url": "chapters/chapter-9-lesson.html#process", "page": 227,
   "label": "عملية إدارة المخاطر"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "أداة تنظّم المخاطر في فئات بمستويات متزايدة من التفاصيل باستخدام نفس إطار WBS:",
  "options": [
   "هيكل تقسيم المخاطر RBS",
   "ملف المخاطر",
   "سجل المخاطر",
   "FMEA"
  ],
  "answerIndex": 0,
  "explanation": "<b>RBS</b>.",
  "ref": {
   "url": "chapters/chapter-9-lesson.html#identification", "page": 229,
   "label": "تحديد المخاطر"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "من عيوب RBS أنه قد يكون مقيداً وأقل إبداعاً في تحديد المخاطر غير المعروفة.",
  "answer": true,
  "explanation": "صح.",
  "ref": {
   "url": "chapters/chapter-9-lesson.html#identification", "page": 230,
   "label": "تحديد المخاطر"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "أداة لتحديد المخاطر على شكل قائمة أسئلة تتناول المجالات التقليدية من عدم اليقين، موضوعة من مشاريع مماثلة سابقة:",
  "options": [
   "ملف المخاطر Risk Profile",
   "سجل المخاطر",
   "RBS",
   "مصفوفة الشدة"
  ],
  "answerIndex": 0,
  "explanation": "<b>ملف المخاطر</b>.",
  "ref": {
   "url": "chapters/chapter-9-lesson.html#identification", "page": 231,
   "label": "تحديد المخاطر"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "أيّ مما يلي من فئات المخاطر المحتملة حسب الكتاب؟",
  "options": [
   "المخاطر التقنية",
   "المخاطر التعاقدية",
   "المخاطر المتعلقة بالطقس",
   "جميع ما سبق"
  ],
  "answerIndex": 3,
  "explanation": "كلهن.",
  "ref": {
   "url": "chapters/chapter-9-lesson.html#identification", "page": 229,
   "label": "تحديد المخاطر"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "الأخطاء البشرية وضعف أداء العاملين والصراعات الشخصية هي مخاطر:",
  "options": [
   "بشرية",
   "إدارية",
   "لوجستية",
   "بيئية"
  ],
  "answerIndex": 0,
  "explanation": "<b>بشرية</b>.",
  "ref": {
   "url": "chapters/chapter-9-lesson.html#sources", "page": 232,
   "label": "مصادر المخاطر"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "عدم توفر المهارات المتخصصة أو المعدات والتجهيزات الحرجة هي مخاطر:",
  "options": [
   "توافر الموارد",
   "السوق",
   "مالية",
   "حكومية"
  ],
  "answerIndex": 0,
  "explanation": "<b>توافر الموارد</b>.",
  "ref": {
   "url": "chapters/chapter-9-lesson.html#sources", "page": 232,
   "label": "مصادر المخاطر"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "عدم نجاح المنتج في السوق وظهور منتجات منافسة جديدة هي مخاطر:",
  "options": [
   "السوق",
   "تقنية",
   "بيئية",
   "إدارية"
  ],
  "answerIndex": 0,
  "explanation": "<b>السوق</b>.",
  "ref": {
   "url": "chapters/chapter-9-lesson.html#sources", "page": 232,
   "label": "مصادر المخاطر"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "تخفيضات الموازنة ومشاكل التدفق النقدي هي مخاطر:",
  "options": [
   "مالية",
   "لوجستية",
   "حكومية",
   "بشرية"
  ],
  "answerIndex": 0,
  "explanation": "<b>مالية</b>.",
  "ref": {
   "url": "chapters/chapter-9-lesson.html#sources", "page": 231,
   "label": "مصادر المخاطر"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "ثقافة المؤسسة والتغيير في الإدارة أو الأولويات وتغيير السياسات هي مخاطر:",
  "options": [
   "بيئية",
   "تقنية",
   "السوق",
   "بشرية"
  ],
  "answerIndex": 0,
  "explanation": "<b>بيئية</b>.",
  "ref": {
   "url": "chapters/chapter-9-lesson.html#sources", "page": 231,
   "label": "مصادر المخاطر"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "هناك ارتباط إيجابي بين مخاطر المشروع وتعقيده.",
  "answer": true,
  "explanation": "تكنولوجيا جديدة = تعقيد أعلى ومخاطر أعلى.",
  "ref": {
   "url": "chapters/chapter-9-lesson.html#evaluation", "page": 232,
   "label": "تقييم المخاطر"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "الأسلوب الأسهل والأكثر استخداماً لتحليل المخاطر:",
  "options": [
   "تحليل السيناريو",
   "محاكاة مونت كارلو",
   "FMEA",
   "البرمجة الخطية"
  ],
  "answerIndex": 0,
  "explanation": "<b>تحليل السيناريو</b>.",
  "ref": {
   "url": "chapters/chapter-9-lesson.html#evaluation", "page": 233,
   "label": "تقييم المخاطر"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "في تحليل السيناريو يتم تقييم كل مخاطرة من حيث:",
  "options": [
   "احتمال حدوثها وأثرها في حال حدوثها",
   "تكلفتها فقط",
   "مصدرها فقط",
   "مدتها"
  ],
  "answerIndex": 0,
  "explanation": "الاحتمال والأثر.",
  "ref": {
   "url": "chapters/chapter-9-lesson.html#evaluation", "page": 233,
   "label": "تقييم المخاطر"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "في المشاريع شديدة التعقيد قد يتم تضمين خبير خارجي في عملية تقييم المخاطر.",
  "answer": true,
  "explanation": "صح.",
  "ref": {
   "url": "chapters/chapter-9-lesson.html#evaluation", "page": 238,
   "label": "تقييم المخاطر"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "من الأمثلة على النماذج الإحصائية المستخدمة في تقييم المخاطر في المشاريع المعقدة:",
  "options": [
   "محاكاة مونت كارلو",
   "مصفوفة المسؤوليات",
   "مخطط غانت",
   "WBS"
  ],
  "answerIndex": 0,
  "explanation": "<b>مونت كارلو</b>.",
  "ref": {
   "url": "chapters/chapter-9-lesson.html#evaluation", "page": 238,
   "label": "تقييم المخاطر"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "في مصفوفة تقييم المخاطر تتركز المنطقة الحمراء في الزاوية اليمنى العليا (تأثير كبير / احتمال عالي).",
  "answer": true,
  "explanation": "صح.",
  "ref": {
   "url": "chapters/chapter-9-lesson.html#matrix", "page": 247,
   "label": "مصفوفة الشدة وFMEA"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "تحظى مخاطر المنطقة الخضراء بالأولوية الأولى في المعالجة.",
  "answer": false,
  "explanation": "الأولوية للحمراء ثم الصفراء، والخضراء <b>غالباً بتنتجاهل</b>.",
  "ref": {
   "url": "chapters/chapter-9-lesson.html#matrix", "page": 237,
   "label": "مصفوفة الشدة وFMEA"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "يُعتبر احتمال حدوث المخاطرة عموماً أكثر أهمية من تأثيرها.",
  "answer": false,
  "explanation": "بالعكس: <b>التأثير أهم</b> (10% لخسارة مليون أخطر من 90% لخسارة 1000).",
  "ref": {
   "url": "chapters/chapter-9-lesson.html#matrix", "page": 236,
   "label": "مصفوفة الشدة وFMEA"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "في FMEA، ما أعلى درجة إجمالية ممكنة؟",
  "options": [
   "25",
   "50",
   "100",
   "125"
  ],
  "answerIndex": 3,
  "explanation": "5 × 5 × 5 = <b>125</b>.",
  "ref": {
   "url": "chapters/chapter-9-lesson.html#matrix", "page": 237,
   "label": "مصفوفة الشدة وFMEA"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "مخاطرة تأثيرها 4 واحتمالها 3 وكشفها 2. ما قيمتها حسب FMEA؟",
  "options": [
   "24",
   "9",
   "12",
   "14"
  ],
  "answerIndex": 0,
  "explanation": "4 × 3 × 2 = <b>24</b>.",
  "ref": {
   "url": "chapters/chapter-9-lesson.html#matrix", "page": 237,
   "label": "مصفوفة الشدة وFMEA"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "في FMEA يأخذ بعد الكشف الدرجة 5 عندما:",
  "options": [
   "لا يمكن اكتشاف المخاطرة إلا بعد فوات الأوان",
   "يتبين للجميع بسهولة أن المخاطرة ستقع",
   "تكون المخاطرة صغيرة",
   "يكون الاحتمال عالياً"
  ],
  "answerIndex": 0,
  "explanation": "5 = ما منكتشفها إلا بعد فوات الأوان، و1 = بيبيّن بسهولة.",
  "ref": {
   "url": "chapters/chapter-9-lesson.html#matrix", "page": 237,
   "label": "مصفوفة الشدة وFMEA"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "يجب تطوير خطة الاستجابة للمخاطر قبل حدوثها.",
  "answer": true,
  "explanation": "وهيك ما منضطر لقرارات سريعة غير مدروسة.",
  "ref": {
   "url": "chapters/chapter-9-lesson.html#response", "page": 239,
   "label": "الاستجابة للمخاطر"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "إضراب سائقي الشاحنات تم التخفيف منه باستخدام قطار لنقل المعدات. هذا مثال على:",
  "options": [
   "خطة طوارئ",
   "سجل مخاطر",
   "RBS",
   "تجنب"
  ],
  "answerIndex": 0,
  "explanation": "<b>خطة طوارئ</b>.",
  "ref": {
   "url": "chapters/chapter-9-lesson.html#response", "page": 243,
   "label": "الاستجابة للمخاطر"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "يقوم معظم مديري المشاريع، وخاصة في المشاريع المعقدة، بإدارة أموال الطوارئ على مستوى:",
  "options": [
   "المشروع ككل",
   "كل بند على حدة",
   "كل نشاط",
   "كل عامل"
  ],
  "answerIndex": 0,
  "explanation": "على مستوى <b>المشروع ككل</b>.",
  "ref": {
   "url": "chapters/chapter-9-lesson.html#response", "page": 243,
   "label": "الاستجابة للمخاطر"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "قد يؤدي توفر أموال الطوارئ في موازنة البند إلى زيادة استخدامها بدلاً من إيجاد حلول بديلة أقل تكلفة.",
  "answer": true,
  "explanation": "صح.",
  "ref": {
   "url": "chapters/chapter-9-lesson.html#response", "page": 243,
   "label": "الاستجابة للمخاطر"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "استخدام تقنيات مجربة وقائمة بدلاً من تبني تقنيات جديدة هو مثال على استراتيجية:",
  "options": [
   "التجنب",
   "القبول",
   "النقل",
   "المشاركة"
  ],
  "answerIndex": 0,
  "explanation": "<b>التجنب</b>.",
  "ref": {
   "url": "chapters/chapter-9-lesson.html#strategies", "page": 239,
   "label": "استراتيجيات الاستجابة"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "تطوير مشروع مشترك مع شركة تقع في البلد المعني لتقليل المخاطر السياسية والقانونية في المشاريع الدولية هو استراتيجية:",
  "options": [
   "المشاركة",
   "التجنب",
   "القبول",
   "التخفيف"
  ],
  "answerIndex": 0,
  "explanation": "<b>المشاركة</b>.",
  "ref": {
   "url": "chapters/chapter-9-lesson.html#strategies", "page": 240,
   "label": "استراتيجيات الاستجابة"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "شراء ضمان سعر العملة في المشاريع الدولية لتقليل مخاطر تقلبات الصرف هو استراتيجية:",
  "options": [
   "التخفيف",
   "القبول",
   "التجنب",
   "المشاركة"
  ],
  "answerIndex": 0,
  "explanation": "الكتاب بيذكرها تحت <b>التخفيف</b>.",
  "ref": {
   "url": "chapters/chapter-9-lesson.html#strategies", "page": 240,
   "label": "استراتيجيات الاستجابة"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "منع المديرين التنفيذيين الرئيسيين من ركوب نفس الطائرة في نفس الوقت هو استراتيجية:",
  "options": [
   "التخفيف",
   "النقل",
   "القبول",
   "المشاركة"
  ],
  "answerIndex": 0,
  "explanation": "<b>التخفيف</b> (بتقلّل الأثر).",
  "ref": {
   "url": "chapters/chapter-9-lesson.html#strategies", "page": 241,
   "label": "استراتيجيات الاستجابة"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "العقود ثابتة السعر هي مثال تقليدي على:",
  "options": [
   "نقل المخاطر من المالك إلى المقاول",
   "قبول المخاطر",
   "تجنب المخاطر",
   "مشاركة الأرباح"
  ],
  "answerIndex": 0,
  "explanation": "<b>النقل</b> من المالك للمقاول.",
  "ref": {
   "url": "chapters/chapter-9-lesson.html#strategies", "page": 241,
   "label": "استراتيجيات الاستجابة"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "استراتيجية التجنب عادة ما تكون بتكلفة أقل.",
  "answer": false,
  "explanation": "عادة <b>بكلفة أعلى</b> (استراتيجية بديلة احتمال نجاحها أكبر).",
  "ref": {
   "url": "chapters/chapter-9-lesson.html#strategies", "page": 239,
   "label": "استراتيجيات الاستجابة"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "يجب أن تكون تكاليف تخفيف المخاطرة متناسبة مع احتمال حدوثها وتأثيرها.",
  "answer": true,
  "explanation": "صح.",
  "ref": {
   "url": "chapters/chapter-9-lesson.html#strategies", "page": 240,
   "label": "استراتيجيات الاستجابة"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "عند حدوث مخاطرة غير مخطط لها:",
  "options": [
   "نستجيب لها ثم نراجع خطة إدارة المخاطر ونعدّلها إذا لزم",
   "نتجاهلها",
   "نغلق المشروع",
   "ننتظر حتى نهاية المشروع"
  ],
  "answerIndex": 0,
  "explanation": "منستجيب وبعدين منراجع الخطة.",
  "ref": {
   "url": "chapters/chapter-9-lesson.html#control", "page": 244,
   "label": "مراقبة المخاطر وسجلها"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "إذا كانت الثقافة التنظيمية تعاقب الأخطاء بشدة فقد لا يعترف البعض بالمخاطر والمشاكل الجديدة بصراحة.",
  "answer": true,
  "explanation": "صح.",
  "ref": {
   "url": "chapters/chapter-9-lesson.html#control", "page": 244,
   "label": "مراقبة المخاطر وسجلها"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "في أي مرحلة تُقارن المخاطر بالفائدة المحتملة لتقرير ما إذا كان ينبغي اختيار المشروع؟",
  "options": [
   "البدء",
   "التخطيط",
   "التنفيذ",
   "الإغلاق"
  ],
  "answerIndex": 0,
  "explanation": "<b>البدء</b>.",
  "ref": {
   "url": "chapters/chapter-9-lesson.html#phases", "page": 245,
   "label": "المخاطر حسب المراحل"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "مع تقدم المشروع في مرحلة التنفيذ ينخفض إجمالي المخاطر عادةً، وقد يُعاد جزء من أموال الطوارئ إلى المنظمة.",
  "answer": true,
  "explanation": "صح.",
  "ref": {
   "url": "chapters/chapter-9-lesson.html#phases", "page": 245,
   "label": "المخاطر حسب المراحل"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "في أي مرحلة يُجرى التقدير النهائي للخسارة الناجمة عن المخاطر؟",
  "options": [
   "الإغلاق",
   "البدء",
   "التخطيط",
   "التنفيذ"
  ],
  "answerIndex": 0,
  "explanation": "<b>الإغلاق</b>.",
  "ref": {
   "url": "chapters/chapter-9-lesson.html#phases", "page": 246,
   "label": "المخاطر حسب المراحل"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "مشروع جاب مولّدة كهربا احتياطاً لانقطاع الكهربا يوم الافتتاح. نوع الاستجابة للخطر:",
  "options": [
   "تخفيف",
   "تجنّب",
   "نقل",
   "قبول"
  ],
  "answerIndex": 0,
  "explanation": "المولّدة بتقلّل أثر الخطر إذا صار، فهي تخفيف. النقل متل التأمين، والتجنّب تغيير الخطة لنشيل الخطر كلياً.",
  "ref": {
   "url": "chapters/chapter-9-lesson.html#process", "page": 247,
   "label": "عملية إدارة المخاطر"
  }
 }
];
