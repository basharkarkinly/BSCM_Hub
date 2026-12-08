/* قاموس المادة — كل مصطلح: en (متل الكتاب)، ar (المعنى)، def (تعريف الكتاب بالإنكليزي)، defAr (شرح عربي)، ch (الفصل)، ref (مكانو بالدرس)، aka (أسماء تانية بتنربط تلقائياً بالأسئلة) */
const GLOSSARY = [
 {
  "id": "international-marketing",
  "en": "International Marketing",
  "ar": "التسويق الدولي",
  "defAr": "تخطيط وتنفيذ تصميم وتسعير وترويج وتوزيع الأفكار والسلع والخدمات بأكتر من بلد، لعمل تبادلات بترضي أهداف الأفراد والمنظمات.",
  "ref": "chapters/chapter-1-lesson.html#definition",
  "def": "The multinational process of planning and executing the conception, pricing, promotion and distribution of ideas, goods and services to create exchanges that satisfy individual and organizational objectives (AMA).",
  "ch": 1
 },
 {
  "id": "multinational",
  "en": "Multinational",
  "ar": "متعدد الجنسيات (بعدة دول)",
  "defAr": "النشاطات التسويقية بتصير بعدة بلدان، ولازم يكون في تنسيق بيناتها.",
  "ref": "chapters/chapter-1-lesson.html#definition",
  "def": "Marketing activities are undertaken in several countries and they should somehow be coordinated across nations.",
  "ch": 1
 },
 {
  "id": "no-direct",
  "en": "No Direct Foreign Marketing",
  "ar": "لا يوجد تسويق خارجي مباشر",
  "defAr": "الشركة ما بتسعى لزبائن برّا، بس منتجاتها ممكن توصل لبرّا عن طريق تجّار أو موزعين.",
  "ref": "chapters/chapter-1-lesson.html#stage-1",
  "def": "No active cultivation of customers outside national boundaries; however, the company's products may reach foreign markets.",
  "ch": 1
 },
 {
  "id": "infrequent",
  "en": "Infrequent Foreign Marketing",
  "ar": "تسويق خارجي متقطّع (غير منتظم)",
  "defAr": "بيع لبرّا بس لما يصير فائض مؤقت، بلا نية لوجود دائم بالسوق الخارجي.",
  "ref": "chapters/chapter-1-lesson.html#stage-2",
  "def": "Temporary surpluses caused by variations in production levels or demand may result in infrequent marketing overseas.",
  "ch": 1
 },
 {
  "id": "regular",
  "en": "Regular Foreign Marketing",
  "ar": "تسويق خارجي منتظم",
  "defAr": "في طاقة إنتاجية دائمة مخصصة للأسواق الخارجية، والبيع لبرّا صار مستمر.",
  "ref": "chapters/chapter-1-lesson.html#stage-3",
  "def": "The firm has permanent productive capacity devoted to the production of goods to be marketed on a continuing basis in foreign markets.",
  "ch": 1
 },
 {
  "id": "intl-stage",
  "en": "International Marketing (stage)",
  "ar": "مرحلة التسويق الدولي",
  "defAr": "الشركة ملتزمة بالكامل بالأسواق الخارجية، وبتنتج وبتسوّق حول العالم، وصارت معتمدة على الإيرادات الخارجية.",
  "ref": "chapters/chapter-1-lesson.html#stage-4",
  "def": "Companies are fully committed and involved in international marketing activities; the company becomes an international or multinational marketing firm dependent on foreign revenues.",
  "ch": 1
 },
 {
  "id": "global-marketing",
  "en": "Global Marketing",
  "ar": "التسويق العالمي",
  "defAr": "الشركة بتعامل العالم كلو، مع سوقها المحلي، كسوق واحد.",
  "ref": "chapters/chapter-1-lesson.html#stage-5",
  "def": "Companies treat the world, including their home market, as their market.",
  "ch": 1
 },
 {
  "id": "eprg",
  "en": "EPRG Framework",
  "ar": "إطار EPRG لتوجهات الإدارة",
  "defAr": "أربع نظرات للإدارة تجاه الأسواق الخارجية: متمركزة حول البلد الأم، متعددة المراكز، إقليمية، عالمية.",
  "ref": "chapters/chapter-1-lesson.html#eprg",
  "def": "The world view of a company's personnel can be described as ethnocentric, polycentric, regiocentric, and geocentric; collectively known as the EPRG framework.",
  "ch": 1
 },
 {
  "id": "ethnocentric",
  "en": "Ethnocentric Orientation",
  "ar": "التوجه المتمركز حول البلد الأم",
  "aka": [
   "Ethnocentrism",
   "Ethnocentric"
  ],
  "defAr": "الإدارة شايفة إنو بلدها الأم أحسن من باقي العالم، واللي بينجح عندها لازم ينجح بكل مكان بلا تكييف.",
  "ref": "chapters/chapter-1-lesson.html#ethno",
  "def": "A person who assumes that his/her home country is superior to the rest of the world.",
  "ch": 1
 },
 {
  "id": "polycentric",
  "en": "Polycentric Orientation",
  "ar": "التوجه متعدد المراكز",
  "aka": [
   "Polycentric"
  ],
  "defAr": "كل بلد إلو خصوصيتو، فكل فرع بيعمل استراتيجيتو الخاصة، والمنتج لازم يتكيّف.",
  "ref": "chapters/chapter-1-lesson.html#poly",
  "def": "The opposite view of ethnocentrism and the belief that each country in which you do business is unique.",
  "ch": 1
 },
 {
  "id": "regiocentric",
  "en": "Regiocentric Orientation",
  "ar": "التوجه الإقليمي",
  "aka": [
   "Regiocentric"
  ],
  "defAr": "الوحدة اللي منشتغل عليها هي الإقليم (مجموعة دول)، مو كل بلد لحالو.",
  "ref": "chapters/chapter-1-lesson.html#regio",
  "def": "The region becomes the relevant geographic unit; management's goal is to develop a regionally integrated strategy.",
  "ch": 1
 },
 {
  "id": "geocentric",
  "en": "Geocentric Orientation",
  "ar": "التوجه العالمي (المتمركز حول العالم)",
  "aka": [
   "Geocentric"
  ],
  "defAr": "العالم كلو سوق محتمل، والشركة بتعمل استراتيجية عالمية متكاملة.",
  "ref": "chapters/chapter-1-lesson.html#geo",
  "def": "A company with a geocentric orientation views the entire world as a potential market and strives to develop integrated global strategies.",
  "ch": 1
 },
 {
  "id": "standardization",
  "en": "Standardized (Extension) Approach",
  "ar": "التنميط / التوسيع",
  "aka": [
   "Standardization",
   "Extension approach"
  ],
  "defAr": "نفس المنتج بينباع بكل مكان بلا أي تعديل.",
  "ref": "chapters/chapter-1-lesson.html#ethno",
  "def": "The belief that products can be sold everywhere without adaptation.",
  "ch": 1
 },
 {
  "id": "adaptation",
  "en": "Adaptation",
  "ar": "التكييف (التوطين)",
  "aka": [
   "Localized",
   "Localization"
  ],
  "defAr": "المنتج لازم يتعدّل ليناسب كل سوق حتى ينجح.",
  "ref": "chapters/chapter-1-lesson.html#poly",
  "def": "A localized view that assumes products MUST be adapted to succeed.",
  "ch": 1
 },
 {
  "id": "transnational",
  "en": "Transnational Company",
  "ar": "شركة عابرة للحدود (عالمية)",
  "aka": [
   "Global company"
  ],
  "defAr": "شركة إدارتها تبنّت التوجه العالمي.",
  "ref": "chapters/chapter-1-lesson.html#geo",
  "def": "A company whose management has adopted a geocentric orientation is sometimes known as a global or transnational company.",
  "ch": 1
 },
 {
  "id": "nafta",
  "en": "NAFTA",
  "ar": "اتفاقية التجارة الحرة لأمريكا الشمالية",
  "defAr": "اتفاقية بين أمريكا وكندا والمكسيك.",
  "ref": "chapters/chapter-1-lesson.html#d-trade",
  "def": "North American Free Trade Agreement — the United States, Canada, and Mexico.",
  "ch": 1
 },
 {
  "id": "driving-forces",
  "en": "Driving Forces",
  "ar": "القوى الدافعة",
  "defAr": "العوامل اللي بتدفع الشركات للتسويق الدولي.",
  "ref": "chapters/chapter-1-lesson.html#drivers",
  "def": "Factors contributing to the growth of international marketing: market needs and the information revolution, communication and transportation improvements, multilateral trade agreements, product development costs, quality, and leverage.",
  "ch": 1
 },
 {
  "id": "information-revolution",
  "en": "Information Revolution",
  "ar": "ثورة المعلومات",
  "defAr": "وسائل الاتصال الحديثة خلّت الناس يقارنوا حياتهن بحياة غيرن، فتقاربت الحاجات.",
  "ref": "chapters/chapter-1-lesson.html#d-needs",
  "def": "Satellite dishes, globe-spanning TV networks, broadband Internet and social media help consumers around the world compare their lifestyles and standards of living.",
  "ch": 1
 },
 {
  "id": "multilateral",
  "en": "Multilateral Trade Agreements",
  "ar": "اتفاقيات التجارة متعددة الأطراف",
  "defAr": "اتفاقيات بين عدة دول بتسرّع الاندماج العالمي.",
  "ref": "chapters/chapter-1-lesson.html#d-trade",
  "def": "A number of multilateral trade agreements have accelerated the pace of global integration (e.g. the EU, NAFTA).",
  "ch": 1
 },
 {
  "id": "leverage",
  "en": "Leverage",
  "ar": "الرافعة (ميزة الخبرة بأكتر من بلد)",
  "defAr": "ميزة بتاخدها الشركة لأنها اشتغلت بأكتر من بلد.",
  "ref": "chapters/chapter-1-lesson.html#d-leverage",
  "def": "Some type of advantage that a company enjoys by virtue of the fact that it has experience in more than one country.",
  "ch": 1
 },
 {
  "id": "experience-transfers",
  "en": "Experience Transfers",
  "ar": "نقل الخبرات",
  "defAr": "شي نجح ببلد، منطبّقو ببلد تاني.",
  "ref": "chapters/chapter-1-lesson.html#d-leverage",
  "def": "Drawing on management practices, strategies, products, advertising appeals, or sales or promotional ideas market-tested in one country and applied to another.",
  "ch": 1
 },
 {
  "id": "scale-economies",
  "en": "Scale Economies",
  "ar": "وفورات الحجم",
  "aka": [
   "Economies of scale"
  ],
  "defAr": "كمية إنتاج أكبر = كلفة أقل للقطعة.",
  "ref": "chapters/chapter-1-lesson.html#d-leverage",
  "def": "Taking advantage of greater manufacturing volume to obtain traditional scale advantages.",
  "ch": 1
 },
 {
  "id": "resource-utilization",
  "en": "Resource Utilization",
  "ar": "استغلال الموارد",
  "defAr": "الشركة بتدوّر بكل العالم على أحسن ناس ومال ومواد خام.",
  "ref": "chapters/chapter-1-lesson.html#d-leverage",
  "def": "The ability to scan the entire world to identify people, money, and raw materials that will enable it to compete most effectively.",
  "ch": 1
 },
 {
  "id": "global-strategy",
  "en": "Global Strategy",
  "ar": "الاستراتيجية العالمية",
  "defAr": "أكبر ميزة للشركة العالمية: خطة رابحة على مستوى العالم مبنية على نظام معلومات.",
  "ref": "chapters/chapter-1-lesson.html#d-leverage",
  "def": "The global company's greatest advantage; built on an information system that scans the world business environment to identify opportunities, trends, threats, and resources.",
  "ch": 1
 },
 {
  "id": "restraining-forces",
  "en": "Restraining Forces",
  "ar": "القوى المعيقة",
  "defAr": "العوامل اللي بتعيق أو بتبطّئ التسويق الدولي.",
  "ref": "chapters/chapter-1-lesson.html#restraining",
  "def": "Management myopia, organizational culture, national controls, and opposition to globalization.",
  "ch": 1
 },
 {
  "id": "myopia",
  "en": "Management Myopia",
  "ar": "قصر النظر الإداري",
  "aka": [
   "Myopia"
  ],
  "defAr": "الإدارة ما شايفة الفرص اللي برّا، أو بتفرض قراراتها من المركز بلا ما تسمع للفرق المحلية.",
  "ref": "chapters/chapter-1-lesson.html#r-myopia",
  "def": "Management simply ignores opportunities to pursue global marketing; a 'nearsighted' and ethnocentric company will not expand geographically.",
  "ch": 1
 },
 {
  "id": "non-tariff",
  "en": "Non-tariff Barriers",
  "ar": "الحواجز غير الجمركية",
  "aka": [
   "Non-tariff barrier"
  ],
  "defAr": "عوائق غير الرسوم الجمركية بتصعّب دخول الشركات الأجنبية.",
  "ref": "chapters/chapter-1-lesson.html#r-controls",
  "def": "Barriers other than tariffs that make it difficult for foreign companies to gain access to a domestic market.",
  "ch": 1
 },
 {
  "id": "tariff",
  "en": "Tariff Barriers",
  "ar": "الحواجز الجمركية",
  "aka": [
   "Tariff"
  ],
  "defAr": "رسوم على المستوردات، وانشالت لحد كبير بالدول مرتفعة الدخل.",
  "ref": "chapters/chapter-1-lesson.html#r-controls",
  "def": "Taxes on imports; today largely removed in the high-income countries.",
  "ch": 1
 },
 {
  "id": "globaphobia",
  "en": "Globaphobia",
  "ar": "رهاب العولمة",
  "defAr": "عداء للعولمة لأنها بتضر ناس وبتفيد غيرن.",
  "ref": "chapters/chapter-1-lesson.html#r-opposition",
  "def": "An attitude of hostility toward trade agreements, global brands, or company policies that appear to result in hardship for some individuals or countries while benefiting others.",
  "ch": 1
 },
 {
  "id": "diversification",
  "en": "Diversification",
  "ar": "التنويع (توزيع المخاطر)",
  "defAr": "الأسواق الخارجية بتخفف أثر تقلّب الطلب بالسوق المحلي.",
  "ref": "chapters/chapter-1-lesson.html#b-diversification",
  "def": "One way of diversifying a company's risk is to consider foreign markets as a solution for variable demands.",
  "ch": 1
 },
 {
  "id": "global-village",
  "en": "Global Village",
  "ar": "القرية العالمية",
  "defAr": "فكرة ليفيت إنو العالم صار متل قرية وحدة بأذواق متقاربة.",
  "ref": "chapters/chapter-1-lesson.html#cases",
  "def": "Levitt's view: the popularity of American-style hamburgers, fries, and soft drinks growing around the world supports it.",
  "ch": 1
 },
 {
  "id": "global-localization",
  "en": "Global Localization",
  "ar": "العولمة المحلية (فكّر عالمياً وتصرّف محلياً)",
  "defAr": "براند عالمي بس المنتج بيتكيّف حسب كل بلد.",
  "ref": "chapters/chapter-1-lesson.html#cases",
  "def": "Offering a global brand while adapting menu items to the customs and tastes of individual countries (McDonald's).",
  "ch": 1
 }
];
