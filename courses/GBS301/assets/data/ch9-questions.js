/* GBS301 — بنك أسئلة الفصل 9: نظام إدارة الامتحانات (مولّد من build.py) */
const CH9_POOL = [
 {book:1, "origin": "bank",
  "type": "tf",
  "question": "يجري تصنيف جميع المستخدمين الذين يقومون بنفس الدور الوظيفي أو الذين يمتلكون نفس الصلاحيات ضمن فئات.",
  "answer": true,
  "explanation": "اسمها مجموعات المستخدمين.",
  "ref": {
   "url": "chapters/chapter-9-lesson.html#users-groups", "page": 177,
   "label": "المستخدمين والمجموعات والصلاحيات"
  }
 },
 {book:2, "origin": "bank",
  "type": "tf",
  "question": "المتعلمون الذين لا ينتمون إلى المؤسسة التعليمية التي تستخدم نظام الامتحانات هم المتعلمون الداخليون.",
  "answer": false,
  "explanation": "هدول <b>الخارجيين</b>.",
  "ref": {
   "url": "chapters/chapter-9-lesson.html#users-groups", "page": 177,
   "label": "المستخدمين والمجموعات والصلاحيات"
  }
 },
 {book:3, "origin": "bank",
  "type": "tf",
  "question": "التقارير التي تعطي معلومات تفصيلية عن كل جزء في النظام هي التقارير الإحصائية.",
  "answer": false,
  "explanation": "هي <b>الكلاسيكية</b>.",
  "ref": {
   "url": "chapters/chapter-9-lesson.html#schedule-reports", "page": 183,
   "label": "الجدولة والتقارير والمراقبة"
  }
 },
 {book:4, "origin": "bank",
  "type": "tf",
  "question": "التقارير التي تساعد على اتخاذ القرارات والتي تقوم بتقييم العملية التعليمية ككل هي التقارير الكلاسيكية.",
  "answer": false,
  "explanation": "هي <b>الإحصائية</b>.",
  "ref": {
   "url": "chapters/chapter-9-lesson.html#schedule-reports", "page": 183,
   "label": "الجدولة والتقارير والمراقبة"
  }
 },
 {book:5, "origin": "bank",
  "type": "tf",
  "question": "بشكل عام تكون الامتحانات الرسمية من النمط التجميعي.",
  "answer": true,
  "explanation": "صح.",
  "ref": {
   "url": "chapters/chapter-9-lesson.html#exam-types", "page": 185,
   "label": "أنواع الامتحانات"
  }
 },
 {book:6, "origin": "bank",
  "type": "mcq",
  "question": "مع ظهور التعلم الإلكتروني ودخول الحاسوب والإنترنت عالم التعلم، تطورت نظم إدارة الامتحانات وأصبحت تضم:",
  "options": [
   "توليد الامتحانات",
   "التغذية الراجعة",
   "توليد التقارير الإحصائية",
   "كل ما ذكر"
  ],
  "answerIndex": 3,
  "explanation": "صح.",
  "ref": {
   "url": "chapters/chapter-9-lesson.html#services", "page": 183,
   "label": "خدمات أنظمة إدارة الامتحانات"
  }
 },
 {book:7, "origin": "bank",
  "type": "mcq",
  "question": "واحد مما يلي يعتبر من مزايا نظام إدارة الامتحانات:",
  "options": [
   "بناء بنك أسئلة متعددة الأنماط وغنية بالوسائط المتعددة",
   "توليد تقارير تحليلية إحصائية",
   "توفير الوقت والجهد على المصححين",
   "كل ما ذكر"
  ],
  "answerIndex": 3,
  "explanation": "صح.",
  "ref": {
   "url": "chapters/chapter-9-lesson.html#services", "page": 183,
   "label": "خدمات أنظمة إدارة الامتحانات"
  }
 },
 {book:8, "origin": "bank",
  "type": "mcq",
  "question": "يعتبر نظام إدارة الصلاحيات نظاماً جزئياً من:",
  "options": [
   "نظام إدارة التعلم",
   "نظام إدارة الامتحانات",
   "نظام إدارة المحتوى",
   "نظام إدارة التقارير"
  ],
  "answerIndex": 1,
  "explanation": "صح.",
  "ref": {
   "url": "chapters/chapter-9-lesson.html#subsystems", "page": 177,
   "label": "الأنظمة الجزئية لـAMS"
  }
 },
 {book:9, "origin": "bank",
  "type": "mcq",
  "question": "واحد مما يلي يعتبر من المزايا التي يوفرها نظام إدارة بنك الأسئلة:",
  "options": [
   "إمكانية تصنيف السؤال تبعاً لعدة مستويات",
   "إمكانية وضع تقييم على مستوى كل جواب",
   "إمكانية التعامل مع الصور",
   "كل ما ذكر"
  ],
  "answerIndex": 3,
  "explanation": "صح.",
  "ref": {
   "url": "chapters/chapter-9-lesson.html#banks", "page": 166,
   "label": "بنية المناهج وبنك الأسئلة والامتحانات"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "Optical Mark Recognition (OMR) هي:",
  "options": [
   "نظام تقييم المناهج الدراسية",
   "نظام التعرف على العلامات البصرية",
   "نظام التقييم بمساعدة الكمبيوتر",
   "نظام إدارة التعلم"
  ],
  "answerIndex": 1,
  "explanation": "صح.",
  "ref": {
   "url": "chapters/chapter-9-lesson.html#development",
   "label": "تطور أنظمة إدارة الامتحانات"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "Curriculum Based Assessment (CBA) هي:",
  "options": [
   "نظام تقييم المناهج الدراسية",
   "نظام التعرف على العلامات البصرية",
   "نظام التقييم بمساعدة الكمبيوتر",
   "نظام إدارة المحتوى"
  ],
  "answerIndex": 0,
  "explanation": "صح.",
  "ref": {
   "url": "chapters/chapter-9-lesson.html#development",
   "label": "تطور أنظمة إدارة الامتحانات"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "Computer Aided Assessment (CAA) هي:",
  "options": [
   "نظام تقييم المناهج الدراسية",
   "نظام التعرف على العلامات البصرية",
   "نظام التقييم بمساعدة الكمبيوتر",
   "نظام إدارة المحتوى"
  ],
  "answerIndex": 2,
  "explanation": "مؤتمت بالكامل.",
  "ref": {
   "url": "chapters/chapter-9-lesson.html#development",
   "label": "تطور أنظمة إدارة الامتحانات"
  }
 },
 {
  "origin": "bank",
  "type": "tf",
  "question": "CBA هو نظام التقييم بمساعدة الكمبيوتر.",
  "answer": false,
  "explanation": "CBA = تقييم المناهج الدراسية. التقييم بمساعدة الكمبيوتر هو <b>CAA</b>.",
  "ref": {
   "url": "chapters/chapter-9-lesson.html#development",
   "label": "تطور أنظمة إدارة الامتحانات"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "مما يلي ليس من الأنظمة الجزئية لنظام إدارة الامتحانات:",
  "options": [
   "نظام إدارة المتعلمين",
   "نظام المراقبة",
   "نظام إدارة التقارير",
   "نظام LMS"
  ],
  "answerIndex": 3,
  "explanation": "LMS نظام مستقل.",
  "ref": {
   "url": "chapters/chapter-9-lesson.html#subsystems", "page": 168,
   "label": "الأنظمة الجزئية لـAMS"
  }
 },
 {
  "origin": "bank",
  "type": "tf",
  "question": "من الأنظمة الجزئية لنظام إدارة الامتحانات نظام إدارة الجدولة الزمنية.",
  "answer": true,
  "explanation": "صح.",
  "ref": {
   "url": "chapters/chapter-9-lesson.html#subsystems", "page": 177,
   "label": "الأنظمة الجزئية لـAMS"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "يوفر نظام إدارة المستخدم وظائف مثل:",
  "options": [
   "تسجيل مستخدم جديد",
   "تعديل المعلومات الخاصة بمستخدم معرّف سابقاً",
   "حذف مستخدم",
   "كل ما ذكر"
  ],
  "answerIndex": 3,
  "explanation": "وعرض معلوماتو.",
  "ref": {
   "url": "chapters/chapter-9-lesson.html#users-groups", "page": 177,
   "label": "المستخدمين والمجموعات والصلاحيات"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "Internal Learners تدل على:",
  "options": [
   "فئة المتعلمين الداخليين",
   "فئة المتعلمين الخارجيين",
   "فئة المتعلمين بشكل عام",
   "فئة المدرسين"
  ],
  "answerIndex": 0,
  "explanation": "بينتموا للمؤسسة.",
  "ref": {
   "url": "chapters/chapter-9-lesson.html#users-groups", "page": 177,
   "label": "المستخدمين والمجموعات والصلاحيات"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "External Learners تدل على:",
  "options": [
   "فئة المتعلمين الداخليين",
   "فئة المتعلمين الخارجيين",
   "فئة المتعلمين بشكل عام",
   "فئة المدرسين"
  ],
  "answerIndex": 1,
  "explanation": "ما بينتموا للمؤسسة.",
  "ref": {
   "url": "chapters/chapter-9-lesson.html#users-groups", "page": 177,
   "label": "المستخدمين والمجموعات والصلاحيات"
  }
 },
 {
  "origin": "bank",
  "type": "tf",
  "question": "يصنف نظام إدارة المستخدم المتعلمين إلى فئتين: داخليين وخارجيين.",
  "answer": true,
  "explanation": "صح.",
  "ref": {
   "url": "chapters/chapter-9-lesson.html#users-groups", "page": 177,
   "label": "المستخدمين والمجموعات والصلاحيات"
  }
 },
 {
  "origin": "bank",
  "type": "tf",
  "question": "يصنف نظام إدارة المجموعات المجموعات إلى فئتين: إداريين ومستخدمين.",
  "answer": false,
  "explanation": "الفئتين: <b>مجموعات متعلمين</b> و<b>مجموعات مستخدمين</b>.",
  "ref": {
   "url": "chapters/chapter-9-lesson.html#users-groups", "page": 177,
   "label": "المستخدمين والمجموعات والصلاحيات"
  }
 },
 {
  "origin": "bank",
  "type": "tf",
  "question": "يساعد نظام إدارة الصلاحيات في تنفيذ عمليات إضافة وتعديل صلاحية جديدة لمستخدم.",
  "answer": true,
  "explanation": "صح.",
  "ref": {
   "url": "chapters/chapter-9-lesson.html#users-groups", "page": 177,
   "label": "المستخدمين والمجموعات والصلاحيات"
  }
 },
 {
  "origin": "bank",
  "type": "tf",
  "question": "يساعد نظام إدارة الصلاحيات على حذف صلاحية من صلاحيات مستخدم.",
  "answer": true,
  "explanation": "صح.",
  "ref": {
   "url": "chapters/chapter-9-lesson.html#users-groups", "page": 177,
   "label": "المستخدمين والمجموعات والصلاحيات"
  }
 },
 {
  "origin": "bank",
  "type": "tf",
  "question": "تتألف البنية الشجرية الممثلة للمناهج من مجموعة من العقد التي تمثل مناهج دراسية كاملة.",
  "answer": true,
  "explanation": "بيتفرّع منها فصول ومواد.",
  "ref": {
   "url": "chapters/chapter-9-lesson.html#banks", "page": 166,
   "label": "بنية المناهج وبنك الأسئلة والامتحانات"
  }
 },
 {
  "origin": "bank",
  "type": "tf",
  "question": "يقوم نظام إدارة بنك الأسئلة بربط الأسئلة والامتحانات بمواد دراسية.",
  "answer": false,
  "explanation": "هاد نظام إدارة <b>بنية المحتوى والمناهج</b>.",
  "ref": {
   "url": "chapters/chapter-9-lesson.html#banks", "page": 168,
   "label": "بنية المناهج وبنك الأسئلة والامتحانات"
  }
 },
 {
  "origin": "bank",
  "type": "tf",
  "question": "يوفر نظام إدارة بنك الأسئلة إمكانية تصنيف السؤال تبعاً لمستوى واحد.",
  "answer": false,
  "explanation": "تبعاً <b>لعدة مستويات</b> (الصعوبة، المهارات…).",
  "ref": {
   "url": "chapters/chapter-9-lesson.html#banks", "page": 166,
   "label": "بنية المناهج وبنك الأسئلة والامتحانات"
  }
 },
 {
  "origin": "bank",
  "type": "tf",
  "question": "يوفر نظام إدارة بنك الأسئلة إمكانية إدراج عدد غير محدد من الأجوبة التابعة لكل سؤال.",
  "answer": true,
  "explanation": "صح حسب المقرر (عدد غير محدد من <b>الأجوبة</b> لكل سؤال).",
  "ref": {
   "url": "chapters/chapter-9-lesson.html#banks", "page": 168,
   "label": "بنية المناهج وبنك الأسئلة والامتحانات"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "يوجد نمطين من الامتحانات تبعاً لأسلوب اختيار أسئلة الامتحان هما:",
  "options": ["«نمط الاختيار اليدوي» و«نمط الاختيار التكيفي»", "«نمط الاختيار التكيفي» و«نمط الاختيار المتسلسل»", "«نمط الاختيار العشوائي» و«نمط الاختيار التكيفي»", "«نمط الاختيار اليدوي» و«نمط الاختيار العشوائي»"],
  "answerIndex": 3,
  "explanation": "يدوي (المعلم بيختار) وعشوائي (النظام بيختار حسب قيود المدرّس).",
  "ref": {
   "url": "chapters/chapter-9-lesson.html#banks", "page": 166,
   "label": "بنية المناهج وبنك الأسئلة والامتحانات"
  }
 },
 {
  "origin": "bank",
  "type": "tf",
  "question": "التقارير الإحصائية هي التقارير التي تعطي معلومات تفصيلية عن كل جزء في النظام.",
  "answer": false,
  "explanation": "هي الكلاسيكية.",
  "ref": {
   "url": "chapters/chapter-9-lesson.html#schedule-reports", "page": 183,
   "label": "الجدولة والتقارير والمراقبة"
  }
 },
 {
  "origin": "bank",
  "type": "tf",
  "question": "يحتوي جدول المراقبة على كافة المعلومات المتعلقة بالعمليات المنفذة ضمن النظام مثل وقت العملية وتاريخها.",
  "answer": true,
  "explanation": "صح.",
  "ref": {
   "url": "chapters/chapter-9-lesson.html#schedule-reports", "page": 177,
   "label": "الجدولة والتقارير والمراقبة"
  }
 },
 {
  "origin": "bank",
  "type": "tf",
  "question": "من خدمات أنظمة إدارة الامتحانات توليد تقارير تحليلية إحصائية توفر معلومات غنية عن أداء المتعلمين وتظهر نقاط الخلل والقوة لديهم.",
  "answer": true,
  "explanation": "صح.",
  "ref": {
   "url": "chapters/chapter-9-lesson.html#services", "page": 183,
   "label": "خدمات أنظمة إدارة الامتحانات"
  }
 },
 {
  "origin": "bank",
  "type": "tf",
  "question": "من ميزات نظام AMS مساعدة المتعلمين في تقييم أنفسهم من خلال السماح لهم بتقديم امتحانات تجريبية في أي وقت.",
  "answer": true,
  "explanation": "صح.",
  "ref": {
   "url": "chapters/chapter-9-lesson.html#services", "page": 177,
   "label": "خدمات أنظمة إدارة الامتحانات"
  }
 },
 {
  "origin": "bank",
  "type": "tf",
  "question": "في التعليم الإلكتروني نقوم بالامتحانات بالتصحيح بالطريقة التقليدية باستعمال الورق والقلم.",
  "answer": false,
  "explanation": "صارت <b>مؤتمتة</b>.",
  "ref": {
   "url": "chapters/chapter-9-lesson.html#services", "page": 183,
   "label": "خدمات أنظمة إدارة الامتحانات"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "الامتحانات التجريبية:",
  "options": [
   "يقدمها المتعلم ليعرف مستواه فقط",
   "ضمن خطة امتحانات تقوم بها الجامعة",
   "تقييم أداء المتعلم في نهاية المنهاج",
   "تبدأ سهلة وتزداد صعوبتها"
  ],
  "answerIndex": 0,
  "explanation": "صح.",
  "ref": {
   "url": "chapters/chapter-9-lesson.html#exam-types", "page": 185,
   "label": "أنواع الامتحانات"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "الامتحانات الرسمية هي التي:",
  "options": [
   "يقدمها المتعلم ليعرف مستواه فقط",
   "تندرج ضمن خطة امتحانات تقوم بها الجامعة",
   "تجري على أجزاء من المنهاج بالتزامن مع التعلم",
   "تبدأ سهلة وتزداد صعوبتها"
  ],
  "answerIndex": 1,
  "explanation": "صح.",
  "ref": {
   "url": "chapters/chapter-9-lesson.html#exam-types", "page": 185,
   "label": "أنواع الامتحانات"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "تهدف الامتحانات التجميعية إلى:",
  "options": [
   "معرفة المتعلم لمستواه فقط",
   "تنفيذ خطة امتحانات الجامعة",
   "تقييم أداء المتعلم في نهاية المنهاج وإعطائه علامات تعبر عن أدائه",
   "تزويد المتعلم بتغذية راجعة عن مستوى تقدمه"
  ],
  "answerIndex": 2,
  "explanation": "صح.",
  "ref": {
   "url": "chapters/chapter-9-lesson.html#exam-types", "page": 185,
   "label": "أنواع الامتحانات"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "تهدف الامتحانات التقويمية إلى:",
  "options": [
   "معرفة المتعلم لمستواه فقط",
   "تنفيذ خطة امتحانات الجامعة",
   "تزويد المتعلم بتغذية راجعة عن مستوى تقدمه في المنهاج",
   "تقييم الأداء في نهاية المنهاج"
  ],
  "answerIndex": 2,
  "explanation": "صح.",
  "ref": {
   "url": "chapters/chapter-9-lesson.html#exam-types", "page": 185,
   "label": "أنواع الامتحانات"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "تكون الأسئلة في البداية سهلة وتزداد درجة صعوبتها كلما أجاب المتعلم إجابات صحيحة، هي:",
  "options": [
   "امتحانات تكيفية",
   "امتحانات رسمية",
   "امتحانات تجريبية",
   "امتحانات تجميعية"
  ],
  "answerIndex": 0,
  "explanation": "صح.",
  "ref": {
   "url": "chapters/chapter-9-lesson.html#exam-types", "page": 185,
   "label": "أنواع الامتحانات"
  }
 },
 {
  "origin": "bank",
  "type": "tf",
  "question": "الامتحانات التقويمية تجري على أجزاء من المنهاج بالتزامن مع عملية التعلم.",
  "answer": true,
  "explanation": "صح.",
  "ref": {
   "url": "chapters/chapter-9-lesson.html#exam-types", "page": 185,
   "label": "أنواع الامتحانات"
  }
 },
 {
  "origin": "bank",
  "type": "tf",
  "question": "تهدف الاختبارات التكيفية إلى تزويد المتعلم بتغذية راجعة عن مستوى تقدمه في المنهاج.",
  "answer": false,
  "explanation": "هاد هدف <b>التقويمية</b>. التكيفية بتتلاءم أسئلتها مع قدرات المتعلم.",
  "ref": {
   "url": "chapters/chapter-9-lesson.html#exam-types", "page": 185,
   "label": "أنواع الامتحانات"
  }
 },
 {
  "origin": "bank",
  "type": "tf",
  "question": "بشكل عام تكون الامتحانات الرسمية من النمط التجريبي.",
  "answer": false,
  "explanation": "من النمط <b>التجميعي</b>.",
  "ref": {
   "url": "chapters/chapter-9-lesson.html#exam-types", "page": 185,
   "label": "أنواع الامتحانات"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "يوفر التوليد الأوتوماتيكي للامتحانات من بنوك الأسئلة الوقت والجهد على المعلمين.",
  "answer": true,
  "explanation": "صح.",
  "ref": {
   "url": "chapters/chapter-9-lesson.html#services", "page": 183,
   "label": "خدمات أنظمة إدارة الامتحانات"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "عانى نظام OMR من القصور في أنماط الأسئلة وطرق التصحيح.",
  "answer": true,
  "explanation": "وما بيعطي معلومات تقييمية عامة.",
  "ref": {
   "url": "chapters/chapter-9-lesson.html#development",
   "label": "تطور أنظمة إدارة الامتحانات"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "المتعلمون الخارجيون يُسمح لهم بـ:",
  "options": [
   "تقييم أنفسهم من خلال امتحانات تجريبية غير رسمية",
   "تقديم الامتحانات الرسمية",
   "تحرير بنك الأسئلة",
   "توزيع الصلاحيات"
  ],
  "answerIndex": 0,
  "explanation": "صح.",
  "ref": {
   "url": "chapters/chapter-9-lesson.html#users-groups", "page": 177,
   "label": "المستخدمين والمجموعات والصلاحيات"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "لا يمكن لمستخدمي مجموعات المتعلمين التعامل مع بنوك الأسئلة ولا إضافة امتحانات جديدة.",
  "answer": true,
  "explanation": "صلاحيتهم بس التقدّم للامتحان.",
  "ref": {
   "url": "chapters/chapter-9-lesson.html#users-groups", "page": 177,
   "label": "المستخدمين والمجموعات والصلاحيات"
  }
 },
 {
  "origin": "gen",
  "type": "fill",
  "question": "نعني بـ______ عملية يمكن للمستخدم تنفيذها في أحد الأنظمة الجزئية المؤلفة للنظام.",
  "acceptable": [
   "الصلاحية",
   "صلاحية"
  ],
  "explanation": "صح.",
  "ref": {
   "url": "chapters/chapter-9-lesson.html#users-groups", "page": 177,
   "label": "المستخدمين والمجموعات والصلاحيات"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "في البنية الشجرية للمناهج تمثل أوراق الشجرة:",
  "options": [
   "المواد الدراسية",
   "المناهج الكاملة",
   "الفصول الدراسية",
   "المستخدمين"
  ],
  "answerIndex": 0,
  "explanation": "والأسئلة والامتحانات بتنحط على مستواها.",
  "ref": {
   "url": "chapters/chapter-9-lesson.html#banks", "page": 166,
   "label": "بنية المناهج وبنك الأسئلة والامتحانات"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "يمكن في بنك الأسئلة الحفاظ على سرية السؤال بحيث لا يظهر إلا في الامتحانات الرسمية.",
  "answer": true,
  "explanation": "وما بيظهر بالتجريبية.",
  "ref": {
   "url": "chapters/chapter-9-lesson.html#banks", "page": 177,
   "label": "بنية المناهج وبنك الأسئلة والامتحانات"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "في نمط الاختيار العشوائي:",
  "options": [
   "يختار النظام الأسئلة عشوائياً وفق القيود التي وضعها المدرس",
   "يختار المعلم كل سؤال بنفسه",
   "يختار الطالب الأسئلة",
   "لا توجد قيود"
  ],
  "answerIndex": 0,
  "explanation": "متل الصعوبة والزمن والعلامة العظمى.",
  "ref": {
   "url": "chapters/chapter-9-lesson.html#banks", "page": 166,
   "label": "بنية المناهج وبنك الأسئلة والامتحانات"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "النظام الذي يفتح واجهات الامتحان أمام متعلمين محددين في الوقت المحدد ويقفلها أمام غيرهم:",
  "options": [
   "نظام إدارة الجدولة الزمنية",
   "نظام المراقبة",
   "نظام إدارة التقارير",
   "نظام إدارة المجموعات"
  ],
  "answerIndex": 0,
  "explanation": "صح.",
  "ref": {
   "url": "chapters/chapter-9-lesson.html#schedule-reports", "page": 183,
   "label": "الجدولة والتقارير والمراقبة"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "التقارير التشخيصية التي تحدد ميول المتعلمين من التقارير:",
  "options": [
   "الإحصائية",
   "الكلاسيكية",
   "الإدارية",
   "التجريبية"
  ],
  "answerIndex": 0,
  "explanation": "صح.",
  "ref": {
   "url": "chapters/chapter-9-lesson.html#schedule-reports", "page": 183,
   "label": "الجدولة والتقارير والمراقبة"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "يساعد نظام المراقبة في حماية النظام ضد عمليات القرصنة.",
  "answer": true,
  "explanation": "عبر جداول المراقبة.",
  "ref": {
   "url": "chapters/chapter-9-lesson.html#schedule-reports", "page": 177,
   "label": "الجدولة والتقارير والمراقبة"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "تهدف الامتحانات ____ إلى اكتشاف معارف المتعلم ومقدراته ونقاط ضعفه وقوته:",
  "options": [
   "التشخيصية",
   "التجميعية",
   "الرسمية",
   "التجريبية"
  ],
  "answerIndex": 0,
  "explanation": "صح.",
  "ref": {
   "url": "chapters/chapter-9-lesson.html#exam-types", "page": 185,
   "label": "أنواع الامتحانات"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "اختبار تحديد مستوى الإنكليزي أول الفصل ليكتشف نقاط قوة وضعف الطالب نوعو:",
  "options": [
   "تشخيصي",
   "تجميعي",
   "تقويمي",
   "تكيّفي"
  ],
  "answerIndex": 0,
  "explanation": "التشخيصي هدفو اكتشاف معارف المتعلم ونقاط ضعفو وقوتو.",
  "ref": {
   "url": "chapters/chapter-9-lesson.html#exam-types", "page": 185,
   "label": "أنواع الامتحانات"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "طالب بكالوريا مو من الجامعة دخل عالمنصة يجرب امتحان تجريبي. هو:",
  "options": [
   "متعلم خارجي",
   "متعلم داخلي",
   "مدرّس",
   "مدير نظام"
  ],
  "answerIndex": 0,
  "explanation": "الخارجي ما بينتمي للمؤسسة بس مسموحلو يقيّم حالو بامتحانات تجريبية.",
  "ref": {
   "url": "chapters/chapter-9-lesson.html#users-groups", "page": 177,
   "label": "المستخدمين والمجموعات"
  }
 }
];
