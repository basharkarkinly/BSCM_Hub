/* بنك أسئلة الفصل 2 — GMA403 الرياضيات الاقتصادية والإدارية.
   origin:"bank" = من أسئلة الدورات أو أسئلة المقرر (الإجابة محقّقة من المقرر وبالحساب)، origin:"gen" = مكتوب من محتوى المقرر والملخص. */
const CH2_POOL = [
 {book:4, "origin": "bank",
  "type": "tf",
  "question": "في حال كان المميز لمعادلة من الدرجة الثانية سالباً، فيكون للمعادلة جذران.",
  "answer": false,
  "explanation": "<b>✅ الجواب الصحيح: خطأ</b><br><b>🧮 كيف حلّيناها:</b><div class=\"sol\"><div class=\"sol-step m\">\\(\\Delta\\lt0\\)</div><div class=\"sol-arrow\">⬇</div><div class=\"sol-step\">المعادلة مستحيلة الحل (ما في جذور حقيقية)</div></div><b>❌ انتبه:</b> جذرين لما \\(\\Delta\\gt0\\).",
  "ref": {
   "url": "chapters/chapter-2-lesson.html#quadratic", "page": 45,
   "label": "تابع الدرجة الثانية والمميز"
  }
 },
 {book:8, "origin": "bank",
  "type": "tf",
  "question": "تابعا العرض والطلب هما دوماً توابع خطية وتُمثّل بمستقيمات مهما كانت طبيعة المنتجات.",
  "answer": false,
  "explanation": "<b>✅ الجواب الصحيح: خطأ</b><br><b>🧮 كيف حلّيناها:</b><div class=\"sol\"><div class=\"sol-step\">ممكن يكونو غير خطيين</div><div class=\"sol-arrow\">⬇</div><div class=\"sol-step\">مثال: \\(Q(P)=\\frac{5000}{P^2}\\)</div></div>",
  "ref": {
   "url": "chapters/chapter-2-lesson.html#market", "page": 62,
   "label": "العرض والطلب وسعر التوازن"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "العلاقة بين سعر السلعة البديلة والطلب على المنتجات في السوق:",
  "options": [
   "عكسية",
   "متساوية",
   "حسب المنتجات المعروضة في السوق",
   "طردية",
   "غير ذلك"
  ],
  "answerIndex": 3,
  "explanation": "<b>✅ الجواب الصحيح: طردية</b><br><b>🧮 كيف حلّيناها:</b><div class=\"sol\"><div class=\"sol-step\">سعر السلعة ↑</div><div class=\"sol-arrow\">⬇</div><div class=\"sol-step\">الطلب على بديلتها ↑</div><div class=\"sol-arrow\">⬇</div><div class=\"sol-step\">علاقة <b>طردية</b></div></div><b>❌ انتبه:</b> العكسية هي للسلعة <b>المكملة</b>.",
  "ref": {
   "url": "chapters/chapter-2-lesson.html#market", "page": 62,
   "label": "العرض والطلب وسعر التوازن"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "لسلعة ما في السوق تابعا العرض والطلب: \\(Q_D=120-0.3P\\) و \\(Q_S=-90+0.4P\\). ما هو السعر التوازني؟",
  "options": [
   "90",
   "120",
   "210",
   "30",
   "غير ذلك"
  ],
  "answerIndex": 4,
  "explanation": "<b>✅ الجواب الصحيح: غير ذلك</b><br><b>🧮 كيف حلّيناها:</b><div class=\"sol\"><div class=\"sol-step m\">\\(120-0.3P=-90+0.4P\\)</div><div class=\"sol-arrow\">⬇</div><div class=\"sol-step m\">\\(210=0.7P\\)</div><div class=\"sol-arrow\">⬇</div><div class=\"sol-step m\">\\(P^*=\\frac{210}{0.7}=300\\)</div><div class=\"sol-arrow\">⬇</div><div class=\"sol-step\">300 مو بالخيارات</div><div class=\"sol-arrow\">⬇</div><div class=\"sol-step\">غير ذلك</div></div><b>❌ انتبه:</b> 210 هي \\(0.7P\\) مو السعر، و30 هي الكمية.",
  "ref": {
   "url": "chapters/chapter-2-lesson.html#market", "page": 63,
   "label": "العرض والطلب وسعر التوازن"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "في السوق السابق (\\(Q_D=120-0.3P\\) ، \\(Q_S=-90+0.4P\\)) ما هي الكمية التوازنية؟",
  "options": [
   "12",
   "15",
   "30",
   "60",
   "غير ذلك"
  ],
  "answerIndex": 2,
  "explanation": "<b>✅ الجواب الصحيح: 30</b><br><b>🧮 كيف حلّيناها:</b><div class=\"sol\"><div class=\"sol-step m\">\\(P^*=300\\)</div><div class=\"sol-arrow\">⬇</div><div class=\"sol-step m\">\\(Q_D=120-0.3(300)=30\\)</div><div class=\"sol-arrow\">⬇</div><div class=\"sol-step\">تأكيد: \\(Q_S=-90+0.4(300)=30\\)</div></div>",
  "ref": {
   "url": "chapters/chapter-2-lesson.html#market", "page": 65,
   "label": "العرض والطلب وسعر التوازن"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "لدينا الميل الحدي للاستهلاك \\(MPC=0.3\\)، فإن الميل الحدي للادخار \\(MPS\\):",
  "options": [
   "0.5",
   "0.25",
   "0.3",
   "0.7",
   "غير ذلك"
  ],
  "answerIndex": 3,
  "explanation": "<b>✅ الجواب الصحيح: 0.7</b><br><b>🧮 كيف حلّيناها:</b><div class=\"sol\"><div class=\"sol-step m\">\\(MPS=1-MPC\\)</div><div class=\"sol-arrow\">⬇</div><div class=\"sol-step m\">\\(1-0.3=0.7\\)</div></div>",
  "ref": {
   "url": "chapters/chapter-2-lesson.html#income", "page": 73,
   "label": "الدخل القومي: الاستهلاك والادخار"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "لدينا النموذج الخطي: \\(C=70+0.8Y\\) ، \\(I=20\\). أوجد الدخل التوازني:",
  "options": [
   "70",
   "250",
   "450",
   "90",
   "غير ذلك"
  ],
  "answerIndex": 2,
  "explanation": "<b>✅ الجواب الصحيح: 450</b><br><b>🧮 كيف حلّيناها:</b><div class=\"sol\"><div class=\"sol-step m\">\\(Y=C+I=70+0.8Y+20\\)</div><div class=\"sol-arrow\">⬇</div><div class=\"sol-step m\">\\(Y-0.8Y=90\\)</div><div class=\"sol-arrow\">⬇</div><div class=\"sol-step m\">\\(0.2Y=90\\)</div><div class=\"sol-arrow\">⬇</div><div class=\"sol-step m\">\\(Y=450\\)</div></div><b>❌ انتبه:</b> 90 هي البسط بس — لازم تقسم على 0.2.",
  "ref": {
   "url": "chapters/chapter-2-lesson.html#income", "page": 71,
   "label": "الدخل القومي: الاستهلاك والادخار"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "تابع الدخل القومي لقطاعين \\(Y=C+S\\)، وتابع الاستهلاك \\(C=aY+b\\). فإن تابع الادخار \\(S\\):",
  "options": [
   "\\(S=-aY+C\\)",
   "لا يمكن حسابه أصلاً",
   "\\(S=(1-a)Y-b\\)",
   "\\(S=aY-b\\)",
   "غير ذلك"
  ],
  "answerIndex": 2,
  "explanation": "<b>✅ الجواب الصحيح: \\(S=(1-a)Y-b\\)</b><br><b>🧮 كيف حلّيناها:</b><div class=\"sol\"><div class=\"sol-step m\">\\(S=Y-C\\)</div><div class=\"sol-arrow\">⬇</div><div class=\"sol-step m\">\\(S=Y-(aY+b)\\)</div><div class=\"sol-arrow\">⬇</div><div class=\"sol-step m\">\\(S=(1-a)Y-b\\)</div></div>",
  "ref": {
   "url": "chapters/chapter-2-lesson.html#income", "page": 80,
   "label": "الدخل القومي: الاستهلاك والادخار"
  }
 },
 {book:9, "origin": "bank",
  "type": "tf",
  "question": "عادةً ما يتزايد الاستهلاك والادخار على المستوى الكلي مع تزايد الدخل القومي.",
  "answer": true,
  "explanation": "<b>✅ الجواب الصحيح: صح</b><br><b>🧮 كيف حلّيناها:</b><div class=\"sol\"><div class=\"sol-step\">\\(C=\\alpha+\\beta Y\\) مع \\(\\beta\\gt0\\)</div><div class=\"sol-arrow\">⬇</div><div class=\"sol-step\">الدخل ↑</div><div class=\"sol-arrow\">⬇</div><div class=\"sol-step\">الاستهلاك ↑ والادخار ↑</div></div>",
  "ref": {
   "url": "chapters/chapter-2-lesson.html#income", "page": 70,
   "label": "الدخل القومي: الاستهلاك والادخار"
  }
 },
 {book:22, 
  "origin": "bank",
  "type": "mcq",
  "question": "حلول المعادلة \\(3x^2-27=0\\) هي:",
  "options": [
   "\\(x_1=+3\\) ، \\(x_2=-3\\)",
   "لا حل لها",
   "\\(x_1=+9\\) ، \\(x_2=-9\\)",
   "\\(x_1=0\\) ، \\(x_2=9\\)",
   "غير ذلك"
  ],
  "answerIndex": 0,
  "explanation": "<b>✅ الجواب الصحيح: \\(x_1=+3\\) ، \\(x_2=-3\\)</b><br><b>🧮 كيف حلّيناها:</b><div class=\"sol\"><div class=\"sol-step m\">\\(3x^2=27\\)</div><div class=\"sol-arrow\">⬇</div><div class=\"sol-step m\">\\(x^2=9\\)</div><div class=\"sol-arrow\">⬇</div><div class=\"sol-step m\">\\(x=\\pm3\\)</div></div><b>❌ انتبه:</b> ±9 جاية من نسيان الجذر.",
  "ref": {
   "url": "chapters/chapter-2-lesson.html#quadratic", "page": 86,
   "label": "تابع الدرجة الثانية والمميز"
  }
 },
 {book:18, "origin": "bank",
  "type": "mcq",
  "question": "ميل المستقيم المشكّل من التابع \\(2y=4x-10\\) هو:",
  "options": [
   "4",
   "2",
   "-5",
   "-10",
   "غير ذلك"
  ],
  "answerIndex": 1,
  "explanation": "<b>✅ الجواب الصحيح: 2</b><br><b>🧮 كيف حلّيناها:</b><div class=\"sol\"><div class=\"sol-step m\">\\(y=\\frac{4x-10}{2}\\)</div><div class=\"sol-arrow\">⬇</div><div class=\"sol-step m\">\\(y=2x-5\\)</div><div class=\"sol-arrow\">⬇</div><div class=\"sol-step\">الميل \\(=2\\)</div></div>",
  "ref": {
   "url": "chapters/chapter-2-lesson.html#linear", "page": 38,
   "label": "تابع الدرجة الأولى: الميل والإشارة"
  }
 },
 {book:20, 
  "origin": "bank",
  "type": "mcq",
  "question": "إشارة كثير الحدود \\(F(x)=x^2+8\\) هي:",
  "options": [
   "دوماً موجبة",
   "لا إشارة له",
   "دوماً سالبة",
   "حسب قيمة \\(x\\)",
   "غير ذلك"
  ],
  "answerIndex": 0,
  "explanation": "<b>✅ الجواب الصحيح: دوماً موجبة</b><br><b>🧮 كيف حلّيناها:</b><div class=\"sol\"><div class=\"sol-step m\">\\(x^2\\ge0\\)</div><div class=\"sol-arrow\">⬇</div><div class=\"sol-step m\">\\(x^2+8\\ge8\\gt0\\)</div><div class=\"sol-arrow\">⬇</div><div class=\"sol-step\">(أو \\(\\Delta=-32\\lt0\\)</div><div class=\"sol-arrow\">⬇</div><div class=\"sol-step\">متل إشارة \\(a=1\\))</div></div>",
  "ref": {
   "url": "chapters/chapter-2-lesson.html#quadratic", "page": 45,
   "label": "تابع الدرجة الثانية والمميز"
  }
 },
 {book:6, "origin": "bank",
  "type": "tf",
  "question": "التكاليف الكلية = التكاليف الثابتة − التكاليف المتغيرة.",
  "answer": false,
  "explanation": "<b>✅ الجواب الصحيح: خطأ</b><br><b>🧮 كيف حلّيناها:</b><div class=\"sol\"><div class=\"sol-step m\">\\(C(x)=F_c\\,\\mathbf{+}\\,V(x)\\)</div></div>",
  "ref": {
   "url": "chapters/chapter-2-lesson.html#cost", "page": 50,
   "label": "الإيرادات والتكاليف والربح"
  }
 },
 {book:7, "origin": "bank",
  "type": "tf",
  "question": "حل مشكلة سعر التوازن في سوق منتج ما هو حل مشترك لمعادلتي العرض والطلب.",
  "answer": true,
  "explanation": "<b>✅ الجواب الصحيح: صح</b><br><b>🧮 كيف حلّيناها:</b><div class=\"sol\"><div class=\"sol-step\">التوازن: \\(D=S\\)</div><div class=\"sol-arrow\">⬇</div><div class=\"sol-step\">يعني الحل المشترك (نقطة تقاطع المنحنيين)</div></div>",
  "ref": {
   "url": "chapters/chapter-2-lesson.html#market", "page": 80,
   "label": "العرض والطلب وسعر التوازن"
  }
 },
 {book:12, "origin": "bank",
  "type": "tf",
  "question": "لدينا تابع الاستهلاك \\(C=0.7Y+200\\)، فإن النزعة الهامشية للادخار \\(MPS\\) تساوي 0.3.",
  "answer": true,
  "explanation": "<b>✅ الجواب الصحيح: صح</b><br><b>🧮 كيف حلّيناها:</b><div class=\"sol\"><div class=\"sol-step m\">\\(MPC=0.7\\)</div><div class=\"sol-arrow\">⬇</div><div class=\"sol-step m\">\\(MPS=1-0.7=0.3\\)</div></div>",
  "ref": {
   "url": "chapters/chapter-2-lesson.html#income", "page": 70,
   "label": "الدخل القومي: الاستهلاك والادخار"
  }
 },
 {book:19, 
  "origin": "bank",
  "type": "mcq",
  "question": "الحل المشترك لجملة المعادلتين \\(y=x\\) و \\(y=6x-10\\) هو:",
  "options": [
   "\\(x=2,\\ y=2\\)",
   "\\(x=0,\\ y=2\\)",
   "\\(x=2,\\ y=0\\)",
   "\\(x=-2,\\ y=-2\\)",
   "غير ذلك"
  ],
  "answerIndex": 0,
  "explanation": "<b>✅ الجواب الصحيح: \\(x=2,\\ y=2\\)</b><br><b>🧮 كيف حلّيناها:</b><div class=\"sol\"><div class=\"sol-step m\">\\(x=6x-10\\)</div><div class=\"sol-arrow\">⬇</div><div class=\"sol-step m\">\\(5x=10\\)</div><div class=\"sol-arrow\">⬇</div><div class=\"sol-step m\">\\(x=2\\)</div><div class=\"sol-arrow\">⬇</div><div class=\"sol-step m\">\\(y=2\\)</div></div>",
  "ref": {
   "url": "chapters/chapter-2-lesson.html#systems", "page": 40,
   "label": "حل جملة معادلتين خطيتين"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "إذا \\(D(x)=20-x\\) تابع سعر الطلب لـ\\(x\\) قطعة، فإن تابع الإيرادات الكلية \\(R(x)\\):",
  "options": [
   "\\(R(x)=D(x)\\)",
   "\\(R(x)=-x^2+20x\\)",
   "\\(R(x)=x^2+x\\)",
   "\\(R(x)=20-x^2\\)",
   "غير ذلك"
  ],
  "answerIndex": 1,
  "explanation": "<b>✅ الجواب الصحيح: \\(R(x)=-x^2+20x\\)</b><br><b>🧮 كيف حلّيناها:</b><div class=\"sol\"><div class=\"sol-step m\">\\(R(x)=P\\cdot x\\)</div><div class=\"sol-arrow\">⬇</div><div class=\"sol-step m\">\\(R(x)=(20-x)x\\)</div><div class=\"sol-arrow\">⬇</div><div class=\"sol-step m\">\\(=-x^2+20x\\)</div></div>",
  "ref": {
   "url": "chapters/chapter-2-lesson.html#cost", "page": 68,
   "label": "الإيرادات والتكاليف والربح"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "تابع الربح من مبيعات سلعة \\(P(q)=q^2-10q\\)، فإنه يمكن تحقيق ربح عندما:",
  "options": [
   "\\(q\\le10\\) فقط",
   "\\(q\\gt10\\) فقط",
   "لا يمكن تحقيق أرباح أبداً",
   "\\(0\\lt q\\lt10\\)",
   "غير ذلك"
  ],
  "answerIndex": 1,
  "explanation": "<b>✅ الجواب الصحيح: \\(q\\gt10\\) فقط</b><br><b>🧮 كيف حلّيناها:</b><div class=\"sol\"><div class=\"sol-step m\">\\(q^2-10q\\gt0\\)</div><div class=\"sol-arrow\">⬇</div><div class=\"sol-step m\">\\(q(q-10)\\gt0\\)</div><div class=\"sol-arrow\">⬇</div><div class=\"sol-step\">الجذرين 0 و 10 ، و \\(a=1\\gt0\\)</div><div class=\"sol-arrow\">⬇</div><div class=\"sol-step\">موجب برّا الجذرين</div><div class=\"sol-arrow\">⬇</div><div class=\"sol-step\">\\(q\\gt10\\) (الكمية موجبة)</div></div>",
  "ref": {
   "url": "chapters/chapter-2-lesson.html#cost", "page": 50,
   "label": "الإيرادات والتكاليف والربح"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "النموذج: \\(Y=C+I+G\\) ، \\(C=30+0.8(Y-T)\\) ، \\(T=0.2Y\\) ، \\(I=30\\) ، \\(G=18\\). الدخل التوازني تقريباً:",
  "options": [
   "216.67",
   "390",
   "130",
   "350",
   "غير ذلك"
  ],
  "answerIndex": 0,
  "explanation": "<b>✅ الجواب الصحيح: 216.67</b><br><b>🧮 كيف حلّيناها:</b><div class=\"sol\"><div class=\"sol-step m\">\\(Y=30+0.8(0.8Y)+30+18\\)</div><div class=\"sol-arrow\">⬇</div><div class=\"sol-step m\">\\(Y=78+0.64Y\\)</div><div class=\"sol-arrow\">⬇</div><div class=\"sol-step m\">\\(0.36Y=78\\)</div><div class=\"sol-arrow\">⬇</div><div class=\"sol-step m\">\\(Y\\approx216.67\\)</div></div><b>❌ انتبه:</b> 390 جاية من نسيان الضريبة: \\(0.2Y=78\\).",
  "ref": {
   "url": "chapters/chapter-2-lesson.html#income", "page": 71,
   "label": "الدخل القومي: الاستهلاك والادخار"
  }
 },
  /* ===== أسئلة الكتاب (آخر الفصل) ===== */
  {book:1, "origin": "bank", "type": "tf", "question": "إشارة كثير الحدود \\(F(x)=-5x\\) هي دوماً سالبة مهما كانت \\(x\\in\\mathbb R\\).", "answer": false, "explanation": "خطأ: لما \\(x<0\\) بيصير \\(-5x>0\\).", "ref": {"url": "chapters/chapter-2-lesson.html#linear", "page": 80, "label": "التوابع من الدرجة الأولى"}},
  {book:2, "origin": "bank", "type": "tf", "question": "إشارة كثير حدود من الدرجة الثانية هي دوماً من إشارة المميز.", "answer": false, "explanation": "خطأ: لما المميز سالب، الإشارة من إشارة \\(a\\) (أمثال \\(x^2\\))، ولما موجب بتتغير الإشارة بين الجذرين.", "ref": {"url": "chapters/chapter-2-lesson.html#quadratic", "page": 45, "label": "التوابع من الدرجة الثانية"}},
  {book:3, "origin": "bank", "type": "tf", "question": "يُحسب المميز للمعادلة \\(ax^2+bx+c=0\\) بالشكل \\(\\Delta=b^2-4ac\\).", "answer": true, "explanation": "صح.", "ref": {"url": "chapters/chapter-2-lesson.html#quadratic", "page": 45, "label": "التوابع من الدرجة الثانية"}},
  {book:5, "origin": "bank", "type": "tf", "question": "إشارة كثير الحدود \\(F(x)=x^2+4\\) هي دوماً موجبة.", "answer": true, "explanation": "صح: \\(x^2+4\\ge4\\).", "ref": {"url": "chapters/chapter-2-lesson.html#quadratic", "page": 45, "label": "التوابع من الدرجة الثانية"}},
  {book:10, "origin": "bank", "type": "tf", "question": "لدينا تابع الاستهلاك الكلي \\(C=aY+b\\)، فإن النزعة الهامشية للاستهلاك \\(MPC\\) تساوي \\(a\\).", "answer": true, "explanation": "صح: \\(MPC=\\frac{dC}{dY}=a\\).", "ref": {"url": "chapters/chapter-2-lesson.html#income", "page": 71, "label": "نموذج الدخل القومي"}},
  {book:11, "origin": "bank", "type": "tf", "question": "مجموع النزعة الهامشية للادخار \\(MPS\\) والنزعة الهامشية للاستهلاك \\(MPC\\) يساوي دوماً الواحد.", "answer": true, "explanation": "صح: \\(MPC+MPS=1\\).", "ref": {"url": "chapters/chapter-2-lesson.html#income", "page": 70, "label": "نموذج الدخل القومي"}},
  {book:13, "origin": "bank", "type": "tf", "question": "من أجل إنفاق حكومي ثابت \\(G^*\\) واستثمارات ثابتة \\(I^*\\) يصبح نموذج الدخل الكلي بالصيغة \\(Y=C+I^*+G^*\\).", "answer": true, "explanation": "صح.", "ref": {"url": "chapters/chapter-2-lesson.html#income", "page": 71, "label": "نموذج الدخل القومي"}},
  {book:14, "origin": "bank", "type": "tf", "question": "لا يختلف حجم التوازن للدخل القومي من أجل مستويات مختلفة لحجم الفوائد.", "answer": false, "explanation": "خطأ: حسب نموذج IS، الدخل التوازني بيتغير مع تغيّر معدل الفائدة \\(r\\).", "ref": {"url": "chapters/chapter-2-lesson.html#income", "page": 72, "label": "نموذج الدخل القومي"}},
  {book:15, "origin": "bank", "type": "tf", "question": "في نموذج خطي للتوازن الكلي وفق نموذج LM، فإن ميل المستقيم LM لا يتعلق بحجم الكتلة النقدية المعروضة \\(M_s^*\\).", "answer": true, "explanation": "صح: تغيّر \\(M_s^*\\) بيزيح المستقيم بشكل موازي بدون ما يغيّر ميله.", "ref": {"url": "chapters/chapter-2-lesson.html#income", "page": 73, "label": "نموذج الدخل القومي"}},
  {book:16, "origin": "bank", "type": "mcq", "question": "الصيغة الرياضية \\(8y=4x+4\\) تكافئ الصيغة:", "options": ["\\(x=2y-4\\)", "\\(x=y+1\\)", "\\(x=2y-1\\)", "جميع الأجوبة السابقة خاطئة"], "answerIndex": 2, "explanation": "منقسم على 4: \\(2y=x+1\\Rightarrow x=2y-1\\).", "ref": {"url": "chapters/chapter-2-lesson.html#linear", "page": 56, "label": "التوابع من الدرجة الأولى"}},
  {book:17, "origin": "bank", "type": "mcq", "question": "إشارة كثير الحدود \\(F(x)=4x+4\\) عندما \\(x=-2\\) هي:", "options": ["سالبة", "موجبة", "لا إشارة له", "جميع الأجوبة السابقة خاطئة"], "answerIndex": 0, "explanation": "\\(F(-2)=-8+4=-4\\) سالبة.", "ref": {"url": "chapters/chapter-2-lesson.html#linear", "page": 45, "label": "التوابع من الدرجة الأولى"}},
  {book:21, "origin": "bank", "type": "mcq", "question": "إشارة كثير الحدود \\(F(x)=ax^2+bx+c\\) (حيث \\(a\\neq0\\)) إذا كان المميز سالباً هي:", "options": ["موافقة لإشارة \\(b\\)", "موافقة لإشارة \\(a\\)", "موافقة لإشارة \\(c\\)", "جميع الأجوبة السابقة خاطئة"], "answerIndex": 1, "explanation": "المميز السالب: الإشارة دايماً من إشارة \\(a\\).", "ref": {"url": "chapters/chapter-2-lesson.html#quadratic", "page": 45, "label": "التوابع من الدرجة الثانية"}},
  {book:23, "origin": "bank", "type": "mcq", "question": "يمكن رسم مستقيم تابع من الدرجة الأولى وذلك بمعرفة:", "options": ["نقطتين منه", "ميل المستقيم ونقطة منه", "معادلة المستقيم", "جميع الأجوبة السابقة صحيحة"], "answerIndex": 3, "explanation": "أي وحدة منهن بتحدد المستقيم. (بالكتاب الخيار ب «ميل المستقيم» بس، والميل لحاله ما بيكفي إلا مع نقطة.)", "ref": {"url": "chapters/chapter-2-lesson.html#linear", "page": 80, "label": "التوابع من الدرجة الأولى"}},
  {book:24, "origin": "bank", "type": "mcq", "question": "الحل المشترك لجملة المعادلتين \\(y=x^2+2x\\) و \\(y=5x+4\\) هو:", "options": ["\\(x_1=0\\)، \\(x_2=2\\)", "\\(x_1=-1\\)، \\(x_2=4\\)", "لا حل مشترك لهما", "جميع الأجوبة السابقة خاطئة"], "answerIndex": 1, "explanation": "\\(x^2+2x=5x+4\\Rightarrow x^2-3x-4=0\\Rightarrow(x-4)(x+1)=0\\).", "ref": {"url": "chapters/chapter-2-lesson.html#systems", "page": 40, "label": "جمل المعادلات"}},
  {book:25, "origin": "bank", "type": "mcq", "question": "يمكن التعبير عن الصيغة \\(a^2-2ab+b^2\\) بشكل مختلف كما يلي:", "options": ["\\((a+b)^2\\)", "\\((a-b)^2\\)", "\\((a+b)(a-b)\\)", "جميع الأجوبة السابقة خاطئة"], "answerIndex": 1, "explanation": "متطابقة مربع الفرق.", "ref": {"url": "chapters/chapter-2-lesson.html#quadratic", "page": 45, "label": "التوابع من الدرجة الثانية"}},
  {book:26, "origin": "bank", "type": "mcq", "question": "ليكن \\(D(x)=20-x\\) تابع سعر الطلب من أجل \\(x\\) قطعة من سلعة ما، فيمكن التعبير عن تابع الإيرادات الكلية \\(R(x)\\) كما يلي:", "options": ["\\(R(x)=D(x)\\)", "\\(R(x)=-x^2+20x\\)", "\\(R(x)=x^2+x\\)", "جميع الأجوبة السابقة خاطئة"], "answerIndex": 1, "explanation": "\\(R=x\\cdot D(x)=20x-x^2\\).", "ref": {"url": "chapters/chapter-2-lesson.html#cost", "page": 68, "label": "التكاليف والإيرادات والأرباح"}},
  {book:27, "origin": "bank", "type": "mcq", "question": "لدينا تابع الربح من مبيعات سلعة ما \\(P(q)=q^2-10q\\)، فإنه يمكن تحقيق ربح عندما:", "options": ["\\(q\\le10\\) فقط", "\\(q>10\\) فقط", "لا يمكن تحقيق أرباح أبداً", "جميع الأجوبة السابقة خاطئة"], "answerIndex": 1, "explanation": "\\(q(q-10)>0\\) مع \\(q\\ge0\\) بيعطي \\(q>10\\).", "ref": {"url": "chapters/chapter-2-lesson.html#cost", "page": 50, "label": "التكاليف والإيرادات والأرباح"}},
  {book:28, "origin": "bank", "type": "mcq", "question": "لدينا تابعا السعر \\(S(q)=200-5q\\) و \\(D(q)=q^2+50\\)، فإن حالة التوازن تقع عند:", "options": ["\\(q=10\\) و \\(S=D=150\\)", "لا يوجد نقطة توازن أصلاً", "\\(q=0\\) و \\(S=D=200\\)", "جميع الأجوبة السابقة خاطئة"], "answerIndex": 0, "explanation": "\\(200-5q=q^2+50\\Rightarrow q^2+5q-150=0\\Rightarrow q=10\\)، والسعر \\(150\\).", "ref": {"url": "chapters/chapter-2-lesson.html#market", "page": 80, "label": "توازن السوق"}},
  {book:29, "origin": "bank", "type": "mcq", "question": "لدينا تابع الدخل القومي لقطاعين فقط \\(Y=C+S\\)، وتابع الاستهلاك \\(C=aY+b\\)، فإن تابع الادخار \\(S\\) يكون:", "options": ["\\(S=-aY+C\\)", "\\(S=(1-a)Y-b\\)", "لا يمكن حسابه أصلاً", "جميع الأجوبة السابقة خاطئة"], "answerIndex": 1, "explanation": "\\(S=Y-C=Y-aY-b=(1-a)Y-b\\).", "ref": {"url": "chapters/chapter-2-lesson.html#income", "page": 80, "label": "نموذج الدخل القومي"}}
];
