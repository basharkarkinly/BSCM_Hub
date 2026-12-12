/* بنك أسئلة الفصل 5 — GBS302 مهارات الحاسوب.
   origin:"bank" = من النماذج المحلولة وأسئلة الدورات (الإجابة محقّقة من الملخص)، origin:"gen" = مكتوب من محتوى المقرر. */
const CH5_POOL = [
 {
  "origin": "bank",
  "type": "tf",
  "question": "يمكن إيجاد خيار التراجع في برنامج Word ضمن مجموعة التحرير.",
  "answer": false,
  "explanation": "خطأ — التراجع Undo موجود بـ<b>شريط أدوات الوصول السريع</b> Quick Access Toolbar.",
  "ref": {
   "url": "chapters/chapter-5-lesson.html#interface", "page": 107,
   "label": "واجهة برنامج Word 2016"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "الشريط الذي يعرض الأوامر الأكثر استخداماً ويمكن تخصيصه بإضافة أوامر نستخدمها بشكل متكرر:",
  "options": [
   "شريط الحالة",
   "شريط أدوات الوصول السريع",
   "شريط العنوان",
   "المسطرة"
  ],
  "answerIndex": 1,
  "explanation": "Quick Access Toolbar.",
  "ref": {
   "url": "chapters/chapter-5-lesson.html#interface", "page": 97,
   "label": "واجهة برنامج Word 2016"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "خيار Ribbon Display Options الذي يُظهر علامات التبويب فقط دون الأوامر:",
  "options": [
   "Auto-hide Ribbon",
   "Show Tabs",
   "Show Tabs and Commands"
  ],
  "answerIndex": 1,
  "explanation": "Show Tabs = علامات التبويب بس.",
  "ref": {
   "url": "chapters/chapter-5-lesson.html#interface", "page": 97,
   "label": "واجهة برنامج Word 2016"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "تحتوي المجموعة Font ضمن علامة التبويب Home على أوامر تنسيق الخط كالحجم والنوع واللون.",
  "answer": true,
  "explanation": "صح ✔️ — الشريط Ribbon = علامات تبويب ← مجموعات ← أوامر.",
  "ref": {
   "url": "chapters/chapter-5-lesson.html#interface", "page": 98,
   "label": "واجهة برنامج Word 2016"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "تستخدم المسطرة Ruler في Word لـ:",
  "options": [
   "تغيير الهوامش والمسافات البادئة",
   "تكبير المستند",
   "التبديل بين المستندات",
   "عرض عدد الصفحات"
  ],
  "answerIndex": 0,
  "explanation": "المسطرة الأفقية والعمودية للهوامش والمسافات البادئة.",
  "ref": {
   "url": "chapters/chapter-5-lesson.html#interface", "page": 98,
   "label": "واجهة برنامج Word 2016"
  }
 },
 {
  "origin": "gen",
  "type": "fill",
  "question": "العلامة الوامضة التي توضح المكان الذي سيظهر فيه الحرف المكتوب التالي تسمى نقطة ______.",
  "acceptable": [
   "الإدراج",
   "الادراج",
   "Insertion"
  ],
  "explanation": "نقطة الإدراج Insertion pointer.",
  "ref": {
   "url": "chapters/chapter-5-lesson.html#interface", "page": 98,
   "label": "واجهة برنامج Word 2016"
  }
 },
 {
  "origin": "bank",
  "type": "tf",
  "question": "المستند هو عبارة عن ملف يتضمن مجموعة من الصفحات.",
  "answer": true,
  "explanation": "صح ✔️",
  "ref": {
   "url": "chapters/chapter-5-lesson.html#documents", "page": 99,
   "label": "إنشاء المستندات والقوالب"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "نوع من المستندات الجاهزة لغرض معين ويتضمن تنسيقاً معرّفاً مسبقاً للصفحة والخطوط والألوان:",
  "options": [
   "قالب الجداول الإلكترونية",
   "قالب معالج النصوص",
   "قالب برنامج العروض التقديمية"
  ],
  "answerIndex": 1,
  "explanation": "القالب Template في Word، متل قالب السيرة الذاتية Blue Grey Resume.",
  "ref": {
   "url": "chapters/chapter-5-lesson.html#documents", "page": 99,
   "label": "إنشاء المستندات والقوالب"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "اختصار إنشاء مستند جديد فارغ:",
  "options": [
   "Ctrl + O",
   "Ctrl + N",
   "Ctrl + W",
   "Ctrl + S"
  ],
  "answerIndex": 1,
  "explanation": "Ctrl + N = New.",
  "ref": {
   "url": "chapters/chapter-5-lesson.html#documents", "page": 99,
   "label": "إنشاء المستندات والقوالب"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "يمكن البحث في الإنترنت عن المزيد من القوالب عن طريق مربع Search for online templates.",
  "answer": true,
  "explanation": "صح ✔️",
  "ref": {
   "url": "chapters/chapter-5-lesson.html#documents", "page": 100,
   "label": "إنشاء المستندات والقوالب"
  }
 },
 {
  "origin": "bank",
  "type": "tf",
  "question": "يمكن عبر خيار حفظ باسم Save As حفظ مستند موجود مسبقاً تحت اسم جديد وموقع جديد وحذف المستند الأصلي.",
  "answer": false,
  "explanation": "خطأ — Save As بيحفظ نسخة جديدة <b>دون حذف الملف الأصلي</b>.",
  "ref": {
   "url": "chapters/chapter-5-lesson.html#save", "page": 100,
   "label": "الحفظ وصيغ الملفات والإغلاق والفتح"
  }
 },
 {
  "origin": "bank",
  "type": "tf",
  "question": "التنسيق الافتراضي لملف Word هو docx.",
  "answer": true,
  "explanation": "صح ✔️",
  "ref": {
   "url": "chapters/chapter-5-lesson.html#save", "page": 101,
   "label": "الحفظ وصيغ الملفات والإغلاق والفتح"
  }
 },
 {
  "origin": "bank",
  "type": "tf",
  "question": "تحفظ المستندات بصيغة PDF للحفاظ على التنسيقات والحفاظ على الملف من التعديل.",
  "answer": true,
  "explanation": "صح ✔️",
  "ref": {
   "url": "chapters/chapter-5-lesson.html#save", "page": 100,
   "label": "الحفظ وصيغ الملفات والإغلاق والفتح"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "صيغة تسمح بتبادل النصوص دون الاحتفاظ بأي من التنسيقات أو الصور المتوفرة:",
  "options": [
   "PDF",
   "docx",
   "txt"
  ],
  "answerIndex": 2,
  "explanation": "Plain text (txt).",
  "ref": {
   "url": "chapters/chapter-5-lesson.html#save", "page": 101,
   "label": "الحفظ وصيغ الملفات والإغلاق والفتح"
  }
 },
 {
  "origin": "bank",
  "type": "tf",
  "question": "اختصار إغلاق المستند دون إغلاق برنامج Word هو Ctrl + W.",
  "answer": true,
  "explanation": "صح ✔️ — أو File ← Close. أما إغلاق البرنامج كله فـAlt + F4.",
  "ref": {
   "url": "chapters/chapter-5-lesson.html#save", "page": 102,
   "label": "الحفظ وصيغ الملفات والإغلاق والفتح"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "اختصار Ctrl + W يسمح بـ:",
  "options": [
   "إغلاق برنامج معالجة النصوص",
   "إغلاق المستند دون إغلاق البرنامج",
   "فتح نافذة جديدة"
  ],
  "answerIndex": 1,
  "explanation": "Ctrl + W يسكّر المستند بس.",
  "ref": {
   "url": "chapters/chapter-5-lesson.html#save", "page": 101,
   "label": "الحفظ وصيغ الملفات والإغلاق والفتح"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "اختصار فتح مستند موجود سابقاً:",
  "options": [
   "Ctrl + O",
   "Ctrl + C",
   "Ctrl + N"
  ],
  "answerIndex": 0,
  "explanation": "O = Open.",
  "ref": {
   "url": "chapters/chapter-5-lesson.html#save", "page": 102,
   "label": "الحفظ وصيغ الملفات والإغلاق والفتح"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "الصيغة المناسبة لإرسال مستند لجهة تملك إصدارات أقدم من Word:",
  "options": [
   "Word 97-2003 (*.doc)",
   "Plain text (*.txt)",
   "Template (*.dotx)",
   "XPS"
  ],
  "answerIndex": 0,
  "explanation": "doc بيضمن الفتح بكل الإصدارات وظهور التنسيقات صح.",
  "ref": {
   "url": "chapters/chapter-5-lesson.html#save", "page": 100,
   "label": "الحفظ وصيغ الملفات والإغلاق والفتح"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "لاحقة ملف القالب في Word:",
  "options": [
   "docx",
   "dotx",
   "rtf",
   "xps"
  ],
  "answerIndex": 1,
  "explanation": "Template = dotx.",
  "ref": {
   "url": "chapters/chapter-5-lesson.html#save", "page": 101,
   "label": "الحفظ وصيغ الملفات والإغلاق والفتح"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "صيغة تحتفظ بجميع التنسيقات ويمكن قراءتها من قبل العديد من برامج معالجة النصوص:",
  "options": [
   "Rich Text Format (rtf)",
   "Plain text (txt)",
   "XPS",
   "doc"
  ],
  "answerIndex": 0,
  "explanation": "RTF.",
  "ref": {
   "url": "chapters/chapter-5-lesson.html#save", "page": 101,
   "label": "الحفظ وصيغ الملفات والإغلاق والفتح"
  }
 },
 {book:1, "origin": "gen",
  "type": "tf",
  "question": "لإغلاق برنامج Word بالكامل نستخدم الاختصار Ctrl + W.",
  "answer": false,
  "explanation": "خطأ — Ctrl + W بيسكّر المستند بس. البرنامج كله بزر Close أو <b>Alt + F4</b>.",
  "ref": {
   "url": "chapters/chapter-5-lesson.html#save", "page": 101,
   "label": "الحفظ وصيغ الملفات والإغلاق والفتح"
  }
 },
 {
  "origin": "bank",
  "type": "tf",
  "question": "اختصار التبديل بين اللغات في برنامج Word هو Alt + Ctrl.",
  "answer": false,
  "explanation": "خطأ — <b>Alt + Shift</b> للتبديل بين اللغات المثبتة.",
  "ref": {
   "url": "chapters/chapter-5-lesson.html#typing", "page": 103,
   "label": "إدخال النص وأنماط الكتابة"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "اختصار التبديل بين اللغات المثبتة على الحاسوب أثناء الكتابة في Word:",
  "options": [
   "Alt + Shift",
   "Alt + Ctrl",
   "Ctrl + Shift"
  ],
  "answerIndex": 0,
  "explanation": "Alt + Shift.",
  "ref": {
   "url": "chapters/chapter-5-lesson.html#typing", "page": 103,
   "label": "إدخال النص وأنماط الكتابة"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "نمط الكتابة الذي يكتب النص الجديد فوق النص القديم ويحذفه:",
  "options": [
   "الإدراج Insert",
   "الكتابة الفوقية Overtype"
  ],
  "answerIndex": 1,
  "explanation": "Overtype بيحذف القديم. Insert هو الافتراضي وبيزيح النص بلا حذف.",
  "ref": {
   "url": "chapters/chapter-5-lesson.html#typing", "page": 104,
   "label": "إدخال النص وأنماط الكتابة"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "نمط الإدراج Insert هو الوضع الافتراضي للكتابة في Word.",
  "answer": true,
  "explanation": "صح ✔️",
  "ref": {
   "url": "chapters/chapter-5-lesson.html#typing", "page": 104,
   "label": "إدخال النص وأنماط الكتابة"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "لإدراج رمز مثل © أو ® ننتقل إلى:",
  "options": [
   "Home ← Font",
   "Insert ← Symbols ← Symbol",
   "View ← Zoom",
   "File ← Options"
  ],
  "answerIndex": 1,
  "explanation": "Insert ← Symbols.",
  "ref": {
   "url": "chapters/chapter-5-lesson.html#typing", "page": 103,
   "label": "إدخال النص وأنماط الكتابة"
  }
 },
 {
  "origin": "gen",
  "type": "fill",
  "question": "نضغط مفتاح ______ للبدء بفقرة جديدة أو لإدخال سطر فارغ.",
  "acceptable": [
   "Enter",
   "enter",
   "الإدخال"
  ],
  "explanation": "Enter = فقرة جديدة.",
  "ref": {
   "url": "chapters/chapter-5-lesson.html#typing", "page": 103,
   "label": "إدخال النص وأنماط الكتابة"
  }
 },
 {
  "origin": "bank",
  "type": "tf",
  "question": "لتحديد كلمة ننقر ثلاث مرات متتالية.",
  "answer": false,
  "explanation": "خطأ — الكلمة بـ<b>نقرة مزدوجة</b>. التلات نقرات للفقرة.",
  "ref": {
   "url": "chapters/chapter-5-lesson.html#select", "page": 105,
   "label": "تحديد النصوص"
  }
 },
 {
  "origin": "bank",
  "type": "tf",
  "question": "اختصار Ctrl + A يقوم بتحديد المستند كاملاً.",
  "answer": true,
  "explanation": "صح ✔️ — أو Home ← Editing ← Select ← Select All.",
  "ref": {
   "url": "chapters/chapter-5-lesson.html#select", "page": 105,
   "label": "تحديد النصوص"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "من أجل تحديد فقرة نقوم بـ:",
  "options": [
   "تحريك المؤشر على هامش الفقرة نفسها",
   "النقر المزدوج على الفقرة نفسها",
   "النقر ثلاث مرات متتالية على الفقرة نفسها"
  ],
  "answerIndex": 2,
  "explanation": "تلات نقرات، أو نقر مزدوج على الهامش الأيمن.",
  "ref": {
   "url": "chapters/chapter-5-lesson.html#select", "page": 105,
   "label": "تحديد النصوص"
  }
 },
 {book:5, "origin": "bank",
  "type": "mcq",
  "question": "لتحديد ...: انقر ثلاث مرات متتالية على الفقرة نفسها، أو انقر نقراً مزدوجاً على الهامش الأيمن من المستند:",
  "options": [
   "فقرة",
   "كلمة",
   "سطر",
   "جملة"
  ],
  "answerIndex": 0,
  "explanation": "هاد تحديد الفقرة.",
  "ref": {
   "url": "chapters/chapter-5-lesson.html#select", "page": 105,
   "label": "تحديد النصوص"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "لتحديد جملة في Word:",
  "options": [
   "نقر مزدوج على الجملة",
   "الضغط مع الاستمرار على Ctrl مع النقر بأي مكان من الجملة",
   "ثلاث نقرات",
   "Ctrl + A"
  ],
  "answerIndex": 1,
  "explanation": "الجملة = Ctrl + نقرة.",
  "ref": {
   "url": "chapters/chapter-5-lesson.html#select", "page": 105,
   "label": "تحديد النصوص"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "لتحديد سطر في Word:",
  "options": [
   "نقر مزدوج على السطر",
   "تحريك المؤشر إلى هامش السطر حتى يصبح سهماً أبيض ثم النقر",
   "Ctrl + نقرة",
   "Shift + Enter"
  ],
  "answerIndex": 1,
  "explanation": "من الهامش بالسهم الأبيض.",
  "ref": {
   "url": "chapters/chapter-5-lesson.html#select", "page": 105,
   "label": "تحديد النصوص"
  }
 },
 {
  "origin": "bank",
  "type": "tf",
  "question": "Replace All يفيد باستبدال جميع النصوص المحددة.",
  "answer": true,
  "explanation": "صح ✔️",
  "ref": {
   "url": "chapters/chapter-5-lesson.html#edit", "page": 108,
   "label": "النسخ والتراجع والبحث والاستبدال والحذف"
  }
 },
 {
  "origin": "bank",
  "type": "tf",
  "question": "يمكننا حذف حرف أو كلمة دون تحديدها باستخدام مفاتيح مثل Backspace و Delete و Ctrl + Backspace.",
  "answer": true,
  "explanation": "صح ✔️ — حسب المقرر. (النماذج المحلولة كاتبة «لا يمكننا»، والمرجع هو المقرر.)",
  "ref": {
   "url": "chapters/chapter-5-lesson.html#edit", "page": 109,
   "label": "النسخ والتراجع والبحث والاستبدال والحذف"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "من أجل حذف الحرف بعد المؤشر نقوم بالضغط على مفتاح:",
  "options": [
   "Backspace",
   "Delete",
   "Ctrl + Backspace",
   "Ctrl + Delete"
  ],
  "answerIndex": 1,
  "explanation": "Delete للحرف بعد المؤشر، Backspace للحرف قبله.",
  "ref": {
   "url": "chapters/chapter-5-lesson.html#edit", "page": 109,
   "label": "النسخ والتراجع والبحث والاستبدال والحذف"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "من أجل حذف الكلمة من المؤشر حتى بداية الكلمة نقوم بالضغط على:",
  "options": [
   "Backspace",
   "Delete",
   "Ctrl + Backspace",
   "Ctrl + Delete"
  ],
  "answerIndex": 2,
  "explanation": "Ctrl + Backspace لبداية الكلمة، Ctrl + Delete لنهايتها.",
  "ref": {
   "url": "chapters/chapter-5-lesson.html#edit", "page": 109,
   "label": "النسخ والتراجع والبحث والاستبدال والحذف"
  }
 },
 {
  "origin": "bank",
  "type": "tf",
  "question": "ضع مؤشر الكتابة في نهاية الفقرة الأولى ثم اضغط مفتاح الحذف Delete فيتم سحب الفقرة الثانية ودمجها مع الفقرة الأولى.",
  "answer": true,
  "explanation": "صح ✔️ — لأن Delete بيحذف اللي بعد المؤشر (علامة نهاية الفقرة).",
  "ref": {
   "url": "chapters/chapter-5-lesson.html#edit", "page": 109,
   "label": "النسخ والتراجع والبحث والاستبدال والحذف"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "اختصار التراجع Undo:",
  "options": [
   "Ctrl + Y",
   "Ctrl + Z",
   "Ctrl + U",
   "Ctrl + R"
  ],
  "answerIndex": 1,
  "explanation": "Ctrl + Z تراجع، Ctrl + Y إعادة Redo.",
  "ref": {
   "url": "chapters/chapter-5-lesson.html#edit", "page": 106,
   "label": "النسخ والتراجع والبحث والاستبدال والحذف"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "اختصار مربع حوار البحث والاستبدال في Word:",
  "options": [
   "Ctrl + F",
   "Ctrl + H",
   "Ctrl + R",
   "Ctrl + E"
  ],
  "answerIndex": 1,
  "explanation": "Ctrl + H استبدال، Ctrl + F بحث.",
  "ref": {
   "url": "chapters/chapter-5-lesson.html#edit", "page": 107,
   "label": "النسخ والتراجع والبحث والاستبدال والحذف"
  }
 },
 {
  "origin": "gen",
  "type": "fill",
  "question": "اختصار الإعادة Redo في Word هو Ctrl + ______.",
  "acceptable": [
   "Y",
   "y"
  ],
  "explanation": "Ctrl + Y.",
  "ref": {
   "url": "chapters/chapter-5-lesson.html#edit", "page": 106,
   "label": "النسخ والتراجع والبحث والاستبدال والحذف"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "نسخ النصوص يعني نقل النص نفسه من مكان إلى آخر.",
  "answer": false,
  "explanation": "خطأ — النسخ بيعمل <b>نسخة تانية</b>. نقل النص نفسه هو القص Cut.",
  "ref": {
   "url": "chapters/chapter-5-lesson.html#edit", "page": 106,
   "label": "النسخ والتراجع والبحث والاستبدال والحذف"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "من أنواع عرض برنامج معالج النصوص التي لا تعرض التنسيقات المتقدمة كحدود الصفحة والترويسات والتذييلات والصور:",
  "options": [
   "تخطيط الطباعة",
   "وضع القراءة",
   "المسودة"
  ],
  "answerIndex": 2,
  "explanation": "المسودة Draft.",
  "ref": {
   "url": "chapters/chapter-5-lesson.html#views", "page": 110,
   "label": "طرق عرض المستند والنوافذ"
  }
 },
 {
  "origin": "bank",
  "type": "tf",
  "question": "يمكننا استعراض نفس المستند في أكثر من نافذة.",
  "answer": true,
  "explanation": "صح ✔️",
  "ref": {
   "url": "chapters/chapter-5-lesson.html#views", "page": 111,
   "label": "طرق عرض المستند والنوافذ"
  }
 },
 {
  "origin": "bank",
  "type": "tf",
  "question": "تبديل النوافذ Switch Windows يفيد التنقل بين المستندات المفتوحة.",
  "answer": true,
  "explanation": "صح ✔️ — View ← Window ← Switch Windows.",
  "ref": {
   "url": "chapters/chapter-5-lesson.html#views", "page": 112,
   "label": "طرق عرض المستند والنوافذ"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "طريقة العرض التي تعرض المستند كما سيظهر على الصفحة المطبوعة:",
  "options": [
   "Read Mode",
   "Print Layout",
   "Web Layout",
   "Draft"
  ],
  "answerIndex": 1,
  "explanation": "Print Layout = تخطيط الطباعة.",
  "ref": {
   "url": "chapters/chapter-5-lesson.html#views", "page": 110,
   "label": "طرق عرض المستند والنوافذ"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "طريقة العرض المستخدمة عند إنشاء صفحات الويب:",
  "options": [
   "Outline",
   "Web Layout",
   "Read Mode",
   "Draft"
  ],
  "answerIndex": 1,
  "explanation": "Web Layout بيعرضه متل المتصفح.",
  "ref": {
   "url": "chapters/chapter-5-lesson.html#views", "page": 110,
   "label": "طرق عرض المستند والنوافذ"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "لاستعراض جزأين من المستند بنفس الوقت مع إمكانية التعديل نستخدم الأمر:",
  "options": [
   "Switch Windows",
   "Split",
   "Zoom",
   "New Window"
  ],
  "answerIndex": 1,
  "explanation": "View ← Window ← Split، والإلغاء Remove Split.",
  "ref": {
   "url": "chapters/chapter-5-lesson.html#views", "page": 111,
   "label": "طرق عرض المستند والنوافذ"
  }
 },
 {book:2, "origin": "bank",
  "type": "tf",
  "question": "طريقة عرض «تخطيط ويب Web Layout» تعرض المستند كما سيظهر على متصفح الويب.",
  "explanation": "صح.",
  "answer": true,
  "ref": {
   "url": "chapters/chapter-5-lesson.html#views", "page": 110,
   "label": "طرق عرض المستند"
  }
 },
 {book:3, "origin": "bank",
  "type": "tf",
  "question": "البحث هو نفسه الاستبدال.",
  "explanation": "خطأ: البحث Find (Ctrl + F) بيلاقي النص بس، أما الاستبدال Replace (Ctrl + H) فبيلاقيه وبيبدّله.",
  "answer": false,
  "ref": {
   "url": "chapters/chapter-5-lesson.html#edit", "page": 108,
   "label": "تحرير النصوص"
  }
 },
 {book:4, "origin": "bank",
  "type": "mcq",
  "question": "للتنقل بين المستندات المفتوحة في Word نتبع المسار:",
  "explanation": "المسار الصحيح: View ← Window ← Switch Windows.",
  "options": [
   "عرض View ← المجموعة عرض Show ← تبديل النوافذ Switch Windows",
   "الصفحة الرئيسية Home ← المجموعة النافذة Window ← تبديل النوافذ",
   "عرض View ← المجموعة النافذة Window ← تبديل النوافذ Switch Windows",
   "جميع ما سبق"
  ],
  "answerIndex": 2,
  "ref": {
   "url": "chapters/chapter-5-lesson.html#views", "page": 112,
   "label": "طرق عرض المستند"
  }
 },
 {book:6, "origin": "bank",
  "type": "mcq",
  "question": "شريط الحالة في Word:",
  "explanation": "شريط الحالة بأسفل النافذة: معلومات المستند + التكبير/التصغير + طرق العرض. (أ = نقطة الإدراج، ج = منطقة العمل.)",
  "options": [
   "يوضح المكان الذي سيظهر فيه الحرف المكتوب التالي (المؤشر الوامض)",
   "يعطي معلومات حول المستند المفتوح وأدوات التكبير والتصغير وطرق عرض المستند",
   "مساحة العمل الرئيسية التي تعرض المستند الحالي"
  ],
  "answerIndex": 1,
  "ref": {
   "url": "chapters/chapter-5-lesson.html#interface", "page": 98,
   "label": "بيئة عمل Word"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "بدك تستبدل كلمة بكل مستند Word دفعة وحدة:",
  "options": [
   "Ctrl + H ثم Replace All",
   "Ctrl + F ثم Find Next",
   "Ctrl + Z",
   "Ctrl + R"
  ],
  "answerIndex": 0,
  "explanation": "Ctrl + H بيفتح الاستبدال، وReplace All بيبدّل الكل.",
  "ref": {
   "url": "chapters/chapter-5-lesson.html#edit", "page": 108,
   "label": "البحث والاستبدال"
  }
 }
];
