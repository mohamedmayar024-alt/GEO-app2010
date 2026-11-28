import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from 'react';

export type Lang = 'ar' | 'en';

interface LangContextValue {
  lang: Lang;
  dir: 'rtl' | 'ltr';
  toggle: () => void;
  setLang: (l: Lang) => void;
  t: (key: string) => string;
}

const LangContext = createContext<LangContextValue | null>(null);

const dict: Record<Lang, Record<string, string>> = {
  ar: {
    // Navbar
    'nav.home': 'الرئيسية',
    'nav.scan': 'فحص المواد',
    'nav.impact': 'الأثر البيئي',
    'nav.marine': 'الحياة البحرية',
    'nav.neuro': 'السموم والصحة',
    'nav.about': 'حول التطبيق',
    'nav.score': 'نقاطك البيئية',
    // Home
    'home.subtitle': 'افحص مخلفاتك، اعرف أثرها على صحتك، وغيّر عاداتك للأفضل',
    'home.title1': 'إعادة التدوير',
    'home.title2': 'بحمي دماغك',
    'home.desc': 'GEO يساعدك على فهم قابلية إعادة تدوير أي مادة، حساب الأثر البيئي لقراراتك، وتتبع مساهمتك في حماية الكوكب.',
    'home.cta.scan': 'ابدأ الفحص الآن',
    'home.cta.impact': 'عرض الأثر البيئي',
    'home.sections': 'أقسام التطبيق',
    'home.sectionsDesc': 'اختر القسم اللي عايز تستكشفه',
    'home.stat.recycled': 'عناصر مُعاد تدويرها',
    'home.stat.co2': 'CO₂ مُوفّر',
    'home.stat.water': 'مياه مُوفّرة',
    'home.stat.points': 'نقاط بيئية',
    'home.stat.brain': 'حماية المخ',
    'home.dailyFact': 'معلومة اليوم',
    'home.dailyFactDesc': 'كل يوم معلومة جديدة عن صحة مخك والبلاستيك',
    // Home tiles
    'tile.neuro.title': 'السموم العصبية والصحة',
    'tile.neuro.desc': 'اعرف إزاي إعادة التدوير بتحمي دماغك.',
    'tile.scan.title': 'فحص المواد',
    'tile.scan.desc': 'دخل وزن المادة وشوف تأثيرك.',
    'tile.impact.title': 'الأثر البيئي',
    'tile.impact.desc': 'شوف إنت وفرت كام كربون ومياه.',
    'tile.marine.title': 'الحياة البحرية',
    'tile.marine.desc': 'اعرف إزاي بتحمي الكائنات البحرية.',
    'tile.map.title': 'خريطة التلوث البحري',
    'tile.map.desc': 'شوف المناطق الأكثر تلوثاً في العالم.',
    'tile.about.title': 'حول التطبيق',
    'tile.about.desc': 'معلومات عن فريق العمل والهدف.',
    'tile.enter': 'ادخل القسم',
    // Scan page
    'scan.title': 'فحص المواد — GEO Scan',
    'scan.desc': 'حدد المادة يدوياً واحسب أثرها البيئي بدقة',
    'scan.step1': 'اختيار المادة',
    'scan.step2': 'الفحص',
    'scan.step3': 'النتيجة',
    'scan.search': 'ابحث عن مادة... (بلاستيك، ورق، ألمنيوم)',
    'scan.noResults': 'لا توجد نتائج مطابقة',
    'scan.weight': 'الوزن / الكمية',
    'scan.scanning': 'جارٍ تحليل المادة...',
    'scan.runScan': 'تنفيذ الفحص',
    'scan.back': 'رجوع',
    'scan.recyclability': 'قابلية التدوير',
    'scan.scanScore': 'نقاط هذا الفحص',
    'scan.ecoPoints': 'نقاط بيئية',
    'scan.impactSaved': 'الأثر البيئي المُوفّر',
    'scan.co2Saved': 'انبعاثات مُوفّرة',
    'scan.waterSaved': 'مياه مُوفّرة',
    'scan.energySaved': 'طاقة مُوفّرة',
    'scan.decomp': 'مدة التحلل',
    'scan.bin': 'الحاوية المناسبة',
    'scan.ifNotRecycled': 'لو لم تُعِد تدويرها...',
    'scan.decompDesc': 'ستستغرق هذه المادة',
    'scan.decompDesc2': 'للتحلل في الطبيعة. بإعادة تدويرها أنت تمنعها من التراكم في المكبّات والبحار.',
    'scan.tips': 'نصائح لإعادة التدوير الصحيح',
    'scan.alternatives': 'بدائل مستدامة',
    'scan.healthWarning': 'تحذير صحي عصبي',
    // Upcycling vs disposal
    'scan.chooseAction': 'إيه اللي تحب تعمله؟',
    'scan.chooseActionDesc': 'اختار طريقة التخلص المناسبة من المخلفات',
    'scan.upcycle': 'أعد تدويرها في البيت',
    'scan.upcycleDesc': 'حوّلها لقطعة ديكور أو شي مفيد',
    'scan.dispose': 'تخلص منها بأمان',
    'scan.disposeDesc': 'أرسلها لنقطة تجميع معتمدة',
    // Upcycling view
    'scan.upcycle.ideas': 'أفكار ديكور من إعادة التدوير',
    'scan.upcycle.ideasDesc': 'اختار فكرة وشوف المواد والخطوات',
    'scan.upcycle.requiredMaterials': 'المواد المطلوبة',
    'scan.upcycle.steps': 'خطوات التنفيذ',
    'scan.upcycle.viewDetails': 'عرض التفاصيل',
    'scan.upcycle.hideDetails': 'إخفاء التفاصيل',
    'scan.upcycle.backToOptions': 'رجوع للاختيارات',
    // Disposal view
    'scan.dispose.warning': 'هذه المادة لا يجب التخلص منها في القمامة العادية لما لها من أضرار على الصحة والبيئة',
    'scan.dispose.findPoint': 'تحديد أقرب نقطة تجميع',
    'scan.dispose.collectionPoints': 'نقاط التجميع المعتمدة في الإسماعيلية',
    'scan.dispose.collectionPointsDesc': 'اماكن معتمدة لتجميع المخلفات بأمان',
    'scan.dispose.hours': 'مواعيد العمل',
    'scan.dispose.phone': 'رقم الهاتف',
    'scan.dispose.accepts': 'يستقبل',
    'scan.dispose.backToOptions': 'رجوع للاختيارات',
    'scan.dispose.dangerousMaterial': 'هذه المادة خطرة جداً ولا يجب التخلص منها في القمامة العادية أو إعادة تدويرها في المنزل. يرجى تسليمها لنقطة تجميع متخصصة.',
    'scan.dispose.noPoints': 'لا توجد نقاط تجميع لهذا النوع حالياً. تواصل مع البلدية للمزيد.',
    'scan.scanAnother': 'فحص مادة أخرى',
    'scan.viewImpact': 'عرض أثر الكلي',
    'scan.closeResult': 'إغلاق النتيجة والعودة للاختيار',
    // Video guide
    'video.title': 'فيديو تعليمي للأطفال',
    'video.desc': 'شرح مبسط لإعادة تدوير هذه المادة',
    'video.kidsFriendly': 'مناسب للأطفال',
    'video.applyNow': 'جرب دلوقتي — طبّق اللي اتعلمته',
    'video.steps': 'خطوات عملية للتطبيق',
    'guide.imagePlaceholder': 'الصورة التوضيحية ستُضاف قريباً',
    // Congrats
    'congrats.title': 'مبروووك يا بطل! 🏆🎉',
    'congrats.body': 'وصلت 25 نقطة بيئية!\nإنت كده حميت البحر والكائنات البحرية، وحميت دماغك كمان! 🧠🌊\nاستمر كده، إنت بطل حقيقي! 💚',
    'congrats.close': 'تمام يا بطل!',
    // Misc
    'unit.kg': 'كجم',
    'unit.liter': 'لتر',
    'unit.m3': 'م³',
    'unit.point': 'نقطة',
    'unit.item': 'عنصر',
    'unit.brain': 'جرام',
    'footer': 'GEO — نحو كوكب أنظف',
    // Neurotoxins page
    'neuro.title': 'السموم العصبية والصحة',
    'neuro.desc': 'إزاي البلاستيك بيأثر على دماغك وإزاي تحمي نفسك',
    'neuro.subtitle': 'صحتك تبدأ من البحر',
    'neuro.heroTitle1': 'البحر النظيف يحمي',
    'neuro.heroTitle2': 'الذاكرة وصحة المخ',
    'neuro.heroDesc': 'السموم العصبية البحرية مواد يمكن أن تؤثر على الجهاز العصبي. تقليل النفايات من المصدر يساعد على حماية الأسماك، غذائنا، وصحتنا.',
    'neuro.cta.scan': 'ابدأ حماية البحر',
    'neuro.cta.impact': 'شاهد أثرك',
    'neuro.recycleBrain': 'إعادة التدوير مش بس بيئة',
    'neuro.brainProtection': 'دي حماية لدماغك.',
    'neuro.disclaimer': 'معلومة توعوية عامة وليست تشخيصاً أو بديلاً عن نصيحة الطبيب.',
    // Neuro info cards
    'neuro.info.what.title': 'إيه هو الميكرو بلاستيك؟',
    'neuro.info.what.text': 'جزئيات بلاستيك أصغر من 5 ملم تنتج من تحلل المخلفات. النانو بلاستيك أصغر من 0.001 ملم وبيعدي حاجز الدم في المخ.',
    'neuro.info.how.title': 'إزاي بيوصل للمخ؟',
    'neuro.info.how.text': 'عبر الأكل والماء والتنفس. الأسماك بتشرب من البحر الملوث، وإحنا بنآكل الأسماك. النانو بلاستيك بيدخل الدم ويوصل للمخ.',
    'neuro.info.effect.title': 'تأثيره على إيه؟',
    'neuro.info.effect.text': 'التعرض المستمر ممكن يؤثر على التركيز والذاكرة والجهاز العصبي. الوقاية بتبدأ من تقليل المصدر.',
    // Risk calculator
    'neuro.calc.title': 'حاسبة الخطر الصحي',
    'neuro.calc.desc': 'اكتب عدد قطع البلاستيك اللي بتستخدمها في اليوم وشوف مستوى الخطر',
    'neuro.calc.piecesQuestion': 'كم قطعة بلاستيك (أكياس، زجاجات، علب) تستخدم في اليوم الواحد؟',
    'neuro.calc.piecesUnit': 'قطعة',
    'neuro.calc.reminder': 'تذكير علمي: تشير التقديرات إلى أن الإنسان قد يتعرض لتراكم الجزيئات البلاستيكية الدقيقة في جسمه (وقد تصل للمخ) بسبب الاستهلاك اليومي. كلما قللت من استخدام البلاستيك، قللت من هذا الخطر.',
    'neuro.calc.bags': 'أكياس بلاستيك',
    'neuro.calc.bottles': 'أزاز بلاستيك',
    'neuro.calc.containers': 'علب بلاستيك',
    'neuro.calc.calculate': 'احسب الخطر',
    'neuro.calc.result': 'النتيجة',
    'neuro.calc.nanoPlastic': 'نانو بلاستيك متوقع',
    'neuro.calc.riskLevel': 'مستوى الخطر على المخ',
    'neuro.calc.riskLow': 'منخفض',
    'neuro.calc.riskMedium': 'متوسط',
    'neuro.calc.riskHigh': 'عالي',
    'neuro.calc.tip': 'نصيحة لتقليل الخطر',
    'neuro.calc.tipLow': 'أنت في مستوى آمن! استمر في تقليل البلاستيك واستخدم بدائل مستدامة.',
    'neuro.calc.tipMedium': 'حاول تقلل البلاستيك النص يومي. استخدم كيس قماش وأزاز قابل لإعادة الاستخدام.',
    'neuro.calc.tipHigh': 'خطر مرتفع! لازم تقلل البلاستيك فوراً. استبدل الأكياس والأزاز ببدائل صديقة للبيئة.',
    'neuro.calc.disclaimer': 'الأرقام تقديرية للأغراض التوعوية فقط ولا تعتبر تشخيصاً طبياً.',
    // Visual comparison
    'neuro.compare.title': 'شخص بيستعيد التدوير vs شخص مبيعيدش',
    'neuro.compare.recycler': 'بيعيد التدوير',
    'neuro.compare.nonRecycler': 'مبيعيدش',
    'neuro.compare.nanoAvoided': 'نانو بلاستيك متفادى',
    'neuro.compare.brainHealth': 'صحة المخ',
    'neuro.compare.oceanProtection': 'حماية البحر',
    // Plastic types
    'neuro.plasticTypes.title': 'دليل البلاستيك الآمن',
    'neuro.plasticTypes.desc': 'اضغط على أي نوع لتعرف استخداماته ومستوى خطورته وبديله الأكثر أماناً',
    'neuro.best.badge': 'الأفضل',
    'neuro.plasticTypes.uses': 'استخدامات شائعة',
    'guide.tapToOpen': 'اضغط للتفاصيل',
    'guide.close': 'إغلاق',
    'guide.uses': 'الاستخدامات الشائعة',
    'guide.warning': 'تحذير صحي',
    'guide.alternative': 'البديل الأكثر أماناً',
    'guide.severity.label': 'مستوى الخطورة',
    'guide.severity.safe': 'آمن',
    'guide.severity.moderate': 'آمن نسبياً',
    'guide.severity.danger': 'خطر مرتفع',
    'neuro.plasticTypes.recyclability': 'سهولة التدوير',
    'neuro.plasticTypes.easy': 'سهل',
    'neuro.plasticTypes.moderate': 'متوسط',
    'neuro.plasticTypes.hard': 'صعب',
    // Food chain
    'neuro.foodChain.title': 'من البحر إلى طبقك',
    'neuro.foodChain.desc': 'أربع خطوات توضح كيف تتحرك الملوثات',
    // Pollution map
    'neuro.map.title': 'خريطة التلوث البحري',
    'neuro.map.desc': 'اختر منطقة لمعرفة المشكلة وكيف يقلل التدوير أثرها',
    'neuro.map.howHelps': 'كيف يساعد التدوير؟',
    'neuro.map.reduction': 'تقليل تقديري من أثرك',
    // Bottom CTA
    'neuro.cta.bottom': 'كل فحص جديد يضيف حماية حقيقية',
    'neuro.cta.addImpact': 'أضف أثراً جديداً',
    // Brain protection meter (impact page)
    'impact.brain.title': 'حماية المخ',
    'impact.brain.desc': 'كل بلاستيك تعيدي تدويره = نقاط حماية عصبية',
    'impact.brain.saved': 'جرام نانو بلاستيك متفادى',
    'impact.brain.progress': 'تقدم حماية المخ',
  },
  en: {
    // Navbar
    'nav.home': 'Home',
    'nav.scan': 'Scan Materials',
    'nav.impact': 'Environmental Impact',
    'nav.marine': 'Marine Life',
    'nav.neuro': 'Neurotoxins & Health',
    'nav.about': 'About',
    'nav.score': 'Your Eco Points',
    // Home
    'home.subtitle': 'Scan your waste, know its impact on your health, and change your habits for the better',
    'home.title1': 'Recycling',
    'home.title2': 'protects your brain',
    'home.desc': 'GEO helps you understand recyclability of any material, calculate the environmental impact of your decisions, and track your contribution to protecting the planet.',
    'home.cta.scan': 'Start Scanning Now',
    'home.cta.impact': 'View Environmental Impact',
    'home.sections': 'App Sections',
    'home.sectionsDesc': 'Choose a section to explore',
    'home.stat.recycled': 'Items Recycled',
    'home.stat.co2': 'CO₂ Saved',
    'home.stat.water': 'Water Saved',
    'home.stat.points': 'Eco Points',
    'home.stat.brain': 'Brain Protection',
    'home.dailyFact': 'Daily Fact',
    'home.dailyFactDesc': 'A new fact every day about your brain and plastic',
    // Home tiles
    'tile.neuro.title': 'Neurotoxins & Health',
    'tile.neuro.desc': 'Learn how recycling protects your brain.',
    'tile.scan.title': 'Scan Materials',
    'tile.scan.desc': 'Enter material weight and see your impact.',
    'tile.impact.title': 'Environmental Impact',
    'tile.impact.desc': 'See how much carbon and water you saved.',
    'tile.marine.title': 'Marine Life',
    'tile.marine.desc': 'Learn how you protect marine creatures.',
    'tile.map.title': 'Ocean Pollution Map',
    'tile.map.desc': 'See the most polluted areas in the world.',
    'tile.about.title': 'About',
    'tile.about.desc': 'Info about the team and our mission.',
    'tile.enter': 'Enter',
    // Scan page
    'scan.title': 'Material Scan — GEO Scan',
    'scan.desc': 'Select a material manually and calculate its environmental impact',
    'scan.step1': 'Select Material',
    'scan.step2': 'Scan',
    'scan.step3': 'Result',
    'scan.search': 'Search material... (plastic, paper, aluminum)',
    'scan.noResults': 'No matching results',
    'scan.weight': 'Weight / Quantity',
    'scan.scanning': 'Analyzing material...',
    'scan.runScan': 'Run Scan',
    'scan.back': 'Back',
    'scan.recyclability': 'Recyclability',
    'scan.scanScore': 'Score for this scan',
    'scan.ecoPoints': 'Eco Points',
    'scan.impactSaved': 'Environmental Impact Saved',
    'scan.co2Saved': 'Emissions Saved',
    'scan.waterSaved': 'Water Saved',
    'scan.energySaved': 'Energy Saved',
    'scan.decomp': 'Decomposition Time',
    'scan.bin': 'Correct Bin',
    'scan.ifNotRecycled': 'If you did not recycle...',
    'scan.decompDesc': 'This material would take',
    'scan.decompDesc2': 'to decompose in nature. By recycling it, you prevent it from accumulating in landfills and oceans.',
    'scan.tips': 'Tips for proper recycling',
    'scan.alternatives': 'Sustainable alternatives',
    'scan.healthWarning': 'Neurological health warning',
    // Upcycling vs disposal
    'scan.chooseAction': 'What would you like to do?',
    'scan.chooseActionDesc': 'Choose how to handle your waste',
    'scan.upcycle': 'Upcycle at Home',
    'scan.upcycleDesc': 'Turn it into decor or something useful',
    'scan.dispose': 'Safe Disposal',
    'scan.disposeDesc': 'Send it to a certified collection point',
    // Upcycling view
    'scan.upcycle.ideas': 'Upcycling Decor Ideas',
    'scan.upcycle.ideasDesc': 'Choose an idea to see materials and steps',
    'scan.upcycle.requiredMaterials': 'Required materials',
    'scan.upcycle.steps': 'Implementation steps',
    'scan.upcycle.viewDetails': 'View details',
    'scan.upcycle.hideDetails': 'Hide details',
    'scan.upcycle.backToOptions': 'Back to options',
    // Disposal view
    'scan.dispose.warning': 'This material must not be disposed of in regular trash due to its health and environmental hazards.',
    'scan.dispose.findPoint': 'Find Nearest Collection Point',
    'scan.dispose.collectionPoints': 'Certified Collection Points in Ismailia',
    'scan.dispose.collectionPointsDesc': 'Approved locations for safe waste collection',
    'scan.dispose.hours': 'Working hours',
    'scan.dispose.phone': 'Phone',
    'scan.dispose.accepts': 'Accepts',
    'scan.dispose.backToOptions': 'Back to options',
    'scan.dispose.dangerousMaterial': 'This material is highly hazardous and must not be disposed of in regular trash or upcycled at home. Please deliver it to a specialized collection point.',
    'scan.dispose.noPoints': 'No collection points for this type yet. Contact the municipality for more info.',
    'scan.scanAnother': 'Scan another material',
    'scan.viewImpact': 'View total impact',
    'scan.closeResult': 'Close result and return to selection',
    // Video guide
    'video.title': 'Educational Video for Kids',
    'video.desc': 'Simple explanation of recycling this material',
    'video.kidsFriendly': 'Kids friendly',
    'video.applyNow': 'Try Now — Apply what you learned',
    'video.steps': 'Practical steps to apply',
    'guide.imagePlaceholder': 'Illustration coming soon',
    // Congrats
    'congrats.title': 'Congratulations, champion! 🏆🎉',
    'congrats.body': 'You reached 25 eco points!\nYou protected the ocean and marine life, and protected your brain too! 🧠🌊\nKeep it up, you are a true hero! 💚',
    'congrats.close': 'Awesome!',
    // Misc
    'unit.kg': 'kg',
    'unit.liter': 'L',
    'unit.m3': 'm³',
    'unit.point': 'pts',
    'unit.item': 'item',
    'unit.brain': 'g',
    'footer': 'GEO — Toward a cleaner planet',
    // Neurotoxins page
    'neuro.title': 'Neurotoxins & Health',
    'neuro.desc': 'How plastic affects your brain and how to protect yourself',
    'neuro.subtitle': 'Your health starts from the ocean',
    'neuro.heroTitle1': 'A clean ocean protects',
    'neuro.heroTitle2': 'memory and brain health',
    'neuro.heroDesc': 'Marine neurotoxins are substances that can affect the nervous system. Reducing waste at the source helps protect fish, our food, and our health.',
    'neuro.cta.scan': 'Start protecting the ocean',
    'neuro.cta.impact': 'See your impact',
    'neuro.recycleBrain': 'Recycling is not just about the environment',
    'neuro.brainProtection': 'It protects your brain.',
    'neuro.disclaimer': 'General awareness information, not a diagnosis or substitute for medical advice.',
    // Neuro info cards
    'neuro.info.what.title': 'What is microplastic?',
    'neuro.info.what.text': 'Plastic particles smaller than 5mm from decomposing waste. Nano-plastic is smaller than 0.001mm and crosses the blood-brain barrier.',
    'neuro.info.how.title': 'How does it reach the brain?',
    'neuro.info.how.text': 'Through food, water, and breathing. Fish ingest from polluted oceans, and we eat the fish. Nano-plastic enters the blood and reaches the brain.',
    'neuro.info.effect.title': 'What does it affect?',
    'neuro.info.effect.text': 'Continuous exposure may affect concentration, memory, and the nervous system. Prevention starts from reducing the source.',
    // Risk calculator
    'neuro.calc.title': 'Health Risk Calculator',
    'neuro.calc.desc': 'Enter the number of plastic pieces you use each day to see your risk level',
    'neuro.calc.piecesQuestion': 'How many plastic pieces (bags, bottles, containers) do you use per day?',
    'neuro.calc.piecesUnit': 'pieces',
    'neuro.calc.reminder': 'Scientific reminder: Estimates suggest that people may experience a buildup of microplastic particles in the body (which may reach the brain) because of daily consumption. The less plastic you use, the lower this risk.',
    'neuro.calc.bags': 'Plastic bags',
    'neuro.calc.bottles': 'Plastic bottles',
    'neuro.calc.containers': 'Plastic containers',
    'neuro.calc.calculate': 'Calculate Risk',
    'neuro.calc.result': 'Result',
    'neuro.calc.nanoPlastic': 'Estimated nano-plastic',
    'neuro.calc.riskLevel': 'Brain risk level',
    'neuro.calc.riskLow': 'Low',
    'neuro.calc.riskMedium': 'Medium',
    'neuro.calc.riskHigh': 'High',
    'neuro.calc.tip': 'Tip to reduce risk',
    'neuro.calc.tipLow': 'You are in a safe range! Keep reducing plastic and use sustainable alternatives.',
    'neuro.calc.tipMedium': 'Try to reduce daily plastic use. Use cloth bags and reusable bottles.',
    'neuro.calc.tipHigh': 'High risk! You need to cut plastic immediately. Replace bags and bottles with eco-friendly alternatives.',
    'neuro.calc.disclaimer': 'Figures are estimates for awareness only and are not a medical diagnosis.',
    // Visual comparison
    'neuro.compare.title': 'Recycler vs Non-Recycler',
    'neuro.compare.recycler': 'Recycles',
    'neuro.compare.nonRecycler': 'Does not recycle',
    'neuro.compare.nanoAvoided': 'Nano-plastic avoided',
    'neuro.compare.brainHealth': 'Brain health',
    'neuro.compare.oceanProtection': 'Ocean protection',
    // Plastic types
    'neuro.plasticTypes.title': 'Plastic Safety Guide',
    'neuro.plasticTypes.desc': 'Tap any type to see its common uses, risk level, and a safer alternative',
    'neuro.best.badge': 'Best',
    'neuro.plasticTypes.uses': 'Common uses',
    'guide.tapToOpen': 'Tap for details',
    'guide.close': 'Close',
    'guide.uses': 'Common uses',
    'guide.warning': 'Health note',
    'guide.alternative': 'Safer alternative',
    'guide.severity.label': 'Risk level',
    'guide.severity.safe': 'Safe',
    'guide.severity.moderate': 'Relatively safe',
    'guide.severity.danger': 'High risk',
    'neuro.plasticTypes.recyclability': 'Recyclability',
    'neuro.plasticTypes.easy': 'Easy',
    'neuro.plasticTypes.moderate': 'Moderate',
    'neuro.plasticTypes.hard': 'Hard',
    // Food chain
    'neuro.foodChain.title': 'From Ocean to Your Plate',
    'neuro.foodChain.desc': 'Four steps showing how pollutants travel',
    // Pollution map
    'neuro.map.title': 'Ocean Pollution Map',
    'neuro.map.desc': 'Select a region to learn about the issue and how recycling helps',
    'neuro.map.howHelps': 'How does recycling help?',
    'neuro.map.reduction': 'Estimated reduction from your impact',
    // Bottom CTA
    'neuro.cta.bottom': 'Every new scan adds real protection',
    'neuro.cta.addImpact': 'Add new impact',
    // Brain protection meter (impact page)
    'impact.brain.title': 'Brain Protection',
    'impact.brain.desc': 'Every plastic you recycle = neuro-protection points',
    'impact.brain.saved': 'grams of nano-plastic avoided',
    'impact.brain.progress': 'Brain protection progress',
  },
};

const LANG_KEY = 'ecolens_lang';

function loadLang(): Lang {
  try {
    const saved = localStorage.getItem(LANG_KEY);
    if (saved === 'ar' || saved === 'en') return saved;
  } catch { /* ignore */ }
  return 'ar';
}

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>('ar');

  useEffect(() => {
    setLangState(loadLang());
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    try { localStorage.setItem(LANG_KEY, l); } catch { /* ignore */ }
  }, []);

  const toggle = useCallback(() => {
    setLang(lang === 'ar' ? 'en' : 'ar');
  }, [lang, setLang]);

  const t = useCallback((key: string) => {
    return dict[lang][key] ?? key;
  }, [lang]);

  return (
    <LangContext.Provider value={{ lang, dir: lang === 'ar' ? 'rtl' : 'ltr', toggle, setLang, t }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error('useLang must be used within LangProvider');
  return ctx;
}
