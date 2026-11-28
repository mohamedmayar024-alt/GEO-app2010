import {
  Recycle,
  GlassWater,
  Wine,
  CupSoda,
  Shirt,
  Newspaper,
  Laptop,
  Apple,
  ShoppingBag,
  Lightbulb,
  Cigarette,
  Battery,
  Car,
  type LucideIcon,
} from 'lucide-react';

export type Recyclability = 'high' | 'medium' | 'low' | 'not-recyclable';
export type HealthRisk = 'safe' | 'moderate' | 'danger';

export interface VideoGuide {
  youtubeId: string;
  title: string;
  channel: string;
  duration: string;
  description: string;
  steps: string[];
}

export interface Material {
  id: string;
  name: string;
  nameEn: string;
  category: string;
  icon: LucideIcon;
  color: string;
  recyclability: Recyclability;
  /** KG CO2 saved per kg recycled */
  co2PerKg: number;
  /** liters of water saved per kg recycled */
  waterPerKg: number;
  /** kWh energy saved per kg recycled */
  energyPerKg: number;
  decompositionDays: number;
  binColor: string;
  tips: string[];
  alternatives: string[];
  healthWarning: string;
  healthWarningEn: string;
  healthRisk: HealthRisk;
  videoGuide: VideoGuide;
}

export const materials: Material[] = [
  {
    id: 'pet-bottle',
    name: 'زجاجة بلاستيك PET',
    nameEn: 'PET Plastic Bottle',
    category: 'بلاستيك',
    icon: GlassWater,
    color: '#2bcda0',
    recyclability: 'high',
    co2PerKg: 1.5,
    waterPerKg: 22,
    energyPerKg: 5.4,
    decompositionDays: 450 * 365,
    binColor: 'أخضر',
    tips: [
      'تأكد من إزالة الغطاء قبل إعادة التدوير',
      'اغسل الزجاجة جيداً لإزالة أي بقايا',
      'اسحق الزجاجة لتوفير مساحة في حاوية إعادة التدوير',
    ],
    alternatives: ['زجاجة قابلة لإعادة الاستخدام من الفولاذ', 'قارورة زجاجية'],
    healthWarning: 'بيتحلل لجزيئات نانو دقيقة بتخترق حاجز المخ وتسبب التهابات عصبية.',
    healthWarningEn: 'Breaks down into nano-particles that cross the blood-brain barrier and cause neuroinflammation.',
    healthRisk: 'danger',
    videoGuide: {
      youtubeId: '6jQ7y_qQYUA',
      title: 'إعادة تدوير البلاستيك للأطفال',
      channel: 'Kids Academy',
      duration: '4:32',
      description: 'فيديو كرتوني ممتع يشرح للأطفال إزاي البلاستيك يتدوير ويتحول لأشياء جديدة مفيدة.',
      steps: [
        'اغسل الزجاجة وجففها جيداً، ثم اطلب مساعدة شخص بالغ لقص فتحة العملات',
        'غطِّ الحواف الحادة بشريط لاصق ملوّن حتى تصبح آمنة',
        'زيّن الزجاجة كحيوان صغير باستخدام أغطية قديمة وورق ملوّن',
        'ضع أول عملة في الحصالة واستخدمها لتوفير هدف تحبه',
      ],
    },
  },
  {
    id: 'aluminum-can',
    name: 'علبة ألمنيوم',
    nameEn: 'Aluminum Can',
    category: 'معادن',
    icon: CupSoda,
    color: '#c78842',
    recyclability: 'high',
    co2PerKg: 9.0,
    waterPerKg: 40,
    energyPerKg: 14.0,
    decompositionDays: 200 * 365,
    binColor: 'أصفر / معدني',
    tips: [
      'يمكن إعادة تدوير الألمنيوم لانهائياً دون فقدان الجودة',
      'إعادة تدوير علبة واحدة توفر طاقة تشغيل تلفاز لـ 3 ساعات',
    ],
    alternatives: ['زجاجة ماء معدنية قابلة لإعادة الاستخدام'],
    healthWarning: 'بعض المعادن بتحتوي على مواد سامة بتأثر على الجهاز العصبي.',
    healthWarningEn: 'Some metals contain toxic substances that affect the nervous system.',
    healthRisk: 'moderate',
    videoGuide: {
      youtubeId: 'BKpoCzt03B8',
      title: 'إعادة تدوير علب الألومنيوم',
      channel: 'Sesame Street',
      duration: '1:30',
      description: 'شارع عيسى يشرح للأطفال بطريقة مرحة إزاي علب المشروبات تتدوير وتعود لالأرفف من جديد.',
      steps: [
        'اغسل العلبة وجففها، واطلب من شخص بالغ تنعيم أي حافة حادة',
        'لفّ العلبة بورق ملوّن أو قطعة قماش قديمة وثبّتها بالغراء',
        'أضف عيوناً وابتسامة أو اكتب اسمك على الواجهة',
        'ضع الأقلام والألوان داخلها واجعل مكتبك أكثر ترتيباً',
      ],
    },
  },
  {
    id: 'glass-bottle',
    name: 'زجاجة زجاج',
    nameEn: 'Glass Bottle',
    category: 'زجاج',
    icon: Wine,
    color: '#5ce3bd',
    recyclability: 'high',
    co2PerKg: 0.6,
    waterPerKg: 15,
    energyPerKg: 2.7,
    decompositionDays: 4000 * 365,
    binColor: 'أخضر / زجاج',
    tips: [
      'الزجاج يمكن إعادة تدويره 100% بدون فقدان في النقاء',
      'افصل الزجاج حسب اللون عند الإمكان لجودة أفضل',
    ],
    alternatives: ['أواني زجاجية قابلة لإعادة الاستخدام'],
    healthWarning: 'آمن صحيًا، لكن إعادة تدويره بتحمي البيئة.',
    healthWarningEn: 'Health-safe, but recycling it protects the environment.',
    healthRisk: 'safe',
    videoGuide: {
      youtubeId: 'isEV-mCFPiY',
      title: 'إزاي يتدوير الزجاج؟',
      channel: 'NFB Education',
      duration: '3:20',
      description: 'فيديو تعليمي بصري يوضح للأطفال رحلة الزجاج من سلة إعادة التدوير لمصنع التدوير.',
      steps: [
        'نظّف المرطبان جيداً وتأكد من عدم وجود أي كسر أو حافة حادة',
        'ألصق عليه أشكالاً من ورق ملوّن أو ارسم نجومك المفضلة',
        'ضع بداخله ضوء LED صغير يعمل بالبطارية فقط',
        'استخدمه كزينة جميلة على مكتبك، بعيداً عن النار والحرارة',
      ],
    },
  },
  {
    id: 'cardboard',
    name: 'كرتون',
    nameEn: 'Cardboard',
    category: 'ورق',
    icon: Newspaper,
    color: '#d09d5c',
    recyclability: 'high',
    co2PerKg: 0.9,
    waterPerKg: 26,
    energyPerKg: 4.0,
    decompositionDays: 120,
    binColor: 'أزرق / ورق',
    tips: [
      'اطوِ الكرتون لتوفير مساحة قبل وضعه في الحاوية',
      'تجنب وضع كرتون مبلل أو ملوث بالطعام',
      'أزل أي شريط لاصق أو دبابيس معدنية',
    ],
    alternatives: ['صناديق بلاستيكية قابلة لإعادة الاستخدام'],
    healthWarning: 'آمن صحيًا، وإعادة تدويره بتحمي الأشجار.',
    healthWarningEn: 'Health-safe, and recycling it protects trees.',
    healthRisk: 'safe',
    videoGuide: {
      youtubeId: 'Al0Ayn1fkgw',
      title: 'حياة صندوق كرتون صغير',
      channel: 'Recycling for Kids',
      duration: '2:15',
      description: 'قصة كرتونية ممتعة تتبع صندوق كرتون صغير من البيت لمصنع التدوير ويصبح شيئاً جديداً.',
      steps: [
        'اختر صندوقاً جافاً وارسم داخله طريق المتاهة بقلم رصاص',
        'قص شرائط كرتون صغيرة وثبّتها على الخطوط لتصنع الجدران',
        'لوّن المتاهة وأضف نقطة بداية ونهاية واضحة',
        'ضع كرة ورقية صغيرة وحاول إيصالها إلى النهاية دون لمس الجدران',
      ],
    },
  },
  {
    id: 'paper',
    name: 'ورق',
    nameEn: 'Paper',
    category: 'ورق',
    icon: Newspaper,
    color: '#ddba86',
    recyclability: 'high',
    co2PerKg: 0.7,
    waterPerKg: 26,
    energyPerKg: 3.5,
    decompositionDays: 60,
    binColor: 'أزرق / ورق',
    tips: [
      'الورق يمكن إعادة تدويره 5-7 مرات قبل تلف الألياف',
      'افصل الورق الملوث بالطعام (مثل المناديل الورقية)',
    ],
    alternatives: ['أوراق قابلة لإعادة الاستخدام', 'لوحات رقمية'],
    healthWarning: 'آمن صحيًا، لكن إعادة تدويره بتوفر موارد طبيعية.',
    healthWarningEn: 'Health-safe, but recycling it saves natural resources.',
    healthRisk: 'safe',
    videoGuide: {
      youtubeId: 'X-N5jb-fWTs',
      title: 'إزاي يتدوير الورق؟',
      channel: 'Recycling for Kids',
      duration: '5:30',
      description: 'فيديو تعليمي للأطفال يشرح خطوات تحويل الورق المستعمل إلى ورق جديد بيضاء.',
      steps: [
        'افصل الورق الأبيض عن الورق الملون',
        'أزل المشابك المعدنية وبقايا الغراء',
        'لا تخلط الورق الملوث بالطعام مع الورق النظيف',
        'ضعه في حاوية الورق الزرقاء',
      ],
    },
  },
  {
    id: 'electronics',
    name: 'نفايات إلكترونية',
    nameEn: 'E-Waste',
    category: 'إلكترونيات',
    icon: Laptop,
    color: '#11b186',
    recyclability: 'medium',
    co2PerKg: 12.0,
    waterPerKg: 80,
    energyPerKg: 25.0,
    decompositionDays: 1000 * 365,
    binColor: 'نقطة جمع إلكترونية',
    tips: [
      'لا ترمِ الأجهزة الإلكترونية مع النفايات العادية',
      'استخدم نقاط الجمع المعتمدة لإعادة التدوير الإلكتروني',
      'احذف بياناتك الشخصية قبل التخلص من الجهاز',
    ],
    alternatives: ['إصلاح الجهاز بدلاً من استبداله', 'التبرع بالجهاز إن كان يعمل'],
    healthWarning: 'مواد سامة زي الرصاص والكادميوم بتأثر على الجهاز العصبي وتقلل التركيز.',
    healthWarningEn: 'Toxic substances like lead and cadmium affect the nervous system and reduce concentration.',
    healthRisk: 'danger',
    videoGuide: {
      youtubeId: 'MQLadfsvfLo',
      title: 'ما هي النفايات الإلكترونية؟',
      channel: 'Dr. Binocs Show',
      duration: '3:25',
      description: 'دكتور بينوكس يشرح للأطفال بطريقة كرتونية ممتعة عن النفايات الإلكترونية وإزاي نتدويرها.',
      steps: [
        'احذف جميع بياناتك الشخصية من الجهاز قبل التخلص منه',
        'أزل البطاريات إن وُجدت لإعادة تدويرها بشكل منفصل',
        'لا ترمِ الأجهزة مع النفايات المنزلية العادية',
        'أرسلها لنقطة جمع إلكترونية معتمدة (E-Steward)',
      ],
    },
  },
  {
    id: 'organic',
    name: 'نفايات عضوية',
    nameEn: 'Organic Waste',
    category: 'عضوي',
    icon: Apple,
    color: '#4ade80',
    recyclability: 'high',
    co2PerKg: 0.3,
    waterPerKg: 5,
    energyPerKg: 0.8,
    decompositionDays: 28,
    binColor: 'بني / عضوي',
    tips: [
      'استخدم السماد العضوي (Composting) لتحويل النفايات لسماد',
      'افصل بقايا الطعام عن النفايات الأخرى',
    ],
    alternatives: ['صنع سماد عضوي منزلي'],
    healthWarning: 'آمن، لكن لو اتحلل في الشارع بينتج غازات ضارة.',
    healthWarningEn: 'Safe, but if decomposed on the street it produces harmful gases.',
    healthRisk: 'safe',
    videoGuide: {
      youtubeId: 'Fex-wvrOZf4',
      title: 'إعادة التدوير للأطفال',
      channel: 'Learn Bright',
      duration: '6:10',
      description: 'فيديو تعليمي ممتع يشرح للأطفال معنى إعادة التدوير وكيفية تقليل النفايات وإعادة استخدامها.',
      steps: [
        'اجمع بقايا الطعام في حاوية مخصصة للسماد',
        'أضف مواد بنية جافة (أوراق، قش، ورق مقطّع)',
        'قلّب المحتوى بانتظام لضمان التهوية',
        'استخدم السماد الناتج لتغذية نباتات الحديقة',
      ],
    },
  },
  {
    id: 'plastic-bag',
    name: 'كيس بلاستيك',
    nameEn: 'Plastic Bag',
    category: 'بلاستيك',
    icon: ShoppingBag,
    color: '#ffb01f',
    recyclability: 'low',
    co2PerKg: 1.2,
    waterPerKg: 18,
    energyPerKg: 4.0,
    decompositionDays: 100 * 365,
    binColor: 'نقطة جمع خاصة',
    tips: [
      'أكياس البلاستيك تحتاج لمرافق إعادة تدوير متخصصة',
      'لا تضعها في حاوية إعادة التدوير العادية',
      'نظفها وأرسلها لنقاط الجمع المخصصة',
    ],
    alternatives: ['أكياس قماشية قابلة لإعادة الاستخدام'],
    healthWarning: 'بيتحلل لجزيئات نانو دقيقة بتخترق حاجز المخ وتسبب التهابات عصبية.',
    healthWarningEn: 'Breaks down into nano-particles that cross the blood-brain barrier and cause neuroinflammation.',
    healthRisk: 'danger',
    videoGuide: {
      youtubeId: '6jQ7y_qQYUA',
      title: 'إعادة تدوير البلاستيك للأطفال',
      channel: 'Kids Academy',
      duration: '4:32',
      description: 'فيديو كرتوني ممتع يشرح للأطفال إزاي البلاستيك يتدوير ويتحول لأشياء جديدة مفيدة.',
      steps: [
        'اجمع الأكياس البلاستيكية النظيفة معاً',
        'تأكد من خلوها تماماً من أي بقايا طعام',
        'لا تضعها في حاوية إعادة التدوير العادية',
        'أرسلها لنقطة جمع متخصصة بإعادة تدوير البلاستيك',
      ],
    },
  },
  {
    id: 'battery',
    name: 'بطارية',
    nameEn: 'Battery',
    category: 'خطير',
    icon: Battery,
    color: '#f98e07',
    recyclability: 'medium',
    co2PerKg: 8.0,
    waterPerKg: 60,
    energyPerKg: 18.0,
    decompositionDays: 500 * 365,
    binColor: 'نقطة جمع خطرة',
    tips: [
      'البطاريات تحتوي على مواد سامة — لا ترميها عادية',
      'اجمعها في حاوية معزولة وأرسلها لنقاط الجمع',
      'استخدم بطاريات قابلة لإعادة الشحن لتقليل النفايات',
    ],
    alternatives: ['بطاريات قابلة لإعادة الشحن'],
    healthWarning: 'بتحتوي على معادن ثقيلة (رصاص وزئبق) بتدمر النواقل العصبية وتسبب تسمم عصبي.',
    healthWarningEn: 'Contains heavy metals (lead and mercury) that destroy nerve pathways and cause neurotoxicity.',
    healthRisk: 'danger',
    videoGuide: {
      youtubeId: 'jcbf2ur9gQs',
      title: 'بطل إعادة تدوير البطاريات',
      channel: 'Educational School Bus',
      duration: '2:45',
      description: 'فيديو تعليمي للأطفال يشرح أهمية إعادة تدوير البطاريات بطريقة آمنة لحماية الكوكب.',
      steps: [
        'لا ترمِ البطاريات مع النفايات العادية أبداً',
        'ألصق أطراف البطاريات بشريط عازل لمنع الدائرة الكهربائية',
        'ضع كل بطارية في كيس بلاستيكي منفصل',
        'أرسلها لنقطة جمع البطاريات المخصصة',
      ],
    },
  },
  {
    id: 'lightbulb',
    name: 'مصباح كهربائي',
    nameEn: 'Light Bulb',
    category: 'إلكترونيات',
    icon: Lightbulb,
    color: '#ffc94a',
    recyclability: 'low',
    co2PerKg: 3.0,
    waterPerKg: 20,
    energyPerKg: 6.0,
    decompositionDays: 1000 * 365,
    binColor: 'نقطة جمع إلكترونية',
    tips: [
      'مصابيح LED تحتوي على مكونات إلكترونية تحتاج جمع خاص',
      'لا تكسر المصابيح الزجاجية عند التخزين',
    ],
    alternatives: ['مصابيح LED طويلة العمر'],
    healthWarning: 'مواد سامة زي الرصاص والكادميوم بتأثر على الجهاز العصبي وتقلل التركيز.',
    healthWarningEn: 'Toxic substances like lead and cadmium affect the nervous system and reduce concentration.',
    healthRisk: 'moderate',
    videoGuide: {
      youtubeId: 'hT8QxsgquCs',
      title: 'ما هي النفايات الإلكترونية للأطفال؟',
      channel: 'Educational Kids',
      duration: '3:50',
      description: 'فيديو تعليمي بسيط يشرح للأطفال ما هي النفايات الإلكترونية وسبب أهمية إعادة تدويرها.',
      steps: [
        'افصل المصباح عن التيار الكهربائي بأمان',
        'لا تكسر المصابيح الزجاجية أثناء التخزين',
        'ضعها في عبوتها الأصلية أو غلاف واقٍ إن أمكن',
        'أرسلها لنقطة جمع النفايات الإلكترونية',
      ],
    },
  },
  {
    id: 'textile',
    name: 'ملابس / أقمشة',
    nameEn: 'Textiles',
    category: 'قماش',
    icon: Shirt,
    color: '#9bbcA3',
    recyclability: 'medium',
    co2PerKg: 3.6,
    waterPerKg: 50,
    energyPerKg: 7.0,
    decompositionDays: 40 * 365,
    binColor: 'نقطة جمع قماش',
    tips: [
      'تبرع بالملابس الصالحة للاستخدام',
      'حوّل الملابس التالفة لخرق تنظيف',
      'ابحث عن برامج إعادة تدوير الأقمشة في منطقتك',
    ],
    alternatives: ['تبادل الملابس', 'شراء ملابس مستعملة'],
    healthWarning: 'الألياف الصناعية بتساقط جزيئات بلاستيكية دقيقة بتوصل للمخ.',
    healthWarningEn: 'Synthetic fibers shed fine plastic particles that can reach the brain.',
    healthRisk: 'moderate',
    videoGuide: {
      youtubeId: 'Fex-wvrOZf4',
      title: 'إعادة التدوير للأطفال',
      channel: 'Learn Bright',
      duration: '6:10',
      description: 'فيديو تعليمي يشرح للأطفال كيفية تقليل النفايات وإعادة استخدامها لحماية الكوكب.',
      steps: [
        'افصل الملابس الصالحة للارتداء للتبرع',
        'اغسل الملابس قبل التخلص منها',
        'بقّها في أكياس مغلقة لحمايتها',
        'أرسلها لنقطة جمع الأقمشة أو تبرع بها للجمعيات',
      ],
    },
  },
  {
    id: 'cigarette',
    name: 'فلتر سجائر',
    nameEn: 'Cigarette Butt',
    category: 'نفايات عامة',
    icon: Cigarette,
    color: '#b8763a',
    recyclability: 'not-recyclable',
    co2PerKg: 0,
    waterPerKg: 0,
    energyPerKg: 0,
    decompositionDays: 10 * 365,
    binColor: 'سلة عامة',
    tips: [
      'فلتر السجائر يحتوي على مواد سامة ولا يعاد تدويره',
      'تخلص منه في سلة النفايات العامة',
      'فلاتر السجائر تلوث المياه وتضر بالكائنات البحرية',
    ],
    alternatives: ['استخدام منفضة سجائر قابلة لإعادة الاستخدام'],
    healthWarning: 'النيكوتين والمعادن الثقيلة بتوصل للمخ مباشرة وتسبب إدمان وضرر للخلايا.',
    healthWarningEn: 'Nicotine and heavy metals reach the brain directly, causing addiction and cell damage.',
    healthRisk: 'danger',
    videoGuide: {
      youtubeId: 'Fex-wvrOZf4',
      title: 'إعادة التدوير للأطفال',
      channel: 'Learn Bright',
      duration: '6:10',
      description: 'فيديو تعليمي ممتع يشرح للأطفال معنى إعادة التدوير وكيفية تقليل النفايات.',
      steps: [
        'فلاتر السجائر غير قابلة لإعادة التدوير لاحتوائها على سموم',
        'تخلص منها في سلة النفايات العامة فقط',
        'لا ترمِها في الشارع أو على الشاطئ',
        'فكر في استخدام منفضة سجائر قابلة لإعادة الاستخدام',
      ],
    },
  },
  {
    id: 'tire',
    name: 'إطار سيارة',
    nameEn: 'Car Tire',
    category: 'مطاط',
    icon: Car,
    color: '#396143',
    recyclability: 'medium',
    co2PerKg: 4.0,
    waterPerKg: 30,
    energyPerKg: 9.0,
    decompositionDays: 80 * 365,
    binColor: 'نقطة جمع مطاط',
    tips: [
      'الإطارات تأخذ زمناً طويلاً جداً للتحلل',
      'أرسلها لمرافق إعادة تدوير المطاط',
      'يمكن إعادة استخدامها كأرجوح أو حدائق حضرية',
    ],
    alternatives: ['إعادة استخدامها في الحدائق'],
    healthWarning: 'جزيئات المطاط بتلوث الهواء وبتوصل للدماغ.',
    healthWarningEn: 'Rubber particles pollute the air and can reach the brain.',
    healthRisk: 'moderate',
    videoGuide: {
      youtubeId: 'Fex-wvrOZf4',
      title: 'إعادة التدوير للأطفال',
      channel: 'Learn Bright',
      duration: '6:10',
      description: 'فيديو تعليمي ممتع يشرح للأطفال معنى إعادة التدوير وكيفية تقليل النفايات.',
      steps: [
        'لا ترمِ الإطارات مع النفايات المنزلية العادية',
        'أرسلها لمرافق إعادة تدوير المطاط المعتمدة',
        'يمكن إعادة استخدامها كأراجيح أو حدائق حضرية',
        'اسأل ورشة السيارات عن برنامج استعادة الإطارات المستعملة',
      ],
    },
  },
];

export const recyclabilityMeta: Record<
  Recyclability,
  { label: string; color: string; bg: string; ring: string; score: number }
> = {
  high: {
    label: 'قابل لإعادة التدوير بسهولة',
    color: 'text-eco-300',
    bg: 'bg-eco-500/15',
    ring: 'ring-eco-500/30',
    score: 95,
  },
  medium: {
    label: 'قابل لإعادة التدوير جزئياً',
    color: 'text-amber2-300',
    bg: 'bg-amber2-500/15',
    ring: 'ring-amber2-500/30',
    score: 60,
  },
  low: {
    label: 'صعب إعادة تدويره',
    color: 'text-orange-300',
    bg: 'bg-orange-500/15',
    ring: 'ring-orange-500/30',
    score: 30,
  },
  'not-recyclable': {
    label: 'غير قابل لإعادة التدوير',
    color: 'text-red-300',
    bg: 'bg-red-500/15',
    ring: 'ring-red-500/30',
    score: 0,
  },
};

export interface ScanRecord {
  id: string;
  materialId: string;
  materialName: string;
  weightKg: number;
  co2Saved: number;
  waterSaved: number;
  energySaved: number;
  score: number;
  date: string;
}

export const POINTS_PER_SCAN = 1;
export const ECO_POINTS_MILESTONE = 25;

export function computeImpact(material: Material, weightKg: number) {
  return {
    co2Saved: +(material.co2PerKg * weightKg).toFixed(2),
    waterSaved: +(material.waterPerKg * weightKg).toFixed(1),
    energySaved: +(material.energyPerKg * weightKg).toFixed(2),
  };
}

export function formatDuration(days: number): string {
  if (days < 365) return `${days} يوم`;
  const years = Math.round(days / 365);
  if (years < 1000) return `${years} سنة`;
  return `${(years / 1000).toFixed(1)} ألف سنة`;
}
