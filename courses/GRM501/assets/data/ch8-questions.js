/* بنك أسئلة الفصل 8 — البحوث التجريبية.
   origin:"bank" = أصله من أسئلة الدورات السابقة (الإجابة محقّقة من نص المقرر)، origin:"gen" = مولّد من محتوى المقرر. */
const CH8_POOL = [
 {
  "origin": "bank",
  "type": "mcq",
  "question": "من مزايا التصميم بين الأفراد:",
  "explanation": "التصميم بين الأفراد يستقل بنتائج كل مجموعة، لكنه بالمقابل يتطلب حجم عينة كبير.",
  "options": [
   "يتأثر بترتيب المؤثرات التجريبية",
   "ضروري لاختبار المؤثرات الطبيعية المسببة، ونتائج المجموعات مستقلة عن بعضها",
   "يتطلب حجم عينة صغير جداً",
   "لا شيء مما سبق"
  ],
  "answerIndex": 1,
  "ref": {
   "url": "chapters/chapter-8-lesson.html#experimental-designs", "page": 176,
   "label": "أنواع التصاميم التجريبية"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "من مزايا التصميم داخل الأفراد:",
  "explanation": "التصميم داخل الأفراد يعرّض كل الأفراد لنفس الظروف، فيقضي على الفروقات الفردية ويقتصد بالوقت والجهد.",
  "options": [
   "لا يقلل من تباين الخطأ",
   "يتطلب حجم عينة كبير جداً",
   "القضاء على الاختلافات الفردية والاقتصاد بالوقت والجهد",
   "يخلق فروقات فردية كبيرة بين المجموعات"
  ],
  "answerIndex": 2,
  "ref": {
   "url": "chapters/chapter-8-lesson.html#experimental-designs", "page": 176,
   "label": "أنواع التصاميم التجريبية"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "أثر الاختبار التفاعلي هو:",
  "explanation": "القياس المسبق نفسه ممكن يغيّر استجابة الوحدات المختبرة، وهاد يهدد الصلاحية الخارجية.",
  "options": [
   "تكرار التجربة عدة مرات متتالية",
   "قياس مسبق يؤثر على استجابة الوحدات المختبرة نحو المتغير المتحكم به",
   "غياب أي عملية قياس بالتجربة",
   "قياس لاحق لا يؤثر بأي شيء على النتائج"
  ],
  "answerIndex": 1,
  "ref": {
   "url": "chapters/chapter-8-lesson.html#extraneous", "page": 166,
   "label": "المتغيرات الخارجية العامة"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "متغير خارجي يحصل عندما تتغير قيم الوحدات المختبرة المتطرفة (العليا أو السفلى) نحو المتوسط خلال مسار التجربة، يُسمى:",
  "explanation": "هيك بالضبط تعريف التدرج الإحصائي.",
  "options": [
   "التاريخ",
   "تحيز الاختيار",
   "النضج (التغيّر)",
   "التدرج الإحصائي"
  ],
  "answerIndex": 3,
  "ref": {
   "url": "chapters/chapter-8-lesson.html#extraneous", "page": 167,
   "label": "المتغيرات الخارجية العامة"
  }
 },
 {
  "origin": "bank",
  "type": "tf",
  "question": "من عيوب التصاميم التجريبية أنها قد تتطلب وقتاً وتكلفة مرتفعة، خصوصاً عند قياس الأثر طويل الأمد لمتغير متحكم به.",
  "explanation": "صحيح — وهاد من أهم عقبات استخدام البحوث التجريبية.",
  "answer": true,
  "ref": {
   "url": "chapters/chapter-8-lesson.html#exp-vs-nonexp", "page": 179,
   "label": "عقبات التجارب"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "من قيود تصميم المربع اللاتيني:",
  "explanation": "هيك بالضبط القيود المذكورة بالفصل الثامن.",
  "options": [
   "يتطلب عدد متساوٍ من الأعمدة والأسطر ومستويات المتغير المتحكم به، ولا يسمح بأكثر من متغيرين خارجيين",
   "لا يحتاج لأي شروط أو قيود خاصة",
   "يناسب فقط التجارب المخبرية حصراً",
   "يسمح بعدد غير محدود من المتغيرات الخارجية بنفس الوقت"
  ],
  "answerIndex": 0,
  "ref": {
   "url": "chapters/chapter-8-lesson.html#statistical-designs", "page": 173,
   "label": "التصاميم الإحصائية"
  }
 },
 {book:1, "origin": "bank",
  "type": "tf",
  "question": "تستخدم البحوث التجريبية بشكل أساسي لاكتشاف الارتباط بين المتغيرات.",
  "answer": false,
  "explanation": "خطأ: تستخدم للاستدلال على العلاقات السببية.",
  "ref": {
   "url": "chapters/chapter-8-lesson.html#causality", "page": 162,
   "label": "مفهوم السببية وشروطها"
  }
 },
 {book:2, "origin": "bank",
  "type": "tf",
  "question": "لا تختلف البحوث التجريبية عن الوصفية.",
  "answer": false,
  "explanation": "خطأ: التجريبية تضبط المتغيرات وتحقق شروط السببية.",
  "ref": {
   "url": "chapters/chapter-8-lesson.html#exp-vs-nonexp", "page": 179,
   "label": "التجريبي مقابل غير التجريبي"
  }
 },
 {book:3, "origin": "bank",
  "type": "tf",
  "question": "يقاس المتغير المسبب قياساً ولا يتحكم الباحث به.",
  "answer": false,
  "explanation": "خطأ: الباحث يتحكم بمستوياته.",
  "ref": {
   "url": "chapters/chapter-8-lesson.html#basic-concepts", "page": 164,
   "label": "التعريفات الأساسية"
  }
 },
 {book:4, "origin": "bank",
  "type": "tf",
  "question": "يمكن عزل العديد من المتغيرات الخارجية في التصميم القطاعي العشوائي.",
  "answer": false,
  "explanation": "خطأ: متغير خارجي واحد فقط.",
  "ref": {
   "url": "chapters/chapter-8-lesson.html#statistical-designs", "page": 173,
   "label": "التصاميم الإحصائية"
  }
 },
 {book:5, "origin": "bank",
  "type": "tf",
  "question": "الصلاحية الداخلية مقياس لدقة الاختبار وتحدد هل تحكم الباحث بالمتغير سبب الأثر الملحوظ.",
  "answer": true,
  "explanation": "صحيح.",
  "ref": {
   "url": "chapters/chapter-8-lesson.html#validity", "page": 164,
   "label": "صلاحية التجربة"
  }
 },
 {book:6, "origin": "bank",
  "type": "tf",
  "question": "تستخدم التجارب عادة للاستدلال على العلاقات السببية.",
  "answer": true,
  "explanation": "صحيح.",
  "ref": {
   "url": "chapters/chapter-8-lesson.html#causality", "page": 161,
   "label": "مفهوم السببية وشروطها"
  }
 },
 {book:7, "origin": "bank",
  "type": "tf",
  "question": "المتغيرات المسببة هي المتغيرات التي يتم التحكم بمستوياتها.",
  "answer": true,
  "explanation": "صحيح.",
  "ref": {
   "url": "chapters/chapter-8-lesson.html#basic-concepts", "page": 164,
   "label": "التعريفات الأساسية"
  }
 },
 {book:8, "origin": "bank",
  "type": "tf",
  "question": "من السهل إنجاز البحوث التجريبية وهي لا تتطلب وقتاً.",
  "answer": false,
  "explanation": "خطأ: مكلفة ومن الصعب تنفيذها وتتطلب وقتاً.",
  "ref": {
   "url": "chapters/chapter-8-lesson.html#exp-vs-nonexp", "page": 179,
   "label": "عقبات التجارب"
  }
 },
 {book:10, 
  "origin": "bank",
  "type": "mcq",
  "question": "أي من التالي ليس من شروط السببية؟",
  "options": [
   "إزالة المتغيرات السببية المحتملة الأخرى",
   "العينة كبيرة",
   "التغير المرافق أو الملازم",
   "الترتيب الزمني لحدوث المتغيرات"
  ],
  "answerIndex": 1,
  "explanation": "الشروط: تغير مترافق، ترتيب زمني، غياب عوامل أخرى، قابلية التكرار.",
  "ref": {
   "url": "chapters/chapter-8-lesson.html#causality", "page": 162,
   "label": "مفهوم السببية وشروطها"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "أي من التالي يمثل قيود تصميم المربع اللاتيني؟",
  "options": [
   "«يتطلب عدداً متساوياً من الصفوف والأعمدة والمستويات» و«يسيطر على متغير واحد فقط»",
   "«يتطلب عدداً متساوياً من الصفوف والأعمدة والمستويات» و«لا يدرس التفاعل بين المتغيرات الدخيلة»",
   "«يسيطر على متغير واحد فقط» و«تعدد السيناريوهات إذا زادت المستويات عن ثلاثة»",
   "«يسيطر على متغير واحد فقط» و«لا يدرس التفاعل بين المتغيرات الدخيلة»"
  ],
  "answerIndex": 1,
  "explanation": "حسب المقرر قيود المربع اللاتيني: عدد متساوٍ من الصفوف والأعمدة والمستويات، وما بيسمح بأكتر من متغيرين خارجيين، وما بيفحص التفاعل بينهن. «يسيطر على متغير واحد فقط» قيد القطاعي العشوائي (اللاتيني بيسيطر على اتنين)، وتعدد السيناريوهات عيب العاملي.",
  "ref": {
   "url": "chapters/chapter-8-lesson.html#statistical-designs", "page": 173,
   "label": "التصاميم الإحصائية"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "تقسيم العينة لمجموعات وتعريض كل منها لظرف تجريبي مستقل يسمى:",
  "options": [
   "التصميم المختلط",
   "لا شيء مما سبق",
   "التصميم داخل الأفراد",
   "التصميم بين الأفراد"
  ],
  "answerIndex": 3,
  "explanation": "غير المرتبط.",
  "ref": {
   "url": "chapters/chapter-8-lesson.html#experimental-designs", "page": 175,
   "label": "أنواع التصاميم التجريبية"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "التصميم الذي يعرّض جميع الأفراد لكل الظروف ويُعرف بالقياسات المتكررة:",
  "options": [
   "بين الأفراد",
   "المختلط",
   "القطاعي",
   "داخل الأفراد"
  ],
  "answerIndex": 3,
  "explanation": "هو المرتبط.",
  "ref": {
   "url": "chapters/chapter-8-lesson.html#experimental-designs", "page": 176,
   "label": "أنواع التصاميم التجريبية"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "التصميم الضروري لما يكون أحد المتغيرات المسببة تصنيفياً كالجنس أو العمر:",
  "options": [
   "داخل الأفراد فقط",
   "العاملي فقط",
   "المختلط",
   "القطاعي"
  ],
  "answerIndex": 2,
  "explanation": "لا يمكن تطبيق داخل الأفراد حينها.",
  "ref": {
   "url": "chapters/chapter-8-lesson.html#experimental-designs", "page": 177,
   "label": "أنواع التصاميم التجريبية"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "تشير الصلاحية الخارجية إلى:",
  "options": [
   "جودة الأداة",
   "دقة الاختبار الداخلي",
   "إمكانية تعميم علاقة السبب والنتيجة على المجتمع",
   "حجم العينة"
  ],
  "answerIndex": 2,
  "explanation": "التعميم.",
  "ref": {
   "url": "chapters/chapter-8-lesson.html#validity", "page": 165,
   "label": "صلاحية التجربة"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "التجربة بظروف اصطناعية تعزز الصلاحية الخارجية على حساب الداخلية.",
  "answer": false,
  "explanation": "خطأ: الظروف الاصطناعية تعزز الداخلية وتقلل قابلية التعميم أي الخارجية.",
  "ref": {
   "url": "chapters/chapter-8-lesson.html#validity", "page": 165,
   "label": "صلاحية التجربة"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "أثر الاختبار الرئيسي يحدث عندما:",
  "options": [
   "تتغير الأحداث الخارجية",
   "يتغير المراقب",
   "يفقد الباحث وحدات",
   "تؤثر الملاحظة المسبقة على اللاحقة"
  ],
  "answerIndex": 3,
  "explanation": "التفاعلي: قياس مسبق يؤثر على استجابة الوحدات للمتحكَّم به.",
  "ref": {
   "url": "chapters/chapter-8-lesson.html#extraneous", "page": 166,
   "label": "المتغيرات الخارجية العامة"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "«الفناء» كمتغير خارجي هو:",
  "options": [
   "توزيع غير ملائم للوحدات",
   "تغير أداة القياس",
   "فقدان وحدة الاختبار خلال التجربة",
   "أحداث خارجية"
  ],
  "answerIndex": 2,
  "explanation": "مثل رفض الوحدات الاستمرار.",
  "ref": {
   "url": "chapters/chapter-8-lesson.html#extraneous", "page": 167,
   "label": "المتغيرات الخارجية العامة"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "تحيز الاختيار ينتج عن:",
  "options": [
   "فقدان الوحدات",
   "مرور الزمن",
   "تغير المراقب",
   "التوزيع غير الملائم للوحدات المختبرة"
  ],
  "answerIndex": 3,
  "explanation": "إهمال العوامل الديموغرافية والثقافية.",
  "ref": {
   "url": "chapters/chapter-8-lesson.html#extraneous", "page": 167,
   "label": "المتغيرات الخارجية العامة"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "أحداث خارجية تحدث بنفس وقت الاختبار وتؤثر على المتغيرات التابعة:",
  "options": [
   "الفناء",
   "النضج",
   "الأدوات",
   "التاريخ"
  ],
  "answerIndex": 3,
  "explanation": "التاريخ.",
  "ref": {
   "url": "chapters/chapter-8-lesson.html#extraneous", "page": 165,
   "label": "المتغيرات الخارجية العامة"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "التبدلات التي تطرأ على الوحدات المختبرة بمرور الزمن تسمى التغير (النضج).",
  "answer": true,
  "explanation": "صحيح.",
  "ref": {
   "url": "chapters/chapter-8-lesson.html#extraneous", "page": 166,
   "label": "المتغيرات الخارجية العامة"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "أسلوب السيطرة الذي يوزع الوحدات عشوائياً على المجموعات:",
  "options": [
   "العشوائية",
   "المطابقة",
   "السيطرة الإحصائية",
   "العاملي"
  ],
  "answerIndex": 0,
  "explanation": "وهي أقل فعالية مع العينات الصغيرة.",
  "ref": {
   "url": "chapters/chapter-8-lesson.html#control-methods", "page": 168,
   "label": "أساليب السيطرة"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "المطابقة لا تغطي كل الصفات، وإذا لم ترتبط الصفات بالمتغير التابع فالجهد ضائع.",
  "answer": true,
  "explanation": "صحيح.",
  "ref": {
   "url": "chapters/chapter-8-lesson.html#control-methods", "page": 168,
   "label": "أساليب السيطرة"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "تحليل التغاير مثال على:",
  "options": [
   "التصميم المختلط",
   "المطابقة",
   "العشوائية",
   "السيطرة الإحصائية"
  ],
  "answerIndex": 3,
  "explanation": "قياس الخارجية وتعديل تأثيرها إحصائياً.",
  "ref": {
   "url": "chapters/chapter-8-lesson.html#control-methods", "page": 169,
   "label": "أساليب السيطرة"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "عيب التصميم العاملي:",
  "options": [
   "لا يقيس التفاعل",
   "تعدد السيناريوهات خصوصاً مع زيادة المستويات عن ثلاثة",
   "لا يتطلب عينة",
   "يسيطر على متغير واحد"
  ],
  "answerIndex": 1,
  "explanation": "خلية لكل سيناريو.",
  "ref": {
   "url": "chapters/chapter-8-lesson.html#statistical-designs", "page": 174,
   "label": "التصاميم الإحصائية"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "التصميم داخل الأفراد لا يناسب مقارنة الرجال بالنساء.",
  "answer": true,
  "explanation": "صحيح.",
  "ref": {
   "url": "chapters/chapter-8-lesson.html#experimental-designs", "page": 176,
   "label": "أنواع التصاميم التجريبية"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "الصلاحية الداخلية في التجارب المخبرية مرتفعة وفي الميدانية متدنية.",
  "answer": true,
  "explanation": "صحيح.",
  "ref": {
   "url": "chapters/chapter-8-lesson.html#lab-field", "page": 178,
   "label": "المخبرية والميدانية"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "التجارب الميدانية أقل تكلفة وأسهل تطبيقاً من المخبرية.",
  "answer": false,
  "explanation": "خطأ: أصعب وأغلى.",
  "ref": {
   "url": "chapters/chapter-8-lesson.html#lab-field", "page": 178,
   "label": "المخبرية والميدانية"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "الوصفية تحقق الترتيب الزمني للمتغيرات بسهولة أكثر من التجارب.",
  "answer": false,
  "explanation": "خطأ: التجارب تحققه بالتحكم بتوقيت إدخال المتغير.",
  "ref": {
   "url": "chapters/chapter-8-lesson.html#exp-vs-nonexp", "page": 179,
   "label": "التجريبي مقابل غير التجريبي"
  }
 },
 {book:9, 
  "origin": "bank",
  "type": "mcq",
  "question": "أي من العبارات التالية تمثل قيود استخدام تصميم Latin Square؟",
  "explanation": "المربع اللاتيني يضبط متغيرين خارجيين، وقيوده تساوي الصفوف والأعمدة والمعالجات وعدم دراسة التفاعلات.",
  "options": [
   "يتطلب عدداً متساوياً من الصفوف والأعمدة ومستويات المعالجة، ويستطيع الباحث السيطرة على متغير خارجي واحد فقط",
   "لا يسمح بدراسة التفاعلات بين المتغيرات الدخيلة مع بعضها أو مع المتغير المسبب، ويستطيع الباحث السيطرة على متغير خارجي واحد فقط",
   "يستطيع الباحث السيطرة على متغير خارجي واحد فقط",
   "يتطلب عدداً متساوياً من الصفوف والأعمدة ومستويات المعالجة، ولا يسمح بدراسة التفاعلات بين المتغيرات الدخيلة مع بعضها أو مع المتغير المسبب"
  ],
  "answerIndex": 3,
  "ref": {
   "url": "chapters/chapter-8-lesson.html#statistical-designs", "page": 172,
   "label": "التصاميم الإحصائية"
  }
 },
 {book:11, 
  "origin": "bank",
  "type": "mcq",
  "question": "تقسيم مفردات العينة إلى مجموعات وتعريض كل منها لظرف تجريبي مسبب على حدة يُدعى:",
  "explanation": "كل مجموعة تتعرض لظرف واحد = التصميم بين الأفراد.",
  "options": [
   "التصميم بين الأفراد",
   "التصميم داخل الأفراد",
   "التصميم المختلط",
   "ولا إجابة مما سبق"
  ],
  "answerIndex": 0,
  "ref": {
   "url": "chapters/chapter-8-lesson.html#experimental-designs", "page": 183,
   "label": "التصاميم التجريبية"
  }
 },
 {book:12, 
  "origin": "bank",
  "type": "mcq",
  "question": "من مميزاته القضاء على الاختلافات الفردية بين الظروف التجريبية والتكافؤ التام بين أفراد العينة والاقتصاد في الوقت والجهد وعدم الحاجة لعينة كبيرة، إنه:",
  "explanation": "كل الأفراد يتعرضون لكل الظروف = التصميم داخل الأفراد.",
  "options": [
   "التصميم بين الأفراد",
   "التصميم داخل الأفراد",
   "التصميم المختلط",
   "كل مما سبق"
  ],
  "answerIndex": 1,
  "ref": {
   "url": "chapters/chapter-8-lesson.html#experimental-designs", "page": 176,
   "label": "التصاميم التجريبية"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "بتجربة تخفيض سعر، صادف عيد بنفس الأسبوع فزاد الزبائن. هالمتغير الخارجي اسمو:",
  "options": [
   "التاريخ",
   "النضج",
   "الأدوات",
   "آثار الاختبار"
  ],
  "answerIndex": 0,
  "explanation": "التاريخ: أحداث خارجية بنفس وقت الاختبار بتأثر على التابع.",
  "ref": {
   "url": "chapters/chapter-8-lesson.html#extraneous", "page": 166,
   "label": "المتغيرات الخارجية"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "تجربة بتغيير المنيو فعلياً بفرعين لشهر. مقارنة بالمخبرية، صلاحيتها الخارجية:",
  "options": [
   "مرتفعة",
   "متدنية",
   "معدومة",
   "نفسها تماماً"
  ],
  "answerIndex": 0,
  "explanation": "الميدانية بيئتها واقعية فصلاحيتها الخارجية مرتفعة والداخلية متدنية.",
  "ref": {
   "url": "chapters/chapter-8-lesson.html#lab-field", "page": 178,
   "label": "التجارب المخبرية والميدانية"
  }
 }
];
