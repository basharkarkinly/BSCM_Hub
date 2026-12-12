/* BQM607 — بنك أسئلة الفصل 4: تعريف المشروع: النطاق وهيكل تقسيم العمل (مولّد من build.py) */
const CH4_POOL = [
 {book:1, 
  "origin": "bank",
  "type": "mcq",
  "question": "ما هي الوثيقة التي تنتج عن تعريف نطاق المشروع؟",
  "options": [
   "Project Scope Document",
   "Project Scope Statement",
   "Project Scope Method",
   "Project Scope Engagement"
  ],
  "answerIndex": 1,
  "explanation": "<b>بيان نطاق المشروع</b> Project Scope Statement.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#scope", "page": 87,
   "label": "نطاق المشروع"
  }
 },
 {book:2, 
  "origin": "bank",
  "type": "mcq",
  "question": "WBS هو اختصار لـ:",
  "options": [
   "Windows Based System",
   "Waterfall Business Set",
   "Word Ban Synchronized",
   "Work Breakdown Structure"
  ],
  "answerIndex": 3,
  "explanation": "<b>Work Breakdown Structure</b>: هيكل تقسيم العمل.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#wbs", "page": 112,
   "label": "هيكل تقسيم العمل WBS"
  }
 },
 {book:3, 
  "origin": "bank",
  "type": "mcq",
  "question": "ماذا يُسمّى أصغر عنصر في هيكل تقسيم العمل؟",
  "options": [
   "حزمة العمل Work Package",
   "وحدة العمل Work Unit",
   "مجموعة العمل Work Set",
   "جميع الإجابات"
  ],
  "answerIndex": 0,
  "explanation": "<b>حزمة العمل</b>.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#work-package", "page": 112,
   "label": "حزمة العمل"
  }
 },
 {book:4, 
  "origin": "bank",
  "type": "mcq",
  "question": "لماذا يُستخدم هيكل تقسيم المنظمة OBS؟",
  "options": [
   "لتحديد الآليات المناسبة لعملية المشتريات",
   "لتعيين الوحدات التنظيمية والأفراد المسؤولة عن تنفيذ حزم العمل",
   "للمساعدة في عملية اتخاذ القرارات",
   "جميع الإجابات"
  ],
  "answerIndex": 1,
  "explanation": "OBS بيعيّن <b>الوحدات التنظيمية والأفراد المسؤولين</b> عن حزم العمل.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#obs", "page": 112,
   "label": "هيكل تقسيم المنظمة OBS"
  }
 },
 {book:5, 
  "origin": "bank",
  "type": "mcq",
  "question": "ما هي وظيفة مصفوفة المسؤوليات؟",
  "options": [
   "تلخص المهام التي يتعين إنجازها ومن هو المسؤول عن كل منها في المشروع",
   "تساعد في تقسيم ناتج المشروع إلى نواتج جزئية",
   "تحدد قنوات التواصل في المنظمة",
   "جميع الخيارات"
  ],
  "answerIndex": 0,
  "explanation": "بتلخّص المهام ومين المسؤول عن كل وحدة.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#responsibility", "page": 109,
   "label": "مصفوفة المسؤوليات"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "______ تصف خصائص الناتج النهائي للمشروع بلغة عادية غير تقنية، ويجب أن تكون مفهومة للعملاء ويجب أن يلعب العملاء دوراً مباشراً في تحديدها، وتتعلق بالوظائف التي يجب أن يؤديها منتج المشروع.",
  "options": [
   "المتطلبات الوظيفية",
   "المتطلبات غير الوظيفية",
   "متطلبات العمل",
   "المتطلبات الفنية"
  ],
  "answerIndex": 0,
  "explanation": "<b>المتطلبات الوظيفية</b>.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#req-types", "page": 89,
   "label": "أنواع المتطلبات الستة"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "______ هي احتياجات المنظمة الراعية، وتكون دائماً من منظور إدارة المنظمة وتمثل المبرر لطرح المشروع، ويُعبّر عنها بنتائج عمومية بدلاً من الوظائف المحددة.",
  "options": [
   "متطلبات العمل",
   "متطلبات المستخدم",
   "المتطلبات التنظيمية",
   "المتطلبات الفنية"
  ],
  "answerIndex": 0,
  "explanation": "<b>متطلبات العمل</b>.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#req-types", "page": 91,
   "label": "أنواع المتطلبات الستة"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "يتم وضع نطاق المشروع من قبل مدير المشروع بالتعاون مع الزبون.",
  "answer": true,
  "explanation": "صح.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#scope", "page": 87,
   "label": "نطاق المشروع"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "تعريف نطاق المشروع أمر أساسي لا يتجاهله قادة المشاريع أبداً.",
  "answer": false,
  "explanation": "الكتاب بيقول: رغم إنو أساسي، <b>كتير ما بيتم تجاهلو</b> بشركات كبيرة.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#scope", "page": 87,
   "label": "نطاق المشروع"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "يجب أن يعرّف النطاق النتائج المراد تحقيقها بشكل محدد وملموس وقابل للقياس.",
  "answer": true,
  "explanation": "صح.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#scope", "page": 87,
   "label": "نطاق المشروع"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "تخطيط النطاق هو أول شيء نقوم به لإدارة نطاق المشروع.",
  "answer": true,
  "explanation": "صح، وبيتضمن تعريف كل الأعمال اللازمة.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#scope-planning", "page": 87,
   "label": "تخطيط النطاق والنواتج"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "لا تشمل نواتج المشروع الوثائق الناجمة عن إدارة المشروع كالخطط والموازنة.",
  "answer": false,
  "explanation": "النواتج بتشمل <b>كمان</b> وثائق إدارة المشروع (خطط فنية وزمنية وموازنة).",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#scope-planning", "page": 88,
   "label": "تخطيط النطاق والنواتج"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "تجيب متطلبات المشروع على التساؤلات:",
  "options": [
   "من وماذا وأين ومتى وكم وكيف",
   "لماذا فقط",
   "كم يكلف فقط",
   "متى ينتهي فقط"
  ],
  "answerIndex": 0,
  "explanation": "من وماذا وأين ومتى وكم وكيف.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#requirements", "page": 88,
   "label": "متطلبات المشروع"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "يجب أن تكون المتطلبات:",
  "options": [
   "قابلة للقياس",
   "قابلة للاختبار",
   "مفصّلة بما يكفي لتصميم النظام",
   "جميع ما سبق"
  ],
  "answerIndex": 3,
  "explanation": "كلهن.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#requirements", "page": 88,
   "label": "متطلبات المشروع"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "كم فئة أساسية للمتطلبات حسب الكتاب؟",
  "options": [
   "3",
   "4",
   "6",
   "10"
  ],
  "answerIndex": 2,
  "explanation": "ست فئات: وظيفية، غير وظيفية، فنية، عمل، مستخدم، تنظيمية.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#req-types", "page": 89,
   "label": "أنواع المتطلبات الستة"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "في المتطلبات الوظيفية يجب تحديد ما هو مطلوب وليس كيف سيتم تسليمه.",
  "answer": true,
  "explanation": "صح.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#req-types", "page": 89,
   "label": "أنواع المتطلبات الستة"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "«يجب أن تكون الشاحنات قادرة على نقل حمولة تصل إلى طن واحد من المستودع إلى المتجر» مثال على:",
  "options": [
   "متطلب وظيفي",
   "متطلب غير وظيفي",
   "متطلب فني",
   "متطلب تنظيمي"
  ],
  "answerIndex": 0,
  "explanation": "مثال الكتاب للمتطلب <b>الوظيفي</b>.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#req-types", "page": 89,
   "label": "أنواع المتطلبات الستة"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "«يجب أن تكون الشاحنات المشتراة كورية المنشأ» مثال على:",
  "options": [
   "متطلب وظيفي",
   "متطلب غير وظيفي (قيد أداء)",
   "متطلب عمل",
   "متطلب مستخدم"
  ],
  "answerIndex": 1,
  "explanation": "قيد أداء بيحدّ من الحلول ← <b>غير وظيفي</b>.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#req-types", "page": 90,
   "label": "أنواع المتطلبات الستة"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "الغرض من المتطلبات غير الوظيفية هو:",
  "options": [
   "الحد من عدد الحلول التي تلبي مجموعة من المتطلبات",
   "وصف تجربة المستخدم",
   "تبرير المشروع",
   "تحديد الميزانية"
  ],
  "answerIndex": 0,
  "explanation": "بتحدّ من عدد الحلول.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#req-types", "page": 89,
   "label": "أنواع المتطلبات الستة"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "تنقسم المتطلبات غير الوظيفية إلى نوعين:",
  "options": [
   "الأداء والتطوير",
   "الوظيفي والفني",
   "العمل والمستخدم",
   "الداخلي والخارجي"
  ],
  "answerIndex": 0,
  "explanation": "أداء وتطوير.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#req-types", "page": 90,
   "label": "أنواع المتطلبات الستة"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "قيود التطوير غير الوظيفية العامة الثلاثة هي:",
  "options": [
   "الوقت والمورد والجودة",
   "النطاق والمخاطر والزبون",
   "الأداء والسعر واللون",
   "الترخيص والقانون والضريبة"
  ],
  "answerIndex": 0,
  "explanation": "الوقت (متى التسليم)، المورد (المصاري المتاحة)، الجودة (المعايير وطرق التطوير).",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#req-types", "page": 91,
   "label": "أنواع المتطلبات الستة"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "المتطلبات التي تنبثق من المتطلبات الوظيفية لتجيب: كيف سيتم حل المشكلة تقنياً و/أو إجرائياً؟",
  "options": [
   "المتطلبات الفنية",
   "متطلبات العمل",
   "المتطلبات التنظيمية",
   "متطلبات المستخدم"
  ],
  "answerIndex": 0,
  "explanation": "<b>الفنية</b>.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#req-types", "page": 91,
   "label": "أنواع المتطلبات الستة"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "المتطلبات التي تصف ما يحتاج المستخدمون إلى القيام به من خلال النظام، مع التركيز على تجربة المستخدم:",
  "options": [
   "متطلبات المستخدم",
   "المتطلبات الوظيفية",
   "متطلبات العمل",
   "المتطلبات الفنية"
  ],
  "answerIndex": 0,
  "explanation": "<b>متطلبات المستخدم</b>، وهي مدخلات لتصميم الواجهة وحالات الاختبار.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#req-types", "page": 92,
   "label": "أنواع المتطلبات الستة"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "القيود والتراخيص والقوانين التي تفرضها الحكومة وعادة غير قابلة للتفاوض هي:",
  "options": [
   "المتطلبات التنظيمية",
   "المتطلبات الفنية",
   "متطلبات العمل",
   "المتطلبات غير الوظيفية"
  ],
  "answerIndex": 0,
  "explanation": "<b>التنظيمية</b>.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#req-types", "page": 92,
   "label": "أنواع المتطلبات الستة"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "في مثال الصراف الآلي: «ستكون جميع شاشات العرض باللون الأبيض والنصوص بحجم 14 نقطة وبخط Arial» هو متطلب:",
  "options": [
   "غير وظيفي",
   "وظيفي",
   "فني",
   "عمل"
  ],
  "answerIndex": 0,
  "explanation": "قيد على الناتج ← <b>غير وظيفي</b>.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#req-types", "page": 92,
   "label": "أنواع المتطلبات الستة"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "في مثال الصراف الآلي: «ستسمح شبكة الأجهزة للبنك بزيادة إيرادات رسوم الخدمة بنسبة 10% سنوياً» هو متطلب:",
  "options": [
   "عمل",
   "مستخدم",
   "تنظيمي",
   "فني"
  ],
  "answerIndex": 0,
  "explanation": "نتيجة عمومية للمنظمة ← <b>متطلب عمل</b>.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#req-types", "page": 93,
   "label": "أنواع المتطلبات الستة"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "في مثال الصراف الآلي: «سيكمل النظام السحب القياسي في أقل من دقيقتين» هو متطلب:",
  "options": [
   "مستخدم",
   "عمل",
   "تنظيمي",
   "غير وظيفي"
  ],
  "answerIndex": 0,
  "explanation": "تجربة المستخدم ← <b>متطلب مستخدم</b>.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#req-types", "page": 92,
   "label": "أنواع المتطلبات الستة"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "توثيق المتطلبات يقتصر على تدوين القرارات المتخذة دون أسبابها.",
  "answer": false,
  "explanation": "لازم نوثّق <b>الأسباب</b> كمان لنتجنب التكرار والعمل الضائع.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#req-docs", "page": 93,
   "label": "توثيق المتطلبات وتجميعها"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "إذا رأى مدير المشروع أن جودة وثيقة المتطلبات مشكوك فيها، فإن واجبه هو إيقاف عملية التطوير.",
  "answer": true,
  "explanation": "صح.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#req-docs", "page": 93,
   "label": "توثيق المتطلبات وتجميعها"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "مدير المشروع يقوم وحده بتوثيق المتطلبات دون مساعدة أحد.",
  "answer": false,
  "explanation": "بيستعين بكل أصحاب المصلحة، ودورو <b>تمكين العملية وتسهيلها</b>.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#req-docs", "page": 93,
   "label": "توثيق المتطلبات وتجميعها"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "يجمع مدير المشروع حقائق المشروع الأولية (مدخلات النطاق) من:",
  "options": [
   "ميثاق المشروع",
   "بيان العمل",
   "مصفوفة المسؤوليات",
   "الجدول الزمني"
  ],
  "answerIndex": 0,
  "explanation": "من <b>ميثاق المشروع</b>.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#req-docs", "page": 94,
   "label": "توثيق المتطلبات وتجميعها"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "أيّ مما يلي من تقنيات الإبداع الجماعي لتجميع المتطلبات؟",
  "options": [
   "العصف الذهني",
   "دلفي",
   "الخريطة الذهنية",
   "جميع ما سبق"
  ],
  "answerIndex": 3,
  "explanation": "كلهن من تقنيات الإبداع الجماعي.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#req-docs", "page": 94,
   "label": "توثيق المتطلبات وتجميعها"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "أيّ مما يلي من تقنيات اتخاذ القرار الجماعي؟",
  "options": [
   "الإجماع والأغلبية والتعددية والديكتاتورية",
   "المقابلات والملاحظة",
   "النماذج الأولية",
   "الاستطلاعات"
  ],
  "answerIndex": 0,
  "explanation": "تقنيات القرار الجماعي.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#req-docs", "page": 95,
   "label": "توثيق المتطلبات وتجميعها"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "الجدول الذي يربط المتطلبات بأصلها ومصدرها ويتتبعها طوال دورة حياة المشروع هو:",
  "options": [
   "مصفوفة تتبع المتطلبات",
   "مصفوفة المسؤوليات",
   "مصفوفة القرار المرجح",
   "بيان العمل"
  ],
  "answerIndex": 0,
  "explanation": "<b>مصفوفة تتبع المتطلبات</b>.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#rtm", "page": 95,
   "label": "مصفوفة تتبع المتطلبات"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "توفر مصفوفة تتبع المتطلبات هيكلاً لإدارة التغييرات في نطاق المنتج.",
  "answer": true,
  "explanation": "صح.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#rtm", "page": 95,
   "label": "مصفوفة تتبع المتطلبات"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "أيّ مما يلي يُعتبر من الحالات الممكنة للمتطلب في مصفوفة التتبع؟",
  "options": [
   "نشط",
   "ملغى",
   "مؤجل",
   "جميع ما سبق"
  ],
  "answerIndex": 3,
  "explanation": "نشط، ملغى، مؤجل، مضاف، معتمد.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#rtm", "page": 96,
   "label": "مصفوفة تتبع المتطلبات"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "أيّ مما يلي يحتويه بيان نطاق المشروع؟",
  "options": [
   "حدود المشروع (ما هو خارج النطاق)",
   "نقاط العلّام",
   "تقديرات التكلفة",
   "جميع ما سبق"
  ],
  "answerIndex": 3,
  "explanation": "كلهن.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#scope-statement", "page": 83,
   "label": "بيان النطاق وبيان العمل"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "الوثيقة الوصفية التي تحدد المحتوى الكلي وحدود المشروع وتحتوي على جميع المعلومات المطلوبة من قبل المقاول:",
  "options": [
   "بيان العمل SOW",
   "ميثاق المشروع",
   "مصفوفة المسؤوليات",
   "هيكل تقسيم المنظمة"
  ],
  "answerIndex": 0,
  "explanation": "<b>بيان العمل</b>.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#scope-statement", "page": 97,
   "label": "بيان النطاق وبيان العمل"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "يمكن تخطيط المشروع ومراقبته على مستوى بيان العمل العمومي دون حاجة للتجزئة.",
  "answer": false,
  "explanation": "ما منقدر، فلازم <b>نجزّئ</b> المشروع لمكونات بنقدر نقيّمها وندير كل وحدة.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#scope-statement", "page": 97,
   "label": "بيان النطاق وبيان العمل"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "من أسباب تجزيء نواتج المشروع إلى مكونات أصغر:",
  "options": [
   "تحسين دقة تقديرات الزمن والتكلفة والموارد",
   "تعريف الخطة الأساسية لقياس الأداء والتحكم",
   "تحديد مهام ومسؤوليات واضحة",
   "جميع ما سبق"
  ],
  "answerIndex": 3,
  "explanation": "التلاتة.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#qn-4-39", "page": 99,
   "label": "هيكل تقسيم العمل WBS"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "عند إنشاء WBS يجب الاهتمام بتسلسل تنفيذ المهام والتبعيات بينها.",
  "answer": false,
  "explanation": "<b>لا</b>: التسلسل والتبعيات بيجوا بالجدول الزمني. بالـ WBS منلقط كل المهام بغض النظر عن الترتيب.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#wbs", "page": 101,
   "label": "هيكل تقسيم العمل WBS"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "WBS هو تحليل موجّه بالنواتج.",
  "answer": true,
  "explanation": "صح.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#wbs", "page": 100,
   "label": "هيكل تقسيم العمل WBS"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "يمكن تنظيم WBS:",
  "options": ["«حسب النواتج» أو «حسب الأشخاص فقط»", "«حسب الأشخاص فقط» أو «حسب الموازنة فقط»", "«حسب المراحل» أو «حسب الأشخاص فقط»", "«حسب النواتج» أو «حسب المراحل»"],
  "answerIndex": 3,
  "explanation": "يا حسب النواتج يا حسب المراحل.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#wbs", "page": 104,
   "label": "هيكل تقسيم العمل WBS"
  }
 },
 {
  "origin": "gen",
  "type": "fill",
  "question": "المعرفات الرقمية الفريدة لعناصر WBS مجتمعة تُعرف برمز ______.",
  "acceptable": [
   "الحسابات",
   "حسابات"
  ],
  "explanation": "رمز الحسابات، مرتبط بمخطط حسابات الشركة.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#wbs", "page": 102,
   "label": "هيكل تقسيم العمل WBS"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "أهم معيار في تطوير وتقييم هيكل تقسيم العمل هو:",
  "options": [
   "قاعدة 100%",
   "قاعدة 80/20",
   "قاعدة 10 أيام",
   "قاعدة التناظر"
  ],
  "answerIndex": 0,
  "explanation": "<b>قاعدة 100%</b>.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#rule-100", "page": 105,
   "label": "قاعدة 100% وقواعد بناء WBS"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "تنص قاعدة 100% على أن كل مستوى فرعي يجب أن يمثل 100% من العمل المطبق على العنصر الأعلى (الأصل).",
  "answer": true,
  "explanation": "صح.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#rule-100", "page": 105,
   "label": "قاعدة 100% وقواعد بناء WBS"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "يجب أن يكون رسم WBS متناظراً.",
  "answer": false,
  "explanation": "<b>مو بالضرورة</b> متناظر.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#rule-100", "page": 105,
   "label": "قاعدة 100% وقواعد بناء WBS"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "ينبغي أن يشارك كامل فريق المشروع في تطوير WBS، ويجب مراجعته مع الزبائن بعد الانتهاء منه.",
  "answer": true,
  "explanation": "صح.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#rule-100", "page": 106,
   "label": "قاعدة 100% وقواعد بناء WBS"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "العناصر الموجودة في نفس المستوى من WBS متداخلة مع بعضها.",
  "answer": false,
  "explanation": "بتكون <b>منفصلة</b>.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#qn-4-48", "page": 106,
   "label": "قاعدة 100% وقواعد بناء WBS"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "تهتم الإدارة العليا في المقام الأول بـ:",
  "options": [
   "النواتج الرئيسية للمشروع",
   "حزم العمل الصغيرة",
   "تفاصيل المهام اليومية",
   "رمز الحسابات"
  ],
  "answerIndex": 0,
  "explanation": "والمشرفين بيتعاملوا مع النواتج الأصغر وحزم العمل.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#rule-100", "page": 106,
   "label": "قاعدة 100% وقواعد بناء WBS"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "تشير الممارسة العملية إلى أن المدة اللازمة لإنجاز حزمة عمل يجب ألا تتجاوز:",
  "options": [
   "5 أيام عمل",
   "10 أيام عمل",
   "شهراً",
   "3 أشهر"
  ],
  "answerIndex": 1,
  "explanation": "<b>10 أيام عمل</b>، وإذا أطول منحط نقاط مراقبة كل 3 أو 5 أيام.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#work-package", "page": 107,
   "label": "حزمة العمل"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "يمكن أن تكون حزمة العمل تابعة لأكثر من ناتج جزئي.",
  "answer": false,
  "explanation": "الحزمة <b>ما بتتبع لأكتر من ناتج جزئي</b>، والحزم مستقلة عن بعض.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#work-package", "page": 107,
   "label": "حزمة العمل"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "آخر ناتج جزئي في WBS لا يملك مدة زمنية خاصة به ولا يستهلك موارد مباشرة.",
  "answer": true,
  "explanation": "مدتو = من بداية أول حزمة تحتو لنهاية آخر حزمة.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#work-package", "page": 107,
   "label": "حزمة العمل"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "من وظائف حزمة العمل «تحديد الشخص الواحد المسؤول عنها»، ويجيب عن السؤال:",
  "options": [
   "من؟",
   "متى؟",
   "كم؟",
   "كيف؟"
  ],
  "answerIndex": 0,
  "explanation": "من؟",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#work-package", "page": 108,
   "label": "حزمة العمل"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "وظيفة حزمة العمل «تحديد نقاط مراقبة لقياس التقدم المحرز» تجيب عن السؤال:",
  "options": [
   "كيف؟",
   "ماذا؟",
   "متى؟",
   "من؟"
  ],
  "answerIndex": 0,
  "explanation": "كيف؟",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#work-package", "page": 108,
   "label": "حزمة العمل"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "كل حزمة عمل مسؤول عنها شخص واحد فقط، ويمكن للشخص الواحد أن يكون مسؤولاً عن أكثر من حزمة.",
  "answer": true,
  "explanation": "هيك بيوضّح ملف العملي.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#work-package", "page": 108,
   "label": "حزمة العمل"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "حزمة العمل هي الوحدة الأساسية المستخدمة في التخطيط والجدولة الزمنية والمراقبة والتحكم في المشروع.",
  "answer": true,
  "explanation": "صح.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#work-package", "page": 108,
   "label": "حزمة العمل"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "تقاطع حزم العمل مع وحدة تنظيمية ينشئ نقطة مراقبة تُسمّى:",
  "options": [
   "حساب الكلفة",
   "نقطة العلّام",
   "حزمة العمل",
   "رمز الحسابات"
  ],
  "answerIndex": 0,
  "explanation": "<b>حساب الكلفة</b> (Cost Account).",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#obs", "page": 109,
   "label": "هيكل تقسيم المنظمة OBS"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "في دمج WBS مع OBS، يتم تتبع تقدم العمل عمودياً من خلال النواتج الجزئية، وهذا يمثل:",
  "options": [
   "مصلحة الزبون",
   "مصلحة الإدارة",
   "مصلحة المورد",
   "مصلحة الفريق"
  ],
  "answerIndex": 0,
  "explanation": "عمودياً = <b>مصلحة الزبون</b>، وأفقياً (مسؤولية المنظمة) = مصلحة الإدارة.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#obs", "page": 109,
   "label": "هيكل تقسيم المنظمة OBS"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "في مصفوفة المسؤوليات يُستخدم الحرف R لتحديد العضو المسؤول عن تنسيق جهود الآخرين والتأكد من إنجاز المهمة.",
  "answer": true,
  "explanation": "صح، وS للي بينفّذوا أو بيساعدوا.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#responsibility", "page": 109,
   "label": "مصفوفة المسؤوليات"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "في مصفوفة المسؤوليات لدراسة السوق بالكتاب، يُستخدم الحرف S لتحديد:",
  "options": [
   "أعضاء الفريق الذين سينفذون المهمة أو يساعدون المسؤول عنها",
   "الراعي",
   "المسؤول الوحيد",
   "الزبون"
  ],
  "answerIndex": 0,
  "explanation": "S = منفّذ أو مساعد.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#responsibility", "page": 109,
   "label": "مصفوفة المسؤوليات"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "توفر مصفوفة المسؤوليات طريقة واضحة وموجزة لتحديد المسؤولية والسلطة وقنوات التواصل.",
  "answer": true,
  "explanation": "صح.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#responsibility", "page": 110,
   "label": "مصفوفة المسؤوليات"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "فريق نسي حزمة «الترخيص» بالـWBS، فما انحسبت بالجدول ولا بالموازنة. القاعدة المكسورة:",
  "options": [
   "قاعدة 100%",
   "قاعدة حزمة العمل",
   "قاعدة OBS",
   "قاعدة المسار الحرج"
  ],
  "answerIndex": 0,
  "explanation": "قاعدة 100%: كل مستوى فرعي لازم يمثّل 100% من عمل العنصر الأعلى، لنضمن كل الأنشطة بالجدول وكل التكاليف بالموازنة.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#rule-100", "page": 105,
   "label": "قاعدة 100%"
  }
 }
];
