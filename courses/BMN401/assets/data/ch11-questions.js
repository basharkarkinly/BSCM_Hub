/* بنك أسئلة الفصل 11 — الفصل 11.
   origin:"bank" = أصله من أسئلة المقرر (الإجابة محقّقة من نص المقرر)، origin:"gen" = مولّد من محتوى المقرر. */
const CH11_POOL = [
 {book:1, 
  "origin": "bank",
  "type": "tf",
  "question": "مدير الإنتاج والعمليات يقوم بتخطيط وتصميم المنتج فقط.",
  "explanation": "خطأ: أنشطة إدارة الإنتاج والعمليات سبعة، منها تخطيط الطاقة والترتيب الداخلي والجدولة وضبط الجودة، مش بس تصميم المنتج.",
  "answer": false,
  "ref": {
   "url": "chapters/chapter-11-lesson.html#production-system", "page": 268,
   "label": "أنشطة إدارة الإنتاج"
  }
 },
 {book:2, 
  "origin": "bank",
  "type": "tf",
  "question": "الشراء وسيلة لتحقيق غاية معينة وليس هدفاً بحد ذاته.",
  "explanation": "صحيح حسب المقرر.",
  "answer": true,
  "ref": {
   "url": "chapters/chapter-11-lesson.html#materials", "page": 269,
   "label": "إدارة المواد: الشراء"
  }
 },
 {book:3, 
  "origin": "bank",
  "type": "tf",
  "question": "الرغبات ضرورية لبقاء الإنسان والتسويق يبدأ بها.",
  "explanation": "خطأ: هذا وصف الحاجات (Needs)؛ هي الضرورية للبقاء والتسويق يبدأ بها، أما الرغبات فمرحلة متقدمة منها.",
  "answer": false,
  "ref": {
   "url": "chapters/chapter-11-lesson.html#marketing-elements", "page": 279,
   "label": "عناصر النشاط التسويقي"
  }
 },
 {book:4, 
  "origin": "bank",
  "type": "tf",
  "question": "وظيفة الشراء والإمداد من وظائف الإدارة اللوجستية.",
  "explanation": "صحيح، وهي حلقة رئيسية في سلسلة الإمداد.",
  "answer": true,
  "ref": {
   "url": "chapters/chapter-11-lesson.html#materials", "page": 269,
   "label": "إدارة المواد: الشراء"
  }
 },
 {book:5, 
  "origin": "bank",
  "type": "mcq",
  "question": "من أهداف إدارة الموارد البشرية:",
  "explanation": "أهدافها الأربعة: الكفاءة والإنتاجية، تنمية القدرات، تعزيز الثقافة والولاء، ونظام موضوعي لتقييم الأداء.",
  "options": [
   "تحقيق أعلى كفاءة وفاعلية وإنتاجية ممكنة",
   "تعزيز ثقافة المنظمة والولاء والانتماء",
   "وضع نظام موضوعي لتقييم الأداء",
   "جميع ما سبق"
  ],
  "answerIndex": 3,
  "ref": {
   "url": "chapters/chapter-11-lesson.html#hr", "page": 286,
   "label": "أهداف إدارة الموارد البشرية"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "يتكون المزيج التسويقي للخدمات حسب خبراء تسويق الخدمات من:",
  "explanation": "أجمع الخبراء على سبعة عناصر للخدمات: 4Ps + People + Physical Environment + Process.",
  "options": [
   "المنتج والسعر والمكان والترويج فقط",
   "الناس والبيئة المادية وعملية تقديم الخدمة فقط",
   "المنتج والسعر والترويج فقط",
   "العناصر الأربعة التقليدية إضافة للناس والبيئة المادية وعملية تقديم الخدمة"
  ],
  "answerIndex": 3,
  "ref": {
   "url": "chapters/chapter-11-lesson.html#marketing-elements", "page": 280,
   "label": "المزيج التسويقي"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "الوظائف الفنية في المنظمة ثمانية، يتناول الفصل الحادي عشر أربعاً منها.",
  "explanation": "صحيح: الإنتاج والعمليات، المواد، التسويق، الموارد البشرية بالفصل 11، والأربعة الباقية بالفصل 12.",
  "answer": true,
  "ref": {
   "url": "chapters/chapter-11-lesson.html#tech-functions", "page": 261,
   "label": "الوظائف الفنية"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "تتركز ما بين 60% و80% من موارد الشركات في النشاطات الإنتاجية.",
  "explanation": "صحيح، وهذا من أسباب دراسة إدارة الإنتاج والعمليات.",
  "answer": true,
  "ref": {
   "url": "chapters/chapter-11-lesson.html#production", "page": 265,
   "label": "ليش مندرس إدارة الإنتاج"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "تخزين المدافئ النفطية لبيعها في الشتاء مثال على:",
  "explanation": "الخزن يخلق منفعة الزمان.",
  "options": [
   "منفعة الشكل",
   "منفعة المكان",
   "منفعة الزمان",
   "منفعة الفحص"
  ],
  "answerIndex": 2,
  "ref": {
   "url": "chapters/chapter-11-lesson.html#production-system", "page": 267,
   "label": "عمليات التحويل"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "تكرير النفط الخام وتحويل الخشب إلى كراسي مثال على:",
  "explanation": "تغيير شكل المدخلات يخلق منفعة الشكل.",
  "options": [
   "منفعة الشكل",
   "منفعة المكان",
   "منفعة الزمان",
   "منفعة الفحص"
  ],
  "answerIndex": 0,
  "ref": {
   "url": "chapters/chapter-11-lesson.html#production-system", "page": 267,
   "label": "عمليات التحويل"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "أي مما يلي ليس من عناصر نظام الإنتاج الستة؟",
  "explanation": "العناصر: المجهّزون، المدخلات، عمليات التحويل، المخرجات، العملاء، التغذية العكسية.",
  "options": [
   "المجهّزون",
   "عمليات التحويل",
   "التغذية العكسية",
   "المنافسون"
  ],
  "answerIndex": 3,
  "ref": {
   "url": "chapters/chapter-11-lesson.html#production-system", "page": 266,
   "label": "نظام الإنتاج"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "نظام Just In Time يعني الإنتاج أو الشراء حسب طلبات العملاء المسبقة لتفادي التخزين وتكاليفه.",
  "explanation": "صحيح، وهو من الاتجاهات الحديثة بإدارة الإنتاج.",
  "answer": true,
  "ref": {
   "url": "chapters/chapter-11-lesson.html#production-system", "page": 268,
   "label": "الاتجاهات الحديثة"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "الحصول على الاحتياجات (Procurement) أضيق من الشراء (Purchasing).",
  "explanation": "خطأ: Procurement أوسع، يشمل الشراء والنقل والخزن والاستقبال.",
  "answer": false,
  "ref": {
   "url": "chapters/chapter-11-lesson.html#materials", "page": 269,
   "label": "الشراء والحصول على الاحتياجات"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "تنفق وظيفة الشراء من إيرادات الشركة ما يقارب:",
  "explanation": "الشراء ينفق 40%–60% من الإيرادات، لذلك يؤثر على الربحية.",
  "options": [
   "10%–20%",
   "40%–60%",
   "60%–80%",
   "80%–90%"
  ],
  "answerIndex": 1,
  "ref": {
   "url": "chapters/chapter-11-lesson.html#materials", "page": 270,
   "label": "أهمية الشراء"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "استراتيجية الشراء التي تحمل أكبر درجة من المخاطرة هي:",
  "explanation": "المضاربة تراهن على تغير الأسعار مستقبلاً فمخاطرتها الأكبر.",
  "options": [
   "الشراء حسب الحاجة",
   "الشراء التبادلي",
   "الشراء للمضاربة",
   "الشراء للتخزين"
  ],
  "answerIndex": 2,
  "ref": {
   "url": "chapters/chapter-11-lesson.html#purchasing-strategies", "page": 272,
   "label": "استراتيجيات الشراء"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "الشراء التبادلي يكون فيه المورد مورّداً وزبوناً في الوقت نفسه ولا يتضمن أي مخاطر.",
  "explanation": "صحيح حسب المقرر.",
  "answer": true,
  "ref": {
   "url": "chapters/chapter-11-lesson.html#purchasing-strategies", "page": 273,
   "label": "استراتيجيات الشراء"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "تُستخدم استراتيجية الشراء للتخزين (Forward Buying) عندما تكون الأسعار:",
  "explanation": "الشراء المقدم بكميات أكبر يوفّر عند ارتفاع الأسعار (مثال الشركة الأردنية: وفورات 25800 دينار).",
  "options": [
   "متجهة للارتفاع",
   "متجهة للانخفاض",
   "ثابتة",
   "غير معروفة"
  ],
  "answerIndex": 0,
  "ref": {
   "url": "chapters/chapter-11-lesson.html#purchasing-strategies", "page": 271,
   "label": "استراتيجيات الشراء"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "قرار الشراء أو التصنيع قرار يتخذه مستوى الإدارة الدنيا.",
  "explanation": "خطأ: هو قرار من الإدارة العليا.",
  "answer": false,
  "ref": {
   "url": "chapters/chapter-11-lesson.html#purchasing-strategies", "page": 273,
   "label": "استراتيجيات الشراء"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "تشكل كلفة الخزن والمخازن من الكلفة الكلية للأعمال اللوجستية حوالي:",
  "explanation": "حوالي 42%، والخزن يضيف المنفعة الزمنية.",
  "options": [
   "20%",
   "42%",
   "60%",
   "75%"
  ],
  "answerIndex": 1,
  "ref": {
   "url": "chapters/chapter-11-lesson.html#purchasing-strategies", "page": 270,
   "label": "وظيفة الخزن"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "من أسباب وجود المخزون معالجة الاختلاف بين المنتج والزبون في الزمن والكمية.",
  "explanation": "صحيح، وهما سببان من الأسباب العشرة.",
  "answer": true,
  "ref": {
   "url": "chapters/chapter-11-lesson.html#purchasing-strategies", "page": 274,
   "label": "أسباب وجود المخزون"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "المرحلة التسويقية التي فلسفتها «المستهلك هو الملك… اكتشف حاجته ثم قم بملئها» هي:",
  "explanation": "المفهوم الحديث ظهر حوالي 1950 وبرزت معه بحوث المستهلك والسوق.",
  "options": [
   "المفهوم الإنتاجي",
   "المفهوم البيعي",
   "المفهوم الحديث",
   "المفهوم الأخلاقي"
  ],
  "answerIndex": 2,
  "ref": {
   "url": "chapters/chapter-11-lesson.html#marketing", "page": 278,
   "label": "مراحل تطور التسويق"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "المفهوم التسويقي الأحدث والأشمل الذي ظهر بعد 1990 مع تنامي دور الجماعات الضاغطة:",
  "explanation": "المفهوم الأخلاقي امتداد للاجتماعي.",
  "options": [
   "المفهوم الإنتاجي",
   "المفهوم البيعي",
   "المفهوم الاجتماعي",
   "المفهوم الأخلاقي"
  ],
  "answerIndex": 3,
  "ref": {
   "url": "chapters/chapter-11-lesson.html#marketing", "page": 278,
   "label": "مراحل تطور التسويق"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "ارتبط المفهوم الإنتاجي للتسويق بفلسفة «المنتج الجيد يبيع نفسه» وكانت شركة فورد مثالاً عليه.",
  "explanation": "صحيح (1900–1925، ورائده تايلور).",
  "answer": true,
  "ref": {
   "url": "chapters/chapter-11-lesson.html#marketing", "page": 277,
   "label": "مراحل تطور التسويق"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "الرغبات المدعومة بالقوة الشرائية تسمى:",
  "explanation": "الطلب = رغبات + قدرة شرائية.",
  "options": [
   "الحاجات",
   "الطلب",
   "التبادل",
   "الأسواق"
  ],
  "answerIndex": 1,
  "ref": {
   "url": "chapters/chapter-11-lesson.html#marketing-elements", "page": 279,
   "label": "عناصر النشاط التسويقي"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "التبادل هو جوهر التسويق، ولا يوجد تسويق في حالة الاكتفاء الذاتي أو الهبة.",
  "explanation": "صحيح حسب المقرر.",
  "answer": true,
  "ref": {
   "url": "chapters/chapter-11-lesson.html#marketing-elements", "page": 279,
   "label": "عناصر النشاط التسويقي"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "أول خطوة من خطوات إدارة التسويق هي:",
  "explanation": "الخطوات: التخطيط، تحليل الفرص، اختيار الهدف، تصميم المزيج، إدارة الجهود.",
  "options": [
   "التخطيط التسويقي",
   "تحليل الفرص التسويقية",
   "تصميم المزيج التسويقي",
   "إدارة الجهود التسويقية"
  ],
  "answerIndex": 0,
  "ref": {
   "url": "chapters/chapter-11-lesson.html#marketing-elements", "page": 282,
   "label": "خطوات إدارة التسويق"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "وظيفة الموارد البشرية امتداد لوظيفة «التوظيف» التي نادى بها هنري فايول.",
  "explanation": "صحيح حسب المقرر.",
  "answer": true,
  "ref": {
   "url": "chapters/chapter-11-lesson.html#hr", "page": 283,
   "label": "وظيفة الموارد البشرية"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "من عوامل الاهتمام بإدارة الموارد البشرية أن رأس المال أصبح عنق الزجاجة للصناعات المتقدمة.",
  "explanation": "صحيح، وهو من العوامل المذكورة بالمقرر.",
  "answer": true,
  "ref": {
   "url": "chapters/chapter-11-lesson.html#hr", "page": 286,
   "label": "عوامل الاهتمام"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "المعلومات الموضوعية تصف شيئاً غير معروف حالياً مثل معدل الفائدة بعد سنة.",
  "explanation": "خطأ: هذا وصف المعلومات الذاتية؛ الموضوعية تصف شيئاً معروفاً كمياً.",
  "answer": false,
  "ref": {
   "url": "chapters/chapter-11-lesson.html#hr", "page": 284,
   "label": "وظيفة الموارد البشرية"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "يعدّ الشراء الصناعي شراءً لغرض:",
  "explanation": "الشراء للإنتاج يسمى الشراء الصناعي.",
  "options": [
   "الاستهلاك الشخصي",
   "إعادة البيع",
   "الإنتاج",
   "المضاربة"
  ],
  "answerIndex": 2,
  "ref": {
   "url": "chapters/chapter-11-lesson.html#materials", "page": 269,
   "label": "إدارة المواد: الشراء"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "مفهوم «الحصول على الاحتياجات Procurement» أضيق من «الشراء Purchasing».",
  "answer": false,
  "explanation": "بالعكس: الحصول على الاحتياجات أوسع، بيشمل الشراء + النقل + توفير وسائل النقل + الخزن والاستقبال.",
  "ref": {
   "url": "chapters/chapter-11-lesson.html#materials", "page": 269,
   "label": "إدارة المواد"
  }
 }
];
