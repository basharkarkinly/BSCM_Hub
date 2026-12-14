/* GBS301 — بنك أسئلة الفصل 8: نظام إدارة التعلم LMS (مولّد من build.py) */
const CH8_POOL = [
 {book:1, "origin": "bank",
  "type": "tf",
  "question": "يؤمن LMS الأدوات اللازمة لتتبع عمل المعلمين والمتعلمين وإصدار تقارير بذلك.",
  "answer": true,
  "explanation": "ميزة التتبع Tracking.",
  "ref": {
   "url": "chapters/chapter-8-lesson.html#features", "page": 156,
   "label": "ميزات نظام إدارة التعلم"
  }
 },
 {book:2, "origin": "bank",
  "type": "tf",
  "question": "يؤمن LCMS وسائل التواصل بين المعلمين والمتعلمين مثل منتديات الحوار وغرف الدردشة والبريد الإلكتروني.",
  "answer": false,
  "explanation": "هي من ميزات <b>LMS</b>.",
  "ref": {
   "url": "chapters/chapter-8-lesson.html#features", "page": 156,
   "label": "ميزات نظام إدارة التعلم"
  }
 },
 {book:3, "origin": "bank",
  "type": "tf",
  "question": "يحدد معيار SCORM أسلوباً معيارياً لبناء المحتوى التعليمي الذي تستقبله أنظمة إدارة التعلم مما يضمن توافق هذا المحتوى مع أي نظام إدارة تعلم.",
  "answer": true,
  "explanation": "صح.",
  "ref": {
   "url": "chapters/chapter-8-lesson.html#scorm", "page": 161,
   "label": "معيرة المحتوى: SCORM وxAPI"
  }
 },
 {book:4, "origin": "bank",
  "type": "tf",
  "question": "نعرف RLO بأنه كيان رقمي تم تصميمه ليحقق هدفاً تعليمياً محدداً ويمكن إعادة استخدامه لدعم عملية التعلم.",
  "answer": true,
  "explanation": "صح.",
  "ref": {
   "url": "chapters/chapter-8-lesson.html#lcms", "page": 163,
   "label": "LCMS والغرض التعليمي RLO"
  }
 },
 {book:5, "origin": "bank",
  "type": "mcq",
  "question": "أي من الميزات التالية ليست بالضرورة من ميزات نظم إدارة التعلم:",
  "options": [
   "التقارير",
   "التتبع",
   "الاختبارات",
   "تصميم المحتوى"
  ],
  "answerIndex": 3,
  "explanation": "تصميم المحتوى شغل أدوات التأليف وLCMS.",
  "ref": {
   "url": "chapters/chapter-8-lesson.html#features", "page": 155,
   "label": "ميزات نظام إدارة التعلم"
  }
 },
 {book:6, "origin": "bank",
  "type": "mcq",
  "question": "أي من العناصر التالية متضمنة في بنية RLO:",
  "options": [
   "مقدمة المادة التعليمية",
   "أغراض المعلومات القابلة لإعادة الاستخدام RIO",
   "خلاصة المادة التعليمية",
   "جميع الخيارات السابقة صحيحة"
  ],
  "answerIndex": 3,
  "explanation": "صح.",
  "ref": {
   "url": "chapters/chapter-8-lesson.html#lcms", "page": 163,
   "label": "LCMS والغرض التعليمي RLO"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "Learning Management System يطلق على:",
  "options": [
   "نظام إدارة التعلم",
   "التعلم المخصص",
   "التعلم الذاتي",
   "غير ذلك"
  ],
  "answerIndex": 0,
  "explanation": "LMS.",
  "ref": {
   "url": "chapters/chapter-8-lesson.html#definition", "page": 153,
   "label": "تعريف نظام إدارة التعلم وأهميته"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "منصة LMS عمل تسمح:",
  "options": [
   "بنشر المحتوى التعليمي وإدارته وتنظيم الوصول إليه",
   "إدارة المستخدمين وتنظيم أدوارهم",
   "إتاحة وسائل الاتصال والمراسلة بين جميع المستخدمين",
   "كل ما ذكر"
  ],
  "answerIndex": 3,
  "explanation": "صح.",
  "ref": {
   "url": "chapters/chapter-8-lesson.html#definition", "page": 153,
   "label": "تعريف نظام إدارة التعلم وأهميته"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "أهمية نظام إدارة التعلم تنعكس على أنه:",
  "options": [
   "حجر الزاوية في بيئة التعلم الافتراضي",
   "يمثل مكان حصول العملية التعليمية",
   "يستخدمه المعلمون لتوليد ونشر وعرض المواد التعليمية وللتواصل مع المتعلمين",
   "يولّد التقارير اللازمة لتتبع عمل المتعلمين",
   "كل ما ذكر"
  ],
  "answerIndex": 4,
  "explanation": "صح.",
  "ref": {
   "url": "chapters/chapter-8-lesson.html#definition", "page": 153,
   "label": "تعريف نظام إدارة التعلم وأهميته"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "من الإمكانيات الأساسية المطلوبة من نظام إدارة التعلم:",
  "options": [
   "إدارة الأدوار والمستخدمين والمحتوى التعليمي",
   "إجراء عملية مراقبة الأداء والمتابعة والتقييم",
   "إتاحة التغذية الراجعة ووسائل التواصل وتبادل المعلومات",
   "كل ما ذكر"
  ],
  "answerIndex": 3,
  "explanation": "الإمكانيات التلاتة.",
  "ref": {
   "url": "chapters/chapter-8-lesson.html#capabilities", "page": 154,
   "label": "الإمكانيات الأساسية المطلوبة"
  }
 },
 {
  "origin": "bank",
  "type": "tf",
  "question": "التقارير والبحث من ميزات نظام إدارة التعلم.",
  "answer": true,
  "explanation": "صح.",
  "ref": {
   "url": "chapters/chapter-8-lesson.html#features", "page": 155,
   "label": "ميزات نظام إدارة التعلم"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "يعرف النموذج المرجعي لغرض محتوى قابل للمشاركة SCORM على أنه:",
  "options": [
   "يحدد أسلوباً معيارياً لبناء المحتوى التعليمي الذي تستقبله أنظمة إدارة التعلم، مما يضمن توافقه مع أي نظام إدارة تعلم",
   "يتميز بالبساطة وإمكانية تشغيل دروس خارج نظام إدارة التعلم ودعم أفضل للموبايل",
   "بيئة يتواصل فيها المطورون والمبرمجون والمؤلفون والمصممون التربويون",
   "يسلّم المقررات عبر الشبكة ويدير المتعلمين ويتتبع أداءهم"
  ],
  "answerIndex": 0,
  "explanation": "التاني xAPI، والتالت LCMS، والرابع LMS.",
  "ref": {
   "url": "chapters/chapter-8-lesson.html#scorm", "page": 161,
   "label": "معيرة المحتوى: SCORM وxAPI"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "الغرض التعليمي القابل لإعادة الاستخدام هو:",
  "options": [
   "كيان رقمي تم تصميمه ليحقق هدفاً تعليمياً محدداً",
   "يمكن إعادة استخدامه لدعم عملية التعلم",
   "يساعد في تخفيض كلفة إنتاج المحتوى",
   "كل ما ذكر"
  ],
  "answerIndex": 3,
  "explanation": "صح.",
  "ref": {
   "url": "chapters/chapter-8-lesson.html#lcms", "page": 163,
   "label": "LCMS والغرض التعليمي RLO"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "نظام إدارة التعلم LMS معروف بأنه:",
  "options": [
   "يقدم بيئة تسمح بتقديم المحتوى وإدارته",
   "يختص بصناعة وتطوير المحتوى التعليمي الرقمي",
   "يقدم تقارير تحليلية وتفصيلية عن المحتوى الرقمي",
   "يخزن الأغراض التعليمية في مستودع مركزي"
  ],
  "answerIndex": 0,
  "explanation": "الباقي من صفات LCMS.",
  "ref": {
   "url": "chapters/chapter-8-lesson.html#lms-vs-lcms", "page": 166,
   "label": "الفرق بين LMS وLCMS"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "من أهم ميزات نظام مودل:",
  "options": [
   "إمكانية تتبع الأنشطة التعليمية",
   "وجود ميزة المجموعات",
   "يتضمن أدوات مختلفة للتقييم",
   "كل ما ذكر"
  ],
  "answerIndex": 3,
  "explanation": "صح.",
  "ref": {
   "url": "chapters/chapter-8-lesson.html#moodle", "page": 166,
   "label": "مودل Moodle بالجامعة الافتراضية"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "Internet of Everything – IoE هي:",
  "options": [
   "إنترنت جميع الأشياء",
   "إنترنت الأشياء",
   "الواقع الافتراضي",
   "الإنترنت العميق"
  ],
  "answerIndex": 0,
  "explanation": "بتشمل كل شي حتى الإنسان.",
  "ref": {
   "url": "chapters/chapter-8-lesson.html#future", "page": 168,
   "label": "مستقبل أنظمة إدارة التعلم"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "Internet of Things – IoT هي:",
  "options": [
   "إنترنت جميع الأشياء",
   "إنترنت الأشياء",
   "الواقع الافتراضي",
   "الإنترنت العميق"
  ],
  "answerIndex": 1,
  "explanation": "ربط أي جهاز بجهاز عبر الإنترنت.",
  "ref": {
   "url": "chapters/chapter-8-lesson.html#future", "page": 168,
   "label": "مستقبل أنظمة إدارة التعلم"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "Virtual Reality هي:",
  "options": [
   "إنترنت جميع الأشياء",
   "إنترنت الأشياء",
   "الواقع الافتراضي",
   "الواقع المعزز"
  ],
  "answerIndex": 2,
  "explanation": "صح.",
  "ref": {
   "url": "chapters/chapter-8-lesson.html#future", "page": 168,
   "label": "مستقبل أنظمة إدارة التعلم"
  }
 },
 {
  "origin": "bank",
  "type": "tf",
  "question": "يقدم LCMS تقارير تحليلية وتفصيلية عن المحتوى الرقمي واستخداماته.",
  "answer": true,
  "explanation": "متل الزمن والطرفية والصفحات الأكتر زيارة.",
  "ref": {
   "url": "chapters/chapter-8-lesson.html#lms-vs-lcms", "page": 166,
   "label": "الفرق بين LMS وLCMS"
  }
 },
 {
  "origin": "bank",
  "type": "tf",
  "question": "يجري في أنظمة LCMS تقسيم المقررات إلى وحدات مستقلة تدعى الأغراض التعليمية.",
  "answer": true,
  "explanation": "LOs.",
  "ref": {
   "url": "chapters/chapter-8-lesson.html#lcms", "page": 163,
   "label": "LCMS والغرض التعليمي RLO"
  }
 },
 {
  "origin": "bank",
  "type": "tf",
  "question": "الواجهة البرمجية SCORM تسمى أيضاً TIN CAN.",
  "answer": false,
  "explanation": "TIN CAN هو اسم <b>xAPI</b>.",
  "ref": {
   "url": "chapters/chapter-8-lesson.html#scorm", "page": 162,
   "label": "معيرة المحتوى: SCORM وxAPI"
  }
 },
 {
  "origin": "bank",
  "type": "tf",
  "question": "تم إطلاق النسخة الأولى من مودل في آب عام 2001.",
  "answer": false,
  "explanation": "بـ<b>20 آب 2002</b>.",
  "ref": {
   "url": "chapters/chapter-8-lesson.html#moodle", "page": 167,
   "label": "مودل Moodle بالجامعة الافتراضية"
  }
 },
 {
  "origin": "bank",
  "type": "tf",
  "question": "يعرف نظام إدارة التعلم LMS بأنه الأنظمة الحاسوبية التي طورت خصيصاً لإدارة المقررات الإلكترونية والمحتوى التعليمي على الإنترنت.",
  "answer": true,
  "explanation": "صح.",
  "ref": {
   "url": "chapters/chapter-8-lesson.html#definition", "page": 153,
   "label": "تعريف نظام إدارة التعلم وأهميته"
  }
 },
 {
  "origin": "bank",
  "type": "tf",
  "question": "يقدم نظام LCMS بيئة تسمح بتقديم المحتوى وإدارته وإدارة أدوار المستخدمين.",
  "answer": false,
  "explanation": "هاد مبدأ <b>LMS</b>. الـLCMS للتصنيع والتعديل والتخزين.",
  "ref": {
   "url": "chapters/chapter-8-lesson.html#lms-vs-lcms", "page": 165,
   "label": "الفرق بين LMS وLCMS"
  }
 },
 {
  "origin": "bank",
  "type": "tf",
  "question": "RLO تمثل مادة تعليمية لكنها لا تحقق هدفاً تعليمياً محدداً.",
  "answer": false,
  "explanation": "بتحقق <b>هدف تعليمي محدد</b>.",
  "ref": {
   "url": "chapters/chapter-8-lesson.html#lcms", "page": 163,
   "label": "LCMS والغرض التعليمي RLO"
  }
 },
 {
  "origin": "bank",
  "type": "tf",
  "question": "مودل يدعم معايير تصميم المحتوى الإلكتروني SCORM.",
  "answer": true,
  "explanation": "صح.",
  "ref": {
   "url": "chapters/chapter-8-lesson.html#moodle", "page": 168,
   "label": "مودل Moodle بالجامعة الافتراضية"
  }
 },
 {
  "origin": "bank",
  "type": "tf",
  "question": "من ميزات نظام مودل أنه قابل للتعديل والإعداد ليناسب أي نمط من أنماط التعلم الإلكتروني.",
  "answer": true,
  "explanation": "صح.",
  "ref": {
   "url": "chapters/chapter-8-lesson.html#moodle", "page": 167,
   "label": "مودل Moodle بالجامعة الافتراضية"
  }
 },
 {
  "origin": "bank",
  "type": "tf",
  "question": "يعتبر Moodle نظام إدارة تعلم أو بيئة تعلم افتراضي.",
  "answer": true,
  "explanation": "صح.",
  "ref": {
   "url": "chapters/chapter-8-lesson.html#moodle", "page": 166,
   "label": "مودل Moodle بالجامعة الافتراضية"
  }
 },
 {
  "origin": "bank",
  "type": "tf",
  "question": "يساعد RLO في تخفيض كلفة إنتاج المحتوى التعليمي.",
  "answer": true,
  "explanation": "لهيكلتو المعيارية وسهولة بنيتو وإعادة استخدامو.",
  "ref": {
   "url": "chapters/chapter-8-lesson.html#lcms", "page": 163,
   "label": "LCMS والغرض التعليمي RLO"
  }
 },
 {
  "origin": "bank",
  "type": "tf",
  "question": "من ميزات نظام LMS التسجيل والجدولة.",
  "answer": true,
  "explanation": "صح.",
  "ref": {
   "url": "chapters/chapter-8-lesson.html#features", "page": 155,
   "label": "ميزات نظام إدارة التعلم"
  }
 },
 {
  "origin": "bank",
  "type": "tf",
  "question": "في الصف الافتراضي لا أهمية لتوفير إمكانية توجيه دعوات عبر البريد الإلكتروني لحضور الجلسات.",
  "answer": false,
  "explanation": "هي من الأدوات الإضافية المطلوبة للصف الافتراضي.",
  "ref": {
   "url": "chapters/chapter-8-lesson.html#features", "page": 156,
   "label": "ميزات نظام إدارة التعلم"
  }
 },
 {
  "origin": "bank",
  "type": "tf",
  "question": "يجب أن تكون هناك عملية مراقبة للأداء والمتابعة والتقييم من قبل المعلمين والمتعلمين.",
  "answer": true,
  "explanation": "الإمكانية التانية.",
  "ref": {
   "url": "chapters/chapter-8-lesson.html#capabilities", "page": 154,
   "label": "الإمكانيات الأساسية المطلوبة"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "تعتبر نظم إدارة التعلم أهم مكونات التعلم الإلكتروني.",
  "answer": true,
  "explanation": "لأنها بتدير العملية التعليمية الإلكترونية.",
  "ref": {
   "url": "chapters/chapter-8-lesson.html#definition", "page": 153,
   "label": "تعريف نظام إدارة التعلم وأهميته"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "التغذية الراجعة في نظام إدارة التعلم يمكن أن تكون:",
  "options": [
   "من المعلم إلى المتعلمين",
   "من المتعلمين إلى المعلم",
   "بين المتعلمين أنفسهم",
   "كل ما ذكر"
  ],
  "answerIndex": 3,
  "explanation": "صح.",
  "ref": {
   "url": "chapters/chapter-8-lesson.html#capabilities", "page": 154,
   "label": "الإمكانيات الأساسية المطلوبة"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "ميزة في LMS تؤمن جدولة المقررات والامتحانات وتنعكس على روزنامة كل مستخدم:",
  "options": [
   "الجدولة Scheduling",
   "التتبع Tracking",
   "التسجيل Registration",
   "البحث Search"
  ],
  "answerIndex": 0,
  "explanation": "صح.",
  "ref": {
   "url": "chapters/chapter-8-lesson.html#features", "page": 156,
   "label": "ميزات نظام إدارة التعلم"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "من التقارير الإحصائية التي يولدها LMS حساب المتوسط الحسابي والانحراف المعياري لنتائج المتعلمين.",
  "answer": true,
  "explanation": "صح.",
  "ref": {
   "url": "chapters/chapter-8-lesson.html#features", "page": 156,
   "label": "ميزات نظام إدارة التعلم"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "يعتبر الجسم الرئيسي لوضع المعايير في الولايات المتحدة الأمريكية:",
  "options": [
   "IEEE",
   "ISO",
   "ADL",
   "IMS"
  ],
  "answerIndex": 0,
  "explanation": "ولجنتو ICICLE.",
  "ref": {
   "url": "chapters/chapter-8-lesson.html#standards", "page": 157,
   "label": "معيرة أنظمة إدارة التعلم"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "الجهة التي وضعت معيار SCORM:",
  "options": [
   "ADL",
   "ISO",
   "IEEE",
   "AICC"
  ],
  "answerIndex": 0,
  "explanation": "مبادرة التعلم الموزع المتقدم.",
  "ref": {
   "url": "chapters/chapter-8-lesson.html#standards", "page": 158,
   "label": "معيرة أنظمة إدارة التعلم"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "في أنظمة إدارة التعلم المفتوحة المصدر تكون الشيفرة المصدرية متاحة بالمجان.",
  "answer": true,
  "explanation": "والمستخدمين بيحسّنوها وبيضيفوا plugins.",
  "ref": {
   "url": "chapters/chapter-8-lesson.html#types", "page": 158,
   "label": "أنماط أنظمة إدارة التعلم"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "يكون المنتج التجاري عادة أكثر استقراراً وخلواً من العيوب مقارنة بالنسخ المجانية.",
  "answer": true,
  "explanation": "مع وجود استثناءات.",
  "ref": {
   "url": "chapters/chapter-8-lesson.html#types", "page": 158,
   "label": "أنماط أنظمة إدارة التعلم"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "من أنظمة إدارة التعلم التجارية المذكورة في الكتاب:",
  "options": [
   "TalentLMS",
   "Moodle",
   "ATutor",
   "Linux"
  ],
  "answerIndex": 0,
  "explanation": "صح.",
  "ref": {
   "url": "chapters/chapter-8-lesson.html#types", "page": 158,
   "label": "أنماط أنظمة إدارة التعلم"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "من أدوات تصميم وإنشاء المحتوى التعليمي:",
  "options": [
   "Articulate Storyline",
   "Composica",
   "Camtasia",
   "كل ما ذكر"
  ],
  "answerIndex": 3,
  "explanation": "صح.",
  "ref": {
   "url": "chapters/chapter-8-lesson.html#content-tools", "page": 160,
   "label": "أدوات إنشاء المحتوى"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "من أدوات إنتاج الوسائط المتعددة:",
  "options": [
   "Adobe Captivate",
   "Moodle",
   "Docebo",
   "TalentLMS"
  ],
  "answerIndex": 0,
  "explanation": "ومعها Authorware وFlash.",
  "ref": {
   "url": "chapters/chapter-8-lesson.html#content-tools", "page": 161,
   "label": "أدوات إنشاء المحتوى"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "الوثيقة التي يصف فيها SCORM عملية تحميل المحتوى على النظام:",
  "options": [
   "imsmanifest",
   "metadata",
   "xAPI",
   "AICC"
  ],
  "answerIndex": 0,
  "explanation": "بصيغة XML.",
  "ref": {
   "url": "chapters/chapter-8-lesson.html#scorm", "page": 161,
   "label": "معيرة المحتوى: SCORM وxAPI"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "من ميزات xAPI:",
  "options": [
   "البساطة",
   "إمكانية تشغيل دروس خارج نظام إدارة التعلم",
   "دعم التعلم من دون الاتصال بالإنترنت",
   "كل ما ذكر"
  ],
  "answerIndex": 3,
  "explanation": "ومعها تقارير أدق ودعم الموبايل.",
  "ref": {
   "url": "chapters/chapter-8-lesson.html#scorm", "page": 162,
   "label": "معيرة المحتوى: SCORM وxAPI"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "لا يُستخدم نظام إدارة التعلم في توليد المحتوى التعليمي للمقررات.",
  "answer": true,
  "explanation": "هاد دور LCMS.",
  "ref": {
   "url": "chapters/chapter-8-lesson.html#lcms", "page": 162,
   "label": "LCMS والغرض التعليمي RLO"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "يتراوح عدد أغراض المعلومات RIO في بنية RLO بين:",
  "options": [
   "5 و9",
   "1 و3",
   "10 و20",
   "20 و30"
  ],
  "answerIndex": 0,
  "explanation": "صح.",
  "ref": {
   "url": "chapters/chapter-8-lesson.html#lcms", "page": 163,
   "label": "LCMS والغرض التعليمي RLO"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "المعلومات عن المادة نفسها مثل العنوان والمؤلف وتاريخ النشر تسمى:",
  "options": [
   "Metadata المعطيات المترفعة",
   "Overview",
   "Summary",
   "RIO"
  ],
  "answerIndex": 0,
  "explanation": "صح.",
  "ref": {
   "url": "chapters/chapter-8-lesson.html#lcms", "page": 164,
   "label": "LCMS والغرض التعليمي RLO"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "طوّر نظام مودل:",
  "options": [
   "Martin Dougiamas",
   "Rensis Likert",
   "Ivan Sutherland",
   "Tom Caudell"
  ],
  "answerIndex": 0,
  "explanation": "لمساعدة المعلمين بإنشاء مقررات عبر الإنترنت.",
  "ref": {
   "url": "chapters/chapter-8-lesson.html#moodle", "page": 167,
   "label": "مودل Moodle بالجامعة الافتراضية"
  }
 },
 {
  "origin": "gen",
  "type": "fill",
  "question": "نظام إدارة التعلم المعتمد في الجامعة الافتراضية السورية هو ______.",
  "acceptable": [
   "مودل",
   "Moodle",
   "مودل Moodle"
  ],
  "explanation": "منصة مفتوحة المصدر.",
  "ref": {
   "url": "chapters/chapter-8-lesson.html#moodle", "page": 166,
   "label": "مودل Moodle بالجامعة الافتراضية"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "إنترنت جميع الأشياء IoE تطور لمصطلح إنترنت الأشياء ويشمل كل شيء حتى الإنسان.",
  "answer": true,
  "explanation": "صح.",
  "ref": {
   "url": "chapters/chapter-8-lesson.html#future", "page": 168,
   "label": "مستقبل أنظمة إدارة التعلم"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "درس واحد مستقل انستعمل بمقررين، ولما انعدّل مرة تحدّث بالاتنين. هالوحدة اسمها:",
  "options": [
   "غرض تعليمي RLO",
   "حزمة AICC",
   "LMS",
   "مقرر مغلق"
  ],
  "answerIndex": 0,
  "explanation": "بالـLCMS المقررات بتتقسم لوحدات مستقلة اسمها الأغراض التعليمية RLO قابلة لإعادة الاستخدام.",
  "ref": {
   "url": "chapters/chapter-8-lesson.html#lcms", "page": 163,
   "label": "LCMS وRLO"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "جامعة نزّلت نظام مجاني وعدّلت كودو وضافت إضافة. نوع النظام:",
  "options": [
   "مفتوح المصدر",
   "تجاري",
   "LCMS",
   "AMS"
  ],
  "answerIndex": 0,
  "explanation": "مفتوح المصدر: الشيفرة متاحة مجاناً والمستخدمين بيحسّنوها ويضيفوا plugins (متل Moodle).",
  "ref": {
   "url": "chapters/chapter-8-lesson.html#types", "page": 158,
   "label": "أنماط LMS"
  }
 },
 {
  "origin": "bank",
  "type": "tf",
  "question": "AICC هي لجنة التدريب المعتمد على الحاسب بصناعة الطيران، ومعاييرها بتخلّي المحتوى الإلكتروني قابل للتداول، بس المطورين بيشتكوا من صعوبتها. (نمط امتحاني متكرر)",
  "answer": true,
  "explanation": "صح، حسب الكتاب.",
  "ref": {
   "url": "chapters/chapter-8-lesson.html#content-tools",
   "page": 160,
   "label": "أدوات إنشاء المحتوى التعليمي"
  }
 },
 {
  "origin": "bank",
  "type": "tf",
  "question": "إنترنت الأشياء IoT بيشمل حتى الإنسان، وإنترنت جميع الأشياء IoE أضيق منو. (نمط امتحاني متكرر)",
  "answer": false,
  "explanation": "خطأ، بالعكس: <b>IoE</b> تطوّر لـIoT وبيشمل كل شي <b>حتى الإنسان</b>. أما IoT فهو ربط أي جهاز بجهاز تاني عبر الإنترنت.",
  "ref": {
   "url": "chapters/chapter-8-lesson.html#future",
   "page": 168,
   "label": "مستقبل أنظمة إدارة التعلم"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "ربط أي جهاز بجهاز تاني عبر الإنترنت (موبايل، مصباح، غسالة، آلة قهوة) والتحكم فيه، هو مفهوم: (نمط امتحاني متكرر)",
  "options": [
   "الواقع الافتراضي",
   "إنترنت الأشياء IoT",
   "إنترنت جميع الأشياء IoE",
   "SCORM"
  ],
  "answerIndex": 1,
  "explanation": "هاد <b>إنترنت الأشياء</b>. وIoE تطوّرو اللي بيشمل حتى الإنسان وبيخلّي الأشياء تتخاطب وتحلل البيانات فيما بينها.",
  "ref": {
   "url": "chapters/chapter-8-lesson.html#future",
   "page": 168,
   "label": "مستقبل أنظمة إدارة التعلم"
  }
 }
];
