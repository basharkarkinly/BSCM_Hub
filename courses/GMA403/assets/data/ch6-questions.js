/* بنك أسئلة الفصل 6 — GMA403 الرياضيات الاقتصادية والإدارية.
   origin:"bank" = من أسئلة الدورات أو أسئلة المقرر (الإجابة محقّقة من المقرر وبالحساب)، origin:"gen" = مكتوب من محتوى المقرر والملخص. */
const CH6_POOL = [
 {
  "origin": "bank",
  "type": "mcq",
  "question": "تابع الإنتاج \\(Q=40K^{0.3}L^{0.7}\\)، عندما \\(K=L=1\\) ما هي الإنتاجية الحدية لرأس المال؟",
  "options": [
   "40",
   "1",
   "12",
   "28",
   "غير ذلك"
  ],
  "answerIndex": 2,
  "explanation": "<b>✅ الجواب الصحيح: 12</b><br><b>🧮 كيف حلّيناها:</b><div class=\"sol\"><div class=\"sol-step m\">\\(Q'_K=40\\times0.3\\,K^{0.3-1}L^{0.7}\\)</div><div class=\"sol-arrow\">⬇</div><div class=\"sol-step m\">\\(=12K^{-0.7}L^{0.7}\\)</div><div class=\"sol-arrow\">⬇</div><div class=\"sol-step\">عند \\(K=L=1\\): \\(12\\)</div></div><b>❌ انتبه:</b> 28 هي الإنتاجية الحدية <b>للعمل</b> (\\(40\\times0.7\\))، و40 هي \\(Q\\) نفسها.",
  "ref": {
   "url": "chapters/chapter-6-lesson.html#partial", "page": 201,
   "label": "الاشتقاق الجزئي والإنتاجية الحدية"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "لدينا تابع الإيراد الكلي \\(TR(Q)=Q^2+5Q+100\\)، أوجد الإيراد الحدي:",
  "options": [
   "\\(2Q^2+5Q+100\\)",
   "\\(2Q+5\\)",
   "\\(2Q^3+5\\)",
   "\\(Q^2+100\\)",
   "غير ذلك"
  ],
  "answerIndex": 1,
  "explanation": "<b>✅ الجواب الصحيح: \\(2Q+5\\)</b><br><b>🧮 كيف حلّيناها:</b><div class=\"sol\"><div class=\"sol-step m\">\\(MR=TR'\\)</div><div class=\"sol-arrow\">⬇</div><div class=\"sol-step\">\\((Q^2)'=2Q\\) ، \\((5Q)'=5\\) ، \\((100)'=0\\)</div><div class=\"sol-arrow\">⬇</div><div class=\"sol-step m\">\\(MR=2Q+5\\)</div></div>",
  "ref": {
   "url": "chapters/chapter-6-lesson.html#marginal", "page": 172,
   "label": "التوابع الحدية"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "إذا كان السعر معطى بـ\\(P=10-0.2Q\\)، فيكون حجم الإنتاج الذي يكون عنده الدخل أعظمياً:",
  "options": [
   "25",
   "200",
   "80",
   "50",
   "غير ذلك"
  ],
  "answerIndex": 0,
  "explanation": "<b>✅ الجواب الصحيح: 25</b><br><b>🧮 كيف حلّيناها:</b><div class=\"sol\"><div class=\"sol-step m\">\\(TR=10Q-0.2Q^2\\)</div><div class=\"sol-arrow\">⬇</div><div class=\"sol-step m\">\\(TR'=10-0.4Q=0\\)</div><div class=\"sol-arrow\">⬇</div><div class=\"sol-step m\">\\(Q=25\\)</div><div class=\"sol-arrow\">⬇</div><div class=\"sol-step\">\\(TR''=-0.4\\lt0\\) ✔️ عظمى</div></div><b>❌ انتبه:</b> بملف الدورات مكتوب \\(Q=10-0.2p\\) — هيك 25 بتطلع <b>السعر</b> مو الكمية؛ بالمقرر والملخص التابع \\(P=10-0.2Q\\) والجواب \\(Q=25\\).",
  "ref": {
   "url": "chapters/chapter-6-lesson.html#optimum", "page": 169,
   "label": "النهايات الحدية والحل الأمثل"
  }
 },
 {
  "origin": "bank",
  "type": "mcq",
  "question": "لنفرض أن لدينا تابع الطلب \\(Q=60-0.3P\\)، ما هو السعر الذي يجعل تابع الطلب متكافئ المرونة؟",
  "options": [
   "90",
   "60",
   "100",
   "25",
   "غير ذلك"
  ],
  "answerIndex": 2,
  "explanation": "<b>✅ الجواب الصحيح: 100</b><br><b>🧮 كيف حلّيناها:</b><div class=\"sol\"><div class=\"sol-step m\">\\(E=-0.3\\cdot\\frac P{60-0.3P}=-1\\)</div><div class=\"sol-arrow\">⬇</div><div class=\"sol-step m\">\\(0.3P=60-0.3P\\)</div><div class=\"sol-arrow\">⬇</div><div class=\"sol-step m\">\\(0.6P=60\\)</div><div class=\"sol-arrow\">⬇</div><div class=\"sol-step m\">\\(P=100\\)</div></div>",
  "ref": {
   "url": "chapters/chapter-6-lesson.html#elasticity", "page": 155,
   "label": "المرونة"
  }
 },
 {book:15, "origin": "bank",
  "type": "tf",
  "question": "مرونة السعر بالنسبة للطلب هي مقلوب مرونة الطلب بالنسبة للسعر.",
  "answer": true,
  "explanation": "<b>✅ الجواب الصحيح: صح</b><br><b>🧮 كيف حلّيناها:</b><div class=\"sol\"><div class=\"sol-step m\">\\(E_{P/Q}=\\frac{dP}{dQ}\\cdot\\frac QP\\)</div><div class=\"sol-arrow\">⬇</div><div class=\"sol-step m\">\\(=\\frac1{E_{Q/P}}\\)</div></div>",
  "ref": {
   "url": "chapters/chapter-6-lesson.html#elasticity", "page": 187,
   "label": "المرونة"
  }
 },
 {book:8, "origin": "bank",
  "type": "tf",
  "question": "يكون تقعر منحني التابع نحو العينات السالبة إذا كانت إشارة المشتق الثاني موجبة.",
  "answer": false,
  "explanation": "<b>✅ الجواب الصحيح: خطأ</b><br><b>🧮 كيف حلّيناها:</b><div class=\"sol\"><div class=\"sol-step m\">\\(f''\\gt0\\)</div><div class=\"sol-arrow\">⬇</div><div class=\"sol-step\">تقعر نحو العينات <b>الموجبة</b> (للأعلى)</div><div class=\"sol-arrow\">⬇</div><div class=\"sol-step m\">\\(f''\\lt0\\)</div><div class=\"sol-arrow\">⬇</div><div class=\"sol-step\">نحو السالبة</div></div>",
  "ref": {
   "url": "chapters/chapter-6-lesson.html#rules", "page": 169,
   "label": "قواعد الاشتقاق"
  }
 },
 {book:14, "origin": "bank",
  "type": "tf",
  "question": "إذا كانت مرونة الطلب بالنسبة للسعر أصغر من واحد، نقول إن الطلب مرن.",
  "answer": false,
  "explanation": "<b>✅ الجواب الصحيح: خطأ</b><br><b>🧮 كيف حلّيناها:</b><div class=\"sol\"><div class=\"sol-step m\">\\(|E|\\lt1\\)</div><div class=\"sol-arrow\">⬇</div><div class=\"sol-step\">ضعيف المرونة (غير مرن)</div><div class=\"sol-arrow\">⬇</div><div class=\"sol-step\">المرن \\(|E|\\gt1\\)</div></div>",
  "ref": {
   "url": "chapters/chapter-6-lesson.html#elasticity", "page": 187,
   "label": "المرونة"
  }
 },
 {book:24, 
  "origin": "bank",
  "type": "mcq",
  "question": "مشتق التابع الجيبي \\(F(x)=\\cos x\\) هو:",
  "options": [
   "\\(-\\sin x\\)",
   "\\(\\tan x\\)",
   "\\(\\cos x\\)",
   "\\(\\sin x\\)",
   "غير ذلك"
  ],
  "answerIndex": 0,
  "explanation": "<b>✅ الجواب الصحيح: \\(-\\sin x\\)</b><br><b>🧮 كيف حلّيناها:</b><div class=\"sol\"><div class=\"sol-step m\">\\((\\cos x)'=-\\sin x\\)</div></div>",
  "ref": {
   "url": "chapters/chapter-6-lesson.html#rules", "page": 165,
   "label": "قواعد الاشتقاق"
  }
 },
 {book:26, 
  "origin": "bank",
  "type": "mcq",
  "question": "مشتق التابع \\(F(x)=e^{ax}\\) هو:",
  "options": [
   "\\(a\\,e^{ax}\\)",
   "\\(e^x\\)",
   "\\(x\\)",
   "\\(ax\\,e^{ax-1}\\)",
   "غير ذلك"
  ],
  "answerIndex": 0,
  "explanation": "<b>✅ الجواب الصحيح: \\(a\\,e^{ax}\\)</b><br><b>🧮 كيف حلّيناها:</b><div class=\"sol\"><div class=\"sol-step\">مشتق الأسي = مشتق الأس × التابع</div><div class=\"sol-arrow\">⬇</div><div class=\"sol-step m\">\\((ax)'=a\\)</div><div class=\"sol-arrow\">⬇</div><div class=\"sol-step m\">\\(F'=a\\,e^{ax}\\)</div></div>",
  "ref": {
   "url": "chapters/chapter-6-lesson.html#rules", "page": 169,
   "label": "قواعد الاشتقاق"
  }
 },
 {book:3, "origin": "bank",
  "type": "tf",
  "question": "مشتق التابع \\(F(x)=a\\) حيث \\(a\\) عدد حقيقي هو الصفر.",
  "answer": true,
  "explanation": "<b>✅ الجواب الصحيح: صح</b><br><b>🧮 كيف حلّيناها:</b><div class=\"sol\"><div class=\"sol-step\">مشتق الثابت \\(=0\\)</div></div>",
  "ref": {
   "url": "chapters/chapter-6-lesson.html#rules", "page": 181,
   "label": "قواعد الاشتقاق"
  }
 },
 {book:7, "origin": "bank",
  "type": "tf",
  "question": "يكون التابع متناقصاً إذا كان مشتقه الأول موجباً.",
  "answer": false,
  "explanation": "<b>✅ الجواب الصحيح: خطأ</b><br><b>🧮 كيف حلّيناها:</b><div class=\"sol\"><div class=\"sol-step m\">\\(f'\\gt0\\)</div><div class=\"sol-arrow\">⬇</div><div class=\"sol-step\"><b>متزايد</b></div></div>",
  "ref": {
   "url": "chapters/chapter-6-lesson.html#rules", "page": 168,
   "label": "قواعد الاشتقاق"
  }
 },
 {book:9, "origin": "bank",
  "type": "tf",
  "question": "ميل التابع \\(F(x)=3x-12\\) هو دوماً ثابت ويساوي 3.",
  "answer": true,
  "explanation": "<b>✅ الجواب الصحيح: صح</b><br><b>🧮 كيف حلّيناها:</b><div class=\"sol\"><div class=\"sol-step m\">\\(F'(x)=3\\)</div></div>",
  "ref": {
   "url": "chapters/chapter-6-lesson.html#rules", "page": 178,
   "label": "قواعد الاشتقاق"
  }
 },
 {book:12, "origin": "bank",
  "type": "tf",
  "question": "تحقق نقاط الاستقرار (سواء كانت دنيا أو عليا أو انعطاف) المعادلة \\(F'(x)=0\\).",
  "answer": true,
  "explanation": "<b>✅ الجواب الصحيح: صح</b><br><b>🧮 كيف حلّيناها:</b><div class=\"sol\"><div class=\"sol-step\">نقطة استقرار</div><div class=\"sol-arrow\">⬇</div><div class=\"sol-step\">المماس أفقي</div><div class=\"sol-arrow\">⬇</div><div class=\"sol-step m\">\\(F'=0\\)</div></div>",
  "ref": {
   "url": "chapters/chapter-6-lesson.html#qn-6-12", "page": 179,
   "label": "النهايات الحدية والحل الأمثل"
  }
 },
 {book:18, 
  "origin": "bank",
  "type": "mcq",
  "question": "المشتق الأول للتابع \\(F(x)=3x^2-4x+2\\) هو:",
  "options": [
   "\\(6x\\)",
   "\\(-4x\\)",
   "\\(6x-4\\)",
   "\\(6x-4+2\\)",
   "غير ذلك"
  ],
  "answerIndex": 2,
  "explanation": "<b>✅ الجواب الصحيح: \\(6x-4\\)</b><br><b>🧮 كيف حلّيناها:</b><div class=\"sol\"><div class=\"sol-step\">\\((3x^2)'=6x\\) ، \\((-4x)'=-4\\) ، \\((2)'=0\\)</div></div>",
  "ref": {
   "url": "chapters/chapter-6-lesson.html#rules", "page": 169,
   "label": "قواعد الاشتقاق"
  }
 },
 {book:21, 
  "origin": "bank",
  "type": "mcq",
  "question": "المشتق الثاني لتابع من الدرجة الثانية \\(F(x)=ax^2+bx+c\\) (\\(a\\ne0\\)) هو:",
  "options": [
   "دوماً ثابت ويساوي \\(c\\)",
   "دوماً ثابت ويساوي \\(b\\)",
   "دوماً ثابت ويساوي \\(2a\\)",
   "\\(2ax+b\\)",
   "غير ذلك"
  ],
  "answerIndex": 2,
  "explanation": "<b>✅ الجواب الصحيح: دوماً ثابت ويساوي \\(2a\\)</b><br><b>🧮 كيف حلّيناها:</b><div class=\"sol\"><div class=\"sol-step m\">\\(F'=2ax+b\\)</div><div class=\"sol-arrow\">⬇</div><div class=\"sol-step m\">\\(F''=2a\\)</div></div><b>❌ انتبه:</b> \\(2ax+b\\) هو المشتق <b>الأول</b>.",
  "ref": {
   "url": "chapters/chapter-6-lesson.html#rules", "page": 181,
   "label": "قواعد الاشتقاق"
  }
 },
 {book:23, 
  "origin": "bank",
  "type": "mcq",
  "question": "مشتق تابع لوغاريتم طبيعي \\(y=\\ln F(x)\\) هو:",
  "options": [
   "\\(F'(x)\\)",
   "\\(\\frac{F'(x)}{F(x)}\\)",
   "\\(\\frac1{F'(x)}\\)",
   "\\(\\frac{F(x)}{F'(x)}\\)",
   "غير ذلك"
  ],
  "answerIndex": 1,
  "explanation": "<b>✅ الجواب الصحيح: \\(\\frac{F'(x)}{F(x)}\\)</b><br><b>🧮 كيف حلّيناها:</b><div class=\"sol\"><div class=\"sol-step\">مشتق ما داخل اللوغاريتم ÷ ما داخله</div></div>",
  "ref": {
   "url": "chapters/chapter-6-lesson.html#rules", "page": 169,
   "label": "قواعد الاشتقاق"
  }
 },
 {book:29, "origin": "bank",
  "type": "mcq",
  "question": "لدينا تابع التكاليف الكلية \\(TC(Q)=Q^2-10Q\\)، فإن وسطي تكلفة القطعة \\(AC(Q)\\):",
  "options": [
   "\\(Q-10\\)",
   "\\(Q^3-10Q^2\\)",
   "\\(2Q-10\\)",
   "\\(2Q+10Q\\)",
   "غير ذلك"
  ],
  "answerIndex": 0,
  "explanation": "<b>✅ الجواب الصحيح: \\(Q-10\\)</b><br><b>🧮 كيف حلّيناها:</b><div class=\"sol\"><div class=\"sol-step m\">\\(AC=\\frac{TC}Q\\)</div><div class=\"sol-arrow\">⬇</div><div class=\"sol-step m\">\\(=\\frac{Q^2-10Q}Q=Q-10\\)</div></div><b>❌ انتبه:</b> \\(2Q-10\\) هي التكلفة <b>الحدية</b> MC.",
  "ref": {
   "url": "chapters/chapter-6-lesson.html#marginal", "page": 185,
   "label": "التوابع الحدية"
  }
 },
 {book:33, "origin": "bank",
  "type": "mcq",
  "question": "المشتق الجزئي للتابع \\(F(x,y)=2x^2+y^2\\) بالنسبة لـ\\(x\\) هو:",
  "options": [
   "\\(2y\\)",
   "\\(4x\\)",
   "\\(2x+2y\\)",
   "\\(4x+2y\\)",
   "غير ذلك"
  ],
  "answerIndex": 1,
  "explanation": "<b>✅ الجواب الصحيح: \\(4x\\)</b><br><b>🧮 كيف حلّيناها:</b><div class=\"sol\"><div class=\"sol-step\">\\(y\\) ثابت</div><div class=\"sol-arrow\">⬇</div><div class=\"sol-step m\">\\((y^2)'_x=0\\)</div><div class=\"sol-arrow\">⬇</div><div class=\"sol-step m\">\\(\\frac{\\partial F}{\\partial x}=4x\\)</div></div>",
  "ref": {
   "url": "chapters/chapter-6-lesson.html#partial", "page": 193,
   "label": "الاشتقاق الجزئي والإنتاجية الحدية"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "تابع الطلب \\(Q=80-2P\\) عند \\(P=10\\). مرونة الطلب السعرية:",
  "options": [
   "\\(-\\frac13\\)",
   "\\(-2\\)",
   "\\(-\\frac14\\)",
   "\\(-3\\)",
   "غير ذلك"
  ],
  "answerIndex": 0,
  "explanation": "<b>✅ الجواب الصحيح: \\(-\\frac13\\)</b><br><b>🧮 كيف حلّيناها:</b><div class=\"sol\"><div class=\"sol-step m\">\\(Q(10)=60\\)</div><div class=\"sol-arrow\">⬇</div><div class=\"sol-step m\">\\(E=-2\\cdot\\frac{10}{60}\\)</div><div class=\"sol-arrow\">⬇</div><div class=\"sol-step m\">\\(=-\\frac13\\)</div><div class=\"sol-arrow\">⬇</div><div class=\"sol-step\">ضعيف المرونة</div></div>",
  "ref": {
   "url": "chapters/chapter-6-lesson.html#elasticity", "page": 199,
   "label": "المرونة"
  }
 },
 {
  "origin": "gen",
  "type": "mcq",
  "question": "تابع التكاليف المتوسطة \\(AC=3Q^2+2Q-5+\\frac{100}Q\\). التكلفة الحدية عند \\(Q=2\\):",
  "options": [
   "21",
   "73",
   "59",
   "45",
   "غير ذلك"
  ],
  "answerIndex": 4,
  "explanation": "<b>✅ الجواب الصحيح: غير ذلك</b><br><b>🧮 كيف حلّيناها:</b><div class=\"sol\"><div class=\"sol-step m\">\\(TC=3Q^3+2Q^2-5Q+100\\)</div><div class=\"sol-arrow\">⬇</div><div class=\"sol-step m\">\\(MC=9Q^2+4Q-5\\)</div><div class=\"sol-arrow\">⬇</div><div class=\"sol-step m\">\\(MC(2)=36+8-5=39\\)</div><div class=\"sol-arrow\">⬇</div><div class=\"sol-step\">39 مو بالخيارات</div><div class=\"sol-arrow\">⬇</div><div class=\"sol-step\">غير ذلك</div></div><b>❌ انتبه:</b> لا تشتق AC مباشرة (بتطلع 21 تقريباً بأخطاء الإشارة) — أول شي \\(TC=AC\\times Q\\).",
  "ref": {
   "url": "chapters/chapter-6-lesson.html#marginal", "page": 172,
   "label": "التوابع الحدية"
  }
 },
  /* ===== أسئلة الكتاب (آخر الفصل) ===== */
  {book:1, "origin": "bank", "type": "tf", "question": "يُعبّر مماس المنحني البياني لتابع عند نقطة ما منه عن ظل الزاوية التي يصنعها المماس مع المحور الأفقي.", "answer": true, "explanation": "صح: المشتق عند النقطة = ميل المماس = ظل زاويته مع المحور الأفقي.", "ref": {"url": "chapters/chapter-6-lesson.html#rules", "page": 160, "label": "قواعد الاشتقاق"}},
  {book:2, "origin": "bank", "type": "tf", "question": "ندعو عملية البحث عن مشتق تابع عددي بعملية التكامل Integration.", "answer": false, "explanation": "خطأ: اسمها الاشتقاق (التفاضل)، والتكامل عكسها.", "ref": {"url": "chapters/chapter-6-lesson.html#rules", "page": 178, "label": "قواعد الاشتقاق"}},
  {book:4, "origin": "bank", "type": "tf", "question": "مشتق تابع عددي مضروب بعدد ثابت يساوي مشتق التابع مطروحاً منه الثابت.", "answer": false, "explanation": "خطأ: \\((c\\,f)'=c\\,f'\\).", "ref": {"url": "chapters/chapter-6-lesson.html#rules", "page": 169, "label": "قواعد الاشتقاق"}},
  {book:5, "origin": "bank", "type": "tf", "question": "مشتق التابع الأسي \\(x^n\\) يساوي حاصل جداء الأس بالتابع بعد إنقاص الأس واحداً.", "answer": true, "explanation": "صح: \\((x^n)'=n\\,x^{n-1}\\).", "ref": {"url": "chapters/chapter-6-lesson.html#rules", "page": 164, "label": "قواعد الاشتقاق"}},
  {book:6, "origin": "bank", "type": "tf", "question": "مشتق تابع لوغاريتم طبيعي يساوي مشتق ما داخل اللوغاريتم مقسوماً على التابع.", "answer": true, "explanation": "صح: \\((\\ln F)'=\\frac{F'}{F}\\).", "ref": {"url": "chapters/chapter-6-lesson.html#rules", "page": 164, "label": "قواعد الاشتقاق"}},
  {book:10, "origin": "bank", "type": "tf", "question": "مشتق التابع \\(F(x)=x^n\\) هو \\(F'(x)=n\\,x^{n-1}\\).", "answer": true, "explanation": "صح.", "ref": {"url": "chapters/chapter-6-lesson.html#rules", "page": 169, "label": "قواعد الاشتقاق"}},
  {book:11, "origin": "bank", "type": "tf", "question": "يُعبّر المشتق الثاني للتابع العددي عن تزايد أو تناقص التابع.", "answer": false, "explanation": "خطأ: التزايد والتناقص من إشارة المشتق الأول، والمشتق الثاني بيحدد التقعر.", "ref": {"url": "chapters/chapter-6-lesson.html#optimum", "page": 169, "label": "القيم القصوى"}},
  {book:13, "origin": "bank", "type": "tf", "question": "مرونة الطلب بالنسبة للسعر هي النسبة المئوية للتغير في الطلب مقسومة على النسبة المئوية للتغير في السعر.", "answer": true, "explanation": "صح.", "ref": {"url": "chapters/chapter-6-lesson.html#elasticity", "page": 187, "label": "المرونة"}},
  {book:16, "origin": "bank", "type": "tf", "question": "يمكن مقاربة التغير الإجمالي في تابع متعدد المتغيرات بتقريبات مقبولة للتغيرات المستقلة في المجاهيل (Small Increments Formula).", "answer": true, "explanation": "صح.", "ref": {"url": "chapters/chapter-6-lesson.html#partial", "page": 193, "label": "المشتقات الجزئية"}},
  {book:17, "origin": "bank", "type": "tf", "question": "يمكن حساب المعدل الهامشي للتعويض التقني (MRTS) بين رأس المال والعمالة بالمشتق الضمني \\(\\frac{dK}{dL}\\) لتابع الإنتاج \\(F(K,L)\\).", "answer": true, "explanation": "صح.", "ref": {"url": "chapters/chapter-6-lesson.html#partial", "page": 201, "label": "المشتقات الجزئية"}},
  {book:19, "origin": "bank", "type": "mcq", "question": "المشتق الثاني لتابع من الدرجة الأولى \\(F(x)=ax+b\\) (حيث \\(a\\neq0\\)) هو:", "options": ["دوماً ثابت ويساوي \\(a\\)", "دوماً ثابت ويساوي الصفر", "دوماً ثابت ويساوي \\(b\\)", "جميع الأجوبة السابقة خاطئة"], "answerIndex": 1, "explanation": "\\(F'=a\\) ثابت، فـ \\(F''=0\\).", "ref": {"url": "chapters/chapter-6-lesson.html#rules", "page": 181, "label": "قواعد الاشتقاق"}},
  {book:20, "origin": "bank", "type": "mcq", "question": "يكون التابع \\(F(x)\\) متناقصاً على مجال معرّف عليه إذا كان:", "options": ["مشتقه الأول \\(F'(x)\\) سالباً", "مشتقه الأول موجباً أو سالباً", "مشتقه الأول \\(F'(x)\\) موجباً", "جميع الأجوبة السابقة خاطئة"], "answerIndex": 0, "explanation": "\\(F'<0\\Rightarrow\\) متناقص.", "ref": {"url": "chapters/chapter-6-lesson.html#optimum", "page": 168, "label": "القيم القصوى"}},
  {book:22, "origin": "bank", "type": "mcq", "question": "مشتق مقلوب التابع \\(G(x)=\\frac1{F(x)}\\) هو:", "options": ["\\(G'(x)=\\frac1{F'(x)}\\)", "\\(G'(x)=\\frac{F'(x)}{F(x)}\\)", "\\(G'(x)=-\\frac{F'(x)}{(F(x))^2}\\)", "جميع الأجوبة السابقة خاطئة"], "answerIndex": 2, "explanation": "\\(\\left(\\frac1F\\right)'=-\\frac{F'}{F^2}\\). (إشارة الناقص غايبة بنص الكتاب المستخرج.)", "ref": {"url": "chapters/chapter-6-lesson.html#rules", "page": 179, "label": "قواعد الاشتقاق"}},
  {book:25, "origin": "bank", "type": "mcq", "question": "مشتق التابع \\(F(x)=x^{\\frac1n}\\) هو:", "options": ["\\(F'(x)=\\frac1n\\,x^{n-1}\\)", "\\(F'(x)=n\\,x^{\\frac1n}\\)", "\\(F'(x)=\\frac1n\\,x^{\\frac{1-n}{n}}\\)", "جميع الأجوبة السابقة خاطئة"], "answerIndex": 2, "explanation": "\\(\\frac1n\\,x^{\\frac1n-1}=\\frac1n\\,x^{\\frac{1-n}{n}}\\).", "ref": {"url": "chapters/chapter-6-lesson.html#rules", "page": 169, "label": "قواعد الاشتقاق"}},
  {book:27, "origin": "bank", "type": "mcq", "question": "المشتق الثاني للتابع \\(F(x)=x^2+2x\\) هو:", "options": ["\\(F''(x)=4\\)", "\\(F''(x)=2x+x\\)", "\\(F''(x)=2x\\)", "جميع الأجوبة السابقة خاطئة"], "answerIndex": 3, "explanation": "\\(F'=2x+2\\Rightarrow F''=2\\)، ومو موجودة بالخيارات.", "ref": {"url": "chapters/chapter-6-lesson.html#rules", "page": 169, "label": "قواعد الاشتقاق"}},
  {book:28, "origin": "bank", "type": "mcq", "question": "لدينا تابع الإيرادات الكلية \\(TR(Q)=Q^2+5Q+100\\)، فإن تابع الإيرادات الحدية \\(MR(Q)\\) هو:", "options": ["\\(MR(Q)=TR(Q)\\)", "\\(MR(Q)=Q^2+100\\)", "\\(MR(Q)=2Q+5\\)", "جميع الأجوبة السابقة خاطئة"], "answerIndex": 2, "explanation": "\\(MR=\\frac{dTR}{dQ}=2Q+5\\).", "ref": {"url": "chapters/chapter-6-lesson.html#marginal", "page": 174, "label": "التحليل الحدي"}},
  {book:30, "origin": "bank", "type": "mcq", "question": "تُحسب مرونة الطلب \\(Q\\) بالنسبة للسعر \\(P\\) كما يلي:", "options": ["\\(E=\\frac{dQ}{dP}\\)", "\\(E=\\frac PQ\\cdot\\frac{dQ}{dP}\\)", "\\(E=\\frac1P\\cdot\\frac{dQ}{dP}\\)", "جميع الأجوبة السابقة خاطئة"], "answerIndex": 1, "explanation": "المرونة = المشتق × (السعر/الكمية).", "ref": {"url": "chapters/chapter-6-lesson.html#elasticity", "page": 186, "label": "المرونة"}},
  {book:31, "origin": "bank", "type": "mcq", "question": "ليكن تابع الإيرادات \\(TR(Q)=P\\cdot Q\\)، فإن العلاقة بين مرونة الطلب \\(E\\) والإيرادات الهامشية \\(MR\\) هي:", "options": ["\\(MR=P\\left(1+\\frac1E\\right)\\)", "\\(MR=1+E\\)", "\\(MR=1+\\frac1E\\)", "جميع الأجوبة السابقة خاطئة"], "answerIndex": 0, "explanation": "\\(MR=P+Q\\frac{dP}{dQ}=P\\left(1+\\frac1E\\right)\\).", "ref": {"url": "chapters/chapter-6-lesson.html#elasticity", "page": 189, "label": "المرونة"}},
  {book:32, "origin": "bank", "type": "mcq", "question": "لدينا تابع الطلب \\(P=aQ+b\\) حيث \\(P\\neq b\\)، فإن مرونة الطلب بالنسبة للسعر \\(E\\) تُحسب كما يلي:", "options": ["\\(E=\\frac{P}{P-b}\\)", "\\(E=\\frac PQ\\)", "\\(E=-b\\)", "جميع الأجوبة السابقة خاطئة"], "answerIndex": 0, "explanation": "\\(\\frac{dQ}{dP}=\\frac1a\\) و \\(aQ=P-b\\)، فـ \\(E=\\frac{P}{aQ}=\\frac{P}{P-b}\\).", "ref": {"url": "chapters/chapter-6-lesson.html#elasticity", "page": 186, "label": "المرونة"}},
  {book:34, "origin": "bank", "type": "mcq", "question": "المشتق الجزئي للتابع \\(F(x,y)=\\frac{x^2}{y}+x\\) بالنسبة للمجهول \\(y\\) هو:", "options": ["\\(\\frac{\\partial F}{\\partial y}=y+x\\)", "\\(\\frac{\\partial F}{\\partial y}=-\\frac{x^2}{y^2}\\)", "\\(\\frac{\\partial F}{\\partial y}=-\\frac{x^2}{y^2}+x\\)", "جميع الأجوبة السابقة خاطئة"], "answerIndex": 1, "explanation": "\\(x\\) ثابت بالنسبة لـ \\(y\\)، و \\(\\left(\\frac1y\\right)'=-\\frac1{y^2}\\).", "ref": {"url": "chapters/chapter-6-lesson.html#partial", "page": 193, "label": "المشتقات الجزئية"}}
];
