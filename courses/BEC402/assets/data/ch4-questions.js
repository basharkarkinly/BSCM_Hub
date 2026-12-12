/* BEC402 — بنك أسئلة الفصل 4: النظرية المعاصرة في تفضيلات المستهلك (مولّد من build.py) */
const CH4_POOL = [
 {book:1, 
  "origin": "bank",
  "type": "mcq",
  "question": "منحنيات السواء:",
  "options": [
   "لا تتقاطع",
   "محدّبة إزاء الأصل",
   "انحدارها سالب",
   "كل ما سبق"
  ],
  "answerIndex": 3,
  "explanation": "صح.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#axioms", "page": 83,
   "label": "مسلّمات التفضيلات ومنحنى السواء"
  }
 },
 {book:2, 
  "origin": "bank",
  "type": "mcq",
  "question": "بالنسبة لمستهلك يقتصر استهلاكه على سلعتين x وy، يعبَّر عن تكلفة الفرصة البديلة لاستهلاكه وحدة إضافية من x بمقدار ما يجب أن يضحّي به من y بـ:",
  "options": [
   "المعدل الحدي للإبدال",
   "أسعار x وy في السوق",
   "انحدار منحنى السواء الخاص بالمستهلك",
   "لا شيء مما سبق"
  ],
  "answerIndex": 1,
  "explanation": "حسب مفتاح الكتاب: بالسوق التضحية الفعلية بتتحدد بنسبة الأسعار؛ أما MRS فهو استعداد المستهلك الداخلي.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#feasible", "page": 101,
   "label": "المجموعة المجدية وخط الميزانية"
  }
 },
 {book:3, 
  "origin": "bank",
  "type": "mcq",
  "question": "إذا كان التركيبان A وB واقعين على ذات منحنى السواء، فإن المستهلك:",
  "options": [
   "يفضّل A على B",
   "يفضّل B على A",
   "يحصل على متعة متكافئة من استهلاك A أو B",
   "يعتبر أن السلع المكونة للتركيبين هي نفسها"
  ],
  "answerIndex": 2,
  "explanation": "سيّان.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#axioms", "page": 101,
   "label": "مسلّمات التفضيلات ومنحنى السواء"
  }
 },
 {book:4, 
  "origin": "bank",
  "type": "mcq",
  "question": "ليكن تابع المنفعة U(x, y) = 4x + 2y. التركيب (x = 3، y = 2) يعطي المستهلك نفس منفعة التركيب:",
  "options": [
   "(x = 2، y = 3)",
   "(x = 2، y = 4)",
   "(x = 2، y = 5)",
   "(x = 3، y = 3)"
  ],
  "answerIndex": 1,
  "explanation": "4×3 + 2×2 = 16، و4×2 + 2×4 = 16.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#monotonic", "page": 101,
   "label": "التحويلات الرتيبة الموجبة"
  }
 },
 {book:5, 
  "origin": "bank",
  "type": "mcq",
  "question": "ليكن تابع منفعة المستهلك U(x, y) = 4x + 2y. المعدل الحدي للإبدال لهذا المستهلك:",
  "options": [
   "يعتمد على قيم x وy",
   "دائماً صفر",
   "دائماً 2",
   "دائماً 4"
  ],
  "answerIndex": 2,
  "explanation": "MUx/MUy = 4/2 = 2 ثابت.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#mrs", "page": 102,
   "label": "المعدل الحدي للإبدال والمنافع الحدية"
  }
 },
 {book:6, 
  "origin": "bank",
  "type": "mcq",
  "question": "إذا كان تابع منفعة المستهلك U = √(xy) فإن المعدل الحدي للإبدال عند (x, y) = (5, 2) هو:",
  "options": [
   "0.4",
   "1.0",
   "2.5",
   "5.0"
  ],
  "answerIndex": 0,
  "explanation": "MRS = y/x = 2/5 = 0.4.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#mrs", "page": 104,
   "label": "المعدل الحدي للإبدال والمنافع الحدية"
  }
 },
 {book:7, 
  "origin": "bank",
  "type": "mcq",
  "question": "اختر تابع المنفعة الذي يمثّل ذات التفضيلات التي يعطيها التابع U = √(xy):",
  "options": [
   "U = 10√(xy)",
   "U = xy",
   "U = ln x + ln y",
   "كافة التوابع أعلاه تمثّل ذات التفضيلات"
  ],
  "answerIndex": 3,
  "explanation": "كلها تحويلات رتيبة موجبة.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#monotonic", "page": 91,
   "label": "التحويلات الرتيبة الموجبة"
  }
 },
 {book:8, 
  "origin": "bank",
  "type": "mcq",
  "question": "إذا كان تابع منفعة المستهلك U = x² + 2xy + y²، فإن منحنيات السواء هي:",
  "options": [
   "قطوع زائدة",
   "قطوع ناقصة",
   "دوائر يحيط بعضها ببعض",
   "خطوط مستقيمة"
  ],
  "answerIndex": 3,
  "explanation": "U = (x + y)² ← تحويل رتيب لـ x + y ← خطوط مستقيمة.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#monotonic", "page": 91,
   "label": "التحويلات الرتيبة الموجبة"
  }
 },
 {book:9, 
  "origin": "bank",
  "type": "mcq",
  "question": "أي توابع المنفعة الآتية يعبّر عن فكرة كون السلعتين x وy مكملتين تامتين؟",
  "options": [
   "U = √(xy)",
   "U = x + y",
   "U = |x − y|",
   "U = min(x, y)"
  ],
  "answerIndex": 3,
  "explanation": "صح.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#monotonic", "page": 102,
   "label": "التحويلات الرتيبة الموجبة"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "إذا كان منحنى السواء محدّباً إزاء الأصل فإن المعدل الحدي للإبدال:",
  "options": [
   "يتناقص مع إحلال x محل y",
   "يتناقص مع إحلال y محل x",
   "غير معرّف إلا في حالات خاصة",
   "يعتمد على نسبة x إلى y"
  ],
  "answerIndex": 0,
  "explanation": "صح.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#non-satiation", "page": 103,
   "label": "عدم الإشباع الكامل وتناقص MRS"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "إذا كان تابع المنفعة U = min(x, 3y) فإن التركيب (x = 3، y = 2) يعطي نفس منفعة التركيب:",
  "options": [
   "(x = 1، y = 3)",
   "(x = 2، y = 3)",
   "(x = 4، y = 1)",
   "(x = 4، y = 2)"
  ],
  "answerIndex": 2,
  "explanation": "min(3، 6) = 3 = min(4، 3).",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#monotonic", "page": 103,
   "label": "التحويلات الرتيبة الموجبة"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "أي توابع المنفعة التالية لا يتفق مع فكرة أن السلعتين تعطيان منافع حدية موجبة؟",
  "options": [
   "U = x²y",
   "U = x + y",
   "U = x√y",
   "U = x/y"
  ],
  "answerIndex": 3,
  "explanation": "زيادة y بتنقّص المنفعة.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#non-satiation", "page": 103,
   "label": "عدم الإشباع الكامل وتناقص MRS"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "اعتبرنا في مشكلة تعظيم المنفعة أن المستهلك ينفق كامل دخله. يعني ذلك أننا افترضنا أن:",
  "options": [
   "من المستحيل أن يدّخر",
   "المستهلك لم يصل للإشباع من كل السلع",
   "كافة السلع عادية",
   "الادخار مستحيل والمستهلك لم يصل للإشباع من كافة السلع"
  ],
  "answerIndex": 3,
  "explanation": "صح.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#feasible", "page": 103,
   "label": "المجموعة المجدية وخط الميزانية"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "المعدل الحدي للإبدال عند مستهلك هو 2 (يتخلى عن وحدتي عصير لقاء سندويشة إضافية). سعر السندويشة 400 والعصير 100. إذا رغب بزيادة منفعته فعليه أن:",
  "options": [
   "يشتري مزيداً من السندويش وأقل من العصير",
   "يشتري مزيداً من العصير وأقل من السندويش",
   "لا يغيّر طريقته الحالية",
   "يعيد النظر في تفضيلاته"
  ],
  "answerIndex": 1,
  "explanation": "MRS = 2 أقل من Px/Py = 4.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#maximization", "page": 104,
   "label": "تعظيم المنفعة والتوازن"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "المنفعة الحدية لسندويشة إضافية 10 ولزجاجة عصير إضافية 2. المعدل الحدي لإبدال العصير محل السندويش (عدد السندويشات المتخلى عنها لقاء عصيرة) هو:",
  "options": [
   "5",
   "2",
   "0.5",
   "0.2"
  ],
  "answerIndex": 3,
  "explanation": "2 ÷ 10.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#mrs", "page": 104,
   "label": "المعدل الحدي للإبدال والمنافع الحدية"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "إذا لم يحترم منحنى السواء فرضية تناقص المعدل الحدي للإبدال فإن:",
  "options": [
   "المستهلك لن يحاول تعظيم منفعته",
   "المستهلك لن يشتري أي وحدة من x",
   "تماس منحنى السواء مع خط الميزانية قد لا يعظّم المنفعة",
   "خط الميزانية لا يمكن أن يمس منحنى السواء"
  ],
  "answerIndex": 2,
  "explanation": "صح.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#non-satiation", "page": 104,
   "label": "عدم الإشباع الكامل وتناقص MRS"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "إن زيادة دخل الفرد بدون تغير في الأسعار النسبية يؤدي إلى:",
  "options": [
   "دوران خط الميزانية حول القاطع الأفقي",
   "انزياح منحنى السواء بعيداً عن الأصل",
   "انزياح خط الميزانية على التوازي بعيداً عن الأصل",
   "دوران خط الميزانية حول القاطع العمودي"
  ],
  "answerIndex": 2,
  "explanation": "صح.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#feasible", "page": 104,
   "label": "المجموعة المجدية وخط الميزانية"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "ميل خط الميزانية هو:",
  "options": [
   "Px/Py",
   "−Px/Py",
   "M/Py",
   "لا شيء مما سبق"
  ],
  "answerIndex": 1,
  "explanation": "صح.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#feasible", "page": 105,
   "label": "المجموعة المجدية وخط الميزانية"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "إذا انخفض سعر x فإن خط الميزانية سوف:",
  "options": [
   "ينزاح على التوازي بعيداً عن الأصل",
   "ينزاح على التوازي باتجاه الأصل",
   "يدور عكس عقارب الساعة حول القاطع الأفقي",
   "يدور عكس عقارب الساعة حول القاطع العمودي"
  ],
  "answerIndex": 3,
  "explanation": "القاطع الأفقي M/Px بيبعد، والعمودي ثابت.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#feasible", "page": 105,
   "label": "المجموعة المجدية وخط الميزانية"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "المعدل الحدي لإبدال الحذاء الرسمي محل الحذاء الرياضي ثابت (3 إلى 4)، والحذاءان بنفس السعر. المستهلك سوف:",
  "options": [
   "يشتري أحذية رياضية فقط",
   "يشتري أحذية رسمية فقط",
   "يشتري نفس العدد من النوعين",
   "يشتري دائماً 3 رسمية و4 رياضية"
  ],
  "answerIndex": 0,
  "explanation": "حسب مفتاح الكتاب: MRS ثابت (بدائل تامة) ← حل زاوية بسلعة وحدة.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#maximization", "page": 105,
   "label": "تعظيم المنفعة والتوازن"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "يتحقق توازن المستهلك بيانياً عند نقطة:",
  "options": [
   "تقاطع أعلى منحنى سواء مع محور السعر",
   "تماس أحد منحنيات السواء مع مستقيم الميزانية",
   "تقاطع أحد منحنيات السواء مع مستقيم الميزانية",
   "نقطة أخرى"
  ],
  "answerIndex": 1,
  "explanation": "تماس <b>أعلى</b> منحنى سواء ممكن مع خط الميزانية.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#maximization", "page": 95,
   "label": "تعظيم المنفعة والتوازن"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "يرتبط تقعّر منحنيات السواء نحو الأعلى (تحدّبها إزاء الأصل) بـ:",
  "options": [
   "تناقص المعدل الحدي للإبدال",
   "تناقص المعدل الحدي للإبدال بمعدل متزايد حصراً",
   "ثبات المعدل الحدي للإبدال",
   "خاصة أخرى"
  ],
  "answerIndex": 0,
  "explanation": "صح.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#non-satiation", "page": 87,
   "label": "عدم الإشباع الكامل وتناقص MRS"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "يمكن تعريف المعدل الحدي للإبدال في منحنيات السواء بأنه:",
  "options": [
   "القيمة المطلقة للنسبة بين تغير كمية السلعة الأولى وتغير كمية السلعة الثانية",
   "عدد الوحدات الواجب التخلي عنها من سلعة في سبيل رفع الدخل الحقيقي",
   "القيمة المطلقة لنسبة سعر سلعة إلى سعر سلعة أخرى",
   "قيمة أخرى"
  ],
  "answerIndex": 0,
  "explanation": "|dy/dx| على نفس منحنى السواء.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#non-satiation", "page": 89,
   "label": "عدم الإشباع الكامل وتناقص MRS"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "دخل مخصص للإنفاق 500 ليرة، سعر وحدة الملابس 100 ووحدة الغذاء 50. عدد الوحدات التي تحقق معادلة الميزانية:",
  "options": [
   "3 وحدات ملابس و4 وحدات غذاء",
   "5 وحدات ملابس ووحدتا غذاء",
   "10 وحدات غذاء ووحدة ملابس",
   "أخرى"
  ],
  "answerIndex": 0,
  "explanation": "300 + 200 = 500.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#feasible", "page": 93,
   "label": "المجموعة المجدية وخط الميزانية"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "في ظل ثبات بقية العوامل يؤدي ارتفاع الدخل الحقيقي إلى:",
  "options": [
   "دوران مستقيم الميزانية",
   "انزياح مستقيم الميزانية على التوازي باتجاه الأعلى",
   "انزياح مستقيم الميزانية على التوازي باتجاه المركز",
   "أثر آخر"
  ],
  "answerIndex": 1,
  "explanation": "صح.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#feasible", "page": 104,
   "label": "المجموعة المجدية وخط الميزانية"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "ينجم دوران خط الميزانية عن:",
  "options": [
   "ارتفاع أسعار جميع السلع بنفس النسبة",
   "انخفاض أسعار جميع السلع بنفس النسبة",
   "ارتفاع أو انخفاض سعر إحدى السلعتين مع ثبات الدخل وسعر الأخرى",
   "انخفاض الدخل"
  ],
  "answerIndex": 2,
  "explanation": "صح.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#feasible", "page": 104,
   "label": "المجموعة المجدية وخط الميزانية"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "ينجم انزياح خط الميزانية على التوازي عن:",
  "options": [
   "ارتفاع أسعار جميع السلع بنفس النسبة",
   "ثبات الدخل الاسمي مع انخفاض كافة الأسعار",
   "انخفاض الدخل الاسمي مع انخفاض كافة الأسعار بنسبة أعلى",
   "كل ما سبق"
  ],
  "answerIndex": 3,
  "explanation": "كل الحالات ما بتغيّر الأسعار النسبية فبيصير انزياح متوازي (لجوّا أو لبرّا).",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#feasible", "page": 104,
   "label": "المجموعة المجدية وخط الميزانية"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "يتحقق توازن المستهلك وفق النظرية الحديثة عند:",
  "options": [
   "تساوي المنافع الحدية للسلع منسوبة إلى أسعارها",
   "تماس أعلى منحنى سواء ممكن مع مستقيم الميزانية",
   "تساوي ميل مستقيم الميزانية مع ميل منحنى السواء",
   "كل ما سبق"
  ],
  "answerIndex": 3,
  "explanation": "صح.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#maximization", "page": 108,
   "label": "تعظيم المنفعة والتوازن"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "المصطلح «تمثيل بياني لكل المجموعات من السلع التي لو استهلكها المستهلك تعطيه نفس القدر من الإشباع» هو:",
  "options": [
   "منحنى السواء",
   "خط الميزانية",
   "خارطة السواء",
   "معدل الإحلال والإبدال"
  ],
  "answerIndex": 0,
  "explanation": "صح.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#axioms", "page": 83,
   "label": "مسلّمات التفضيلات ومنحنى السواء"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "تعود عدم إمكانية تقاطع منحنيي سواء إلى:",
  "options": [
   "فرضية عدم الإشباع الكامل",
   "فرضية التعدي في ترتيب المستهلك لخياراته",
   "تساوي الميل عبر كل منحنيات السواء",
   "سبب آخر"
  ],
  "answerIndex": 1,
  "explanation": "صح.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#axioms", "page": 83,
   "label": "مسلّمات التفضيلات ومنحنى السواء"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "يتم تحديد كميات السلع التي يختارها المستهلك وتحقق له أقصى إشباع من خلال:",
  "options": [
   "أسعار السلع",
   "الدخل",
   "تفضيلات المستهلك",
   "كل ما سبق"
  ],
  "answerIndex": 3,
  "explanation": "صح.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#maximization", "page": 96,
   "label": "تعظيم المنفعة والتوازن"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "بفرض ثبات بقية العوامل، يؤدي انخفاض الدخل النقدي للمستهلك إلى:",
  "options": [
   "انزياح خط الميزانية على التوازي باتجاه اليمين",
   "انزياح خط الميزانية على التوازي باتجاه اليسار",
   "دوران خط الميزانية",
   "أثر آخر"
  ],
  "answerIndex": 1,
  "explanation": "صح.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#feasible", "page": 104,
   "label": "المجموعة المجدية وخط الميزانية"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "ينجم انزياح خط الميزانية على التوازي نحو اليمين عن:",
  "options": [
   "ارتفاع الدخل النقدي مع ثبات كافة الأسعار",
   "انخفاض الدخل النقدي مع ثبات كافة الأسعار",
   "ارتفاع أو انخفاض سعر إحدى السلعتين",
   "غير ذلك"
  ],
  "answerIndex": 0,
  "explanation": "صح.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#feasible", "page": 104,
   "label": "المجموعة المجدية وخط الميزانية"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "يقصد بعدم الإشباع الكامل في التفضيلات أن:",
  "options": [
   "المستهلك يفضّل دوماً الأكثر على الأقل ولا يصل إلى حد الإشباع الكامل",
   "من الصعب إرضاء المستهلك مهما تم تخفيض السعر",
   "المستهلك يكتفي بسرعة",
   "منحنيات السواء دائرية"
  ],
  "answerIndex": 0,
  "explanation": "صح.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#non-satiation", "page": 86,
   "label": "عدم الإشباع الكامل وتناقص MRS"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "المسلّمة التي تقول إن تركيبين متطابقين يجب أن يعطيهما المستهلك نفس الرتبة هي:",
  "options": [
   "الانعكاسية",
   "التمام",
   "التعدي",
   "الاستمرار"
  ],
  "answerIndex": 0,
  "explanation": "صح.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#axioms", "page": 83,
   "label": "مسلّمات التفضيلات ومنحنى السواء"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "المسلّمة التي تُعد ضرورة رياضية فنية لنتمكن من استخدام التوابع الرياضية المستمرة هي:",
  "options": [
   "الاستمرار",
   "التمام",
   "الانعكاسية",
   "التعدي"
  ],
  "answerIndex": 0,
  "explanation": "صح.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#axioms", "page": 83,
   "label": "مسلّمات التفضيلات ومنحنى السواء"
  }
 },
 {
  "origin": "bank",
  "type": "tf",
  "question": "المجموعة المجدية تعبّر عن الدخل الحقيقي (القدرة الشرائية الحقيقية) للمستهلك.",
  "answer": true,
  "explanation": "صح.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#feasible", "page": 93,
   "label": "المجموعة المجدية وخط الميزانية"
  }
 },
 {
  "origin": "bank",
  "type": "tf",
  "question": "يمكن أن تكون منحنيات السواء دائرية.",
  "answer": false,
  "explanation": "عدم الإشباع الكامل بيستبعد المنحنيات الدائرية.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#non-satiation", "page": 86,
   "label": "عدم الإشباع الكامل وتناقص MRS"
  }
 },
 {
  "origin": "bank",
  "type": "tf",
  "question": "منحنيات السواء دوماً محدّبة نحو الأعلى أو مقعّرة إزاء الأصل.",
  "answer": false,
  "explanation": "هي <b>محدّبة إزاء الأصل</b> (مقعّرة نحو الأعلى).",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#non-satiation", "page": 87,
   "label": "عدم الإشباع الكامل وتناقص MRS"
  }
 },
 {
  "origin": "bank",
  "type": "tf",
  "question": "يقاس المعدل الحدي للإبدال بين السلعتين بنسبة سعر السلعة الأولى إلى سعر السلعة الثانية.",
  "answer": false,
  "explanation": "بيتقاس بالكمية اللي بتنقص من سلعة مقابل الكمية اللي بتزيد من التانية؛ وبيساوي نسبة الأسعار <b>بس عند التوازن</b>.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#mrs", "page": 104,
   "label": "المعدل الحدي للإبدال والمنافع الحدية"
  }
 },
 {
  "origin": "bank",
  "type": "tf",
  "question": "يعكس هبوط منحنى السواء تزايد المعدل الحدي للإبدال.",
  "answer": false,
  "explanation": "تحدّبو بيعكس <b>تناقص</b> المعدل الحدي للإبدال.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#non-satiation", "page": 87,
   "label": "عدم الإشباع الكامل وتناقص MRS"
  }
 },
 {
  "origin": "bank",
  "type": "tf",
  "question": "تساعد فرضية استمرار تفضيلات المستهلك في استخدام التوابع المستمرة في تمثيل المنفعة.",
  "answer": true,
  "explanation": "صح.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#axioms", "page": 83,
   "label": "مسلّمات التفضيلات ومنحنى السواء"
  }
 },
 {
  "origin": "bank",
  "type": "tf",
  "question": "يقصد بعدم الإشباع الكامل أنه من الصعب إرضاء المستهلك مهما تم تخفيض السعر.",
  "answer": false,
  "explanation": "معناه إنو المستهلك <b>ما بيوصل لحد الإشباع الكامل</b> والأكتر مفضّل.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#non-satiation", "page": 103,
   "label": "عدم الإشباع الكامل وتناقص MRS"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "في النظرية الحديثة لا يعدو مؤشر المنفعة عن كونه تمثيلاً لسلّم تفضيلات المستهلك.",
  "answer": true,
  "explanation": "منفعة ترتيبية.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#intro", "page": 81,
   "label": "تمهيد: المنفعة الترتيبية"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "المسلّمات الأربع الأولى (التمام، الانعكاسية، التعدي، الاستمرار) هي الشروط اللازمة والكافية لتمثيل التفضيلات بتابع منفعة.",
  "answer": true,
  "explanation": "صح.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#axioms", "page": 79,
   "label": "مسلّمات التفضيلات ومنحنى السواء"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "المسلّمتان الخامسة والسادسة ضروريتان لتمثيل تفضيلات المستهلك بتابع منفعة.",
  "answer": false,
  "explanation": "مو ضروريتين للتمثيل، بس ضروريتين للتحليل الرياضي والتعظيم المقيّد.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#axioms", "page": 86,
   "label": "مسلّمات التفضيلات ومنحنى السواء"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "يُعرَّف المعدل الحدي للإبدال MRSyx بأنه:",
  "options": [
   "سالب ميل منحنى السواء",
   "ميل خط الميزانية",
   "نسبة الأسعار دائماً",
   "المشتق الثاني لتابع المنفعة"
  ],
  "answerIndex": 0,
  "explanation": "−dy/dx على نفس المنحنى.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#non-satiation", "page": 87,
   "label": "عدم الإشباع الكامل وتناقص MRS"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "المعدل الحدي للإبدال يساوي نسبة المنفعة الحدية للسلعة X إلى المنفعة الحدية للسلعة Y.",
  "answer": true,
  "explanation": "MRSyx = MUx/MUy.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#mrs", "page": 89,
   "label": "المعدل الحدي للإبدال والمنافع الحدية"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "التابعان U = x²y² وU = x^½ y^½ يعبّران عن نفس التفضيلات لأن لهما نفس المعدل الحدي للإبدال ونفس الترتيب.",
  "answer": true,
  "explanation": "تحويل رتيب موجب.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#monotonic", "page": 91,
   "label": "التحويلات الرتيبة الموجبة"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "ضرب تابع المنفعة بعدد سالب يعطي تحويلاً رتيباً موجباً.",
  "answer": false,
  "explanation": "بيعكس الترتيب فما بيعتبر تحويل رتيب موجب.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#monotonic", "page": 91,
   "label": "التحويلات الرتيبة الموجبة"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "تابع المنفعة وحيد في ظل النظرية الرتبية للتفضيلات.",
  "answer": false,
  "explanation": "<b>غير وحيد</b>؛ وحيد بس لتحويل رتيب موجب.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#monotonic", "page": 91,
   "label": "التحويلات الرتيبة الموجبة"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "دخل المستهلك 60 ألفاً، وحدة الغذاء بألف ووحدة الثياب بألفين. أي التراكيب التالية أغلى مما يجب؟",
  "options": [
   "40 غذاء و20 ثياب",
   "40 غذاء و10 ثياب",
   "60 غذاء",
   "30 ثياب"
  ],
  "answerIndex": 0,
  "explanation": "80 ألف أكتر من الميزانية.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#feasible", "page": 93,
   "label": "المجموعة المجدية وخط الميزانية"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "إذا أنفق المستهلك كامل دخله على Y فإن أقصى ما يستطيع شراءه (القاطع العمودي):",
  "options": [
   "M/Py",
   "M/Px",
   "Px/Py",
   "M·Py"
  ],
  "answerIndex": 0,
  "explanation": "صح.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#feasible", "page": 94,
   "label": "المجموعة المجدية وخط الميزانية"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "في المسألة المحلولة U = x₁x₂ وP₁ = 10 وP₂ = 2 وM = 100، الكميات المثلى:",
  "options": [
   "x₁ = 5 و x₂ = 25",
   "x₁ = 10 و x₂ = 2",
   "x₁ = 25 و x₂ = 5",
   "x₁ = 50 و x₂ = 50"
  ],
  "answerIndex": 0,
  "explanation": "والمنفعة 125.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#lagrange", "page": 100,
   "label": "التعظيم المقيّد (لاغرانج)"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "عند التوازن يساوي المستهلك بين معدله الداخلي للمقايضة (MRS) والسعر النسبي في السوق.",
  "answer": true,
  "explanation": "صح.",
  "ref": {
   "url": "chapters/chapter-4-lesson.html#maximization", "page": 96,
   "label": "تعظيم المنفعة والتوازن"
  }
 }
];
