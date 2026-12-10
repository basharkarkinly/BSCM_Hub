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
 },
 {
  "id": "sovereignty",
  "en": "Sovereignty",
  "ar": "السيادة",
  "defAr": "سلطة الدولة تجاه الدول التانية، وسلطتها العليا على ناسها.",
  "ref": "chapters/chapter-3-lesson.html#sovereignty",
  "def": "Both the powers exercised by a state in relation to other countries and the supreme powers exercised over its own members.",
  "ch": 3
 },
 {
  "id": "political-risk",
  "en": "Political risk",
  "ar": "المخاطر السياسية",
  "defAr": "خطر الخسارة بسبب تغيّر السياسات (ضرايب، جمارك، مصادرة، منع تحويل الأرباح).",
  "ref": "chapters/chapter-3-lesson.html#political-risk",
  "def": "Risk of loss when investing in a given country caused by changes in a country's political structure or policies, such as tax laws, tariffs, expropriation of assets, or restriction in repatriation of profits.",
  "ch": 3
 },
 {
  "id": "confiscation",
  "en": "Confiscation",
  "ar": "المصادرة بلا تعويض",
  "defAr": "الحكومة بتاخد الملكية بلا تعويض.",
  "ref": "chapters/chapter-3-lesson.html#pr-confiscation",
  "def": "A government's taking ownership of a property without compensation.",
  "ch": 3
 },
 {
  "id": "expropriation",
  "en": "Expropriation",
  "ar": "نزع الملكية (بتعويض)",
  "defAr": "أخد الملكية مع تعويض، مو بالضرورة عادل.",
  "ref": "chapters/chapter-3-lesson.html#pr-expropriation",
  "def": "Differs from confiscation in that there is some compensation, though not necessarily just compensation.",
  "ch": 3
 },
 {
  "id": "nationalization",
  "en": "Nationalization",
  "ar": "التأميم",
  "defAr": "الحكومة بتملك وبتشغّل، وعادةً لصناعة كاملة.",
  "ref": "chapters/chapter-3-lesson.html#pr-nationalization",
  "def": "Government ownership; the government operates the business taken over; generally affects a whole industry.",
  "ch": 3
 },
 {
  "id": "domestication",
  "en": "Domestication",
  "ar": "التوطين",
  "defAr": "الشركة الأجنبية بتسلّم الملكية أو جزء منها للمواطنين.",
  "ref": "chapters/chapter-3-lesson.html#pr-domestication",
  "def": "Foreign companies hand over control and ownership, completely or partially, to the nationals.",
  "ch": 3
 },
 {
  "id": "turmoil",
  "en": "Turmoil",
  "ar": "الاضطراب",
  "defAr": "انتفاضة مفاجئة وواسعة ضد النظام.",
  "ref": "chapters/chapter-3-lesson.html#conflict",
  "def": "Instant upheaval on a massive scale against a regime (e.g., the overthrow of the Shah of Iran).",
  "ch": 3
 },
 {
  "id": "internal-war",
  "en": "Internal war",
  "ar": "الحرب الداخلية",
  "defAr": "عنف منظم واسع ضد الحكومة.",
  "ref": "chapters/chapter-3-lesson.html#conflict",
  "def": "Large-scale, organized violence against a government (e.g., Sudan, Afghanistan).",
  "ch": 3
 },
 {
  "id": "conspiracy",
  "en": "Conspiracy",
  "ar": "المؤامرة",
  "defAr": "عمل عنف متعمّد ضد اللي بالسلطة.",
  "ref": "chapters/chapter-3-lesson.html#conflict",
  "def": "An immediate, deliberate act of violence against those in power (e.g., the assassination of Anwar Sadat).",
  "ch": 3
 },
 {
  "id": "exchange-controls",
  "en": "Exchange controls",
  "ar": "الرقابة على الصرف",
  "defAr": "قيود على استعمال القطع الأجنبي.",
  "ref": "chapters/chapter-3-lesson.html#er-exchange",
  "def": "Countries with balance-of-trade difficulties impose restrictions on the free use of foreign exchange.",
  "ch": 3
 },
 {
  "id": "export-control",
  "en": "Export control",
  "ar": "الرقابة على التصدير",
  "defAr": "منع أو تأخير وصول البضائع الاستراتيجية للخصوم.",
  "ref": "chapters/chapter-3-lesson.html#er-export",
  "def": "Systems designed to deny or delay the acquisition of strategically important goods by adversaries.",
  "ch": 3
 },
 {
  "id": "import-restrictions",
  "en": "Import restrictions",
  "ar": "قيود الاستيراد",
  "defAr": "قيود بتجبر الشركة الأجنبية تشتري من البلد.",
  "ref": "chapters/chapter-3-lesson.html#er-import",
  "def": "Selective restrictions on imports of raw materials, machines and spare parts to force foreign industry to buy locally.",
  "ch": 3
 },
 {
  "id": "tariff3",
  "en": "Tariffs",
  "ar": "الرسوم الجمركية",
  "defAr": "ضريبة عالمستوردات بترفع الأسعار.",
  "ref": "chapters/chapter-3-lesson.html#er-import",
  "def": "Tariffs place a tax on imports and raise prices.",
  "ch": 3
 },
 {
  "id": "vra",
  "en": "Voluntary restraint agreements",
  "ar": "اتفاقيات التقييد الطوعي",
  "defAr": "قيود الشركة/البلد بيفرضها على حالو ليتجنب عقوبات.",
  "ref": "chapters/chapter-3-lesson.html#er-import",
  "def": "Self-imposed restrictions and cutbacks aimed at avoiding punishing trade actions from the host.",
  "ch": 3
 },
 {
  "id": "quota",
  "en": "Quota",
  "ar": "الحصة (الكوتا)",
  "aka": [
   "Quota systems",
   "quota system"
  ],
  "defAr": "بتحدد كمية المستوردات.",
  "ref": "chapters/chapter-3-lesson.html#er-import",
  "def": "Quota systems reduce the volume of imports accepted by a country.",
  "ch": 3
 },
 {
  "id": "market-control",
  "en": "Market control",
  "ar": "الرقابة على السوق",
  "defAr": "منع الشركات الأجنبية من أسواق معيّنة.",
  "ref": "chapters/chapter-3-lesson.html#er-market",
  "def": "Controls to prevent foreign companies from competing in certain markets (e.g., the Arab boycott of companies doing business with Israel).",
  "ch": 3
 },
 {
  "id": "trade-sanctions",
  "en": "Trade sanctions",
  "ar": "العقوبات التجارية",
  "defAr": "إجراءات حكومية بتعطّل التجارة لأهداف سياسية.",
  "ref": "chapters/chapter-3-lesson.html#sanctions",
  "def": "Governmental actions that distort the free flow of trade for adversarial and political, rather than strictly economic, purposes.",
  "ch": 3
 },
 {
  "id": "international-law",
  "en": "International law",
  "ar": "القانون الدولي",
  "defAr": "القواعد اللي الدول بتعتبرها ملزمة إلها.",
  "ref": "chapters/chapter-3-lesson.html#law-systems",
  "def": "The rules and principles that nation-states consider binding upon themselves.",
  "ch": 3
 },
 {
  "id": "private-intl-law",
  "en": "Private international law",
  "ar": "القانون الدولي الخاص",
  "defAr": "قانون النزاعات التجارية بين شركات من دول مختلفة.",
  "ref": "chapters/chapter-3-lesson.html#law-systems",
  "def": "The body of law that applies to disputes arising from commercial transactions between companies of different nations.",
  "ch": 3
 },
 {
  "id": "civil-law",
  "en": "Civil law",
  "ar": "القانون المدني",
  "defAr": "كل شي مكتوب ومفصّل وتفسير حرفي.",
  "ref": "chapters/chapter-3-lesson.html#civil-law",
  "def": "Reflects the structural concepts and principles of the Roman Empire in the sixth century; every circumstance is clearly spelt out; strict and literal interpretation (most of Europe and Japan).",
  "ch": 3
 },
 {
  "id": "common-law",
  "en": "Common law",
  "ar": "القانون العام (السوابق)",
  "defAr": "بيعتمد على السوابق القضائية.",
  "ref": "chapters/chapter-3-lesson.html#common-law",
  "def": "Based on the concept of precedent (stare decisis): past judicial decisions bind the court (USA, UK, Canada, India).",
  "ch": 3
 },
 {
  "id": "sharia",
  "en": "Sharia (Islamic law)",
  "ar": "الشريعة الإسلامية",
  "aka": [
   "Islamic law"
  ],
  "defAr": "منظومة شاملة مصدرها القرآن والحديث.",
  "ref": "chapters/chapter-3-lesson.html#islamic-law",
  "def": "A comprehensive code governing Muslim conduct in all areas of life, including business; derived from the Koran and the Hadith.",
  "ch": 3
 },
 {
  "id": "jurisdiction",
  "en": "Jurisdiction",
  "ar": "الولاية القضائية",
  "defAr": "صلاحية المحكمة تحكم بقضايا برّا حدودها أو على أجانب.",
  "ref": "chapters/chapter-3-lesson.html#jurisdiction",
  "def": "A court's authority to rule on issues arising outside a nation's borders or to exercise power over individuals or entities from different countries.",
  "ch": 3
 },
 {
  "id": "patent",
  "en": "Patent",
  "ar": "براءة الاختراع",
  "defAr": "حق حصري للمخترع لفترة محددة.",
  "ref": "chapters/chapter-3-lesson.html#ip",
  "def": "A formal legal document that gives an inventor the exclusive right to make, use, and sell an invention for a specified period of time.",
  "ch": 3
 },
 {
  "id": "trademark",
  "en": "Trademark",
  "ar": "العلامة التجارية",
  "defAr": "علامة أو شعار بيميّز المنتج.",
  "ref": "chapters/chapter-3-lesson.html#ip",
  "def": "A distinctive mark, slogan, device or symbol attached to a product or package to distinguish it from goods of other manufacturers.",
  "ch": 3
 },
 {
  "id": "copyright",
  "en": "Copyright",
  "ar": "حقوق النشر",
  "defAr": "ملكية عمل إبداعي مكتوب أو مسجّل أو مصوّر.",
  "ref": "chapters/chapter-3-lesson.html#ip",
  "def": "Establishes ownership of a written, recorded, performed, or filmed creative work.",
  "ch": 3
 },
 {
  "id": "counterfeiting",
  "en": "Counterfeiting",
  "ar": "التزييف (التقليد)",
  "defAr": "نسخ وإنتاج المنتج بلا إذن.",
  "ref": "chapters/chapter-3-lesson.html#ip",
  "def": "The unauthorized copying and production of a product.",
  "ch": 3
 },
 {
  "id": "infringement",
  "en": "Infringement",
  "ar": "التعدّي",
  "defAr": "استعمال تجاري بلا إذن بنية تضليل الناس.",
  "ref": "chapters/chapter-3-lesson.html#ip",
  "def": "Commercial use (copying or imitating) without the owner's consent, with the intent of confusing or deceiving the public.",
  "ch": 3
 },
 {
  "id": "piracy",
  "en": "Piracy",
  "ar": "القرصنة",
  "defAr": "نشر أو نسخ عمل محمي بلا إذن.",
  "ref": "chapters/chapter-3-lesson.html#ip",
  "def": "The unauthorized publication or reproduction of copyrighted work.",
  "ch": 3
 },
 {
  "id": "antitrust",
  "en": "Antitrust laws",
  "ar": "قوانين مكافحة الاحتكار",
  "defAr": "بتحارب الممارسات المقيّدة وبتشجّع المنافسة.",
  "ref": "chapters/chapter-3-lesson.html#antitrust",
  "def": "Designed to combat restrictive business practices and to encourage competition.",
  "ch": 3
 },
 {
  "id": "dumping",
  "en": "Dumping",
  "ar": "الإغراق",
  "defAr": "بيع برّا بأقل من الكلفة أو من السعر المحلي.",
  "ref": "chapters/chapter-3-lesson.html#ethics",
  "def": "A pricing strategy for selling products in foreign markets below cost, or below the price charged to domestic consumers.",
  "ch": 3
 },
 {
  "id": "gray-market",
  "en": "Gray market",
  "ar": "السوق الرمادية",
  "defAr": "قناة توزيع موازية غير مقصودة، والمستورد غير مخوّل.",
  "ref": "chapters/chapter-3-lesson.html#ethics",
  "def": "An unintended channel of distribution that performs activities similar to the planned channel (parallel distribution); a product imported by an unauthorized party.",
  "ch": 3
 },
 {
  "id": "bribery",
  "en": "Bribery",
  "ar": "الرشوة",
  "defAr": "طلب أو عرض مقابل (غالباً مصاري) بصفقة بين دول.",
  "ref": "chapters/chapter-3-lesson.html#ethics",
  "def": "Demanding or offering some type of consideration, typically cash, when negotiating a cross-border deal.",
  "ch": 3
 },
 {
  "id": "fcpa",
  "en": "Foreign Corrupt Practices Act (FCPA)",
  "ar": "قانون الممارسات الأجنبية الفاسدة",
  "aka": [
   "FCPA"
  ],
  "defAr": "بيجرّم رشوة الشركات الأمريكية لمسؤولين أجانب.",
  "ref": "chapters/chapter-3-lesson.html#ethics",
  "def": "Made it a crime for U.S. corporations to bribe an official of a foreign government or political party to obtain or retain business.",
  "ch": 3
 },
 {
  "id": "imis",
  "en": "International marketing information system",
  "ar": "نظام المعلومات التسويقي الدولي",
  "defAr": "ناس وأنظمة وعمليات بتأمّن تدفق معلومات منتظم ومستمر لقرارات المسوّق.",
  "ref": "chapters/chapter-4-lesson.html#mis",
  "def": "An interacting organization of people, systems and processes devised to create a regular, continuous and orderly flow of information essential to the marketer's problem-solving and decision-making activities.",
  "ch": 4
 },
 {
  "id": "marketing-research",
  "en": "Marketing research",
  "ar": "بحوث التسويق",
  "defAr": "النشاط اللي بيربط الزبون والجمهور بالمسوّق عن طريق المعلومات.",
  "ref": "chapters/chapter-4-lesson.html#research-def",
  "def": "The activity that links the consumer, customer, and public to the marketer through information (AMA).",
  "ch": 4
 },
 {
  "id": "intl-research",
  "en": "International marketing research",
  "ar": "بحوث التسويق الدولية",
  "defAr": "بحث سوق بنفس الوقت أو بالتتابع لقرارات بأكتر من بلد.",
  "ref": "chapters/chapter-4-lesson.html#research-def",
  "def": "Market research conducted either simultaneously or sequentially to facilitate marketing decisions in more than one country.",
  "ch": 4
 },
 {
  "id": "unit-analysis",
  "en": "Unit of analysis",
  "ar": "وحدة التحليل",
  "defAr": "بلد، إقليم، العالم، أو حتى مدينة.",
  "ref": "chapters/chapter-4-lesson.html#step-2",
  "def": "May be a single country, a region such as Europe or South America, global, or a specific city, state, or province.",
  "ch": 4
 },
 {
  "id": "secondary-data",
  "en": "Secondary data",
  "ar": "البيانات الثانوية",
  "defAr": "بيانات موجودة أصلاً، بتوفّر وقت ومصاري.",
  "ref": "chapters/chapter-4-lesson.html#step-3",
  "def": "Data already available — in company files, a library, industry or trade journals, or online databases; saves money and time.",
  "ch": 4
 },
 {
  "id": "primary-data",
  "en": "Primary data",
  "ar": "البيانات الأولية",
  "defAr": "بيانات بتجمعها بنفسك لهالبحث بالذات.",
  "ref": "chapters/chapter-4-lesson.html#step-5",
  "def": "Information collected first-hand, generated by original research tailor-made to answer specific current research questions.",
  "ch": 4
 },
 {
  "id": "qualitative",
  "en": "Qualitative research",
  "ar": "البحث النوعي",
  "defAr": "استكشافي، غير منظم، عينات صغيرة.",
  "ref": "chapters/chapter-4-lesson.html#qual",
  "def": "Exploratory; uses unstructured techniques based on small samples.",
  "ch": 4
 },
 {
  "id": "quantitative",
  "en": "Quantitative research",
  "ar": "البحث الكمي",
  "defAr": "عدد كبير، أسئلة منظمة، أرقام دقيقة.",
  "ref": "chapters/chapter-4-lesson.html#quant",
  "def": "A large number of respondents reply to structured questions using a specific response format (e.g., yes/no) or a set of choices; gives precise estimations.",
  "ch": 4
 },
 {
  "id": "existing-markets",
  "en": "Existing markets",
  "ar": "الأسواق الموجودة",
  "defAr": "أسواق في شركات عم تخدمها هلأ.",
  "ref": "chapters/chapter-4-lesson.html#markets",
  "def": "Markets in which one or more companies are already serving customer needs.",
  "ch": 4
 },
 {
  "id": "potential-markets",
  "en": "Potential markets",
  "ar": "الأسواق المحتملة",
  "defAr": "ما في سوق هلأ: كامن أو ناشئ.",
  "ref": "chapters/chapter-4-lesson.html#markets",
  "def": "Markets where no market currently exists; subdivided into latent and incipient markets.",
  "ch": 4
 },
 {
  "id": "latent-market",
  "en": "Latent market",
  "ar": "السوق الكامن",
  "defAr": "شريحة ما حدا اكتشفها، والطلب بيظهر إذا إجا المنتج المناسب.",
  "ref": "chapters/chapter-4-lesson.html#markets",
  "def": "An undiscovered segment; demand would materialize if an appropriate product were made available.",
  "ch": 4
 },
 {
  "id": "incipient-market",
  "en": "Incipient market",
  "ar": "السوق الناشئ",
  "defAr": "سوق رح يطلع إذا كمّل اتجاه معيّن.",
  "ref": "chapters/chapter-4-lesson.html#markets",
  "def": "A market that will emerge if a particular economic, demographic, political, or socio-cultural trend continues.",
  "ch": 4
 },
 {
  "id": "prime-mover",
  "en": "Prime mover advantage",
  "ar": "ميزة المبادر الأول",
  "defAr": "القدرة تكتشف الفرصة أول واحد وتستغلها.",
  "ref": "chapters/chapter-4-lesson.html#markets",
  "def": "A company's ability to uncover the opportunity and launch a marketing program that taps the latent demand.",
  "ch": 4
 },
 {
  "id": "survey",
  "en": "Survey",
  "ar": "المسح (الاستبيان)",
  "defAr": "أهم طريقة لجمع البيانات.",
  "ref": "chapters/chapter-4-lesson.html#survey",
  "def": "Questioning of respondents; perhaps the most important method of collecting data; used for customer attitudes, buying habits, potential market size, market trend.",
  "ch": 4
 },
 {
  "id": "back-translation",
  "en": "Back translation",
  "ar": "الترجمة العكسية",
  "defAr": "بترجم الاستبيان، وبعدين مترجم تاني بيرجّعو للغة الأصلية للتأكد.",
  "ref": "chapters/chapter-4-lesson.html#survey",
  "def": "After a questionnaire is translated into a target language, it is translated once again into the original language by a different translator.",
  "ch": 4
 },
 {
  "id": "parallel-translation",
  "en": "Parallel translations",
  "ar": "الترجمة المتوازية",
  "defAr": "نسختين من مترجمين مختلفين.",
  "ref": "chapters/chapter-4-lesson.html#survey",
  "def": "Two versions by different translators, used as input to the back translation for greater accuracy.",
  "ch": 4
 },
 {
  "id": "consumer-panel",
  "en": "Consumer panel",
  "ar": "لجنة المستهلكين",
  "defAr": "عينة بتنراقب تصرفاتها مع الوقت.",
  "ref": "chapters/chapter-4-lesson.html#methods",
  "def": "A sample of respondents whose behavior is tracked over time.",
  "ch": 4
 },
 {
  "id": "focus-group",
  "en": "Focus group",
  "ar": "مجموعة التركيز",
  "defAr": "نقاش بإدارة ميسّر مع 6–10 أشخاص، وبيانات نوعية.",
  "ref": "chapters/chapter-4-lesson.html#methods",
  "def": "A trained moderator facilitates discussion with a group of 6 to 10 people; yields qualitative data.",
  "ch": 4
 },
 {
  "id": "observation",
  "en": "Observation",
  "ar": "الملاحظة",
  "defAr": "مراقبة التصرف: شو بيعملوا مو ليش.",
  "ref": "chapters/chapter-4-lesson.html#observation",
  "def": "Watching and sometimes recording market-related behavior; better for what people do rather than why.",
  "ch": 4
 },
 {
  "id": "scalar-equivalence",
  "en": "Scalar equivalence",
  "ar": "التكافؤ القياسي",
  "defAr": "نفس القيمة ببلدين = نفس العلامة عالمقياس.",
  "ref": "chapters/chapter-4-lesson.html#scales",
  "def": "Two respondents in different countries with the same value for a given variable receive equivalent scores on the same survey item.",
  "ch": 4
 },
 {
  "id": "sample",
  "en": "Sample",
  "ar": "العينة",
  "defAr": "جزء ممثل من المجتمع.",
  "ref": "chapters/chapter-4-lesson.html#sampling",
  "def": "A selected subset of a population that is representative of the entire population.",
  "ch": 4
 },
 {
  "id": "probability-sample",
  "en": "Probability sample",
  "ar": "العينة الاحتمالية",
  "defAr": "كل واحد إلو نفس فرصة الاختيار.",
  "ref": "chapters/chapter-4-lesson.html#sampling",
  "def": "Each member of the population has an equal chance of being included; results can be projected to the population.",
  "ch": 4
 },
 {
  "id": "convenience-sample",
  "en": "Convenience sample",
  "ar": "العينة الميسّرة",
  "defAr": "ناس سهل توصلّن.",
  "ref": "chapters/chapter-4-lesson.html#sampling",
  "def": "A nonprobability sample: researchers select people who are easy to reach.",
  "ch": 4
 },
 {
  "id": "quota-sample",
  "en": "Quota sample",
  "ar": "العينة الحصصية",
  "defAr": "بتقسم المجتمع لفئات وبتاخد من كل فئة.",
  "ref": "chapters/chapter-4-lesson.html#sampling",
  "def": "The population is divided into categories and a sample is taken from each; 'quota' means enough people in each category.",
  "ch": 4
 },
 {
  "id": "factor-analysis",
  "en": "Factor analysis",
  "ar": "التحليل العاملي",
  "defAr": "بيحوّل بيانات كتيرة لوحدات أسهل.",
  "ref": "chapters/chapter-4-lesson.html#analysis",
  "def": "Transforms large amounts of data into manageable units; useful in psychographic segmentation.",
  "ch": 4
 },
 {
  "id": "cluster-analysis",
  "en": "Cluster analysis",
  "ar": "التحليل العنقودي",
  "defAr": "بيجمّع المتشابه بعناقيد.",
  "ref": "chapters/chapter-4-lesson.html#analysis",
  "def": "Groups variables into clusters that maximize within-group similarities and between-group differences; well suited to international research.",
  "ch": 4
 },
 {
  "id": "segmentation",
  "en": "International market segmentation",
  "ar": "تجزئة السوق الدولي",
  "defAr": "تحديد شرائح (دول أو مجموعات زبائن) متشابهة بتتجاوب بنفس الطريقة مع المزيج التسويقي.",
  "ref": "chapters/chapter-5-lesson.html#definition",
  "def": "The process of identifying specific segments—whether country or individual consumer groups—of potential customers with homogeneous attributes who are likely to exhibit similar responses to a marketing mix.",
  "ch": 5
 },
 {
  "id": "pluralization",
  "en": "Pluralization of consumption",
  "ar": "تعدّدية الاستهلاك",
  "aka": [
   "segment simultaneity"
  ],
  "defAr": "نفس الشرائح الجديدة بتطلع ببلدان كتير بنفس الوقت (بيتزا وسوشي بكل مكان).",
  "ref": "chapters/chapter-5-lesson.html#definition",
  "def": "Levitt's thesis: consumers in different countries increasingly seek variety, and the same new segments emerge in multiple national markets (e.g., pizza and sushi worldwide).",
  "ch": 5
 },
 {
  "id": "country-screening",
  "en": "Country screening",
  "ar": "غربلة الدول",
  "defAr": "فلترة الدول حسب التشابه الثقافي والجاذبية والقرب والبنية التحتية.",
  "ref": "chapters/chapter-5-lesson.html#reasons",
  "def": "Using criteria such as cultural similarity, market attractiveness (per capita GNP), geographic proximity and economic infrastructure to screen countries.",
  "ch": 5
 },
 {
  "id": "bcg",
  "en": "BCG growth-share matrix",
  "ar": "مصفوفة BCG للنمو والحصة",
  "defAr": "تقسيم الدول حسب إمكانية النمو والوضع التنافسي لتوزيع الموارد.",
  "ref": "chapters/chapter-5-lesson.html#reasons",
  "def": "A segmentation-for-resource-allocation approach: countries are grouped by (1) growth potential of the business in the country and (2) the company's competitive position (e.g., market share).",
  "ch": 5
 },
 {
  "id": "identifiable",
  "en": "Identifiable",
  "ar": "قابلة للتحديد",
  "defAr": "سهل نعرّفها ونقيسها.",
  "ref": "chapters/chapter-5-lesson.html#effective",
  "def": "Segments should be easy to define and to measure; easy for objective traits (gender, age), harder for values or lifestyle.",
  "ch": 5
 },
 {
  "id": "sizable",
  "en": "Sizable",
  "ar": "كبيرة كفاية",
  "defAr": "كبيرة لدرجة تستاهل.",
  "ref": "chapters/chapter-5-lesson.html#effective",
  "def": "Segments should be large enough to be worth going after; flexible manufacturing relaxes this criterion.",
  "ch": 5
 },
 {
  "id": "accessible",
  "en": "Accessible",
  "ar": "ممكن الوصول إلها",
  "defAr": "سهل نوصلها بالترويج والتوزيع.",
  "ref": "chapters/chapter-5-lesson.html#effective",
  "def": "Segments should be easy to reach through promotional and distributional efforts.",
  "ch": 5
 },
 {
  "id": "actionable",
  "en": "Actionable",
  "ar": "قابلة للتنفيذ",
  "defAr": "المزيج المطلوب متوافق مع أهداف الشركة وكفاءاتها.",
  "ref": "chapters/chapter-5-lesson.html#effective",
  "def": "The marketing mix needed to address the segment is consistent with the goals and core competencies of the company.",
  "ch": 5
 },
 {
  "id": "geo-seg",
  "en": "Geographic segmentation",
  "ar": "التجزئة الجغرافية",
  "defAr": "تقسيم العالم لمناطق؛ ميزتها القرب، وعيبها إنو القرب ما بيعني تشابه.",
  "ref": "chapters/chapter-5-lesson.html#geo",
  "def": "Dividing the world into geographic subsets; advantage = proximity; limitation = being in the same region does not mean markets are similar (Japan vs Vietnam).",
  "ch": 5
 },
 {
  "id": "demo-seg",
  "en": "Demographic segmentation",
  "ar": "التجزئة الديموغرافية",
  "defAr": "حسب خصائص قابلة للقياس: دخل، عدد سكان، عمر، جنس، تعليم، مهنة.",
  "ref": "chapters/chapter-5-lesson.html#demo",
  "def": "Based on measurable characteristics of populations: income, population size, age distribution, gender, education and occupation.",
  "ch": 5
 },
 {
  "id": "triad",
  "en": "Triad",
  "ar": "الثالوث (الاتحاد الأوروبي، أمريكا الشمالية، اليابان)",
  "defAr": "بيولّد تلتين الدخل العالمي وفيه 12% بس من سكان العالم.",
  "ref": "chapters/chapter-5-lesson.html#income",
  "def": "Generates about two-thirds of world GNI while holding only 12% of the world's population.",
  "ch": 5
 },
 {
  "id": "ppp",
  "en": "Purchasing power parity (PPP)",
  "ar": "تعادل القوة الشرائية",
  "defAr": "مقارنة الدخل حسب القوة الشرائية الحقيقية.",
  "ref": "chapters/chapter-5-lesson.html#income",
  "def": "GNI and other income measures converted to dollars should be calculated according to purchasing power parities or direct price comparisons.",
  "ch": 5
 },
 {
  "id": "global-teens",
  "en": "Global teens",
  "ar": "المراهقين العالميين",
  "defAr": "عمر 12–19، استهلاكن متشابه بكل العالم.",
  "ref": "chapters/chapter-5-lesson.html#age",
  "def": "Young people between 12 and 19 whose shared interest in fashion, music and a youthful lifestyle makes their consumption consistent across borders.",
  "ch": 5
 },
 {
  "id": "global-elite",
  "en": "Global elite",
  "ar": "النخبة العالمية",
  "defAr": "أغنياء ومسافرين بيشتروا منتجات فخمة وحصرية.",
  "ref": "chapters/chapter-5-lesson.html#age",
  "def": "Affluent consumers who are well traveled and have the money to spend on prestigious products with an image of exclusivity.",
  "ch": 5
 },
 {
  "id": "psycho-seg",
  "en": "Psychographic segmentation",
  "ar": "التجزئة النفسية (حسب نمط الحياة)",
  "defAr": "حسب نمط الحياة والقيم والآراء.",
  "ref": "chapters/chapter-5-lesson.html#psycho",
  "def": "Grouping consumers according to lifestyle: attitudes, opinions and core values; how they live, spend money and allocate time.",
  "ch": 5
 },
 {
  "id": "behav-seg",
  "en": "Behavioral segmentation",
  "ar": "التجزئة السلوكية",
  "defAr": "حسب الشراء والاستخدام وكميتو وتكرارو.",
  "ref": "chapters/chapter-5-lesson.html#behav",
  "def": "Focuses on whether people buy and use a product, how often and how much; usage rates and user status.",
  "ch": 5
 },
 {
  "id": "usage-rate",
  "en": "Usage rate",
  "ar": "معدل الاستخدام",
  "defAr": "كثيف، متوسط، خفيف، أو ما بيستعمل.",
  "ref": "chapters/chapter-5-lesson.html#behav",
  "def": "Heavy, medium, light or non-user.",
  "ch": 5
 },
 {
  "id": "user-status",
  "en": "User status",
  "ar": "حالة المستخدم",
  "defAr": "محتمل، ما بيستعمل، قديم، منتظم، أول مرة، أو زبون منافس.",
  "ref": "chapters/chapter-5-lesson.html#behav",
  "def": "Potential users, non-users, ex-users, regulars, first-timers and users of competitors' products.",
  "ch": 5
 },
 {
  "id": "pareto",
  "en": "80/20 rule (Pareto's Law)",
  "ar": "قاعدة 80/20 (قانون باريتو)",
  "aka": [
   "law of disproportionality"
  ],
  "defAr": "80% من الإيرادات من 20% من المنتجات أو الزبائن.",
  "ref": "chapters/chapter-5-lesson.html#behav",
  "def": "80% of a company's revenues or profits are accounted for by 20% of its products or customers.",
  "ch": 5
 },
 {
  "id": "benefit-seg",
  "en": "Benefit segmentation",
  "ar": "التجزئة حسب المنفعة",
  "defAr": "حسب المنفعة اللي بدو ياها الزبون، بغض النظر عن الجغرافيا.",
  "ref": "chapters/chapter-5-lesson.html#benefit",
  "def": "Based on understanding the problem a product solves, the benefit it offers or the issue it addresses, regardless of geography (toothpaste example).",
  "ch": 5
 },
 {
  "id": "target-market",
  "en": "Target market",
  "ar": "السوق المستهدف",
  "defAr": "مجموعة مشترين باحتياجات مشتركة قررت الشركة تخدمها.",
  "ref": "chapters/chapter-5-lesson.html#target",
  "def": "A set of buyers who share common needs or characteristics that the company decides to serve.",
  "ch": 5
 },
 {
  "id": "undiff",
  "en": "Standardized (undifferentiated) international marketing",
  "ar": "التسويق الدولي الموحّد (غير المتمايز)",
  "defAr": "سوق جماهيري عالمي بمزيج موحّد.",
  "ref": "chapters/chapter-5-lesson.html#undiff",
  "def": "Based on the premise that a mass market exists around the world, served with a standardized marketing mix; minimal adaptation and intensive distribution.",
  "ch": 5
 },
 {
  "id": "diff",
  "en": "Differentiated international marketing",
  "ar": "التسويق الدولي المتمايز",
  "defAr": "شريحتين أو أكتر، ولكل وحدة مزيج.",
  "ref": "chapters/chapter-5-lesson.html#diff",
  "def": "Targeting two or more distinct market segments with multiple marketing mix offerings (GM, Nike).",
  "ch": 5
 },
 {
  "id": "concentrated",
  "en": "Concentrated international marketing",
  "ar": "التسويق الدولي المركّز",
  "defAr": "حصة كبيرة من شريحة وحدة أو كم شريحة، لما الموارد محدودة.",
  "ref": "chapters/chapter-5-lesson.html#concentrated",
  "def": "Going after a large share of one or a few segments or niches; appealing when resources are limited (Winterhalter).",
  "ch": 5
 },
 {
  "id": "niche",
  "en": "Niche",
  "ar": "سوق متخصص (نيش)",
  "defAr": "شريحة وحدة من السوق العالمي.",
  "ref": "chapters/chapter-5-lesson.html#concentrated",
  "def": "A single segment of the global market.",
  "ch": 5
 },
 {
  "id": "brand-position",
  "en": "Brand position",
  "ar": "تموضع العلامة",
  "aka": [
   "positioning",
   "brand positioning"
  ],
  "defAr": "المكان اللي بياخدو المنتج بعقل الزبون مقارنة بالمنافسين.",
  "ref": "chapters/chapter-5-lesson.html#positioning",
  "def": "The way the brand is defined by consumers on important attributes—the place the product occupies in consumers' minds relative to competing products.",
  "ch": 5
 },
 {
  "id": "transformation-ad",
  "en": "Transformation advertising",
  "ar": "إعلان التحويل",
  "defAr": "إعلان بيغيّر تجربة الشراء والاستخدام ليبرّر سعر أعلى.",
  "ref": "chapters/chapter-5-lesson.html#pos-quality",
  "def": "Advertising that seeks to change the experience of buying and using a product—the benefit—to justify a higher price.",
  "ch": 5
 },
 {
  "id": "gccp",
  "en": "Global consumer culture positioning (GCCP)",
  "ar": "التموضع حسب الثقافة الاستهلاكية العالمية",
  "defAr": "العلامة رمز لثقافة أو شريحة عالمية.",
  "ref": "chapters/chapter-5-lesson.html#gccp",
  "def": "Identifies a brand as a symbol of a particular global culture or segment; suits high-tech and high-touch products.",
  "ch": 5
 },
 {
  "id": "high-tech",
  "en": "High-tech products",
  "ar": "منتجات عالية التقنية",
  "defAr": "معقدة تقنياً وصعبة تنشرح.",
  "ref": "chapters/chapter-5-lesson.html#gccp",
  "def": "Sophisticated, technologically complex and/or difficult to explain or understand.",
  "ch": 5
 },
 {
  "id": "high-touch",
  "en": "High-touch products",
  "ar": "منتجات عالية اللمسة العاطفية",
  "defAr": "الدافع لشرائها عاطفي مو عقلاني.",
  "ref": "chapters/chapter-5-lesson.html#gccp",
  "def": "Generally energized by emotional motives rather than rational ones.",
  "ch": 5
 },
 {
  "id": "fccp",
  "en": "Foreign consumer culture positioning (FCCP)",
  "ar": "التموضع حسب ثقافة استهلاكية أجنبية",
  "defAr": "ربط العلامة ببلد أو ثقافة أجنبية.",
  "ref": "chapters/chapter-5-lesson.html#fccp",
  "def": "Associates the brand's users, use occasions or production origins with a foreign country or culture (the American-ness of Levi's, Marlboro, Harley-Davidson).",
  "ch": 5
 },
 {
  "id": "lccp",
  "en": "Local consumer culture positioning (LCCP)",
  "ar": "التموضع حسب الثقافة الاستهلاكية المحلية",
  "defAr": "ربط العلامة بالثقافة المحلية وأهل البلد.",
  "ref": "chapters/chapter-5-lesson.html#lccp",
  "def": "Associates the brand with local cultural meanings and norms, portrays it as consumed by local people or locally produced for local consumers.",
  "ch": 5
 },
 {
  "id": "export-selling",
  "en": "Export selling",
  "ar": "البيع التصديري",
  "defAr": "نفس المنتج والسعر والترويج، بس البلد تغيّر.",
  "ref": "chapters/chapter-6-lesson.html#exp-sell",
  "def": "Does not involve tailoring the product, the price, or the promotional material to suit global markets; the only mix element that differs is the 'place'.",
  "ch": 6
 },
 {
  "id": "export-marketing",
  "en": "Export marketing",
  "ar": "التسويق التصديري",
  "defAr": "تسويق متكامل للزبون الدولي مع فهم بيئتو.",
  "ref": "chapters/chapter-6-lesson.html#exp-sell",
  "def": "The integrated marketing of goods and services destined for customers in international markets; targets the customer in the context of the total market environment.",
  "ch": 6
 },
 {
  "id": "subsidies",
  "en": "Subsidies",
  "ar": "الإعانات (الدعم)",
  "defAr": "دعم مالي للمنتجين بيشوّه التجارة.",
  "ref": "chapters/chapter-6-lesson.html#gov-support",
  "def": "Direct or indirect financial contributions or incentives that benefit producers; can severely distort trade patterns.",
  "ch": 6
 },
 {
  "id": "fsc",
  "en": "Foreign sales corporation (FSC)",
  "ar": "شركة المبيعات الأجنبية",
  "aka": [
   "FSC"
  ],
  "defAr": "حافز ضريبي أمريكي: استثناء 15% من أرباح التصدير.",
  "ref": "chapters/chapter-6-lesson.html#gov-support",
  "def": "The major U.S. tax incentive: American exporters could obtain a 15 percent exclusion on earnings from international sales.",
  "ch": 6
 },
 {
  "id": "ftz",
  "en": "Free trade zones (FTZ)",
  "ar": "المناطق الحرة",
  "aka": [
   "FTZ",
   "special economic zones",
   "SEZ"
  ],
  "defAr": "مناطق بإجراءات جمركية أسهل وقوانين مرنة.",
  "ref": "chapters/chapter-6-lesson.html#gov-support",
  "def": "Geographic entities (also SEZ) offering simplified customs procedures, operational flexibility, and relaxed regulations.",
  "ch": 6
 },
 {
  "id": "tariffs6",
  "en": "Tariffs (three Rs)",
  "ar": "الرسوم الجمركية",
  "defAr": "قواعد وجداول رسوم وأنظمة.",
  "ref": "chapters/chapter-6-lesson.html#gov-discourage",
  "def": "The 'three Rs' of global business: rules, rate schedules (duties), and regulations of individual countries.",
  "ch": 6
 },
 {
  "id": "duties",
  "en": "Duties",
  "ar": "الرسوم",
  "defAr": "ضرايب بتعاقب الناس على اختيارات الحكومة ما بتحبها.",
  "ref": "chapters/chapter-6-lesson.html#gov-discourage",
  "def": "Listed in the schedule of rates; 'taxes that punish individuals for making choices of which their governments disapprove'.",
  "ch": 6
 },
 {
  "id": "ntb",
  "en": "Nontariff barrier (NTB)",
  "ar": "الحاجز غير الجمركي",
  "aka": [
   "NTB",
   "nontariff barriers"
  ],
  "defAr": "أي عائق غير الجمارك (حواجز مخفية).",
  "ref": "chapters/chapter-6-lesson.html#gov-discourage",
  "def": "Any measure other than a tariff that is a deterrent or obstacle to the sale of products in a foreign market; hidden trade barriers.",
  "ch": 6
 },
 {
  "id": "quota6",
  "en": "Quota (import limit)",
  "ar": "الحصة",
  "defAr": "حد للكمية أو القيمة المستوردة.",
  "ref": "chapters/chapter-6-lesson.html#gov-discourage",
  "def": "A government-imposed limit on the number of units or total value of a product that can be imported; designed to protect domestic producers.",
  "ch": 6
 },
 {
  "id": "indirect-export",
  "en": "Indirect exporting",
  "ar": "التصدير غير المباشر",
  "defAr": "وسيط بنفس بلدك، والصفقة كأنها محلية.",
  "ref": "chapters/chapter-6-lesson.html#indirect",
  "def": "The manufacturer uses independent export intermediaries in its own country; no direct contact with international customers; treated as a domestic transaction.",
  "ch": 6
 },
 {
  "id": "export-merchant",
  "en": "Export merchants",
  "ar": "التجار المصدّرون",
  "defAr": "بيشتروا وبيبيعوا لحسابن، والمنتج بيخسر التحكم.",
  "ref": "chapters/chapter-6-lesson.html#indirect",
  "def": "Buy and sell on their own accounts and assume all responsibilities of exporting; the manufacturer loses control.",
  "ch": 6
 },
 {
  "id": "ech",
  "en": "Export commission house (ECH)",
  "ar": "بيت العمولة التصديري",
  "aka": [
   "ECH"
  ],
  "defAr": "ممثل المشترين الأجانب ببلد المصدّر.",
  "ref": "chapters/chapter-6-lesson.html#indirect",
  "def": "A representative of foreign buyers located in the exporter's home country; identifies sellers and negotiates prices; assumes no financial risk.",
  "ch": 6
 },
 {
  "id": "broker",
  "en": "Export/import broker",
  "ar": "سمسار التصدير/الاستيراد",
  "defAr": "بيجمع البايع والشاري مقابل أجرة، وما بيلمس البضاعة.",
  "ref": "chapters/chapter-6-lesson.html#indirect",
  "def": "A specialist in the contractual function; does not handle the products; brings buyer and seller together for a fee; takes no title and no financial responsibility.",
  "ch": 6
 },
 {
  "id": "emc",
  "en": "Export management company (EMC)",
  "ar": "شركة إدارة التصدير",
  "aka": [
   "EMC"
  ],
  "defAr": "قسم تصدير خارجي لعدة مصنّعين مش متنافسين.",
  "ref": "chapters/chapter-6-lesson.html#indirect",
  "def": "An independent intermediary acting as the export department for two or more non-competing manufacturers; usually operates in the name of its principals.",
  "ch": 6
 },
 {
  "id": "mea",
  "en": "Manufacturer's export agent (MEA)",
  "ar": "وكيل التصدير للمصنّع",
  "aka": [
   "MEA"
  ],
  "defAr": "باسمو هوّ، عمولة ثابتة، وما بيشتري ويبيع.",
  "ref": "chapters/chapter-6-lesson.html#indirect",
  "def": "Retains its own identity by operating in its own name; paid a straight commission; does not engage in buy-and-sell arrangements.",
  "ch": 6
 },
 {
  "id": "coop-exporter",
  "en": "Cooperative exporter",
  "ar": "المصدّر التعاوني",
  "aka": [
   "mother hen",
   "piggyback exporter",
   "export vendor"
  ],
  "defAr": "قسم تصدير لشركة بيبيع منتجات شركات تانية.",
  "ref": "chapters/chapter-6-lesson.html#indirect",
  "def": "Also called a mother hen, piggyback exporter, or export vendor: the export organization of a manufacturer retained by other manufacturers to sell their products abroad.",
  "ch": 6
 },
 {
  "id": "direct-export",
  "en": "Direct exporting",
  "ar": "التصدير المباشر",
  "defAr": "بتبيع مباشرة للمستورد برّا.",
  "ref": "chapters/chapter-6-lesson.html#direct",
  "def": "A manufacturer or exporter sells directly to an importer or buyer located in a foreign market.",
  "ch": 6
 },
 {
  "id": "export-dept",
  "en": "Export department",
  "ar": "قسم التصدير",
  "defAr": "قسم مستقل عن الشغل المحلي.",
  "ref": "chapters/chapter-6-lesson.html#direct",
  "def": "Largely self-contained and operates independently of domestic operations; structured by function, geography, product, or customer.",
  "ch": 6
 },
 {
  "id": "export-sub",
  "en": "Export sales subsidiary",
  "ar": "شركة مبيعات تصديرية تابعة",
  "defAr": "كيان قانوني منفصل بيشتري من الأم.",
  "ref": "chapters/chapter-6-lesson.html#direct",
  "def": "A separate legal entity that must purchase the products from its parent (transfer pricing); an independent profit center.",
  "ch": 6
 },
 {
  "id": "sales-branch",
  "en": "Foreign sales branch",
  "ar": "فرع مبيعات خارجي",
  "defAr": "مو كيان منفصل، بيبيع للجملة والوكلاء.",
  "ref": "chapters/chapter-6-lesson.html#direct",
  "def": "Not a separate legal entity; handles sales, distribution and promotion in a market area and sells mainly to wholesalers and dealers.",
  "ch": 6
 },
 {
  "id": "gray6",
  "en": "Gray market channels",
  "ar": "قنوات السوق الرمادية",
  "defAr": "قنوات ما وافق عليها المصدّر.",
  "ref": "chapters/chapter-6-lesson.html#gray",
  "def": "Channels not 'authorized' by the exporter for a particular foreign market.",
  "ch": 6
 },
 {
  "id": "lc",
  "en": "Letter of credit (L/C)",
  "ar": "الاعتماد المستندي",
  "aka": [
   "Documentary credit",
   "L/C"
  ],
  "defAr": "البنك بيحط ثقتو المالية مكان المستورد.",
  "ref": "chapters/chapter-6-lesson.html#pay-lc",
  "def": "A document stating that a bank has substituted its creditworthiness for that of the importer-buyer.",
  "ch": 6
 },
 {
  "id": "bill-exchange",
  "en": "Bill of exchange",
  "ar": "الكمبيالة",
  "defAr": "أداة قابلة للتحويل بسهولة.",
  "ref": "chapters/chapter-6-lesson.html#pay-dc",
  "def": "A negotiable instrument that is easily transferable from one party to another.",
  "ch": 6
 },
 {
  "id": "draft",
  "en": "Draft",
  "ar": "السند / الحوالة",
  "defAr": "كل خطر عدم الدفع على المصدّر.",
  "ref": "chapters/chapter-6-lesson.html#pay-dc",
  "def": "A payment instrument that transfers all the risk of nonpayment onto the exporter/seller; banks do not bear financial risk.",
  "ch": 6
 },
 {
  "id": "sight-draft",
  "en": "Sight draft (D/P)",
  "ar": "سند الاطلاع",
  "defAr": "بيدفع لما يشوف السند والمستندات.",
  "ref": "chapters/chapter-6-lesson.html#pay-dc",
  "def": "Documents against payment: the importer pays when presented with the draft and the shipping documents.",
  "ch": 6
 },
 {
  "id": "arrival-draft",
  "en": "Arrival draft",
  "ar": "سند الوصول",
  "defAr": "بيدفع لما تستلم البضاعة.",
  "ref": "chapters/chapter-6-lesson.html#pay-dc",
  "def": "A time draft: payment is due when the importer/buyer receives the goods.",
  "ch": 6
 },
 {
  "id": "date-draft",
  "en": "Date draft",
  "ar": "سند بتاريخ",
  "defAr": "الدفع بتاريخ محدد.",
  "ref": "chapters/chapter-6-lesson.html#pay-dc",
  "def": "A time draft that requires payment on a particular date.",
  "ch": 6
 },
 {
  "id": "cash-advance",
  "en": "Cash in advance",
  "ar": "الدفع المسبق",
  "defAr": "المستورد بيدفع قبل.",
  "ref": "chapters/chapter-6-lesson.html#pay-cash",
  "def": "Requested when credit risks abroad are high, exchange restrictions delay funds, or the exporter is unwilling to sell on credit.",
  "ch": 6
 },
 {
  "id": "open-account",
  "en": "Open account",
  "ar": "الحساب المفتوح",
  "defAr": "الدفع بعد الاستلام، بلا التزام ملموس.",
  "ref": "chapters/chapter-6-lesson.html#pay-open",
  "def": "Goods paid for after delivery; prevails when exchange controls are minimal and relations are long-standing; main objection: absence of tangible obligation.",
  "ch": 6
 },
 {
  "id": "sourcing",
  "en": "Sourcing decision",
  "ar": "قرار التوريد",
  "defAr": "تصنع ولا تشتري؟ ووين؟",
  "ref": "chapters/chapter-6-lesson.html#sourcing",
  "def": "Whether a company makes or buys its products, and where it makes or buys them.",
  "ch": 6
 },
 {
  "id": "outsourcing",
  "en": "Outsourcing",
  "ar": "الاستعانة بمصادر خارجية",
  "defAr": "نقل شغل لشركة تانية لتخفيف الكلفة.",
  "ref": "chapters/chapter-6-lesson.html#sourcing",
  "def": "Shifting production jobs or work assignments to another company to cut costs.",
  "ch": 6
 },
 {
  "id": "internal-factors",
  "en": "Internal factors",
  "ar": "العوامل الداخلية",
  "defAr": "حجم الشركة، خبرتها الدولية، ومنتجها.",
  "ref": "chapters/chapter-7-lesson.html#internal",
  "def": "Firm-specific criteria: firm size, international experience, product/service.",
  "ch": 7
 },
 {
  "id": "external-factors",
  "en": "External factors",
  "ar": "العوامل الخارجية",
  "defAr": "المسافة الثقافية، خطر البلد، حجم السوق ونموه، شدة المنافسة.",
  "ref": "chapters/chapter-7-lesson.html#external",
  "def": "Environment-specific criteria: sociocultural distance, country risk/demand uncertainty, market size and growth, intensity of competition.",
  "ch": 7
 },
 {
  "id": "experience7",
  "en": "International experience",
  "ar": "الخبرة الدولية",
  "defAr": "بتخفّض الكلفة وعدم التأكد وبتزيد احتمال الالتزام بموارد.",
  "ref": "chapters/chapter-7-lesson.html#internal",
  "def": "The extent to which a firm has been involved in operating internationally; reduces the cost and uncertainty of serving a market and increases the probability of committing resources.",
  "ch": 7
 },
 {
  "id": "risk-averse",
  "en": "Risk-averse",
  "ar": "متجنّب المخاطرة",
  "defAr": "بيفضّل التصدير أو الترخيص.",
  "ref": "chapters/chapter-7-lesson.html#desired",
  "def": "Risk-averse decision-makers prefer export modes or licensing because they entail low resource commitment.",
  "ch": 7
 },
 {
  "id": "contract-mfg",
  "en": "Contract manufacturing",
  "ar": "التصنيع التعاقدي",
  "aka": [
   "Manufacturing contracts"
  ],
  "defAr": "شركة محلية بتصنّع، وإنت بتتحكم بالباقي، بلا التزام نهائي.",
  "ref": "chapters/chapter-7-lesson.html#contract-mfg",
  "def": "Enables the firm to have foreign sourcing (production) without making a final commitment; production handed to a local firm while the firm controls R&D, marketing, distribution, sales and servicing.",
  "ch": 7
 },
 {
  "id": "mgmt-contract",
  "en": "Management contracting",
  "ar": "عقود الإدارة",
  "defAr": "بيع خبرة الإدارة لشركة أجنبية.",
  "ref": "chapters/chapter-7-lesson.html#mgmt-contract",
  "def": "A knowledge-based service of management (know-how): a foreign firm acquires operational management services from a domestic firm.",
  "ch": 7
 },
 {
  "id": "licensing",
  "en": "Licensing",
  "ar": "الترخيص",
  "defAr": "بتعطي أصل محمي (اسم، براءة) مقابل رسوم أو royalties.",
  "ref": "chapters/chapter-7-lesson.html#licensing",
  "def": "A contractual arrangement whereby the licensor makes a legally protected asset available to the licensee in exchange for royalties, license fees, or other compensation.",
  "ch": 7
 },
 {
  "id": "royalties",
  "en": "Royalties",
  "ar": "الإتاوات",
  "defAr": "مبلغ مقابل استعمال الأصل المرخّص.",
  "ref": "chapters/chapter-7-lesson.html#licensing",
  "def": "Compensation paid by the licensee for using the licensor's legally protected asset.",
  "ch": 7
 },
 {
  "id": "franchising",
  "en": "Franchising",
  "ar": "الامتياز التجاري",
  "defAr": "بيع نموذج عمل لمستثمرين صغار عندن مصاري بلا خبرة.",
  "ref": "chapters/chapter-7-lesson.html#franchising",
  "def": "A marketing-oriented method of selling a business service, often to small independent investors who have working capital but little or no prior business experience.",
  "ch": 7
 },
 {
  "id": "product-franchise",
  "en": "Product and trade name franchising",
  "ar": "امتياز المنتج والاسم التجاري",
  "defAr": "الوكيل بيستعمل الاسم والمنتج (متل معبئي الكولا).",
  "ref": "chapters/chapter-7-lesson.html#franchising",
  "def": "Very similar to trademark licensing: suppliers contract with dealers who use the trade name, trademark and product line (e.g., Coca-Cola and Pepsi bottlers).",
  "ch": 7
 },
 {
  "id": "business-format",
  "en": "Business format 'package' franchising",
  "ar": "امتياز نموذج العمل (الحزمة)",
  "defAr": "حزمة كاملة: علامة، تصميم، خبرة، أسرار، موقع…",
  "ref": "chapters/chapter-7-lesson.html#franchising",
  "def": "The package contains most elements needed to establish and run the business profitably in a prescribed manner, regulated and controlled by the franchisor.",
  "ch": 7
 },
 {
  "id": "fdi",
  "en": "Foreign direct investment (FDI)",
  "ar": "الاستثمار الأجنبي المباشر",
  "aka": [
   "FDI"
  ],
  "defAr": "استثمار مباشر بأصول برّا (تأسيس جديد، استحواذ، اندماج).",
  "ref": "chapters/chapter-7-lesson.html#fdi",
  "def": "Investment in or acquisition of plants, equipment or other assets abroad; includes green-field investment, acquisitions and mergers.",
  "ch": 7
 },
 {
  "id": "wos",
  "en": "Wholly owned subsidiary",
  "ar": "شركة تابعة مملوكة بالكامل",
  "defAr": "ملكية 100%، أوسع شكل للدخول.",
  "ref": "chapters/chapter-7-lesson.html#fdi",
  "def": "100% ownership; the most extensive form of market entry in global markets.",
  "ch": 7
 },
 {
  "id": "greenfield",
  "en": "Green-field investment",
  "ar": "استثمار التأسيس الجديد",
  "defAr": "تبني شي جديد من الصفر.",
  "ref": "chapters/chapter-7-lesson.html#fdi",
  "def": "Establishing an entirely new start-up abroad.",
  "ch": 7
 },
 {
  "id": "acquisition",
  "en": "Acquisition",
  "ar": "الاستحواذ",
  "defAr": "شراء شركة موجودة برّا.",
  "ref": "chapters/chapter-7-lesson.html#fdi",
  "def": "When MNCs buy existing companies in another country.",
  "ch": 7
 },
 {
  "id": "joint-venture",
  "en": "Joint venture",
  "ar": "المشروع المشترك",
  "defAr": "شركاء بيملكوا سوا كيان جديد ببلد واحد.",
  "ref": "chapters/chapter-7-lesson.html#jv",
  "def": "An entry strategy for a single target country in which the partners share ownership of a newly created business entity.",
  "ch": 7
 },
 {
  "id": "strategic-alliance",
  "en": "Strategic alliances",
  "ar": "التحالفات الاستراتيجية",
  "defAr": "تحالف منظمتين أو أكتر لأهداف استراتيجية مشتركة.",
  "ref": "chapters/chapter-7-lesson.html#alliances",
  "def": "A broader form of partnership: a coalition of two or more organizations to achieve strategically significant goals that are mutually beneficial.",
  "ch": 7
 },
 {
  "id": "core-component",
  "en": "Core component",
  "ar": "المكوّن الجوهري",
  "defAr": "المنتج المادي والتكنولوجيا والتصميم.",
  "ref": "chapters/chapter-8-lesson.html#components",
  "def": "The physical product — the platform that contains the essential technology — and all its design and functional features.",
  "ch": 8
 },
 {
  "id": "product-attributes",
  "en": "Product attributes",
  "ar": "خصائص المنتج",
  "defAr": "الستايل والتغليف والملصق والاسم والجودة والسعر.",
  "ref": "chapters/chapter-8-lesson.html#components",
  "def": "Style features, packaging, labeling, trademarks, brand name, quality, price, and all other aspects of a product's package.",
  "ch": 8
 },
 {
  "id": "support-services",
  "en": "Support services",
  "ar": "خدمات الدعم",
  "defAr": "صيانة، تعليمات، تركيب، كفالة، توصيل، قطع غيار.",
  "ref": "chapters/chapter-8-lesson.html#components",
  "def": "Repair and maintenance, instructions, installation, warranties, deliveries, and the availability of spare parts.",
  "ch": 8
 },
 {
  "id": "cpg",
  "en": "Consumer packaged goods",
  "ar": "السلع الاستهلاكية المعبأة",
  "defAr": "منتجات تغليفها بيحميها بالشحن والمحل والاستعمال.",
  "ref": "chapters/chapter-8-lesson.html#components",
  "def": "Products whose packaging is designed to protect or contain the product during shipping, at retail locations, and at the point of use.",
  "ch": 8
 },
 {
  "id": "eco-packaging",
  "en": "Eco-packaging",
  "ar": "التغليف البيئي",
  "defAr": "تغليف بيراعي إعادة التدوير والغابات المستدامة.",
  "ref": "chapters/chapter-8-lesson.html#components",
  "def": "A key issue today: package designers must address environmental issues such as recycling and sustainable forestry.",
  "ch": 8
 },
 {
  "id": "standardization8",
  "en": "Standardization",
  "ar": "التنميط",
  "defAr": "نفس المنتج بكل الأسواق.",
  "ref": "chapters/chapter-8-lesson.html#std-adapt",
  "def": "Offering the same or similar product on all foreign markets.",
  "ch": 8
 },
 {
  "id": "adaptation8",
  "en": "Adaptation (individualization)",
  "ar": "التكييف",
  "defAr": "تعديل المنتج حسب فروقات الأسواق.",
  "ref": "chapters/chapter-8-lesson.html#std-adapt",
  "def": "Adjusting the product to requirements resulting from cultural, social, political and economic differences between foreign markets.",
  "ch": 8
 },
 {
  "id": "market-driven",
  "en": "Market-driven individualization",
  "ar": "التكييف المفروض من السوق",
  "defAr": "تعديل مفروض (قوانين أو شروط تقنية).",
  "ref": "chapters/chapter-8-lesson.html#adapt-strategy",
  "def": "Forced adjustment of product features to foreign requirements, usually due to legal regulations or technical conditions.",
  "ch": 8
 },
 {
  "id": "voluntary-ind",
  "en": "Voluntary individualization",
  "ar": "التكييف الطوعي",
  "defAr": "تعديل باختيار الشركة لأسباب ثقافية واقتصادية.",
  "ref": "chapters/chapter-8-lesson.html#adapt-strategy",
  "def": "Adaptation largely controlled by the firm, influenced by cultural and economic factors (income, education, tastes).",
  "ch": 8
 },
 {
  "id": "dual-extension",
  "en": "Dual extension",
  "ar": "التوسيع المزدوج",
  "aka": [
   "Product-Communication Extension"
  ],
  "defAr": "نفس المنتج ونفس الإعلان.",
  "ref": "chapters/chapter-8-lesson.html#strategies",
  "def": "Selling the same product with virtually no adaptation, using the same advertising and promotional appeals, in two or more markets.",
  "ch": 8
 },
 {
  "id": "dual-adaptation",
  "en": "Dual adaptation",
  "ar": "التكييف المزدوج",
  "aka": [
   "Product-Communication Adaptation"
  ],
  "defAr": "تعديل المنتج والترويج سوا.",
  "ref": "chapters/chapter-8-lesson.html#strategies",
  "def": "Both the product and one or more promotional elements are adapted for a particular country or region.",
  "ch": 8
 },
 {
  "id": "innovation8",
  "en": "Innovation (strategy 5)",
  "ar": "الابتكار",
  "defAr": "منتج جديد لأسواق كبيرة بالدول النامية.",
  "ref": "chapters/chapter-8-lesson.html#strategies",
  "def": "A demanding but potentially rewarding strategy for reaching mass markets in less-developed countries and important segments in industrialized countries.",
  "ch": 8
 },
 {
  "id": "brand",
  "en": "Brand",
  "ar": "العلامة التجارية",
  "defAr": "اسم أو رمز أو تصميم بيعرّف المنتج وبيميّزو.",
  "ref": "chapters/chapter-8-lesson.html#brand-basics",
  "def": "A name, term, sign, symbol, or design, or a combination of them, intended to identify the goods or services of one seller and to differentiate them from competitors (AMA).",
  "ch": 8
 },
 {
  "id": "brand-image",
  "en": "Brand image",
  "ar": "صورة العلامة",
  "defAr": "انطباعات الزبون عن العلامة بذاكرتو.",
  "ref": "chapters/chapter-8-lesson.html#brand-basics",
  "def": "The sum of a consumer's impressions: perceptions about a brand as reflected by brand associations held in memory.",
  "ch": 8
 },
 {
  "id": "brand-equity",
  "en": "Brand equity",
  "ar": "قيمة العلامة",
  "defAr": "القيمة الكلية الناتجة عن الاستثمار التراكمي بتسويق العلامة.",
  "ref": "chapters/chapter-8-lesson.html#brand-basics",
  "def": "The total value that accrues to a product as a result of a company's cumulative investments in marketing the brand.",
  "ch": 8
 },
 {
  "id": "private-label",
  "en": "Private label",
  "ar": "العلامة الخاصة (علامة المتجر)",
  "aka": [
   "store brands",
   "own label"
  ],
  "defAr": "منتجات باسم المتجر نفسو.",
  "ref": "chapters/chapter-8-lesson.html#private-label",
  "def": "The intermediaries' own branded products or 'store brands'; most developed in the UK.",
  "ch": 8
 },
 {
  "id": "co-branding",
  "en": "Co-branding",
  "ar": "العلامة المشتركة",
  "defAr": "علامتين أو أكتر سوا عالكيس أو الإعلان.",
  "ref": "chapters/chapter-8-lesson.html#co-branding",
  "def": "A variation on combination branding in which two or more company or product brands are featured prominently on packaging or in advertising.",
  "ch": 8
 },
 {
  "id": "single-brand",
  "en": "Single brand",
  "ar": "العلامة الواحدة",
  "defAr": "علامة وحدة لكل المنتجات بالسوق.",
  "ref": "chapters/chapter-8-lesson.html#single-multi",
  "def": "A single or family brand helps convince consumers each product has the same quality; the brand gets full attention for maximum impact.",
  "ch": 8
 },
 {
  "id": "multiple-brands",
  "en": "Multiple brands",
  "ar": "علامات متعددة",
  "defAr": "أكتر من علامة لشرائح مختلفة بنفس السوق.",
  "ref": "chapters/chapter-8-lesson.html#single-multi",
  "def": "Several brands in a single market for different segments (e.g., the watch industry: Bulova, Accutron, Caravelle).",
  "ch": 8
 },
 {
  "id": "global-brand",
  "en": "Global brand",
  "ar": "العلامة العالمية",
  "defAr": "نفس العلامة بكل الأسواق.",
  "ref": "chapters/chapter-8-lesson.html#local-global",
  "def": "Appropriate when a product has a good reputation or is known for quality; the brand name can be extended to other products.",
  "ch": 8
 },
 {
  "id": "brand-extension",
  "en": "Brand extensions",
  "ar": "توسيع العلامة",
  "defAr": "استعمال اسم قوي كمظلة لمنتجات جديدة.",
  "ref": "chapters/chapter-8-lesson.html#local-global",
  "def": "Using an established brand name as an umbrella when entering new businesses or new product categories (e.g., the Virgin Group).",
  "ch": 8
 },
 {
  "id": "coo",
  "en": "Country-of-origin effect",
  "ar": "أثر بلد المنشأ",
  "defAr": "نظرة الناس للبلد بتنتقل لمنتجاتو.",
  "ref": "chapters/chapter-8-lesson.html#coo",
  "def": "Perceptions about particular countries extend to products from those countries; they become part of a brand's image and contribute to brand equity.",
  "ch": 8
 },
 {
  "id": "coo9",
  "en": "Country of origin (pricing)",
  "ar": "بلد المنشأ (بالتسعير)",
  "defAr": "بيأثر على أعلى سعر مستعد الزبون يدفعو.",
  "ref": "chapters/chapter-9-lesson.html#firm",
  "def": "A major factor consumers take into account when deciding the maximum price they are willing to pay for a branded product (VW 'Das Auto').",
  "ch": 9
 },
 {
  "id": "currency-fluct",
  "en": "Currency fluctuations",
  "ar": "تقلبات العملة",
  "defAr": "العملة الضعيفة بتفيد المصدّر، والقوية بتضرّو.",
  "ref": "chapters/chapter-9-lesson.html#currency",
  "def": "A weak home currency is favorable for exporters (cut prices or keep margins); a strong home currency reduces overseas revenues when translated home.",
  "ch": 9
 },
 {
  "id": "market-holding",
  "en": "Market holding strategy",
  "ar": "استراتيجية الحفاظ على السوق",
  "defAr": "تخفيض السعر لما العملة تقلب ضدك لتحافظ على حصتك.",
  "ref": "chapters/chapter-9-lesson.html#currency",
  "def": "Using flexible cost-plus to reduce prices in response to unfavorable currency swings, adopted by companies that do not want to lose market share.",
  "ch": 9
 },
 {
  "id": "price-transparency",
  "en": "Price transparency",
  "ar": "شفافية الأسعار",
  "defAr": "سهولة مقارنة الأسعار لأنها بعملة وحدة (اليورو).",
  "ref": "chapters/chapter-9-lesson.html#currency",
  "def": "Buyers can comparison shop easily because goods are priced in a single currency (euros) instead of multiple currencies.",
  "ch": 9
 },
 {
  "id": "inflation",
  "en": "Inflation",
  "ar": "التضخم",
  "defAr": "ارتفاع مستمر بالأسعار، والمطلوب تحافظ على هامش الربح.",
  "ref": "chapters/chapter-9-lesson.html#inflation",
  "def": "A persistent upward change in price levels, which can be caused by an increase in the money supply; pricing requires maintaining profit margins.",
  "ch": 9
 },
 {
  "id": "cash-deposit",
  "en": "Cash deposit requirements",
  "ar": "شرط الإيداع النقدي",
  "defAr": "إيداع مصاري بلا فايدة لتستورد، فالشركة بتحب تخفّض القيمة المعلنة.",
  "ref": "chapters/chapter-9-lesson.html#gov",
  "def": "Government requirement to deposit funds in noninterest-bearing accounts to import; creates an incentive to minimize the stated value of imports.",
  "ch": 9
 },
 {
  "id": "price-escalation",
  "en": "Price escalation",
  "ar": "تصاعد السعر",
  "defAr": "فرق كبير بالسعر بين البلدين بسبب تكاليف نقل البضاعة.",
  "ref": "chapters/chapter-9-lesson.html#escalation",
  "def": "A disproportionate difference in price between the exporting and importing country due to added costs of moving goods: shipping, insurance, packing, tariffs, longer channels, taxes, administrative costs and exchange rates.",
  "ch": 9
 },
 {
  "id": "ethno-pricing",
  "en": "Ethnocentric pricing policy",
  "ar": "سياسة التسعير المتمركزة عرقياً (التنميط)",
  "aka": [
   "standardization pricing"
  ],
  "defAr": "نفس السعر من المعمل بكل العالم، قليلة الخطر بس بلا تكييف.",
  "ref": "chapters/chapter-9-lesson.html#ethno",
  "def": "The price is the same all over the world (ex-factory); buyers pay transport and duties. Low risk (buyer takes exchange risk) but no adaptation to local conditions.",
  "ch": 9
 },
 {
  "id": "poly-pricing",
  "en": "Polycentric pricing policy",
  "ar": "سياسة التسعير متعددة المراكز (التكييف)",
  "defAr": "كل فرع بيحط سعرو، وعيبها قلة تحكم المركز.",
  "ref": "chapters/chapter-9-lesson.html#poly",
  "def": "Local subsidiaries set whatever price suits local conditions with no coordination; weakness: lack of headquarters control (IKEA).",
  "ch": 9
 },
 {
  "id": "geo-pricing",
  "en": "Geocentric pricing policy",
  "ar": "سياسة التسعير العالمية (الابتكار)",
  "aka": [
   "invention pricing"
  ],
  "defAr": "وسط: لا سعر واحد ولا حرية كاملة، والسعر المحلي ضمن استراتيجية عامة.",
  "ref": "chapters/chapter-9-lesson.html#geo9",
  "def": "An intermediate position: neither a single worldwide price nor complete local freedom; local pricing integrated into a company-wide long-term strategy.",
  "ch": 9
 },
 {
  "id": "skimming",
  "en": "Skimming pricing",
  "ar": "تسعير الكشط (القشط)",
  "defAr": "سعر عالي لشريحة مو حساسة للسعر.",
  "ref": "chapters/chapter-9-lesson.html#skim",
  "def": "Reaching a price-insensitive segment willing to pay a premium; used with limited supply or when the firm is the only seller of a new product.",
  "ch": 9
 },
 {
  "id": "penetration",
  "en": "Penetration pricing",
  "ar": "تسعير الاختراق",
  "defAr": "سعر قليل عن قصد لتاخد حصة سوقية.",
  "ref": "chapters/chapter-9-lesson.html#pen",
  "def": "Deliberately low prices to stimulate market growth and capture share; requires mass markets, price-sensitive customers and economies of scale (Japanese firms).",
  "ch": 9
 },
 {
  "id": "cost-plus",
  "en": "Cost-plus pricing",
  "ar": "التسعير بالتكلفة زائد هامش",
  "defAr": "أشيع طريقة، خصوصاً ببداية التدويل.",
  "ref": "chapters/chapter-9-lesson.html#costplus",
  "def": "The most commonly used international pricing strategy, especially when firms begin to globalize; relatively transparent.",
  "ch": 9
 },
 {
  "id": "rigid-cp",
  "en": "Rigid cost-plus pricing",
  "ar": "التكلفة زائد الجامدة",
  "defAr": "بسيطة بس بتتجاهل الطلب والمنافسة.",
  "ref": "chapters/chapter-9-lesson.html#costplus",
  "def": "Sets prices without regard to additional exporting cost and market conditions; simple but ignores demand and competition.",
  "ch": 9
 },
 {
  "id": "flexible-cp",
  "en": "Flexible cost-plus pricing",
  "ar": "التكلفة زائد المرنة",
  "defAr": "بتخلّي السعر منافس بالسوق، للمصدّرين الخبرة.",
  "ref": "chapters/chapter-9-lesson.html#costplus",
  "def": "Ensures prices are competitive in the particular market environment; used by experienced exporters.",
  "ch": 9
 },
 {
  "id": "countertrade",
  "en": "Countertrade",
  "ar": "التجارة المتكافئة (المقايضة الحديثة)",
  "defAr": "الدفع (جزئياً أو كلياً) ببضائع وخدمات.",
  "ref": "chapters/chapter-9-lesson.html#countertrade",
  "def": "A less conventional trading arrangement where payments, partially or in full, are made in goods and services.",
  "ch": 9
 },
 {
  "id": "barter",
  "en": "Simple barter",
  "ar": "المقايضة البسيطة",
  "defAr": "تبادل مباشر لمرة وحدة لبضائع متساوية القيمة بلا مصاري.",
  "ref": "chapters/chapter-9-lesson.html#ct-types",
  "def": "A one-time direct and simultaneous exchange of products of equal value, removing money as a medium of exchange (PepsiCo in Russia).",
  "ch": 9
 },
 {
  "id": "counter-purchase",
  "en": "Counter purchase",
  "ar": "الشراء المقابل",
  "aka": [
   "parallel trading",
   "parallel barter"
  ],
  "defAr": "كل شحنة بالتبادل بتندفع كاش.",
  "ref": "chapters/chapter-9-lesson.html#ct-types",
  "def": "Each delivery in the exchange is paid for in cash (GE and Sweden's JAS fighters).",
  "ch": 9
 },
 {
  "id": "offset",
  "en": "Offset",
  "ar": "الأوفست (التعويض)",
  "defAr": "المورّد بيصنّع محلياً أو بيشتري مكونات محلية مقابل البيع.",
  "ref": "chapters/chapter-9-lesson.html#ct-types",
  "def": "The importing government seeks to recover hard currency spent on expensive purchases; the supplier must manufacture/assemble locally and/or buy local components.",
  "ch": 9
 },
 {
  "id": "buyback",
  "en": "Compensation trade (buyback)",
  "ar": "التجارة التعويضية (إعادة الشراء)",
  "defAr": "بتبني المعمل وبتنقبض من إنتاجو لحد 20 سنة.",
  "ref": "chapters/chapter-9-lesson.html#ct-types",
  "def": "The supplier builds a plant for a hard-currency down payment, and takes payment in the plant's output (up to 20 years).",
  "ch": 9
 },
 {
  "id": "switch-trading",
  "en": "Switch trading",
  "ar": "التجارة التحويلية",
  "aka": [
   "triangular trade",
   "swap"
  ],
  "defAr": "طرف تالت بيدخل لما حدا ما بدو كل البضاعة.",
  "ref": "chapters/chapter-9-lesson.html#ct-types",
  "def": "A third party steps into a barter/countertrade deal when one party won't accept all the goods; provides a secondary market.",
  "ch": 9
 },
 {
  "id": "clearing",
  "en": "Clearing agreement",
  "ar": "اتفاقية المقاصة",
  "defAr": "مقايضة بين حكومتين بحسابات بالبنوك المركزية بلا عملة.",
  "ref": "chapters/chapter-9-lesson.html#ct-types",
  "def": "Clearing account barter between two governments with no currency transaction; accounts in each central bank, in nonconvertible clearing account units.",
  "ch": 9
 },
 {
  "id": "incoterms",
  "en": "Incoterms",
  "ar": "مصطلحات التجارة الدولية (إنكوترمز)",
  "defAr": "قواعد بتحدد المهام والتكاليف والمخاطر بالنقل والتسليم.",
  "ref": "chapters/chapter-9-lesson.html#incoterms",
  "def": "Pre-defined commercial rules defining the tasks, costs and risks of transportation and delivery under sales contracts; reduce uncertainty.",
  "ch": 9
 },
 {
  "id": "exw",
  "en": "Ex-works (EXW)",
  "ar": "تسليم أرض المعمل",
  "defAr": "الشاري بيستلم من عند البايع وبيتحمّل كل شي.",
  "ref": "chapters/chapter-9-lesson.html#incoterms",
  "def": "The sole E-term: the buyer takes delivery at the seller's premises and bears all risks and expenses from that point.",
  "ch": 9
 },
 {
  "id": "ddp",
  "en": "Delivered duty paid (DDP)",
  "ar": "التسليم مع دفع الرسوم",
  "defAr": "البايع بيوصّل للبلد المستورد ودافع كل شي حتى الجمرك.",
  "ref": "chapters/chapter-9-lesson.html#incoterms",
  "def": "The seller delivers to the named place in the import country with all costs, including duties, paid.",
  "ch": 9
 },
 {
  "id": "fob",
  "en": "FOB (free on board)",
  "ar": "التسليم على ظهر السفينة",
  "defAr": "مسؤولية البايع لحد ما البضاعة تتعدى حافة السفينة.",
  "ref": "chapters/chapter-9-lesson.html#incoterms",
  "def": "The seller's responsibility does not end until the goods have cleared the ship's rail.",
  "ch": 9
 },
 {
  "id": "cif",
  "en": "CIF (cost, insurance, freight)",
  "ar": "الكلفة والتأمين والشحن",
  "defAr": "الخطر بينتقل بحافة السفينة، والبايع بيدفع الشحن والتأمين.",
  "ref": "chapters/chapter-9-lesson.html#incoterms",
  "def": "Risk passes to the buyer once the goods pass the ship's rail; the seller pays transportation and insurance.",
  "ch": 9
 },
 {
  "id": "transfer-pricing",
  "en": "Transfer pricing",
  "ar": "التسعير التحويلي",
  "aka": [
   "intercompany pricing"
  ],
  "defAr": "أسعار البضاعة بين فروع نفس الشركة ببلدان مختلفة.",
  "ref": "chapters/chapter-9-lesson.html#transfer",
  "def": "Prices of goods transferred from a company's units in one country to its units elsewhere.",
  "ch": 9
 },
 {
  "id": "arms-length",
  "en": "Transfer at arm's length",
  "ar": "التحويل بسعر السوق",
  "aka": [
   "market-based pricing"
  ],
  "defAr": "الفرع بيدفع متل أي زبون غريب.",
  "ref": "chapters/chapter-9-lesson.html#transfer",
  "def": "The international division is charged the same as any buyer outside the firm.",
  "ch": 9
 },
 {
  "id": "tactical-dumping",
  "en": "Tactical dumping",
  "ar": "الإغراق التكتيكي",
  "defAr": "نفس المنتج بأسعار مختلفة بأسواق مختلفة.",
  "ref": "chapters/chapter-9-lesson.html#dumping9",
  "def": "A firm sells the same product at different prices in different markets.",
  "ch": 9
 },
 {
  "id": "predatory-dumping",
  "en": "Predatory dumping",
  "ar": "الإغراق الافتراسي",
  "defAr": "هدفو يقضي عالمنافسين ويحتكر السوق.",
  "ref": "chapters/chapter-9-lesson.html#dumping9",
  "def": "Aims at eliminating competition to monopolize the market; most likely to cause destructive injury to the country where dumping occurs.",
  "ch": 9
 },
 {
  "id": "parallel-import",
  "en": "Parallel importing",
  "ar": "الاستيراد الموازي",
  "defAr": "بيصير لما الأسعار مختلفة بين البلدان.",
  "ref": "chapters/chapter-9-lesson.html#grey9",
  "def": "Occurs when companies employ a polycentric pricing policy with different prices in different country markets.",
  "ch": 9
 },
 {
  "id": "distribution-structure",
  "en": "Distribution structure",
  "ar": "هيكل التوزيع",
  "defAr": "الطريق اللي بتمرق فيه البضاعة من المنتج للمستخدم بكل بلد.",
  "ref": "chapters/chapter-10-lesson.html#importance",
  "def": "Each country market has a distribution structure through which goods pass from producer to user, with middlemen reflecting competition, market characteristics, tradition and economic development.",
  "ch": 10
 },
 {
  "id": "place-utility",
  "en": "Place utility",
  "ar": "المنفعة المكانية",
  "defAr": "المنتج موجود بمكان مريح للزبون.",
  "ref": "chapters/chapter-10-lesson.html#utilities",
  "def": "The availability of a product or service in a location that is convenient to a potential customer.",
  "ch": 10
 },
 {
  "id": "time-utility",
  "en": "Time utility",
  "ar": "المنفعة الزمنية",
  "defAr": "المنتج موجود وقت ما بدو ياه الزبون.",
  "ref": "chapters/chapter-10-lesson.html#utilities",
  "def": "The availability of a product or service when desired by a customer.",
  "ch": 10
 },
 {
  "id": "form-utility",
  "en": "Form utility",
  "ar": "المنفعة الشكلية",
  "defAr": "المنتج جاهز وبحالة منيحة للاستعمال.",
  "ref": "chapters/chapter-10-lesson.html#utilities",
  "def": "The availability of the product processed, prepared, in proper condition and/or ready to use.",
  "ch": 10
 },
 {
  "id": "information-utility",
  "en": "Information utility",
  "ar": "المنفعة المعلوماتية",
  "defAr": "أجوبة ومعلومات عن ميزات المنتج.",
  "ref": "chapters/chapter-10-lesson.html#utilities",
  "def": "The availability of answers to questions and general communication about useful product features and benefits.",
  "ch": 10
 },
 {
  "id": "p2p",
  "en": "Peer-to-peer (p-to-p) marketing",
  "ar": "التسويق من فرد لفرد",
  "defAr": "أفراد بيبيعوا لأفراد أونلاين (eBay).",
  "ref": "chapters/chapter-10-lesson.html#customer",
  "def": "Online commerce pioneered by eBay, whereby individual consumers market products to other individuals.",
  "ch": 10
 },
 {
  "id": "door-to-door",
  "en": "Door-to-door selling",
  "ar": "البيع من باب لباب",
  "defAr": "بيع مباشر عالبيوت؛ نص سيارات اليابان بتنباع هيك.",
  "ref": "chapters/chapter-10-lesson.html#customer",
  "def": "Low-cost, mass-market nondurable products sold door-to-door via a direct sales force; mature in the US, half of cars in Japan are sold this way.",
  "ch": 10
 },
 {
  "id": "intensive-cov",
  "en": "Intensive coverage",
  "ar": "التغطية المكثفة",
  "defAr": "أكبر عدد وأنواع وسطاء.",
  "ref": "chapters/chapter-10-lesson.html#coverage",
  "def": "Distributing through the largest number of different types of intermediary and the largest number of individual intermediaries of each type.",
  "ch": 10
 },
 {
  "id": "selective-cov",
  "en": "Selective coverage",
  "ar": "التغطية الانتقائية",
  "defAr": "عدد مختار من الوسطاء بكل منطقة.",
  "ref": "chapters/chapter-10-lesson.html#coverage",
  "def": "Choosing a number of intermediaries for each area to be penetrated.",
  "ch": 10
 },
 {
  "id": "exclusive-cov",
  "en": "Exclusive coverage",
  "ar": "التغطية الحصرية",
  "defAr": "وسيط واحد بالسوق.",
  "ref": "chapters/chapter-10-lesson.html#coverage",
  "def": "Choosing only one intermediary in a market.",
  "ch": 10
 },
 {
  "id": "foreign-distributor",
  "en": "Foreign distributor",
  "ar": "الموزع الأجنبي",
  "defAr": "شركة أجنبية إلها حق حصري بالتوزيع، بتشتري بخصم وبتبيع.",
  "ref": "chapters/chapter-10-lesson.html#direct-int",
  "def": "A foreign firm with exclusive rights to distribute for a manufacturer in a foreign country or area; buys at a discount and resells; usually considered an importer or foreign wholesaler.",
  "ch": 10
 },
 {
  "id": "state-trading",
  "en": "State-controlled trading company",
  "ar": "شركة تجارة حكومية",
  "defAr": "شركات حكومية محتكرة للبيع والشرا.",
  "ref": "chapters/chapter-10-lesson.html#direct-int",
  "def": "Companies with a complete monopoly in buying and selling goods, common in Eastern Europe; needed for utility and telecom equipment.",
  "ch": 10
 },
 {
  "id": "export-broker",
  "en": "Export broker",
  "ar": "سمسار التصدير",
  "defAr": "بيدوّر على شارين وبيفاوض، بس ما بيقدر يسكّر بلا موافقة، وما بيملك البضاعة.",
  "ref": "chapters/chapter-10-lesson.html#indirect-int",
  "def": "Seeks potential buyers and negotiates the best terms for the seller but cannot conclude without the principal's approval; receives a fee/commission; does not take title.",
  "ch": 10
 },
 {
  "id": "export-agent",
  "en": "Manufacturer's export agent",
  "ar": "وكيل التصدير للمصنّع",
  "aka": [
   "sales representative"
  ],
  "defAr": "مستقل بعمولة، وعلاقتو مستمرة ودائمة أكتر من السمسار.",
  "ref": "chapters/chapter-10-lesson.html#indirect-int",
  "def": "An independent businessperson using his own identity, paying his own expenses, working for commission; unlike the broker, the relationship is continuous and more permanent.",
  "ch": 10
 },
 {
  "id": "emc10",
  "en": "Export Management Company (EMC)",
  "ar": "شركة إدارة التصدير",
  "defAr": "بتدير كل برنامج التصدير للمصنّع بعقد.",
  "ref": "chapters/chapter-10-lesson.html#indirect-int",
  "def": "Manages under contract the entire export programme of a manufacturer; compensated by commission, salary, or retainer plus commission.",
  "ch": 10
 },
 {
  "id": "buying-agent",
  "en": "Purchasing/buying agent",
  "ar": "وكيل الشراء",
  "defAr": "بيمثّل الشاري الأجنبي ببلد المصدّر.",
  "ref": "chapters/chapter-10-lesson.html#indirect-int",
  "def": "Represents the foreign buyer, residing in the exporter's country, seeking the best possible price; paid a fee or commission by the client.",
  "ch": 10
 },
 {
  "id": "country-buying",
  "en": "Country-controlled buying agent",
  "ar": "وكيل شراء حكومي",
  "defAr": "وكيل شراء بس تابع لحكومة أجنبية.",
  "ref": "chapters/chapter-10-lesson.html#indirect-int",
  "def": "Performs the same function as a purchasing agent but is a foreign government's agency or quasi-governmental firm.",
  "ch": 10
 },
 {
  "id": "trading-companies",
  "en": "Trading companies",
  "ar": "الشركات التجارية",
  "aka": [
   "sogo shosha"
  ],
  "defAr": "وسطاء كبار بيربطوا شارين وبايعين ما بيعرفوا بعض.",
  "ref": "chapters/chapter-10-lesson.html#indirect-int",
  "def": "Intermediaries connecting buyers and sellers who don't know each other; the dominant form in many countries (half of Taiwan's exports; Japan's sogo shosha: Mitsubishi, Mitsui, C. Itoh).",
  "ch": 10
 },
 {
  "id": "export-distributor",
  "en": "Export distributor",
  "ar": "موزع التصدير",
  "defAr": "حق حصري، بيدفع ثمن البضاعة وبيتحمّل كل المخاطر المالية.",
  "ref": "chapters/chapter-10-lesson.html#indirect-int",
  "def": "Granted an exclusive right to represent the manufacturer and sell abroad; pays for goods domestically and handles all financial risks.",
  "ch": 10
 },
 {
  "id": "multichannel",
  "en": "Multi-channel retailing",
  "ar": "البيع بالتجزئة متعدد القنوات",
  "defAr": "الزبون بيستعمل كذا قناة بتجربة الشراء.",
  "ref": "chapters/chapter-10-lesson.html#online",
  "def": "The use of a variety of channels in a customer's shopping experience, including research before purchase: stores, online, mobile, apps, telephone.",
  "ch": 10
 },
 {
  "id": "physical-distribution",
  "en": "Physical distribution",
  "ar": "التوزيع المادي",
  "defAr": "نقل البضاعة الجاهزة من المصنّع للزبون.",
  "ref": "chapters/chapter-10-lesson.html#physical",
  "def": "Activities involved in moving finished goods from manufacturers to customers.",
  "ch": 10
 },
 {
  "id": "logistics10",
  "en": "Logistics",
  "ar": "اللوجستيات",
  "defAr": "إدارة تدفق البضاعة بكفاءة بكل سلسلة الإمداد.",
  "ref": "chapters/chapter-10-lesson.html#physical",
  "def": "The management process that integrates the activities of all companies, upstream and downstream, to ensure an efficient flow of goods through the supply chain.",
  "ch": 10
 },
 {
  "id": "order-processing",
  "en": "Order processing",
  "ar": "معالجة الطلبات",
  "defAr": "إدخال الطلب، تجهيزو، وتسليمو.",
  "ref": "chapters/chapter-10-lesson.html#order",
  "def": "Order entry, order handling (locating, assembling and moving products into distribution) and order delivery.",
  "ch": 10
 },
 {
  "id": "distribution-center",
  "en": "Distribution center",
  "ar": "مركز التوزيع",
  "defAr": "بيستلم من الموردين وبيجهّز طلبات المحلات.",
  "ref": "chapters/chapter-10-lesson.html#warehousing",
  "def": "A facility designed to efficiently receive goods from suppliers and fill orders for individual stores or customers.",
  "ch": 10
 },
 {
  "id": "communication",
  "en": "Communication",
  "ar": "الاتصال",
  "defAr": "تدفق المعلومات بين الشركة والسوق والجمهور.",
  "ref": "chapters/chapter-11-lesson.html#process",
  "def": "A process that mediates the flow of information between the company, its target market and the general public through words, written text, symbols or characters.",
  "ch": 11
 },
 {
  "id": "noise",
  "en": "Noise",
  "ar": "التشويش",
  "defAr": "ادعاءات المنافسين اللي بتشوّش عالرسالة.",
  "ref": "chapters/chapter-11-lesson.html#attributes",
  "def": "Rival manufacturers making similar and often contradictory claims, so the audience cannot hear clearly what the sender is saying.",
  "ch": 11
 },
 {
  "id": "advertising",
  "en": "Advertising",
  "ar": "الإعلان",
  "defAr": "اتصال جماهيري غير شخصي بوسائل الإعلام، مدفوع من مرسل معروف.",
  "ref": "chapters/chapter-11-lesson.html#advertising",
  "def": "Non-personal mass communication using mass media (TV, radio, newspapers, magazines, billboards), the content of which is determined and paid for by a clearly identified sender.",
  "ch": 11
 },
 {
  "id": "pct-sales",
  "en": "Percentage of sales method",
  "ar": "طريقة النسبة من المبيعات",
  "aka": [
   "affordable approach"
  ],
  "defAr": "نسبة ثابتة من المبيعات للإعلان.",
  "ref": "chapters/chapter-11-lesson.html#budget",
  "def": "The most popular budgeting method: a fixed percentage of sales allocated to advertising; fair and easy to justify, but uses historical performance and can't launch new products.",
  "ch": 11
 },
 {
  "id": "comp-parity",
  "en": "Competitive parity approach",
  "ar": "طريقة مجاراة المنافسين",
  "defAr": "تصرف متل المنافسين.",
  "ref": "chapters/chapter-11-lesson.html#budget",
  "def": "Estimating and duplicating the amounts spent on advertising by major rivals; ignores that the firm's situation differs between markets.",
  "ch": 11
 },
 {
  "id": "objective-task",
  "en": "Objective and task approach",
  "ar": "طريقة الهدف والمهمة",
  "defAr": "بتحدد الأهداف وبعدين المهام والكلفة.",
  "ref": "chapters/chapter-11-lesson.html#budget",
  "def": "Begins by determining advertising objectives and then the tasks needed to attain them; requires good knowledge of the local market.",
  "ch": 11
 },
 {
  "id": "print-media",
  "en": "Print media",
  "ar": "الوسائل المطبوعة",
  "defAr": "جرايد ومجلات.",
  "ref": "chapters/chapter-11-lesson.html#media",
  "def": "From local daily and weekly newspapers to magazines and business publications with national, regional or international audiences.",
  "ch": 11
 },
 {
  "id": "electronic-media",
  "en": "Electronic media",
  "ar": "الوسائل الإلكترونية",
  "defAr": "تلفزيون وراديو وإنترنت.",
  "ref": "chapters/chapter-11-lesson.html#media",
  "def": "Broadcast television, cable television, radio and the Internet.",
  "ch": 11
 },
 {
  "id": "public-relations",
  "en": "Public relations (PR)",
  "ar": "العلاقات العامة",
  "aka": [
   "publicity"
  ],
  "defAr": "برامج لكسب فهم الجمهور وقبولو.",
  "ref": "chapters/chapter-11-lesson.html#pr",
  "def": "The marketing communications function that carries out programs designed to earn public understanding and acceptance.",
  "ch": 11
 },
 {
  "id": "sponsorship",
  "en": "Sponsorship",
  "ar": "الرعاية",
  "defAr": "رعاية أحداث كبيرة لتكبير اسم الشركة وصورتها.",
  "ref": "chapters/chapter-11-lesson.html#sponsorship",
  "def": "Sponsoring major events (Olympics, World Cup) offers a platform to raise the company's profile and build its brand image worldwide.",
  "ch": 11
 },
 {
  "id": "cause-related",
  "en": "Cause-related marketing",
  "ar": "التسويق المرتبط بقضية",
  "defAr": "الشركة بتتبرّع لقضية كل ما الزبون عمل شي.",
  "ref": "chapters/chapter-11-lesson.html#sponsorship",
  "def": "A form of corporate philanthropy where the company contributes to a cause every time the customer undertakes some action, with benefits accruing to the sponsor.",
  "ch": 11
 },
 {
  "id": "ambush",
  "en": "Ambush marketing",
  "ar": "التسويق الكمين",
  "defAr": "الربط بحدث بلا ما تدفع للمنظّم.",
  "ref": "chapters/chapter-11-lesson.html#sponsor-risks",
  "def": "A company seeks to associate with an event without any payments to the event organizer (Bavaria beer at the 2010 World Cup).",
  "ch": 11
 },
 {
  "id": "celebrity",
  "en": "Celebrity endorsement",
  "ar": "تأييد المشاهير",
  "defAr": "المشاهير موثوقين ومقنعين ومحبوبين.",
  "ref": "chapters/chapter-11-lesson.html#celebrity",
  "def": "Celebrities are effective because consumers believe they are motivated by genuine affection for the product; viewed as trustworthy, believable, persuasive and likeable.",
  "ch": 11
 },
 {
  "id": "product-placement",
  "en": "Product placement",
  "ar": "وضع المنتج (الإعلان الضمني)",
  "defAr": "المنتج بيظهر جوّا فيلم أو برنامج بلا إعلان.",
  "ref": "chapters/chapter-11-lesson.html#placement",
  "def": "A form of advertisement where branded products are placed in a context usually without ads, such as films, TV storylines or news programs; a type of pull marketing.",
  "ch": 11
 },
 {
  "id": "pull-marketing",
  "en": "Pull marketing",
  "ar": "تسويق السحب",
  "defAr": "بيزيد معرفة الزبون وطلبو عالمنتج.",
  "ref": "chapters/chapter-11-lesson.html#placement",
  "def": "Marketing designed to increase consumer awareness and strengthen demand, e.g. product placement for the brand manufacturer.",
  "ch": 11
 },
 {
  "id": "sales-promotion",
  "en": "Sales promotion",
  "ar": "ترويج المبيعات",
  "defAr": "نشاطات قصيرة الأمد بتحرّك الشراء وبتحسّن تعاون الوسطاء.",
  "ref": "chapters/chapter-12-lesson.html#sp",
  "def": "Marketing activities that stimulate consumer purchases and improve retailer or middlemen effectiveness and cooperation; short-term efforts.",
  "ch": 12
 },
 {
  "id": "price-promo",
  "en": "Price promotion",
  "ar": "الترويج السعري",
  "defAr": "تخفيض سعر، كوبون، أو استرداد بالبريد.",
  "ref": "chapters/chapter-12-lesson.html#sp-nature",
  "def": "Tangible value in the form of a price reduction, coupon or mail-in refund.",
  "ch": 12
 },
 {
  "id": "nonprice-promo",
  "en": "Non-price promotion",
  "ar": "الترويج غير السعري",
  "defAr": "عينات، هدايا، واحد ببلاش، سحوبات، ومسابقات.",
  "ref": "chapters/chapter-12-lesson.html#sp-nature",
  "def": "Free samples, premiums, 'buy one, get one free' offers, sweepstakes and contests.",
  "ch": 12
 },
 {
  "id": "sampling",
  "en": "Sampling",
  "ar": "العينات المجانية",
  "defAr": "فرصة تجرّب المنتج ببلاش.",
  "ref": "chapters/chapter-12-lesson.html#sampling",
  "def": "Provides potential customers with the opportunity to try a product or service at no cost; more likely to result in actual trial.",
  "ch": 12
 },
 {
  "id": "coupon",
  "en": "Coupon",
  "ar": "الكوبون (القسيمة)",
  "defAr": "ورقة مطبوعة بتعطي حاملها خصم أو ميزة.",
  "ref": "chapters/chapter-12-lesson.html#couponing",
  "def": "A printed certificate that entitles the bearer to a price reduction or some other special consideration for purchasing a particular product or service.",
  "ch": 12
 },
 {
  "id": "fsi",
  "en": "Free-standing insert (FSI)",
  "ar": "الملحق المستقل",
  "defAr": "ملحق مطبوع مع الجرايد فيه تقريباً 90% من الكوبونات.",
  "ref": "chapters/chapter-12-lesson.html#couponing",
  "def": "A printed ride-along vehicle carrying nearly 90 percent of all coupons; Sunday papers carry most FSIs.",
  "ch": 12
 },
 {
  "id": "cross-coupon",
  "en": "Cross coupons",
  "ar": "الكوبونات المتقاطعة",
  "defAr": "كوبون مع منتج بينصرف على منتج تاني.",
  "ref": "chapters/chapter-12-lesson.html#couponing",
  "def": "Distributed with one product but redeemable for a different product (a toothpaste coupon with a toothbrush).",
  "ch": 12
 },
 {
  "id": "social-couponing",
  "en": "Social couponing",
  "ar": "الكوبونات الاجتماعية",
  "defAr": "كوبونات أونلاين متل Groupon.",
  "ref": "chapters/chapter-12-lesson.html#couponing",
  "def": "One of the hottest online sales promotion trends (Groupon: 40+ million users in 48 countries by end of 2012).",
  "ch": 12
 },
 {
  "id": "personal-selling",
  "en": "Personal selling",
  "ar": "البيع الشخصي",
  "defAr": "تواصل باتجاهين بين الشاري والبايع ليقنعو بالشراء.",
  "ref": "chapters/chapter-12-lesson.html#ps",
  "def": "A two-way flow of communication between a potential buyer and a salesperson designed to identify needs, match them to products, and convince the buyer to purchase.",
  "ch": 12
 },
 {
  "id": "expatriate",
  "en": "Expatriate salesperson",
  "ar": "رجل البيع المغترب",
  "defAr": "من بلد الشركة وعم يشتغل برّا.",
  "ref": "chapters/chapter-12-lesson.html#salesforce",
  "def": "From the company's home country working abroad (a German working for a German company in the US); high product knowledge and HQ control, but very expensive.",
  "ch": 12
 },
 {
  "id": "host-national",
  "en": "Host-country national",
  "ar": "مواطن البلد المضيف",
  "defAr": "ابن البلد عم يشتغل لشركة أجنبية ببلدو.",
  "ref": "chapters/chapter-12-lesson.html#salesforce",
  "def": "Personnel based in their home country working for a foreign company; extensive market and cultural knowledge, quick start, but needs product training.",
  "ch": 12
 },
 {
  "id": "third-country",
  "en": "Third-country national",
  "ar": "مواطن بلد تالت",
  "defAr": "من بلد، شركتو من بلد تاني، وشغلو ببلد تالت.",
  "ref": "chapters/chapter-12-lesson.html#salesforce",
  "def": "Born in one country, employed by a firm based in another and working in a third; cultural sensitivity, economical, regional coverage.",
  "ch": 12
 },
 {
  "id": "cultural-empathy",
  "en": "Cultural empathy",
  "ar": "التعاطف الثقافي",
  "defAr": "فهم الثقافة والتعاطف معها.",
  "ref": "chapters/chapter-12-lesson.html#personnel",
  "def": "Part of the basic orientation of international personnel; anyone confused about the environment is unlikely to be effective.",
  "ch": 12
 },
 {
  "id": "consultative-model",
  "en": "Strategic/consultative selling model",
  "ar": "نموذج البيع الاستراتيجي/الاستشاري",
  "defAr": "5 خطوات، كل وحدة إلها 3 توجيهات.",
  "ref": "chapters/chapter-12-lesson.html#model",
  "def": "Five independent steps, each with three prescriptions: personal selling philosophy, relationship strategy, product strategy, customer strategy, presentation plan.",
  "ch": 12
 },
 {
  "id": "relationship-marketing",
  "en": "Relationship marketing",
  "ar": "تسويق العلاقات",
  "defAr": "بناء شراكات طويلة مع الزبائن.",
  "ref": "chapters/chapter-12-lesson.html#model",
  "def": "An approach that stresses the importance of developing long-term partnerships with customers.",
  "ch": 12
 },
 {
  "id": "qualified-lead",
  "en": "Qualified lead",
  "ar": "العميل المحتمل المؤهّل",
  "defAr": "حدا احتمال يشتري عالي.",
  "ref": "chapters/chapter-12-lesson.html#model",
  "def": "Someone whose probability of wanting to buy the product is high.",
  "ch": 12
 },
 {
  "id": "direct-marketing",
  "en": "Direct marketing",
  "ar": "التسويق المباشر",
  "defAr": "أي تواصل هدفو ردّ: طلب، استفسار، أو زيارة.",
  "ref": "chapters/chapter-12-lesson.html#dm",
  "def": "Any communication with a consumer or business recipient designed to generate a response: an order, a request for further information, and/or a visit to a store (Direct Marketing Association).",
  "ch": 12
 },
 {
  "id": "one-to-one",
  "en": "One-to-one marketing",
  "ar": "التسويق الفردي (واحد لواحد)",
  "defAr": "كل زبون بيتعامل حسب تاريخو مع الشركة.",
  "ref": "chapters/chapter-12-lesson.html#dm",
  "def": "Treating different customers differently based on previous purchase history or interactions (Peppers and Rogers): identify, differentiate, interact, customize.",
  "ch": 12
 },
 {
  "id": "direct-mail",
  "en": "Direct mail",
  "ar": "البريد المباشر",
  "defAr": "عرض شخصي بالبريد.",
  "ref": "chapters/chapter-12-lesson.html#mail",
  "def": "Uses the postal service as a vehicle for delivering a personally addressed offer to a prospect targeted by the marketer.",
  "ch": 12
 },
 {
  "id": "catalog",
  "en": "Catalog",
  "ar": "الكتالوج",
  "defAr": "منشور متل المجلة فيه صور ومعلومات المنتجات.",
  "ref": "chapters/chapter-12-lesson.html#catalogs",
  "def": "A magazine-style publication that features photographs, illustrations, and extensive information about a company's products.",
  "ch": 12
 },
 {
  "id": "infomercial",
  "en": "Infomercial",
  "ar": "الإعلان التجاري الطويل (الإعلامي)",
  "defAr": "برنامج تلفزيوني مدفوع بيعرض المنتج وبتتصل لتشتري.",
  "ref": "chapters/chapter-12-lesson.html#infomercials",
  "def": "Paid television programming in which a product is demonstrated, explained and offered for sale to viewers who call a toll-free number.",
  "ch": 12
 },
 {
  "id": "teleshopping",
  "en": "Teleshopping",
  "ar": "التسوق التلفزيوني",
  "defAr": "قنوات تسوق عالتلفزيون 24 ساعة.",
  "ref": "chapters/chapter-12-lesson.html#infomercials",
  "def": "Home-shopping channels (QVC, HSN) with round-the-clock programming dedicated to product demonstration and selling.",
  "ch": 12
 },
 {
  "id": "social-media",
  "en": "Social media",
  "ar": "وسائل التواصل الاجتماعي",
  "defAr": "تقنيات إنترنت للمحادثات والكلام المتناقل أونلاين.",
  "ref": "chapters/chapter-12-lesson.html#social",
  "def": "Internet-based technologies that facilitate online conversations and encompass a wide range of online word-of-mouth forums.",
  "ch": 12
 }
];
