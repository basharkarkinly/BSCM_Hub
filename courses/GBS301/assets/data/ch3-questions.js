/* GBS301 — بنك أسئلة الفصل 3: مهارات التعلم الافتراضي: كتابة التقارير (مولّد من build.py) */
const CH3_POOL = [
 {book:1, "origin": "bank",
  "type": "tf",
  "question": "يهدف التقرير إلى الإبلاغ والإعلام بأكثر وضوح وإيجاز ممكن.",
  "answer": true,
  "explanation": "صح.",
  "ref": {
   "url": "chapters/chapter-3-lesson.html#intro", "page": 48,
   "label": "شو هو التقرير؟"
  }
 },
 {book:2, "origin": "bank",
  "type": "tf",
  "question": "يتشابه التقرير والمقال إلى حد التطابق.",
  "answer": false,
  "explanation": "في اختلافات أساسية (الجدول 3-1)، ونقل قواعد المقال للتقرير <b>خطأ شائع</b>.",
  "ref": {
   "url": "chapters/chapter-3-lesson.html#article", "page": 54,
   "label": "الفرق بين التقرير والمقال"
  }
 },
 {book:3, "origin": "bank",
  "type": "tf",
  "question": "يكتب الملخص (التنفيذي) بعد كتابة التقرير.",
  "answer": true,
  "explanation": "وبينحط بأولو.",
  "ref": {
   "url": "chapters/chapter-3-lesson.html#executive", "page": 51,
   "label": "الملخص التنفيذي"
  }
 },
 {book:4, "origin": "bank",
  "type": "tf",
  "question": "يجب أن ترتبط الخاتمة بأهداف التقرير بشكل واضح.",
  "answer": true,
  "explanation": "صح.",
  "ref": {
   "url": "chapters/chapter-3-lesson.html#conclusion", "page": 52,
   "label": "الخاتمة والتوصيات"
  }
 },
 {book:5, "origin": "bank",
  "type": "tf",
  "question": "يحتوي الملحق على المواد المفصلة والتقنية للغاية أو المواد المعقدة لإدراجها في متن التقرير.",
  "answer": false,
  "explanation": "منطلّعها من المتن <b>لتسهيل القراءة</b> ومنحطّها بالنهاية.",
  "ref": {
   "url": "chapters/chapter-3-lesson.html#references", "page": 53,
   "label": "المراجع والملاحق"
  }
 },
 {book:6, "origin": "bank",
  "type": "mcq",
  "question": "واحد مما يلي ليس من خصائص التقرير:",
  "options": [
   "يعرض حججاً",
   "لا يحتاج إلى قائمة مراجع/فهرس (إذا لم تُطلب)",
   "قد يحتاج إلى خلاصة",
   "يستخدم الرسومات"
  ],
  "answerIndex": 0,
  "explanation": "عرض الحجج للـ<b>مقال</b>.",
  "ref": {
   "url": "chapters/chapter-3-lesson.html#article", "page": 55,
   "label": "الفرق بين التقرير والمقال"
  }
 },
 {book:7, "origin": "bank",
  "type": "mcq",
  "question": "واحد مما يلي من خصائص المقال:",
  "options": [
   "يحتاج إلى خلاصة عندما يكون طويلاً",
   "يعرض حججاً",
   "نادراً ما يليه ملاحق أو توصيات",
   "جميع الإجابات صحيحة"
  ],
  "answerIndex": 3,
  "explanation": "كلهن.",
  "ref": {
   "url": "chapters/chapter-3-lesson.html#article", "page": 54,
   "label": "الفرق بين التقرير والمقال"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "واحد مما يلي ليس من الأقسام الضرورية في هيكل التقرير:",
  "options": [
   "العنوان",
   "التوصيات",
   "الخاتمة",
   "المقدمة"
  ],
  "answerIndex": 1,
  "explanation": "الضروري: العنوان والمقدمة والعرض والخاتمة. و<b>التوصيات</b> بتنضاف «إذا كان مناسباً». (بعض حلول الدورات بتعطي «المقدمة»، بس المقدمة عليها ⭐ بالكتاب.)",
  "ref": {
   "url": "chapters/chapter-3-lesson.html#sections", "page": 49,
   "label": "الأقسام الرئيسية للتقرير"
  }
 },
 {book:8, "origin": "bank",
  "type": "mcq",
  "question": "واحد مما يلي من الأقسام الضرورية في هيكل التقرير:",
  "options": [
   "جدول المحتويات",
   "المراجع",
   "المقدمة",
   "الخلاصة"
  ],
  "answerIndex": 2,
  "explanation": "صح.",
  "ref": {
   "url": "chapters/chapter-3-lesson.html#sections", "page": 48,
   "label": "الأقسام الرئيسية للتقرير"
  }
 },
 {book:9, "origin": "bank",
  "type": "mcq",
  "question": "الرسالة التي يحملها الشخص المكلف بكتابة التقرير لتقديم تقريره:",
  "options": [
   "كتاب الإحالة",
   "جدول المحتويات",
   "المراجع",
   "الملاحق"
  ],
  "answerIndex": 0,
  "explanation": "صح.",
  "ref": {
   "url": "chapters/chapter-3-lesson.html#referral", "page": 49,
   "label": "كتاب الإحالة وعنوان الصفحة"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "يتضمن كتاب الإحالة:",
  "options": [
   "مقدمة",
   "الغرض من الرسالة",
   "النتائج الرئيسية للتقرير",
   "كل ما ذكر"
  ],
  "answerIndex": 3,
  "explanation": "ومعهن الشكر والامتنان.",
  "ref": {
   "url": "chapters/chapter-3-lesson.html#referral", "page": 49,
   "label": "كتاب الإحالة وعنوان الصفحة"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "المقدمة تتضمن:",
  "options": [
   "المعلومات الأساسية",
   "توضيح الأفكار الأساسية",
   "بيان نطاق التقرير",
   "كل ما ذكر"
  ],
  "answerIndex": 3,
  "explanation": "صح.",
  "ref": {
   "url": "chapters/chapter-3-lesson.html#body", "page": 51,
   "label": "المقدمة والعرض"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "تنقسم المراجع إلى:",
  "options": [
   "مراجع تقدم معلومات عن الألفاظ والمفاهيم",
   "مراجع تقدم معلومات عن الكيانات",
   "مراجع تقدم معلومات عن مصادر المعلومات",
   "كل ما ذكر"
  ],
  "answerIndex": 3,
  "explanation": "التلاتة.",
  "ref": {
   "url": "chapters/chapter-3-lesson.html#references", "page": 52,
   "label": "المراجع والملاحق"
  }
 },
 {
  "origin": "bank",
  "type": "tf",
  "question": "تضمين البيانات غير المدروسة وغير الدقيقة والمتضاربة من الأخطاء الشائعة في كتابة التقرير.",
  "answer": true,
  "explanation": "صح.",
  "ref": {
   "url": "chapters/chapter-3-lesson.html#mistakes", "page": 54,
   "label": "الأخطاء الشائعة"
  }
 },
 {
  "origin": "bank",
  "type": "tf",
  "question": "المقال من الممكن أن يتم مسحه بسرعة من قبل القارئ للبحث عن فقرات أو معلومات محددة.",
  "answer": false,
  "explanation": "هاد <b>التقرير</b>. المقال لازم ينقرأ بعناية.",
  "ref": {
   "url": "chapters/chapter-3-lesson.html#article", "page": 55,
   "label": "الفرق بين التقرير والمقال"
  }
 },
 {
  "origin": "bank",
  "type": "tf",
  "question": "المقال يحتاج إلى خلاصة فقط عندما يكون طويلاً جداً أو إذا طلب المحاضر خلاصة بشكل محدد.",
  "answer": true,
  "explanation": "صح.",
  "ref": {
   "url": "chapters/chapter-3-lesson.html#article", "page": 55,
   "label": "الفرق بين التقرير والمقال"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "من خصائص التقرير:",
  "options": ["«قد يحتاج إلى خلاصة» و«يستخدم عناوين مرقمة وعناوين فرعية»", "«قد يحتاج إلى خلاصة» و«يحتاج إلى قائمة المراجع والفهرس دائماً»", "«يستخدم عناوين مرقمة وعناوين فرعية» و«يعرض حججاً تبيّن وجهة نظر الكاتب»", "«يستخدم عناوين مرقمة وعناوين فرعية» و«يحتاج إلى قائمة المراجع والفهرس دائماً»"],
  "answerIndex": 0,
  "explanation": "التقرير قد يحتاج خلاصة وبيستخدم عناوين مرقمة وفرعية. المراجع دايماً وعرض الحجج ووجهة النظر للمقال.",
  "ref": {
   "url": "chapters/chapter-3-lesson.html#article", "page": 55,
   "label": "الفرق بين التقرير والمقال"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "تشتمل الخاتمة على:",
  "options": [
   "تلخيص النقاط الرئيسية للتقرير",
   "الارتباط بأهداف التقرير بشكل واضح",
   "عدم تضمين أي معلومة جديدة",
   "كل ما ذكر"
  ],
  "answerIndex": 3,
  "explanation": "صح.",
  "ref": {
   "url": "chapters/chapter-3-lesson.html#conclusion", "page": 52,
   "label": "الخاتمة والتوصيات"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "العرض يتضمن:",
  "options": [
   "المعلومات الأساسية",
   "الاستنتاجات",
   "الأحكام أو النتائج",
   "تلخيص النقاط الرئيسية"
  ],
  "answerIndex": 2,
  "explanation": "المعلومات الأساسية للمقدمة، والتلخيص للخاتمة.",
  "ref": {
   "url": "chapters/chapter-3-lesson.html#body", "page": 51,
   "label": "المقدمة والعرض"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "يُكتب الملخص التنفيذي بعد كتابة:",
  "options": [
   "المقدمة",
   "التقرير",
   "العنوان",
   "الخاتمة"
  ],
  "answerIndex": 1,
  "explanation": "حسب الكتاب: «تجري كتابة الملخص التنفيذي <b>بعد كتابة التقرير</b>». (بعض الحلول بتعطي «الخاتمة»، والكتاب بيقول التقرير كلو.)",
  "ref": {
   "url": "chapters/chapter-3-lesson.html#executive", "page": 51,
   "label": "الملخص التنفيذي"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "التقرير يستخدم فقرات موجزة:",
  "options": [
   "قصيرة",
   "طويلة",
   "متوسطة",
   "غير ذلك"
  ],
  "answerIndex": 0,
  "explanation": "قصيرة، وبنود وتعدادات.",
  "ref": {
   "url": "chapters/chapter-3-lesson.html#article", "page": 55,
   "label": "الفرق بين التقرير والمقال"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "من الأخطاء الشائعة في كتابة التقرير:",
  "options": [
   "الاستنتاجات والتوصيات المدعومة",
   "التقديم المدروس والمقروء بشكل جيد",
   "إدراج بيانات قديمة أو غير ذات صلة بالموضوع",
   "كل ما ذكر"
  ],
  "answerIndex": 2,
  "explanation": "صح.",
  "ref": {
   "url": "chapters/chapter-3-lesson.html#mistakes", "page": 54,
   "label": "الأخطاء الشائعة"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "الملخص التنفيذي يشتمل على:",
  "options": [
   "سياق العمل",
   "هدف التقرير",
   "النتائج الرئيسية",
   "كل ما ذكر"
  ],
  "answerIndex": 3,
  "explanation": "ومعهن الاستنتاجات والتوصيات.",
  "ref": {
   "url": "chapters/chapter-3-lesson.html#executive", "page": 51,
   "label": "الملخص التنفيذي"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "كم عدد الأقسام الرئيسية للتقرير حسب الكتاب؟",
  "options": [
   "5",
   "8",
   "10",
   "12"
  ],
  "answerIndex": 2,
  "explanation": "عشرة، منهن أربعة ضرورية.",
  "ref": {
   "url": "chapters/chapter-3-lesson.html#sections", "page": 49,
   "label": "الأقسام الرئيسية للتقرير"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "الأقسام الضرورية والأساسية في التقرير هي:",
  "options": [
   "عنوان الصفحة، المقدمة، العرض، الخاتمة والتوصيات",
   "كتاب الإحالة والملاحق",
   "جدول المحتويات والمراجع",
   "الملخص التنفيذي وقائمة الاختصارات"
  ],
  "answerIndex": 0,
  "explanation": "اللي عليهن علامة ⭐.",
  "ref": {
   "url": "chapters/chapter-3-lesson.html#sections", "page": 49,
   "label": "الأقسام الرئيسية للتقرير"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "كتاب الإحالة ضروري عندما يكون هناك داعٍ لإرسال التقرير بصيغة رسمية إلى المؤسسة التي كلّفت بإعداده.",
  "answer": true,
  "explanation": "صح.",
  "ref": {
   "url": "chapters/chapter-3-lesson.html#referral", "page": 49,
   "label": "كتاب الإحالة وعنوان الصفحة"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "أيّ مما يلي يجب أن يحتويه عنوان الصفحة؟",
  "options": [
   "عنوان التقرير",
   "التفاصيل الكاملة عن معدّ التقرير",
   "تاريخ إنجاز التقرير",
   "كل ما سبق"
  ],
  "answerIndex": 3,
  "explanation": "ومعهن تفاصيل اللي انعمل التقرير عنهم.",
  "ref": {
   "url": "chapters/chapter-3-lesson.html#referral", "page": 49,
   "label": "كتاب الإحالة وعنوان الصفحة"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "يمكن الاعتماد على برامج تحرير ومعالجة النصوص لتوليد جدول المحتويات.",
  "answer": true,
  "explanation": "صح.",
  "ref": {
   "url": "chapters/chapter-3-lesson.html#toc", "page": 50,
   "label": "جدول المحتويات والاختصارات"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "قائمة الاختصارات في التقرير تكون:",
  "options": [
   "أبجدية",
   "عشوائية",
   "حسب أهمية الاختصار",
   "مرتبة حسب الصفحات"
  ],
  "answerIndex": 0,
  "explanation": "قائمة أبجدية.",
  "ref": {
   "url": "chapters/chapter-3-lesson.html#toc", "page": 50,
   "label": "جدول المحتويات والاختصارات"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "الملخص التنفيذي هو نفسه المقدمة.",
  "answer": false,
  "explanation": "<b>بيختلف تماماً</b> عن المقدمة.",
  "ref": {
   "url": "chapters/chapter-3-lesson.html#executive", "page": 50,
   "label": "الملخص التنفيذي"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "يوضع الملخص التنفيذي غالباً:",
  "options": [
   "في مقدمة التقرير",
   "بعد الخاتمة",
   "ضمن الملاحق",
   "بعد المراجع"
  ],
  "answerIndex": 0,
  "explanation": "ليشوف طالب التقرير النتائج المجملة قبل التفاصيل.",
  "ref": {
   "url": "chapters/chapter-3-lesson.html#executive", "page": 51,
   "label": "الملخص التنفيذي"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "عند وصف الطريقة في العرض نستخدم صيغة:",
  "options": [
   "الفعل الماضي",
   "المضارع",
   "الأمر",
   "المستقبل"
  ],
  "answerIndex": 0,
  "explanation": "والنتائج كمان بالماضي.",
  "ref": {
   "url": "chapters/chapter-3-lesson.html#body", "page": 51,
   "label": "المقدمة والعرض"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "عند مناقشة النتائج وربطها بالأبحاث السابقة نستخدم صيغة:",
  "options": [
   "المضارع",
   "الماضي",
   "الأمر",
   "لا فرق"
  ],
  "answerIndex": 0,
  "explanation": "صح.",
  "ref": {
   "url": "chapters/chapter-3-lesson.html#body", "page": 51,
   "label": "المقدمة والعرض"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "يجب أن تكون التوصيات مستمدة منطقياً من عرض التقرير.",
  "answer": true,
  "explanation": "صح.",
  "ref": {
   "url": "chapters/chapter-3-lesson.html#conclusion", "page": 52,
   "label": "الخاتمة والتوصيات"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "القواميس ودوائر المعارف من المراجع التي تقدم معلومات عن:",
  "options": [
   "الألفاظ والمفاهيم",
   "الكيانات",
   "مصادر المعلومات",
   "الأشخاص فقط"
  ],
  "answerIndex": 0,
  "explanation": "صح.",
  "ref": {
   "url": "chapters/chapter-3-lesson.html#references", "page": 52,
   "label": "المراجع والملاحق"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "معاجم الأشخاص (التراجم) والمعاجم الجغرافية من المراجع التي تقدم معلومات عن:",
  "options": [
   "الكيانات",
   "الألفاظ والمفاهيم",
   "مصادر المعلومات",
   "الإحصاءات"
  ],
  "answerIndex": 0,
  "explanation": "صح.",
  "ref": {
   "url": "chapters/chapter-3-lesson.html#references", "page": 52,
   "label": "المراجع والملاحق"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "الببليوجرافيات والكشافات وقواعد البيانات من المراجع التي تقدم معلومات عن:",
  "options": [
   "مصادر المعلومات",
   "الكيانات",
   "الألفاظ والمفاهيم",
   "الأماكن"
  ],
  "answerIndex": 0,
  "explanation": "صح.",
  "ref": {
   "url": "chapters/chapter-3-lesson.html#references", "page": 53,
   "label": "المراجع والملاحق"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "أيّ مما يلي من نصائح كتابة تقرير سهل القراءة؟",
  "options": [
   "استخدام الكثير من المساحة البيضاء",
   "ترقيم كل صفحة",
   "استخدام لغة رسمية والابتعاد عن العامية",
   "كل ما سبق"
  ],
  "answerIndex": 3,
  "explanation": "صح.",
  "ref": {
   "url": "chapters/chapter-3-lesson.html#tips", "page": 54,
   "label": "نصائح لتقرير سهل القراءة"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "من الأخطاء الشائعة التركيز على مظهر التقرير أكثر من محتواه.",
  "answer": true,
  "explanation": "صح.",
  "ref": {
   "url": "chapters/chapter-3-lesson.html#mistakes", "page": 54,
   "label": "الأخطاء الشائعة"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "النص الذي ينقل مؤلفه من خلاله أحداثاً أو تفسيراً لسبب حدوثها دون إبداء رأي هو:",
  "options": [
   "التقرير",
   "المقال",
   "الرواية",
   "الخاطرة"
  ],
  "answerIndex": 0,
  "explanation": "رواية أحداث بحيادية تامة.",
  "ref": {
   "url": "chapters/chapter-3-lesson.html#article", "page": 54,
   "label": "الفرق بين التقرير والمقال"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "يستخدم المقال الرسومات (جداول ورسوم بيانية) كلما أمكن.",
  "answer": false,
  "explanation": "هاد <b>التقرير</b>، المقال نادراً.",
  "ref": {
   "url": "chapters/chapter-3-lesson.html#article", "page": 55,
   "label": "الفرق بين التقرير والمقال"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "أيّ مما يلي مشترك بين التقرير والمقال؟",
  "options": [
   "الخلو من الأخطاء المطبعية",
   "أن يتضمن مقدمة وعرضاً وخاتمة",
   "نمط رسمي وصيغة محددة",
   "كل ما سبق"
  ],
  "answerIndex": 3,
  "explanation": "صح.",
  "ref": {
   "url": "chapters/chapter-3-lesson.html#article", "page": 54,
   "label": "الفرق بين التقرير والمقال"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "جملة «وزّعتُ استبياناً على 50 طالباً» بتنكتب بأي جزء من العرض وبأي زمن؟",
  "options": [
   "الطريقة، بالماضي",
   "المناقشة، بالمضارع",
   "مراجعة الأدبيات، بالمضارع",
   "الخاتمة، بالمستقبل"
  ],
  "answerIndex": 0,
  "explanation": "الطريقة: شو عمل الكاتب وليش ووين، بصيغة الماضي.",
  "ref": {
   "url": "chapters/chapter-3-lesson.html#body", "page": 51,
   "label": "المقدمة والعرض"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "ريم حطّت نموذج الاستبيان كامل والجداول الخام بنهاية التقرير وأشارت إلها بالمتن. هالجزء اسمو:",
  "options": [
   "الملاحق",
   "المراجع",
   "الملخص التنفيذي",
   "كتاب الإحالة"
  ],
  "answerIndex": 0,
  "explanation": "الملاحق: المواد المفصّلة والتقنية بتطلع من المتن وبتنحط بالنهاية مع الإشارة إلها.",
  "ref": {
   "url": "chapters/chapter-3-lesson.html#references", "page": 53,
   "label": "المراجع والملاحق"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "جملة «برأيي المكتبة الإلكترونية كنز مهمل» مناسبة لتقرير.",
  "answer": false,
  "explanation": "التقرير بينقل الأحداث بحيادية بدون إبداء رأي؛ وجهة النظر مكانها المقال.",
  "ref": {
   "url": "chapters/chapter-3-lesson.html#article", "page": 54,
   "label": "الفرق بين التقرير والمقال"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "ريم كتبت تقرير بلا جدول محتويات ولا ملاحق ولا مراجع. حسب الكتاب، أي قسم ما كان فيها تستغنى عنه؟ (نمط امتحاني متكرر)",
  "options": [
   "المقدمة",
   "المراجع",
   "الملخص التنفيذي",
   "كتاب الإحالة"
  ],
  "answerIndex": 0,
  "explanation": "الأقسام الضرورية: <b>العنوان، المقدمة، العرض، الخاتمة</b>. المراجع والملخص التنفيذي وكتاب الإحالة اختيارية.",
  "ref": {
   "url": "chapters/chapter-3-lesson.html#sections",
   "page": 49,
   "label": "الأقسام الرئيسية للتقرير"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "من خصائص التقرير: (نمط امتحاني متكرر)",
  "options": [
   "بيقدّم معلومات",
   "غالباً بيليه توصيات أو ملاحق",
   "بيستخدم الرسومات قد ما فيه",
   "جميع ما سبق"
  ],
  "answerIndex": 3,
  "explanation": "التلاتة من عمود <b>التقرير</b> بالجدول 3-1 ← جميع ما سبق.",
  "ref": {
   "url": "chapters/chapter-3-lesson.html#article",
   "page": 55,
   "label": "الفرق بين التقرير والمقال"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "من خصائص المقال: (نمط امتحاني متكرر)",
  "options": [
   "نادراً ما بيستخدم رسومات",
   "بيحتاج قائمة مراجع وفهرس دايماً",
   "بيوصل الأفكار بفقرات متماسكة بدل البنود",
   "جميع ما سبق"
  ],
  "answerIndex": 3,
  "explanation": "التلاتة من عمود <b>المقال</b> بالجدول 3-1 ← جميع ما سبق.",
  "ref": {
   "url": "chapters/chapter-3-lesson.html#article",
   "page": 55,
   "label": "الفرق بين التقرير والمقال"
  }
 },
 {
  "origin": "bank",
  "type": "tf",
  "question": "التقرير ممكن القارئ يمسحه بسرعة ليدوّر على معلومة محددة، أما المقال فمن المفترض ينقرأ بعناية. (نمط امتحاني متكرر)",
  "answer": true,
  "explanation": "صح، حسب الجدول 3-1.",
  "ref": {
   "url": "chapters/chapter-3-lesson.html#article",
   "page": 55,
   "label": "الفرق بين التقرير والمقال"
  }
 },
 {
  "origin": "bank",
  "type": "tf",
  "question": "المقال بيستخدم عناوين مرقّمة وعناوين فرعية كتير، والتقرير بيستخدم الحد الأدنى من العناوين. (نمط امتحاني متكرر)",
  "answer": false,
  "explanation": "خطأ، بالعكس: <b>التقرير</b> عناوين مرقّمة وفرعية، و<b>المقال</b> الحد الأدنى من العناوين.",
  "ref": {
   "url": "chapters/chapter-3-lesson.html#article",
   "page": 55,
   "label": "الفرق بين التقرير والمقال"
  }
 }
];
