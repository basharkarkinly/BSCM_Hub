/* بنك أسئلة الفصل 7 — تصميم البحوث الوصفية (الملاحظة).
   origin:"bank" = أصله من أسئلة الدورات السابقة (الإجابة محقّقة من نص المقرر)، origin:"gen" = مولّد من محتوى المقرر. */
const CH7_POOL = [
 {book:3, "origin": "bank",
  "type": "tf",
  "question": "في الملاحظة غير المنتظمة، يحدد الباحث بشكل واضح السلوك الذي يرغب في ملاحظته والأساليب التي تقيس هذه السلوكيات.",
  "explanation": "خطأ — هاد وصف الملاحظة المنتظمة. غير المنتظمة هي مراقبة كل جوانب الظاهرة بدون تحديد تفاصيل مسبقاً.",
  "answer": false,
  "ref": {
   "url": "chapters/chapter-7-lesson.html#structure-types", "page": 143,
   "label": "المنتظمة وغير المنتظمة"
  }
 },
 {
  "origin": "bank",
  "type": "tf",
  "question": "من سلبيات الملاحظة أنها قد تكون غير أخلاقية بسبب مراقبة سلوك الناس دون معرفتهم.",
  "explanation": "صحيح — هاد فعلاً من أهم عيوب المالحظة، خصوصاً الخفية منها.",
  "answer": true,
  "ref": {
   "url": "chapters/chapter-7-lesson.html#obs-vs-survey", "page": 154,
   "label": "الملاحظة مقابل الاستقصاء"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "من خصائص الملاحظة الشخصية:",
  "explanation": "الملاحظة الشخصية منخفضة التكلفة، أكثر مصداقية، وأسرع من أساليب أخرى مثل استقصاء المستجوبين.",
  "options": [
   "منخفضة التكلفة فقط",
   "أكثر مصداقية فقط",
   "أسرع من الاستقصاء فقط",
   "كل ما سبق صحيح"
  ],
  "answerIndex": 3,
  "ref": {
   "url": "chapters/chapter-7-lesson.html#methods", "page": 148,
   "label": "أساليب تنفيذ الملاحظة"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "أي مما يلي ليس من أدوات الملاحظة؟",
  "explanation": "الاستبيان أداة استقصاء، مش أداة ملاحظة. أدوات الملاحظة: تحليل الأثر، تحليل المحتوى، المراجعة، الملاحظة الآلية، الملاحظة الشخصية.",
  "options": [
   "الاستبيان",
   "المراجعة",
   "الملاحظة الآلية",
   "تحليل الأثر"
  ],
  "answerIndex": 0,
  "ref": {
   "url": "chapters/chapter-7-lesson.html#methods", "page": 148,
   "label": "أساليب تنفيذ الملاحظة"
  }
 },
 {
  "origin": "bank",
  "type": "tf",
  "question": "الملاحظة الميكانيكية تستخدم أدوات آلية بدلاً من الأفراد لتسجيل الظاهرة موضوع الدراسة.",
  "explanation": "صحيح — مثل الكاميرات وعدادات الزوار وأجهزة مراقبة العين.",
  "answer": true,
  "ref": {
   "url": "chapters/chapter-7-lesson.html#methods", "page": 148,
   "label": "أساليب تنفيذ الملاحظة"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "ملاحظة أحداث مفتعلة (اصطناعية) تعني:",
  "explanation": "هيك بالضبط التعريف — بيئة مُجهّزة مش طبيعية، لتسهيل المراقبة والتحكم.",
  "options": [
   "مراقبة السلوك في بيئته الطبيعية الحقيقية",
   "مراقبة سلوك الأفراد أو الظاهرة في جو اصطناعي غير حقيقي",
   "تسجيل السلوك عبر أدوات آلية فقط بدون تدخل بشري",
   "سؤال الأفراد مباشرة عن سلوكهم بدل مراقبتهم"
  ],
  "answerIndex": 1,
  "ref": {
   "url": "chapters/chapter-7-lesson.html#occurrence-types", "page": 146,
   "label": "حقيقية أو اصطناعية"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "الملاحظة غير المنتظمة هي:",
  "explanation": "تناسب الحالات اللي المشكلة فيها مو محددة بدقة، وتحتاج مرونة أكبر بالمراقبة.",
  "options": [
   "مراقبة كافة جوانب الظاهرة المرتبطة بالمشكلة دون تحديد تفاصيل مسبقاً",
   "تحديد السلوك المطلوب مراقبته بدقة مسبقاً وأساليب قياسه",
   "مقابلة المستجوبين مباشرة بدل مراقبتهم",
   "استخدام أدوات آلية حصراً لتسجيل السلوك"
  ],
  "answerIndex": 0,
  "ref": {
   "url": "chapters/chapter-7-lesson.html#structure-types", "page": 143,
   "label": "المنتظمة وغير المنتظمة"
  }
 },
 {
  "origin": "bank",
  "type": "tf",
  "question": "الملاحظة والاستقصاء أسلوبان يكمّلان بعضهما البعض، وليسا متنافسين.",
  "explanation": "صحيح — الأفضل النظر للملاحظة كمكمّلة للاستقصاء، مش بديلة عنه.",
  "answer": true,
  "ref": {
   "url": "chapters/chapter-7-lesson.html#obs-vs-survey", "page": 158,
   "label": "الملاحظة مقابل الاستقصاء"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "تحليل الأثر هو أسلوب الملاحظة الذي:",
  "explanation": "مثال كلاسيكي: قياس استهلاك الكحول من خلال عدد العبوات الفارغة.",
  "options": [
   "يراقب السلوك مباشرة وقت حدوثه",
   "يوزع استبياناً على عينة كبيرة",
   "يستخدم أدوات آلية لتسجيل مستمر لسلوك مستمر",
   "يجمع البيانات بناءً على آثار أو بقايا مادية أو أدلة على سلوك سابق"
  ],
  "answerIndex": 3,
  "ref": {
   "url": "chapters/chapter-7-lesson.html#methods", "page": 151,
   "label": "أساليب تنفيذ الملاحظة"
  }
 },
 {book:1, "origin": "bank",
  "type": "tf",
  "question": "مراقبة سلوك الأفراد بجو اصطناعي غير حقيقي تسمى ملاحظة أحداث مفتعلة.",
  "answer": true,
  "explanation": "صحيح.",
  "ref": {
   "url": "chapters/chapter-7-lesson.html#occurrence-types", "page": 146,
   "label": "حقيقية أو اصطناعية"
  }
 },
 {book:2, "origin": "bank",
  "type": "tf",
  "question": "من أمثلة الملاحظة الخفية مراقبة بعض الشركات أداء الموظفين على الحاسب ببرامج خاصة.",
  "answer": true,
  "explanation": "صحيح.",
  "ref": {
   "url": "chapters/chapter-7-lesson.html#awareness-types", "page": 145,
   "label": "الخفية والعلنية"
  }
 },
 {
  "origin": "bank",
  "type": "tf",
  "question": "في الملاحظة غير المنتظمة يحدد الباحث بوضوح السلوك المراد مراقبته وأساليب قياسه.",
  "answer": false,
  "explanation": "خطأ: هذا وصف المنتظمة.",
  "ref": {
   "url": "chapters/chapter-7-lesson.html#structure-types", "page": 143,
   "label": "المنتظمة وغير المنتظمة"
  }
 },
 {book:4, "origin": "bank",
  "type": "tf",
  "question": "الملاحظة غير المنتظمة يراقب فيها الباحث كل الجوانب التي تبدو مرتبطة بالمشكلة.",
  "answer": true,
  "explanation": "صحيح.",
  "ref": {
   "url": "chapters/chapter-7-lesson.html#structure-types", "page": 143,
   "label": "المنتظمة وغير المنتظمة"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "من خلال الملاحظة الشخصية يتم:",
  "options": [
   "استخدام أدوات آلية بدلاً من الأفراد",
   "أسلوب منخفض التكلفة وأكثر مصداقية وأسرع من الاستقصاء",
   "مراقبة علنية متفق عليها مسبقاً دائماً",
   "مراقبة خفية دائماً"
  ],
  "answerIndex": 1,
  "explanation": "هذه ميزات الملاحظة الشخصية.",
  "ref": {
   "url": "chapters/chapter-7-lesson.html#methods", "page": 148,
   "label": "أساليب تنفيذ الملاحظة"
  }
 },
 {book:7, 
  "origin": "bank",
  "type": "mcq",
  "question": "المقارنة بين الملاحظة والاستقصاء:",
  "options": [
   "الملاحظة أدق دائماً",
   "الاستقصاء أفضل دائماً",
   "أسلوبان يكمل بعضهما بعضاً",
   "الأسلوبان غير دقيقين"
  ],
  "answerIndex": 2,
  "explanation": "مكملان لا منافسان.",
  "ref": {
   "url": "chapters/chapter-7-lesson.html#obs-vs-survey", "page": 158,
   "label": "الملاحظة مقابل الاستقصاء"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "الملاحظة تسمح للباحث بقياس السلوك الفعلي بدل سؤال الناس عنه.",
  "answer": true,
  "explanation": "صحيح.",
  "ref": {
   "url": "chapters/chapter-7-lesson.html#obs-vs-survey", "page": 153,
   "label": "الملاحظة مقابل الاستقصاء"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "الملاحظة قادرة على تحديد دوافع السلوك ومعتقدات الأفراد.",
  "answer": false,
  "explanation": "خطأ: لا تحدد الأسباب والدوافع.",
  "ref": {
   "url": "chapters/chapter-7-lesson.html#obs-vs-survey", "page": 154,
   "label": "الملاحظة مقابل الاستقصاء"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "يسمى تحيز الباحث القائم بالملاحظة الإدراك الاختياري.",
  "answer": true,
  "explanation": "صحيح.",
  "ref": {
   "url": "chapters/chapter-7-lesson.html#obs-vs-survey", "page": 154,
   "label": "الملاحظة مقابل الاستقصاء"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "أي من التالي من عيوب الملاحظة؟",
  "options": [
   "تقليل التحيز",
   "قياس السلوك الفعلي",
   "الأنسب لسلوك قصير المدة",
   "قد تكون غير أخلاقية عند المراقبة دون علم"
  ],
  "answerIndex": 3,
  "explanation": "المراقبة دون معرفة الناس إشكال أخلاقي.",
  "ref": {
   "url": "chapters/chapter-7-lesson.html#obs-vs-survey", "page": 154,
   "label": "الملاحظة مقابل الاستقصاء"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "الملاحظة الخفية تُنفذ بواسطة:",
  "options": [
   "مجموعة تركيز",
   "استبيان",
   "مقابلة معمقة",
   "مرآة عاكسة أو كاميرا خفية أو برامج مراقبة"
  ],
  "answerIndex": 3,
  "explanation": "هذه أدواتها.",
  "ref": {
   "url": "chapters/chapter-7-lesson.html#awareness-types", "page": 144,
   "label": "الخفية والعلنية"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "في الملاحظة الخفية يتصرف الأفراد بشكل مختلف لأنهم يعلمون بالمراقبة.",
  "answer": false,
  "explanation": "خطأ: في الخفية لا يعلمون بالمراقبة فيتصرفون على طبيعتهم.",
  "ref": {
   "url": "chapters/chapter-7-lesson.html#awareness-types", "page": 144,
   "label": "الخفية والعلنية"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "من عيوب مراقبة الظواهر الحقيقية:",
  "options": [
   "تكاليف انتظار حدوث الظاهرة وصعوبة قياسها",
   "عدم دقتها",
   "بعدها عن الواقع",
   "لا عيوب"
  ],
  "answerIndex": 0,
  "explanation": "هي أدق لكن مكلفة بالانتظار.",
  "ref": {
   "url": "chapters/chapter-7-lesson.html#occurrence-types", "page": 146,
   "label": "حقيقية أو اصطناعية"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "أي مما يلي ليس من أساليب تنفيذ الملاحظة؟",
  "options": [
   "تحليل المحتوى",
   "المراجعة",
   "مجموعات التركيز",
   "تحليل الأثر"
  ],
  "answerIndex": 2,
  "explanation": "الأساليب: شخصية، آلية، مراجعة، محتوى، أثر.",
  "ref": {
   "url": "chapters/chapter-7-lesson.html#methods", "page": 153,
   "label": "أساليب تنفيذ الملاحظة"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "المراجعة في الملاحظة تعني:",
  "options": [
   "جمع بقايا مادية",
   "فحص الباحث للسجلات المتعلقة بالظاهرة",
   "تحليل مواد مطبوعة",
   "استخدام كاميرات"
  ],
  "answerIndex": 1,
  "explanation": "فحص السجلات.",
  "ref": {
   "url": "chapters/chapter-7-lesson.html#methods", "page": 149,
   "label": "أساليب تنفيذ الملاحظة"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "تحليل المحتوى يُستخدم لتحليل:",
  "options": [
   "السجلات المالية فقط",
   "الإعلانات ومقالات الجرائد وبرامج الراديو والتلفزيون",
   "سلوك الأفراد لحظة حدوثه",
   "الآثار المادية"
  ],
  "answerIndex": 1,
  "explanation": "مواد مطبوعة ومعروضة.",
  "ref": {
   "url": "chapters/chapter-7-lesson.html#methods", "page": 150,
   "label": "أساليب تنفيذ الملاحظة"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "تحليل الأثر نادر الاستخدام لأنه يتطلب براعة وينجم عنه قدر كبير من الخطأ في القياس.",
  "answer": true,
  "explanation": "صحيح.",
  "ref": {
   "url": "chapters/chapter-7-lesson.html#methods", "page": 151,
   "label": "أساليب تنفيذ الملاحظة"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "تقدير استهلاك الكحول من عدد العبوات الفارغة مثال على:",
  "options": [
   "الملاحظة الآلية",
   "تحليل الأثر",
   "الملاحظة الشخصية",
   "تحليل المحتوى"
  ],
  "answerIndex": 1,
  "explanation": "أثر مادي لسلوك سابق.",
  "ref": {
   "url": "chapters/chapter-7-lesson.html#methods", "page": 152,
   "label": "أساليب تنفيذ الملاحظة"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "المراقب في الملاحظة يسأل المفردات عن سلوكها مباشرة.",
  "answer": false,
  "explanation": "خطأ: لا يتواصل معها ولا يسألها.",
  "ref": {
   "url": "chapters/chapter-7-lesson.html#observation-def", "page": 142,
   "label": "مفهوم الملاحظة"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "الملاحظة تسجل السلوك عند حدوثه أو من سجلات أحداث سابقة.",
  "answer": true,
  "explanation": "صحيح.",
  "ref": {
   "url": "chapters/chapter-7-lesson.html#observation-def", "page": 153,
   "label": "مفهوم الملاحظة"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "الملاحظة غير المنتظمة تناسب الحالات التي:",
  "options": [
   "لا تحتاج فرضيات",
   "المشكلة فيها محددة بدقة",
   "لم تحدد فيها مشكلة البحث بشكل دقيق وتلزم المرونة",
   "تتطلب نتائج نهائية"
  ],
  "answerIndex": 2,
  "explanation": "وبياناتها تُعامل كفرضيات.",
  "ref": {
   "url": "chapters/chapter-7-lesson.html#structure-types", "page": 143,
   "label": "المنتظمة وغير المنتظمة"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "الملاحظة المنتظمة تقلل تحيز الباحث وتزيد مصداقية البيانات.",
  "answer": true,
  "explanation": "صحيح.",
  "ref": {
   "url": "chapters/chapter-7-lesson.html#structure-types", "page": 143,
   "label": "المنتظمة وغير المنتظمة"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "الأنسب والأرخص لسلوك يحدث خلال فترة قصيرة:",
  "options": [
   "مجموعات التركيز",
   "الملاحظة",
   "الاستبيان البريدي",
   "التجربة"
  ],
  "answerIndex": 1,
  "explanation": "من مزاياها.",
  "ref": {
   "url": "chapters/chapter-7-lesson.html#obs-vs-survey", "page": 153,
   "label": "الملاحظة مقابل الاستقصاء"
  }
 },
 {book:5, "origin": "bank",
  "type": "mcq",
  "question": "في الملاحظة الميكانيكية:",
  "explanation": "مراقبة كافة جوانب الظاهرة ملاحظة غير منتظمة، وتحديد السلوك وأساليب قياسه ملاحظة منتظمة، والجو الاصطناعي أحداث مفتعلة؛ أما الميكانيكية فتستخدم أدوات آلية بدل الأفراد.",
  "options": [
   "يراقب الباحث كافة جوانب الظاهرة التي تبدو مرتبطة بالمشكلة",
   "يحدد الباحث بوضوح السلوك الذي يرغب بمراقبته وأساليب قياسه",
   "تُراقَب الظاهرة في جو اصطناعي غير حقيقي",
   "كل ما سبق خاطئ"
  ],
  "answerIndex": 3,
  "ref": {
   "url": "chapters/chapter-7-lesson.html#methods",
   "label": "أساليب تنفيذ الملاحظة"
  }
 },
 {book:6, "origin": "bank",
  "type": "mcq",
  "question": "من خلال الملاحظة الشخصية:",
  "explanation": "في الملاحظة الشخصية يراقب الباحث السلوك لحظة حدوثه، وهي منخفضة التكلفة وأكثر مصداقية وأسرع.",
  "options": [
   "تُستخدم أدوات آلية بدلاً من الأفراد لتسجيل الظاهرة",
   "تكون منخفضة التكلفة وأكثر مصداقية وأسرع من أساليب أخرى مثل استقصاء المستجوبين",
   "لا يعرف المستجوبون أنهم تحت المراقبة",
   "تتم الملاحظة بشكل علني ومتفق عليه مسبقاً"
  ],
  "answerIndex": 1,
  "ref": {
   "url": "chapters/chapter-7-lesson.html#methods", "page": 148,
   "label": "أساليب تنفيذ الملاحظة"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "الباحث معو استمارة محددة: وقت الطلب ووقت وصول الصحن، لأنو المشكلة واضحة «بطء الخدمة». نوع الملاحظة:",
  "options": [
   "منتظمة",
   "غير منتظمة",
   "اصطناعية",
   "بالمشاركة"
  ],
  "answerIndex": 0,
  "explanation": "المنتظمة: الباحث بيحدد بوضوح السلوك المراقَب وطريقة قياسو، وبتناسب المشكلة المحددة.",
  "ref": {
   "url": "chapters/chapter-7-lesson.html#structure-types", "page": 143,
   "label": "الملاحظة المنتظمة"
  }
 }
];
