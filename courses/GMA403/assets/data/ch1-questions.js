/* بنك أسئلة الفصل 1 — GMA403 الرياضيات الاقتصادية والإدارية.
   origin:"bank" = من أسئلة الدورات أو أسئلة المقرر (الإجابة محقّقة من المقرر وبالحساب)، origin:"gen" = مكتوب من محتوى المقرر والملخص. */
const CH1_POOL = [
 {
  "origin": "bank",
  "type": "mcq",
  "question": "يبلغ سعر بيع أحد المنتجات 1540 متضمناً ضريبة الاستهلاك 10%، ما هو سعر التكلفة قبل الضريبة؟",
  "options": [
   "1200",
   "1000",
   "1400",
   "1386",
   "غير ذلك"
  ],
  "answerIndex": 2,
  "explanation": "<b>✅ الجواب الصحيح: 1400</b><br><b>🧮 كيف حلّيناها:</b><div class=\"sol\"><div class=\"sol-step m\">\\(1540=P+0.1P\\)</div><div class=\"sol-arrow\">⬇</div><div class=\"sol-step m\">\\(1540=1.1P\\)</div><div class=\"sol-arrow\">⬇</div><div class=\"sol-step m\">\\(P=\\frac{1540}{1.1}=1400\\)</div></div><b>❌ انتبه:</b> 1386 جاية من طرح 10% من 1540 — غلط، الضريبة محسوبة على \\(P\\) مو على سعر البيع.",
  "ref": {
   "url": "chapters/chapter-1-lesson.html#percent", "page": 27,
   "label": "النسب المئوية وتطبيقاتها"
  }
 },
 {book:24, "origin": "bank",
  "type": "mcq",
  "question": "يبلغ راتب أحد العاملين 50000 ل.س، وحصل على مكافأة مقدارها 10000، فإن نسبة المكافأة من الراتب تبلغ:",
  "options": [
   "50%",
   "20%",
   "10%",
   "5%",
   "غير ذلك"
  ],
  "answerIndex": 1,
  "explanation": "<b>✅ الجواب الصحيح: 20%</b><br><b>🧮 كيف حلّيناها:</b><div class=\"sol\"><div class=\"sol-step m\">\\(\\frac{10000}{50000}\\times100\\)</div><div class=\"sol-arrow\">⬇</div><div class=\"sol-step m\">\\(=20\\%\\)</div></div>",
  "ref": {
   "url": "chapters/chapter-1-lesson.html#percent", "page": 24,
   "label": "النسب المئوية وتطبيقاتها"
  }
 },
 {book:10, "origin": "bank",
  "type": "tf",
  "question": "رفع العدد \\(a\\) إلى القوة \\(n\\) يعني ضرب العدد \\(a\\) بنفسه \\(n\\) مرة.",
  "answer": true,
  "explanation": "<b>✅ الجواب الصحيح: صح</b><br><b>🧮 كيف حلّيناها:</b><div class=\"sol\"><div class=\"sol-step m\">\\(a^n=\\underbrace{a\\times a\\times\\dots\\times a}_{n}\\)</div><div class=\"sol-arrow\">⬇</div><div class=\"sol-step\">مثال: \\(2^3=2\\times2\\times2=8\\)</div></div>",
  "ref": {
   "url": "chapters/chapter-1-lesson.html#powers", "page": 14,
   "label": "الأسس والجذور واللوغاريتم (تذكير)"
  }
 },
 {book:3, "origin": "bank",
  "type": "tf",
  "question": "يُقصد بالمجال \\(]a,b]\\) جميع الأعداد بين \\(a\\) و \\(b\\) بما فيها \\(a\\).",
  "answer": false,
  "explanation": "<b>✅ الجواب الصحيح: خطأ</b><br><b>🧮 كيف حلّيناها:</b><div class=\"sol\"><div class=\"sol-step\">القوس عند \\(a\\) مفتوح \\(]\\)</div><div class=\"sol-arrow\">⬇</div><div class=\"sol-step m\">\\(a\\lt x\\le b\\)</div><div class=\"sol-arrow\">⬇</div><div class=\"sol-step\">يعني \\(a\\) <b>مو</b> منه (بس \\(b\\) منه)</div></div>",
  "ref": {
   "url": "chapters/chapter-1-lesson.html#numbers", "page": 10,
   "label": "الأعداد الحقيقية وقواعد الحساب"
  }
 },
 {book:1, "origin": "bank",
  "type": "tf",
  "question": "مجموعة الأعداد الحقيقية \\(\\mathbb{R}\\) ليست تبديلية بالنسبة للجمع أو بالنسبة للضرب.",
  "answer": false,
  "explanation": "<b>✅ الجواب الصحيح: خطأ</b><br><b>🧮 كيف حلّيناها:</b><div class=\"sol\"><div class=\"sol-step m\">\\(3+8=8+3=11\\)</div><div class=\"sol-arrow\">⬇</div><div class=\"sol-step m\">\\(2\\times5=5\\times2=10\\)</div><div class=\"sol-arrow\">⬇</div><div class=\"sol-step\">الجمع والضرب بـ\\(\\mathbb{R}\\) <b>تبديليين</b></div></div>",
  "ref": {
   "url": "chapters/chapter-1-lesson.html#numbers", "page": 7,
   "label": "الأعداد الحقيقية وقواعد الحساب"
  }
 },
 {book:9, "origin": "bank",
  "type": "tf",
  "question": "لا فرق على الإطلاق في إيجاد العمليات الحسابية بأي ترتيب.",
  "answer": false,
  "explanation": "<b>✅ الجواب الصحيح: خطأ</b><br><b>🧮 كيف حلّيناها:</b><div class=\"sol\"><div class=\"sol-step\">في ترتيب محدد: أقواس</div><div class=\"sol-arrow\">⬇</div><div class=\"sol-step\">قوى وجذور</div><div class=\"sol-arrow\">⬇</div><div class=\"sol-step\">ضرب وقسمة</div><div class=\"sol-arrow\">⬇</div><div class=\"sol-step\">جمع وطرح</div><div class=\"sol-arrow\">⬇</div><div class=\"sol-step\">مثال: \\(2+3\\times4=14\\) مو \\(20\\)</div></div>",
  "ref": {
   "url": "chapters/chapter-1-lesson.html#numbers", "page": 13,
   "label": "الأعداد الحقيقية وقواعد الحساب"
  }
 },
 {book:14, "origin": "bank",
  "type": "tf",
  "question": "نقول عن التابع إنه متزايد على مجال قابل للاشتقاق عليه إذا كان مشتقه موجباً على المجال.",
  "answer": true,
  "explanation": "<b>✅ الجواب الصحيح: صح</b><br><b>🧮 كيف حلّيناها:</b><div class=\"sol\"><div class=\"sol-step\">\\(f'(x)\\gt0\\) على المجال</div><div class=\"sol-arrow\">⬇</div><div class=\"sol-step\">التابع متزايد</div></div>",
  "ref": {
   "url": "chapters/chapter-1-lesson.html#deriv", "page": 21,
   "label": "تذكير بالمشتق: التزايد والتقعر"
  }
 },
 {book:2, "origin": "bank",
  "type": "tf",
  "question": "حاصل قسمة عددين كسريين هو جداء الأول في مقلوب الثاني.",
  "answer": true,
  "explanation": "<b>✅ الجواب الصحيح: صح</b><br><b>🧮 كيف حلّيناها:</b><div class=\"sol\"><div class=\"sol-step m\">\\(\\frac ab\\div\\frac cd=\\frac ab\\times\\frac dc\\)</div></div>",
  "ref": {
   "url": "chapters/chapter-1-lesson.html#numbers", "page": 10,
   "label": "الأعداد الحقيقية وقواعد الحساب"
  }
 },
 {book:8, "origin": "bank",
  "type": "tf",
  "question": "نسبة 20% من العدد 300 هي القيمة 60.",
  "answer": true,
  "explanation": "<b>✅ الجواب الصحيح: صح</b><br><b>🧮 كيف حلّيناها:</b><div class=\"sol\"><div class=\"sol-step m\">\\(300\\times\\frac{20}{100}\\)</div><div class=\"sol-arrow\">⬇</div><div class=\"sol-step m\">\\(=60\\)</div></div>",
  "ref": {
   "url": "chapters/chapter-1-lesson.html#percent", "page": 23,
   "label": "النسب المئوية وتطبيقاتها"
  }
 },
 {book:11, "origin": "bank",
  "type": "tf",
  "question": "يأخذ الجذر النوني للعدد صفر \\(\\sqrt[n]{0}\\) قيماً عديدة حسب قيمة \\(n\\).",
  "answer": false,
  "explanation": "<b>✅ الجواب الصحيح: خطأ</b><br><b>🧮 كيف حلّيناها:</b><div class=\"sol\"><div class=\"sol-step\">\\(\\sqrt[n]{0}=0\\) مهما كانت \\(n\\)</div><div class=\"sol-arrow\">⬇</div><div class=\"sol-step\">قيمة وحدة بس</div></div>",
  "ref": {
   "url": "chapters/chapter-1-lesson.html#powers", "page": 15,
   "label": "الأسس والجذور واللوغاريتم (تذكير)"
  }
 },
 {book:23, "origin": "bank",
  "type": "mcq",
  "question": "إذا كانت ضريبة الدخل هي 12% من الراتب، فإن قيمة هذه الضريبة لموظف راتبه 40 ألف ل.س هي:",
  "options": [
   "12000 ل.س",
   "4800 ل.س",
   "480 ل.س",
   "3333 ل.س",
   "غير ذلك"
  ],
  "answerIndex": 1,
  "explanation": "<b>✅ الجواب الصحيح: 4800 ل.س</b><br><b>🧮 كيف حلّيناها:</b><div class=\"sol\"><div class=\"sol-step m\">\\(40000\\times\\frac{12}{100}\\)</div><div class=\"sol-arrow\">⬇</div><div class=\"sol-step m\">\\(=4800\\)</div></div>",
  "ref": {
   "url": "chapters/chapter-1-lesson.html#percent", "page": 23,
   "label": "النسب المئوية وتطبيقاتها"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "حاصل جداء \\(2^3\\times3^2\\) هو القيمة:",
  "options": [
   "36",
   "72",
   "30",
   "216",
   "غير ذلك"
  ],
  "answerIndex": 1,
  "explanation": "<b>✅ الجواب الصحيح: 72</b><br><b>🧮 كيف حلّيناها:</b><div class=\"sol\"><div class=\"sol-step\">\\(2^3=8\\) ، \\(3^2=9\\)</div><div class=\"sol-arrow\">⬇</div><div class=\"sol-step m\">\\(8\\times9=72\\)</div></div><b>❌ انتبه:</b> لا تضرب الأسس ببعض ولا الأساسات: الأساسين مختلفين.",
  "ref": {
   "url": "chapters/chapter-1-lesson.html#powers", "page": 14,
   "label": "الأسس والجذور واللوغاريتم (تذكير)"
  }
 },
 {book:18, 
  "origin": "bank",
  "type": "mcq",
  "question": "الكتابة على شكل مجال مفتوح من الجهتين \\(x\\in]a,b[\\) تكافئ:",
  "options": [
   "\\(x=a\\) أو \\(x=b\\)",
   "\\(a\\le x\\le b\\)",
   "\\(a\\lt x\\lt b\\)",
   "\\(a\\lt x\\le b\\)",
   "غير ذلك"
  ],
  "answerIndex": 2,
  "explanation": "<b>✅ الجواب الصحيح: \\(a\\lt x\\lt b\\)</b><br><b>🧮 كيف حلّيناها:</b><div class=\"sol\"><div class=\"sol-step\">مفتوح من الجهتين</div><div class=\"sol-arrow\">⬇</div><div class=\"sol-step\">ولا طرف منه</div><div class=\"sol-arrow\">⬇</div><div class=\"sol-step m\">\\(a\\lt x\\lt b\\)</div></div>",
  "ref": {
   "url": "chapters/chapter-1-lesson.html#numbers", "page": 10,
   "label": "الأعداد الحقيقية وقواعد الحساب"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "سلعة سعرها في السوق 200 ل.س وسترتفع إلى 250 ل.س، معدل التضخم هو:",
  "options": [
   "20%",
   "25%",
   "50%",
   "125%",
   "غير ذلك"
  ],
  "answerIndex": 1,
  "explanation": "<b>✅ الجواب الصحيح: 25%</b><br><b>🧮 كيف حلّيناها:</b><div class=\"sol\"><div class=\"sol-step m\">\\(\\frac{250-200}{200}\\times100\\)</div><div class=\"sol-arrow\">⬇</div><div class=\"sol-step m\">\\(=25\\%\\)</div></div><b>❌ انتبه:</b> لا تقسم على السعر الجديد (\\(\\frac{50}{250}=20\\%\\)) — القسمة دايماً على القديم.",
  "ref": {
   "url": "chapters/chapter-1-lesson.html#percent", "page": 25,
   "label": "النسب المئوية وتطبيقاتها"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "العلاقة بين المبيعات وموازنة الدعاية \\(V=5000+10P\\). حتى تصل المبيعات إلى 20000 يجب أن تكون موازنة الدعاية:",
  "options": [
   "2000",
   "1500",
   "2500",
   "15000",
   "غير ذلك"
  ],
  "answerIndex": 1,
  "explanation": "<b>✅ الجواب الصحيح: 1500</b><br><b>🧮 كيف حلّيناها:</b><div class=\"sol\"><div class=\"sol-step m\">\\(20000=5000+10P\\)</div><div class=\"sol-arrow\">⬇</div><div class=\"sol-step m\">\\(10P=15000\\)</div><div class=\"sol-arrow\">⬇</div><div class=\"sol-step m\">\\(P=1500\\)</div></div>",
  "ref": {
   "url": "chapters/chapter-1-lesson.html#apps", "page": 30,
   "label": "تطبيق: موازنة الدعاية والمبيعات"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "قيمة العبارة \\(2+3\\times4^2\\) هي:",
  "options": [
   "400",
   "50",
   "80",
   "146",
   "غير ذلك"
  ],
  "answerIndex": 1,
  "explanation": "<b>✅ الجواب الصحيح: 50</b><br><b>🧮 كيف حلّيناها:</b><div class=\"sol\"><div class=\"sol-step\"><span class=\"sol-lbl\">القوة أولاً</span><div class=\"m\">\\(4^2=16\\)</div></div><div class=\"sol-arrow\">⬇</div><div class=\"sol-step\"><span class=\"sol-lbl\">بعدين الضرب</span><div class=\"m\">\\(3\\times16=48\\)</div></div><div class=\"sol-arrow\">⬇</div><div class=\"sol-step\"><span class=\"sol-lbl\">آخر شي الجمع</span><div class=\"m\">\\(2+48=50\\)</div></div></div><b>❌ انتبه:</b> إذا جمعت أول: \\((2+3)\\times16=80\\) — غلط بالترتيب.",
  "ref": {
   "url": "chapters/chapter-1-lesson.html#numbers", "page": 14,
   "label": "الأعداد الحقيقية وقواعد الحساب"
  }
 },
 {
  "origin": "gen",
  "type": "tf",
  "question": "إذا كانت إشارة المشتق الثاني سالبة عند نقطة ينعدم فيها المشتق الأول، فالتابع يبلغ عندها نهاية صغرى.",
  "answer": false,
  "explanation": "<b>✅ الجواب الصحيح: خطأ</b><br><b>🧮 كيف حلّيناها:</b><div class=\"sol\"><div class=\"sol-step\">\\(f'=0\\) و \\(f''\\lt0\\)</div><div class=\"sol-arrow\">⬇</div><div class=\"sol-step\">تقعر للأسفل</div><div class=\"sol-arrow\">⬇</div><div class=\"sol-step\">نهاية <b>عظمى</b></div></div>",
  "ref": {
   "url": "chapters/chapter-1-lesson.html#deriv", "page": 21,
   "label": "تذكير بالمشتق: التزايد والتقعر"
  }
 },
  /* ===== أسئلة الكتاب (آخر الفصل) ===== */
  {book:4, "origin": "bank", "type": "tf", "question": "القيمة المطلقة للعدد \\(a\\) تعني تجاهل الإشارة، أي القيمة الموجبة فقط للعدد.", "answer": true, "explanation": "صح: \\(\\lvert a\\rvert\\) هي العدد بدون إشارة، فدايماً موجبة أو صفر.", "ref": {"url": "chapters/chapter-1-lesson.html#numbers", "page": 10, "label": "الأعداد والعمليات"}},
  {book:5, "origin": "bank", "type": "tf", "question": "يمكن إجراء جميع العمليات الرياضية على طرفي المعادلة دون قيود.", "answer": false, "explanation": "خطأ: في قيود، أهمها ما منقسم الطرفين على صفر، وما منضرب أو منقسم على مقدار ممكن يساوي صفر بدون ما ننتبه.", "ref": {"url": "chapters/chapter-1-lesson.html#numbers", "page": 10, "label": "الأعداد والعمليات"}},
  {book:6, "origin": "bank", "type": "tf", "question": "يُقصد بدراسة إشارة كثير الحدود \\(F(x)\\) تحديد قيم \\(x\\) التي تجعل \\(F(x)\\) سالباً أو موجباً.", "answer": true, "explanation": "صح.", "ref": {"url": "chapters/chapter-1-lesson.html#numbers", "page": 45, "label": "الأعداد والعمليات"}},
  {book:7, "origin": "bank", "type": "tf", "question": "الخط البياني لتابع من الدرجة الأولى هو دوماً مستقيم.", "answer": true, "explanation": "صح: \\(y=ax+b\\) بيترسم دايماً كمستقيم.", "ref": {"url": "chapters/chapter-1-lesson.html#deriv", "page": 12, "label": "التوابع والمشتقات"}},
  {book:12, "origin": "bank", "type": "tf", "question": "مجموعة تعريف تابع هي القيم التي يأخذها التابع من مجموعة الأعداد الحقيقية.", "answer": false, "explanation": "خطأ: مجموعة التعريف هي قيم \\(x\\) اللي بيكون التابع معرّف عندها، أما القيم اللي بياخدها التابع فهي مجموعة القيم (المدى).", "ref": {"url": "chapters/chapter-1-lesson.html#deriv", "page": 20, "label": "التوابع والمشتقات"}},
  {book:13, "origin": "bank", "type": "tf", "question": "كل تابع قابل للاشتقاق عند نقطة ما، فهو مستمر عند هذه النقطة.", "answer": true, "explanation": "صح: الاشتقاق بيستلزم الاستمرار (والعكس مو صحيح دايماً).", "ref": {"url": "chapters/chapter-1-lesson.html#deriv", "page": 21, "label": "التوابع والمشتقات"}},
  {book:15, "origin": "bank", "type": "mcq", "question": "قيمة العبارة الجبرية \\(\\sqrt{4a^2}\\) عندما \\(a=5\\) هي:", "options": ["10", "25", "100", "جميع الأجوبة خاطئة"], "answerIndex": 0, "explanation": "\\(\\sqrt{4\\times25}=\\sqrt{100}=10\\).", "ref": {"url": "chapters/chapter-1-lesson.html#powers", "page": 10, "label": "القوى والجذور"}},
  {book:16, "origin": "bank", "type": "mcq", "question": "حاصل جداء أو جمع عددين طبيعيين هو دوماً:", "options": ["عدد سالب", "عدد طبيعي", "عدد حقيقي سالب أو موجب", "جميع الأجوبة خاطئة"], "answerIndex": 1, "explanation": "مجموعة الأعداد الطبيعية مغلقة بالنسبة للجمع والضرب.", "ref": {"url": "chapters/chapter-1-lesson.html#numbers", "page": 7, "label": "الأعداد والعمليات"}},
  {book:17, "origin": "bank", "type": "mcq", "question": "حاصل قسمة الكسر \\(\\frac{c}{d}\\) على العدد \\(a\\) (حيث \\(a\\neq0\\)) هو:", "options": ["\\(\\frac{c}{a\\,d}\\)", "\\(a\\,c\\,d\\)", "\\(\\frac{c\\,a}{d}\\)", "جميع الأجوبة خاطئة"], "answerIndex": 0, "explanation": "القسمة على \\(a\\) = الضرب بمقلوبه: \\(\\frac{c}{d}\\times\\frac1a=\\frac{c}{a\\,d}\\).", "ref": {"url": "chapters/chapter-1-lesson.html#numbers", "page": 7, "label": "الأعداد والعمليات"}},
  {book:19, "origin": "bank", "type": "mcq", "question": "القيمة المطلقة للعدد \\(-5\\) هي:", "options": ["العدد \\(-5\\)", "العدد \\(5\\)", "العددان \\(5\\) أو \\(-5\\)", "جميع الأجوبة خاطئة"], "answerIndex": 1, "explanation": "القيمة المطلقة دايماً موجبة: 5.", "ref": {"url": "chapters/chapter-1-lesson.html#numbers", "page": 10, "label": "الأعداد والعمليات"}},
  {book:20, "origin": "bank", "type": "mcq", "question": "حلول المعادلة \\(x^2-4=0\\) في \\(\\mathbb R\\) هي:", "options": ["ليس لها حلول في \\(\\mathbb R\\)", "\\(x=-2\\) أو \\(x=+2\\)", "\\(x=0\\) أو \\(x=4\\)", "جميع الأجوبة السابقة خاطئة"], "answerIndex": 1, "explanation": "\\(x^2=4\\Rightarrow x=\\pm2\\).", "ref": {"url": "chapters/chapter-1-lesson.html#numbers", "page": 43, "label": "الأعداد والعمليات"}},
  {book:21, "origin": "bank", "type": "mcq", "question": "حلول المتراجحة \\(4x<20\\) في \\(\\mathbb R\\) هي:", "options": ["ليس لها حلول في \\(\\mathbb R\\)", "\\(x>5\\)", "\\(x<5\\)", "جميع الأجوبة السابقة خاطئة"], "answerIndex": 2, "explanation": "منقسم على 4 (موجب) فما بيتغير الاتجاه: \\(x<5\\).", "ref": {"url": "chapters/chapter-1-lesson.html#numbers", "page": 10, "label": "الأعداد والعمليات"}},
  {book:22, "origin": "bank", "type": "mcq", "question": "المتراجحة \\(x^2+1>0\\) هي:", "options": ["غير محققة في \\(\\mathbb R\\)", "محققة وغير محققة حسب قيم \\(x\\)", "دوماً محققة في \\(\\mathbb R\\)", "جميع الأجوبة السابقة خاطئة"], "answerIndex": 2, "explanation": "\\(x^2\\ge0\\) فـ \\(x^2+1\\ge1>0\\) دايماً.", "ref": {"url": "chapters/chapter-1-lesson.html#numbers", "page": 11, "label": "الأعداد والعمليات"}},
  {book:25, "origin": "bank", "type": "mcq", "question": "حاصل الجداء \\(2^3\\times3^2\\) هو:", "options": ["72", "36", "لا يمكن حسابه", "جميع الأجوبة خاطئة"], "answerIndex": 0, "explanation": "\\(8\\times9=72\\).", "ref": {"url": "chapters/chapter-1-lesson.html#powers", "page": 14, "label": "القوى والجذور"}},
  {book:26, "origin": "bank", "type": "mcq", "question": "الحد الأعلى للتابع \\(F(x)=2\\sin x+4\\) هو:", "options": ["2", "6", "غير معرّف", "جميع الأجوبة السابقة خاطئة"], "answerIndex": 1, "explanation": "أكبر قيمة لـ \\(\\sin x\\) هي 1، فالحد الأعلى \\(2+4=6\\).", "ref": {"url": "chapters/chapter-1-lesson.html#deriv", "page": 21, "label": "التوابع والمشتقات"}},
 {
  "origin": "gen",
  "type": "mcq",
  "question": "التابع \\(f(x)=x^2-6x+5\\) عندو عند \\(x=3\\):",
  "options": [
   "نهاية صغرى",
   "نهاية عظمى",
   "نقطة انعطاف",
   "ما عندو نقطة حرجة"
  ],
  "answerIndex": 0,
  "explanation": "\\(f'(x)=2x-6=0\\Rightarrow x=3\\)، و\\(f''(x)=2\\gt0\\) تقعر للأعلى ← نهاية صغرى.",
  "ref": {
   "url": "chapters/chapter-1-lesson.html#deriv", "page": 21,
   "label": "تذكير بالمشتق"
  }
 }
];
