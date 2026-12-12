/* بنك أسئلة الفصل 4 — تصميم البحث.
   origin:"bank" = أصله من أسئلة الدورات السابقة (الإجابة محقّقة من نص المقرر)، origin:"gen" = مولّد من محتوى المقرر. */
const CH4_POOL = [
 {book:15, 
  "origin": "bank",
  "type": "mcq",
  "question": "أي مما يلي ليس من خصائص البحوث الاستكشافية؟ (بالسؤال الأصلي بالمقرر مكتوب «الاستنتاجية» لكن المقصود فعلياً «الاستكشافية» — خطأ معروف بالمنهج)",
  "explanation": "التحليل الكمي هو خاصية من خصائص البحث الاستنتاجي، مش الاستكشافي — البحث الاستكشافي تحليله نوعي.",
  "options": [
   "تحليل كمي للبيانات",
   "عملية البحث مرنة",
   "المعلومات المطلوبة محددة بشكل غير دقيق",
   "العينة صغيرة وغير ممثلة على نحو دقيق"
  ],
  "answerIndex": 0,
  "ref": {
   "url": "chapters/chapter-4-lesson.html#exploratory-vs-conclusive", "page": 73,
   "label": "الاستكشافي والاستنتاجي"
  }
 },
 {
  "origin": "bank",
  "type": "tf",
  "question": "شركة اكتشفت من خلال مجموعات تركيز ومقابلات معمقة سببين لانخفاض مبيعاتها، واتخذت قرارها الإداري مباشرة بناءً على هذه النتائج الاستكشافية فقط دون أي بحث إضافي.",
  "explanation": "خطأ — يجب اتخاذ القرار بناءً على بحوث استنتاجية أيضاً بعد نتائج البحث الاستكشافي، لأن نتائجه أولية وليست نهائية.",
  "answer": false,
  "ref": {
   "url": "chapters/chapter-4-lesson.html#design-relations", "page": 73,
   "label": "العلاقة بين أنواع التصاميم"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "يتضمن تصميم البحث:",
  "explanation": "تصميم البحث إطار شامل يغطي كل التفاصيل الإجرائية اللازمة لتنفيذ البحث.",
  "options": [
   "تحديد المعلومات المطلوب جمعها فقط",
   "تحليل البيانات النهائي فقط بعد جمعها",
   "بناء الاستبيان، تحديد نوع وحجم العينة، ووضع خطة لتحليل البيانات وكل إجراءات تنفيذ البحث",
   "كتابة التقرير النهائي فقط"
  ],
  "answerIndex": 2,
  "ref": {
   "url": "chapters/chapter-4-lesson.html#design-def", "page": 71,
   "label": "شو هو تصميم البحث؟"
  }
 },
 {book:1, "origin": "bank",
  "type": "mcq",
  "question": "أي مما يلي ليس ضمن مرحلة تصميم البحث؟",
  "explanation": "التحليل الفعلي للبيانات يحصل لاحقاً بخطوة «تحضير وتحليل البيانات»، أما التصميم فيضع خطة التحليل فقط.",
  "options": [
   "اختيار تصميم البحث المناسب",
   "التحليل الفعلي للبيانات بعد جمعها ميدانياً",
   "تحديد المعلومات المطلوب جمعها",
   "بناء واختبار الاستبيان"
  ],
  "answerIndex": 1,
  "ref": {
   "url": "chapters/chapter-4-lesson.html#design-def", "page": 71,
   "label": "شو هو تصميم البحث؟"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "أي نوع من البحوث تُستخدم نتائجه كمدخلات مباشرة في عملية اتخاذ القرار التسويقي أو الإداري؟",
  "explanation": "البحث الاستنتاجي (وصفي أو سببي) نتائجه نهائية وتُستخدم مباشرة باتخاذ القرار.",
  "options": [
   "لا شيء مما سبق",
   "البحث النوعي فقط",
   "البحث الاستكشافي",
   "البحث الاستنتاجي"
  ],
  "answerIndex": 3,
  "ref": {
   "url": "chapters/chapter-4-lesson.html#exploratory-vs-conclusive", "page": 73,
   "label": "الاستكشافي والاستنتاجي"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "البحث المصمم لمساعدة متخذ القرار في تحديد وتقييم واختيار أفضل قرار ممكن لمواجهة حالة معينة هو:",
  "explanation": "هاد بالضبط تعريف هدف البحث الاستنتاجي.",
  "options": [
   "مجموعات التركيز",
   "دراسة الحالة النوعية",
   "البحث الاستنتاجي",
   "البحث الاستكشافي"
  ],
  "answerIndex": 2,
  "ref": {
   "url": "chapters/chapter-4-lesson.html#exploratory-vs-conclusive", "page": 73,
   "label": "الاستكشافي والاستنتاجي"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "أي مما يلي ليس من أدوات البحث الاستكشافي؟",
  "explanation": "الاستبيان الرسمي على عينة كبيرة أداة بحث استنتاجي (وصفي)، مش استكشافي.",
  "options": [
   "البيانات الثانوية (تحليل نوعي)",
   "مقابلة الخبراء",
   "دراسات الحالة المحددة",
   "الاستبيان الرسمي الموزع على عينة كبيرة وممثلة"
  ],
  "answerIndex": 3,
  "ref": {
   "url": "chapters/chapter-4-lesson.html#exploratory", "page": 73,
   "label": "البحث الاستكشافي"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "من خصائص البحث الاستكشافي:",
  "explanation": "البحث الاستكشافي مرن وغير رسمي، على عكس البحث الاستنتاجي.",
  "options": [
   "تحديد المعلومات بدقة عالية وعينة كبيرة ممثلة",
   "تحليل كمي صارم حصراً",
   "تحديد المعلومات المطلوبة بشكل غير دقيق، عينة صغيرة، وتحليل نوعي",
   "بحث رسمي ومخطط له بالكامل مسبقاً"
  ],
  "answerIndex": 2,
  "ref": {
   "url": "chapters/chapter-4-lesson.html#exploratory-vs-conclusive", "page": 73,
   "label": "الاستكشافي والاستنتاجي"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "هدف البحث الاستنتاجي هو:",
  "explanation": "البحث الاستنتاجي (وصفي أو سببي) يختبر فرضيات محددة سلفاً.",
  "options": [
   "لا شيء مما سبق",
   "استكشاف فكرة أولية غامضة بدون فرضيات",
   "جمع انطباعات عامة أولية فقط",
   "اختبار الفرضيات وفحص علاقات محددة بين المتغيرات"
  ],
  "answerIndex": 3,
  "ref": {
   "url": "chapters/chapter-4-lesson.html#exploratory-vs-conclusive", "page": 73,
   "label": "الاستكشافي والاستنتاجي"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "من خصائص البحث الاستنتاجي:",
  "explanation": "عكس خصائص البحث الاستكشافي تماماً.",
  "options": [
   "بحث مرن، عينة صغيرة، وتحليل نوعي",
   "بحث رسمي ومخطط، عينة كبيرة وممثلة، وتحليل كمي للبيانات",
   "لا يحتاج لأي فرضيات مسبقة",
   "يعتمد فقط على مقابلات الخبراء غير الرسمية"
  ],
  "answerIndex": 1,
  "ref": {
   "url": "chapters/chapter-4-lesson.html#exploratory-vs-conclusive", "page": 73,
   "label": "الاستكشافي والاستنتاجي"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "من أهداف البحوث الاستكشافية:",
  "explanation": "الاستكشافية تمهّد الطريق لبحث استنتاجي لاحق، ما بتعطي نتائج نهائية.",
  "options": [
   "تقديم رؤية وفهم للمشكلة، وتحديد البدائل المتاحة قبل تطوير أسلوب المعالجة",
   "قياس علاقة سببية مؤكدة بين متغيرين",
   "تعميم النتائج مباشرة على مجتمع بحثي كبير",
   "اختبار فرضية نهائية بدقة إحصائية عالية على عينة كبيرة"
  ],
  "answerIndex": 0,
  "ref": {
   "url": "chapters/chapter-4-lesson.html#exploratory", "page": 73,
   "label": "البحث الاستكشافي"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "البحث الوصفي هو:",
  "explanation": "البحث الوصفي أحد نوعي البحوث الاستنتاجية (مع السببي).",
  "options": [
   "بحث نوعي غير منتظم الهيكل",
   "نوع من البحوث الاستكشافية يهدف للاستطلاع الأولي",
   "نوع من البحوث الاستنتاجية يهدف أساساً لوصف شيء ما مثل الناس أو الموظفين",
   "بحث تجريبي يتحكم بالمتغيرات المسببة"
  ],
  "answerIndex": 2,
  "ref": {
   "url": "chapters/chapter-4-lesson.html#descriptive", "page": 74,
   "label": "البحث الوصفي"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "البحث الذي يقدّم رؤية وفهماً للمشكلة التي يقابلها الباحث هو بحث:",
  "explanation": "هيك بالضبط تعريف الهدف من البحث الاستكشافي.",
  "options": [
   "استكشافي",
   "تجريبي",
   "استنتاجي",
   "وصفي"
  ],
  "answerIndex": 0,
  "ref": {
   "url": "chapters/chapter-4-lesson.html#exploratory-vs-conclusive", "page": 73,
   "label": "الاستكشافي والاستنتاجي"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "باحث قام ببحث وصفي وتوصل لفرضية رُفضت — من الأفضل أن يقوم بـ:",
  "explanation": "أحياناً نتائج البحوث الاستنتاجية المعقدة تحتاج بحث استكشافي إضافي لتفسيرها.",
  "options": [
   "بحث وصفي فقط بنفس الطريقة",
   "بحث تجريبي فقط بدون فهم إضافي",
   "بحث استكشافي آخر لفهم النتائج المعقدة",
   "لا شيء، يوقف البحث"
  ],
  "answerIndex": 2,
  "ref": {
   "url": "chapters/chapter-4-lesson.html#design-relations", "page": 84,
   "label": "العلاقة بين أنواع التصاميم"
  }
 },
 {book:14, "origin": "bank",
  "type": "mcq",
  "question": "من أهم أدواتها الاستبيان والعينات الدائمة والملاحظة وغيرها، إنها البحوث:",
  "explanation": "هاي أدوات البحوث الوصفية بالتحديد.",
  "options": [
   "التجريبية",
   "لا شيء مما سبق",
   "الوصفية",
   "الاستكشافية"
  ],
  "answerIndex": 2,
  "ref": {
   "url": "chapters/chapter-4-lesson.html#designs-compare", "page": 83,
   "label": "مقارنة بين التصاميم الثلاثة"
  }
 },
 {book:2, "origin": "bank",
  "type": "tf",
  "question": "تصنف البحوث إلى وصفية وتجريبية.",
  "answer": false,
  "explanation": "خطأ: التصنيف الرئيسي استكشافي واستنتاجي، والاستنتاجي ينقسم لوصفي وسببي.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#design-types", "page": 73,
   "label": "تصنيف تصاميم البحوث"
  }
 },
 {book:3, "origin": "bank",
  "type": "tf",
  "question": "من الأفضل البدء ببحث استكشافي عندما لا يعرف الباحث الكثير عن المشكلة التي يقابلها.",
  "answer": true,
  "explanation": "صحيح.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#design-relations", "page": 84,
   "label": "العلاقة بين أنواع التصاميم"
  }
 },
 {book:5, "origin": "bank",
  "type": "tf",
  "question": "يمنح التصميم المقطعي سلسلة من الصور التي تقدم نظرة عميقة للحالة والتغيرات التي تحدث عبر الوقت.",
  "answer": false,
  "explanation": "خطأ: هذا التصميم المستمر. المقطعي يعطي لمحة بفترة محددة.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#cross-vs-long", "page": 76,
   "label": "المقطعي والمستمر"
  }
 },
 {book:7, "origin": "bank",
  "type": "tf",
  "question": "تعد الدراسات السابقة من الأدوات الاستكشافية.",
  "answer": true,
  "explanation": "صحيح.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#exploratory", "page": 74,
   "label": "البحث الاستكشافي"
  }
 },
 {book:8, "origin": "bank",
  "type": "tf",
  "question": "تستطيع البحوث الوصفية أن تحدد العلاقة السببية بين المتغيرات.",
  "answer": false,
  "explanation": "خطأ: بتحدد الارتباطات فقط، والسببية بتحتاج تصميماً سببياً.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#causal", "page": 80,
   "label": "البحوث السببية"
  }
 },
 {book:9, "origin": "bank",
  "type": "tf",
  "question": "تحتاج البحوث الوصفية إلى عزل تأثير المتغيرات الخارجية.",
  "answer": false,
  "explanation": "خطأ: هذا من متطلبات البحوث السببية.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#causal", "page": 80,
   "label": "البحوث السببية"
  }
 },
 {book:10, "origin": "bank",
  "type": "mcq",
  "question": "أي من العبارات التالية غير صحيحة حول تصميم البحث؟",
  "options": [
   "ينفذ بعد تحديد مشكلة البحث",
   "يحدد إجراءات القياس والمقاييس",
   "إطار لإجراء مشروع البحث",
   "ينفذ قبل وضع منهج لمشكلة البحث"
  ],
  "answerIndex": 3,
  "explanation": "التصميم بيجي بعد تحديد المشكلة ووضع المنهج.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#design-def", "page": 71,
   "label": "شو هو تصميم البحث؟"
  }
 },
 {book:11, "origin": "bank",
  "type": "mcq",
  "question": "أي من المهام التالية ليست عنصراً من عناصر تصميم البحث؟",
  "options": [
   "بناء واختبار الاستبيان",
   "تحديد مقاييس المتغيرات",
   "تحديد نوع وحجم العينة",
   "تطوير الفرضيات"
  ],
  "answerIndex": 3,
  "explanation": "تطوير الفرضيات من الخطوة الثانية.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#design-def", "page": 89,
   "label": "شو هو تصميم البحث؟"
  }
 },
 {book:12, "origin": "bank",
  "type": "mcq",
  "question": "تستخدم البحوث الاستكشافية في كل الحالات التالية ما عدا:",
  "options": [
   "اكتساب رؤية إضافية قبل تطوير المنهج",
   "عندما يجب تحديد المشكلة بشكل أدق",
   "تطوير فرضيات البحث",
   "تحديد سبب القيام بتصرف ما في حالة معينة"
  ],
  "answerIndex": 3,
  "explanation": "تحديد السبب بدقة هو من مهام البحث السببي.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#exploratory", "page": 89,
   "label": "البحث الاستكشافي"
  }
 },
 {book:13, "origin": "bank",
  "type": "mcq",
  "question": "مديرة البحوث بشركة مالية تحتاج لتحديد المتغيرات والعلاقات التي ستدرسها. هي على وشك الشروع في بحث:",
  "options": [
   "وصفي",
   "استكشافي",
   "بسيط",
   "سببي"
  ],
  "answerIndex": 1,
  "explanation": "تحديد المتغيرات والعلاقات من أهداف الاستكشافي.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#exploratory", "page": 89,
   "label": "البحث الاستكشافي"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "نتائج البحث الاستكشافي نهائية ونتائج البحث الاستنتاجي أولية.",
  "answer": false,
  "explanation": "خطأ: العكس صحيح: الاستكشافي نتائجه أولية والاستنتاجي نهائية.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#exploratory-vs-conclusive", "page": 73,
   "label": "الاستكشافي والاستنتاجي"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "تحليل البيانات في البحث الاستنتاجي يكون نوعياً غالباً.",
  "answer": false,
  "explanation": "خطأ: التحليل كمي، والنوعي للاستكشافي.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#exploratory-vs-conclusive", "page": 73,
   "label": "الاستكشافي والاستنتاجي"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "هدف البحث الوصفي الأساسي:",
  "options": [
   "تطوير الفرضيات فقط",
   "وصف شيء ما",
   "تحديد السبب والنتيجة فقط",
   "تحليل البيانات النوعية"
  ],
  "answerIndex": 1,
  "explanation": "نوع استنتاجي هدفه وصف شيء ما.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#descriptive", "page": 74,
   "label": "البحث الوصفي"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "من حالات استخدام البحوث الوصفية:",
  "options": [
   "تقدير نسبة الوحدات التي تظهر سلوكاً محدداً",
   "اختبار أثر متغير مسبب",
   "تطوير نظرية جديدة",
   "تحديد المسارات البديلة فقط"
  ],
  "answerIndex": 0,
  "explanation": "من استخداماتها تقدير نسب السلوك ووصف خصائص المجموعات.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#descriptive", "page": 74,
   "label": "البحث الوصفي"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "جمع معلومات من عينة واحدة من المجتمع المستهدف ولمرة واحدة فقط يسمى:",
  "options": [
   "التصميم المقطعي المفرد",
   "التصميم السببي",
   "التصميم المستمر",
   "التصميم المقطعي المتعدد"
  ],
  "answerIndex": 0,
  "explanation": "المفرد: عينة واحدة. المتعدد: عينتان أو أكثر.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#cross-vs-long", "page": 75,
   "label": "المقطعي والمستمر"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "دراسة تغيّر تقييم العاملين لأداء الإدارة العليا عبر مراحل أزمة اقتصادية تناسبها:",
  "options": [
   "التصميم التجريبي فقط",
   "التصميم المقطعي",
   "التصميم المستمر",
   "البحث الاستكشافي فقط"
  ],
  "answerIndex": 2,
  "explanation": "التغير عبر الوقت يتطلب عينة ثابتة تُقاس مراراً.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#cross-vs-long", "page": 76,
   "label": "المقطعي والمستمر"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "التصميم المقطعي أفضل من المستمر في فحص التغيرات والدقة.",
  "answer": false,
  "explanation": "خطأ: المستمر هو الأفضل بفحص التغيرات والدقة؛ المقطعي أفضل بتمثيل المجتمع.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#cross-vs-long", "page": 77,
   "label": "المقطعي والمستمر"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "التصميم المقطعي أفضل في تمثيل المجتمع وأقل تحيزاً في الاستجابات.",
  "answer": true,
  "explanation": "صحيح: هاتان ميزتان للمقطعي.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#cross-vs-long", "page": 76,
   "label": "المقطعي والمستمر"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "الأداة الأساسية للبحوث السببية:",
  "options": [
   "الدراسات السابقة",
   "التجارب والاختبارات",
   "مقابلة الخبراء",
   "الملاحظة فقط"
  ],
  "answerIndex": 1,
  "explanation": "السببي بيتطلب تحكماً بالمتغيرات المسببة وهذا تجريبي.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#designs-compare", "page": 83,
   "label": "مقارنة بين التصاميم الثلاثة"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "قد يلي البحوث الوصفية أو السببية بحث استكشافي آخر لتفسير النتائج المعقدة.",
  "answer": true,
  "explanation": "صحيح.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#design-relations", "page": 84,
   "label": "العلاقة بين أنواع التصاميم"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "يجب أن يبدأ تصميم البحث دائماً ببحث استكشافي.",
  "answer": false,
  "explanation": "خطأ: قد يبدأ بوصفي أو تجريبي كاستبيانات رضا الموظفين الدورية.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#design-relations", "page": 84,
   "label": "العلاقة بين أنواع التصاميم"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "استبيان رضا الموظفين الذي يتكرر دورياً غالباً:",
  "options": [
   "يبدأ ببحث استكشافي دائماً",
   "هو بحث سببي دائماً",
   "لا يحتاج عينة",
   "لا يبدأ ببحث استكشافي"
  ],
  "answerIndex": 3,
  "explanation": "بعض الاستبيانات الدورية لا تبدأ ببحث استكشافي.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#design-relations", "page": 84,
   "label": "العلاقة بين أنواع التصاميم"
  }
 },
 {book:4, "origin": "bank",
  "type": "tf",
  "question": "البحث الذي تُستخدم نتائجه كمدخلات في عملية اتخاذ القرار التسويقي هو البحث الاستنتاجي.",
  "explanation": "صحيح: نتائج البحث الاستنتاجي نهائية وتُستخدم كمدخلات للقرار.",
  "answer": true,
  "ref": {
   "url": "chapters/chapter-4-lesson.html#design-types", "page": 73,
   "label": "أنواع تصميم البحث"
  }
 },
 {book:6, "origin": "bank",
  "type": "tf",
  "question": "البحث المُصمَّم لمساعدة متخذ القرار في تحديد وتقييم واختيار أفضل قرار ممكن لمواجهة حالة ما هو البحث الاستكشافي.",
  "explanation": "خطأ: هذا هو البحث الاستنتاجي؛ الاستكشافي يقدّم رؤى أولية وفهماً للمشكلة.",
  "answer": false,
  "ref": {
   "url": "chapters/chapter-4-lesson.html#design-types", "page": 73,
   "label": "أنواع تصميم البحث"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "مطعم غيّر الطباخ بس (نفس المنيو والأسعار) وقاس عدد الطلبات ليتأكد إنو الطعمة سبب نقص الزبائن. التصميم:",
  "options": [
   "سببي",
   "وصفي",
   "استكشافي",
   "مقطعي"
  ],
  "answerIndex": 0,
  "explanation": "البحث السببي بيتحكم بالمتغير المسبب وبيقيس أثرو على التابع مع ضبط الباقي.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#causal", "page": 80,
   "label": "البحوث السببية"
  }
 }
];
