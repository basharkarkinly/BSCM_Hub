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
 },
 {
  "id": "culture",
  "en": "Culture",
  "ar": "الثقافة",
  "defAr": "مجموع القيم والطقوس والرموز والمعتقدات وطرق التفكير اللي بتنتعلّم وبتنتشارك وبتنتقل من جيل لجيل.",
  "ref": "chapters/chapter-2-lesson.html#culture",
  "def": "Sum of the values, rituals, symbols, beliefs, and thought processes that are learned and shared by a group of people, then transmitted from generation to generation.",
  "ch": 2
 },
 {
  "id": "software-mind",
  "en": "Software of the mind",
  "ar": "برمجيات العقل (تعريف هوفستيد)",
  "defAr": "الثقافة دليل لكيف نفكّر ونتصرف، وأداة لحل المشاكل.",
  "ref": "chapters/chapter-2-lesson.html#culture",
  "def": "Geert Hofstede refers to culture as the 'software of the mind'; it provides a guide for humans on how to think and behave; it is a problem-solving tool.",
  "ch": 2
 },
 {
  "id": "prescriptive",
  "en": "Culture is prescriptive",
  "ar": "الثقافة توجيهية (بتحدد المقبول)",
  "defAr": "بتحدد شو السلوك المقبول، فبتسهّل قرار الشراء.",
  "ref": "chapters/chapter-2-lesson.html#char-1",
  "def": "It prescribes the kinds of behavior considered acceptable in the society; it simplifies decision making by limiting product choices to those which are socially acceptable.",
  "ch": 2
 },
 {
  "id": "material-culture",
  "en": "Material Culture",
  "ar": "الثقافة المادية",
  "defAr": "الأدوات والتكنولوجيا والبنية (نقل، طاقة، اتصالات).",
  "ref": "chapters/chapter-2-lesson.html#material",
  "def": "Tools, artifacts and technology; it affects the level of demand, the quality and types of products demanded, their functional features, production and distribution.",
  "ch": 2
 },
 {
  "id": "attitude",
  "en": "Attitude",
  "ar": "الموقف / الاتجاه",
  "defAr": "ميل متعلَّم للاستجابة بنفس الطريقة تجاه شي معيّن.",
  "ref": "chapters/chapter-2-lesson.html#attitude",
  "def": "A learned tendency to respond in a consistent way to a given object or entity. Attitudes are clusters of interrelated beliefs.",
  "ch": 2
 },
 {
  "id": "belief",
  "en": "Belief",
  "ar": "المعتقد",
  "defAr": "معرفة منظمة الشخص مقتنع إنها صحيحة عن العالم.",
  "ref": "chapters/chapter-2-lesson.html#attitude",
  "def": "An organized pattern of knowledge that an individual holds to be true about the world.",
  "ch": 2
 },
 {
  "id": "value",
  "en": "Value",
  "ar": "القيمة",
  "defAr": "قناعة دائمة إنو سلوك معيّن أفضل من غيرو، وهي أعمق مستوى بالثقافة.",
  "ref": "chapters/chapter-2-lesson.html#attitude",
  "def": "An enduring belief or feeling that a specific mode of conduct is personally or socially preferable to another; values represent the deepest level of culture.",
  "ch": 2
 },
 {
  "id": "subculture",
  "en": "Subcultures",
  "ar": "الثقافات الفرعية",
  "defAr": "مجموعات أصغر جوّا الثقافة الكبيرة، وفرص لأسواق متخصصة (niche).",
  "ref": "chapters/chapter-2-lesson.html#abv-sub",
  "def": "Smaller groups with their own shared subset of attitudes, beliefs, and values; they represent attractive niche marketing opportunities.",
  "ch": 2
 },
 {
  "id": "religion",
  "en": "Religion",
  "ar": "الدين",
  "defAr": "منظومة معتقدات بتجاوب عالأسئلة الروحية.",
  "ref": "chapters/chapter-2-lesson.html#religion",
  "def": "A belief system that answers spiritual questions.",
  "ch": 2
 },
 {
  "id": "aesthetics",
  "en": "Aesthetics",
  "ar": "الجماليات (الذوق)",
  "defAr": "مفهوم الجمال والذوق: ألوان، أشكال، موسيقا، تصميم، تغليف.",
  "ref": "chapters/chapter-2-lesson.html#aesthetics",
  "def": "Ideas in a culture concerning beauty and good taste as expressed in art, drama, dancing, color and form; affects design, colors, packaging, brand names and media messages.",
  "ch": 2
 },
 {
  "id": "education",
  "en": "Education",
  "ar": "التعليم",
  "defAr": "مستوى التعليم بيأثر عالإعلان والملصقات وبحوث السوق والتعليمات.",
  "ref": "chapters/chapter-2-lesson.html#education",
  "def": "Can transmit cultural ideas or be used for change; education levels affect advertising and labeling, market research, complex products with instructions, and relations with distributors.",
  "ch": 2
 },
 {
  "id": "language",
  "en": "Language",
  "ar": "اللغة",
  "defAr": "أوضح فرق بين الثقافات، ومراية الثقافة.",
  "ref": "chapters/chapter-2-lesson.html#language",
  "def": "The most obvious and easily identifiable difference between cultures; the mirror of the culture.",
  "ch": 2
 },
 {
  "id": "nonverbal",
  "en": "Non-verbal language",
  "ar": "اللغة غير المنطوقة (لغة الجسد)",
  "defAr": "الوقت والمسافة والاتفاق والصداقة والتفاوض.",
  "ref": "chapters/chapter-2-lesson.html#nonverbal",
  "def": "Culturally derived behavioral displays: time, space, negotiation, friendship patterns, and business agreements.",
  "ch": 2
 },
 {
  "id": "low-context",
  "en": "Low-context culture",
  "ar": "ثقافة منخفضة السياق",
  "defAr": "الكلام صريح وواضح، والكلمات بتحمل المعنى.",
  "ref": "chapters/chapter-2-lesson.html#context",
  "def": "Messages are explicit and specific and the words carry most of the communication power; non-verbal cues are less important.",
  "ch": 2
 },
 {
  "id": "high-context",
  "en": "High-context culture",
  "ar": "ثقافة عالية السياق",
  "defAr": "المعنى بالسياق ولغة الجسد أكتر من الكلمات.",
  "ref": "chapters/chapter-2-lesson.html#context",
  "def": "Less information is contained in the verbal part of a message; more resides in the context: background, associations, body language and basic values.",
  "ch": 2
 },
 {
  "id": "hofstede",
  "en": "Hofstede's cultural typology",
  "ar": "أبعاد هوفستيد الثقافية",
  "defAr": "خمس أبعاد لمقارنة ثقافات الدول.",
  "ref": "chapters/chapter-2-lesson.html#hofstede",
  "def": "Cultures of different nations can be compared in terms of five dimensions: individualism/collectivism, power distance, uncertainty avoidance, masculinity, long-term orientation.",
  "ch": 2
 },
 {
  "id": "individualism",
  "en": "Individualist / Collectivist",
  "ar": "الفردية / الجماعية",
  "aka": [
   "Individualist cultures",
   "Collectivist cultures"
  ],
  "defAr": "قديش الأفراد مندمجين بمجموعات.",
  "ref": "chapters/chapter-2-lesson.html#hof-ind",
  "def": "The degree to which individuals in a society are integrated into groups.",
  "ch": 2
 },
 {
  "id": "power-distance",
  "en": "Power distance",
  "ar": "مسافة السلطة",
  "defAr": "قديش عدم المساواة بين الناس مقبول.",
  "ref": "chapters/chapter-2-lesson.html#hof-pd",
  "def": "The degree of inequality among people that is viewed as being acceptable.",
  "ch": 2
 },
 {
  "id": "uncertainty-avoidance",
  "en": "Uncertainty avoidance",
  "ar": "تجنّب عدم التأكد",
  "defAr": "قديش الناس بيحاولوا يسيطروا عالمستقبل ويخافوا من الغموض.",
  "ref": "chapters/chapter-2-lesson.html#hof-ua",
  "def": "In some cultures people try to control the future; in others they feel less threatened by ambiguous situations and let the future happen.",
  "ch": 2
 },
 {
  "id": "masculinity",
  "en": "Masculinity / Femininity",
  "ar": "الذكورية / الأنثوية",
  "aka": [
   "Masculinity"
  ],
  "defAr": "قيم المنافسة والنجاح مقابل قيم التضامن وجودة الحياة.",
  "ref": "chapters/chapter-2-lesson.html#hof-mas",
  "def": "'Male' values (assertiveness, status, success, competitive drive) versus 'female' values (people-oriented, solidarity, quality of life).",
  "ch": 2
 },
 {
  "id": "long-term",
  "en": "Long-term orientation",
  "ar": "التوجه طويل الأمد",
  "aka": [
   "Short-term orientation"
  ],
  "defAr": "طويل الأمد: المستقبل والادخار. قصير الأمد: الماضي والتقاليد.",
  "ref": "chapters/chapter-2-lesson.html#hof-lto",
  "def": "Long-term societies focus on the present and the future and prepare for it; short-term cultures value the past and time-honored traditions.",
  "ch": 2
 },
 {
  "id": "src",
  "en": "Self-Reference Criterion (SRC)",
  "ar": "معيار المرجعية الذاتية",
  "aka": [
   "SRC"
  ],
  "defAr": "نميل بلا وعي نفسّر أي موقف من خلال ثقافتنا نحنا.",
  "ref": "chapters/chapter-2-lesson.html#src",
  "def": "People's unconscious tendency to resort to their own cultural experience and value systems to interpret a given business situation.",
  "ch": 2
 },
 {
  "id": "diffusion",
  "en": "Diffusion theory",
  "ar": "نظرية الانتشار",
  "defAr": "كيف بينتشر المنتج الجديد بين الناس.",
  "ref": "chapters/chapter-2-lesson.html#diffusion",
  "def": "Everett Rogers: three concepts — the adoption process, characteristics of innovations, and adopter categories.",
  "ch": 2
 },
 {
  "id": "adoption-process",
  "en": "Adoption process",
  "ar": "عملية التبنّي",
  "defAr": "مراحل ذهنية من أول ما تسمع بالمنتج لحد ما تشتريه.",
  "ref": "chapters/chapter-2-lesson.html#adoption",
  "def": "The mental stages from the first knowledge of an innovation to product adoption or purchase: awareness, interest, evaluation, trial, adoption.",
  "ch": 2
 },
 {
  "id": "innov-char",
  "en": "Characteristics of innovations",
  "ar": "خصائص الابتكار",
  "defAr": "خمس عوامل بتسرّع أو بتبطّئ تبني المنتج.",
  "ref": "chapters/chapter-2-lesson.html#innov-char",
  "def": "Five factors affecting the rate of adoption: relative advantage, compatibility, complexity, divisibility, communicability.",
  "ch": 2
 },
 {
  "id": "adopter-cat",
  "en": "Adopter categories",
  "ar": "فئات المتبنّين",
  "defAr": "تصنيف الناس حسب سرعة تبنيهم للجديد.",
  "ref": "chapters/chapter-2-lesson.html#adopters",
  "def": "Classifications of individuals in a market on the basis of innovativeness: innovators 2.5%, early adopters 13.5%, early majority 34%, late majority 34%, laggards 16%.",
  "ch": 2
 },
 {
  "id": "innovators",
  "en": "Innovators",
  "ar": "المبتكرون (أول 2.5%)",
  "defAr": "أول 2.5% بيشتروا.",
  "ref": "chapters/chapter-2-lesson.html#adopters",
  "def": "The first 2.5 percent to purchase a product.",
  "ch": 2
 },
 {
  "id": "laggards",
  "en": "Laggards",
  "ar": "المتأخرون (آخر 16%)",
  "defAr": "آخر 16% بيشتروا.",
  "ref": "chapters/chapter-2-lesson.html#adopters",
  "def": "The final 16 percent to purchase a product.",
  "ch": 2
 }
];
