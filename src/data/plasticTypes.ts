export type Severity = 'safe' | 'moderate' | 'danger';
export type Recyclability = 'easy' | 'moderate' | 'hard';

export interface PlasticType {
  code: number;
  name: string;
  nameEn: string;
  shortName: string;
  severity: Severity;
  recyclability: Recyclability;
  uses: string;
  usesEn: string;
  warning: string;
  warningEn: string;
  alternative: string;
  alternativeEn: string;
  image: string;
  recommended?: boolean;
}

export const plasticTypes: PlasticType[] = [
  {
    code: 1,
    name: 'بولي إيثيلين تيريفثالات',
    nameEn: 'Polyethylene Terephthalate',
    shortName: 'PET',
    severity: 'moderate',
    recyclability: 'easy',
    uses: 'زجاجات المياه والمشروبات',
    usesEn: 'Water and drink bottles',
    warning: 'لا يجب إعادة استخدامه أو تعريضه للحرارة العالية لتجنب تسرب معدن الأنتيمون.',
    warningEn: 'Do not reuse it or expose it to high heat, to avoid antimony leaching.',
    alternative: 'زجاجة زجاج أو ستانلس ستيل قابلة لإعادة الملء.',
    alternativeEn: 'A glass or stainless steel bottle that can be refilled.',
    image: 'https://images.pexels.com/photos/13871766/pexels-photo-13871766.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    code: 2,
    name: 'بولي إيثيلين عالي الكثافة',
    nameEn: 'High-Density Polyethylene',
    shortName: 'HDPE',
    severity: 'safe',
    recyclability: 'easy',
    uses: 'عبوات الحليب، المنظفات، الشامبو',
    usesEn: 'Milk jugs, detergents, shampoo',
    warning: 'من أكثر الأنواع أماناً للاستخدام الغذائي.',
    warningEn: 'One of the safest plastics for food use.',
    alternative: 'زجاج أو ستانلس ستيل للأطعمة الساخنة أو الدهنية.',
    alternativeEn: 'Glass or stainless steel for hot or fatty foods.',
    image: 'https://images.pexels.com/photos/14207017/pexels-photo-14207017.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    recommended: true,
  },
  {
    code: 3,
    name: 'بولي فينيل كلوريد',
    nameEn: 'Polyvinyl Chloride',
    shortName: 'PVC',
    severity: 'danger',
    recyclability: 'hard',
    uses: 'أنابيب المياه، الستائر، بعض ألعاب الأطفال',
    usesEn: 'Water pipes, curtains, some children\'s toys',
    warning: 'يحتوي على مادة "الفثالات" التي تؤثر سلباً على الهرمونات والجهاز التناسلي.',
    warningEn: 'Contains phthalates, which disrupt hormones and the reproductive system.',
    alternative: 'أنابيب من HDPE أو المعدن، وألعاب من الخشب أو السيليكون الطبي.',
    alternativeEn: 'HDPE or metal pipes, and wooden or medical-grade silicone toys.',
    image: 'https://images.pexels.com/photos/40823526/pexels-photo-40823526.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    code: 4,
    name: 'بولي إيثيلين منخفض الكثافة',
    nameEn: 'Low-Density Polyethylene',
    shortName: 'LDPE',
    severity: 'moderate',
    recyclability: 'hard',
    uses: 'أكياس الخبز، أكياس القمامة',
    usesEn: 'Bread bags, garbage bags',
    warning: 'آمن للغذاء لكنه غير قابل لإعادة التدوير في معظم الأنظمة.',
    warningEn: 'Food-safe, but not recyclable in most systems.',
    alternative: 'أكياس ورق أو قماش قابلة لإعادة الاستخدام.',
    alternativeEn: 'Reusable paper or cloth bags.',
    image: 'https://images.pexels.com/photos/38665120/pexels-photo-38665120.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    code: 5,
    name: 'بولي بروبيلين',
    nameEn: 'Polypropylene',
    shortName: 'PP',
    severity: 'safe',
    recyclability: 'moderate',
    uses: 'علب الزبادي، عبوات حفظ الطعام',
    usesEn: 'Yogurt tubs, food storage containers',
    warning: 'يتحمل الحرارة العالية، لكن يُفضل عدم تسخين الطعام فيه لفترات طويلة.',
    warningEn: 'Handles high heat, but avoid heating food in it for long periods.',
    alternative: 'أوعية زجاج مقاوم للحرارة.',
    alternativeEn: 'Heat-resistant glass containers.',
    image: 'https://images.pexels.com/photos/13968355/pexels-photo-13968355.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    code: 6,
    name: 'بولي ستايرين',
    nameEn: 'Polystyrene',
    shortName: 'PS',
    severity: 'danger',
    recyclability: 'hard',
    uses: 'أكواب القهوة، أطباق الفوم',
    usesEn: 'Coffee cups, foam plates',
    warning: 'يطلق مادة "الستايرين" التي يُحتمل أن تكون مسرطنة.',
    warningEn: 'Releases styrene, which is possibly carcinogenic.',
    alternative: 'أكواب ورق أو أطباق خشب أو من قصب السكر.',
    alternativeEn: 'Paper cups or wood and sugarcane plates.',
    image: 'https://images.pexels.com/photos/14684111/pexels-photo-14684111.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    code: 7,
    name: 'أنواع أخرى (مختلطة)',
    nameEn: 'Other Plastics (Mixed)',
    shortName: 'Other',
    severity: 'danger',
    recyclability: 'hard',
    uses: 'زجاجات المياه القابلة لإعادة الاستخدام، أقراص CD',
    usesEn: 'Reusable water bottles, CDs',
    warning: 'قد يحتوي على مادة "BPA" التي تتداخل مع الهرمونات وتؤثر على الجهاز العصبي.',
    warningEn: 'May contain BPA, which interferes with hormones and affects the nervous system.',
    alternative: 'زجاجات ستانلس ستيل أو زجاج.',
    alternativeEn: 'Stainless steel or glass bottles.',
    image: 'https://images.pexels.com/photos/31587977/pexels-photo-31587977.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
];

export const dailyFacts: { ar: string; en: string }[] = [
  { ar: 'هل تعلم إن النانو بلاستيك ممكن يوصل للمخ في أقل من 24 ساعة؟', en: 'Did you know? Nano-plastic can reach the brain in less than 24 hours.' },
  { ar: 'شخص بيستخدم 5 أكياس بلاستيك يومياً بيبعث أكثر من 1,800 كيس سنوياً للبيئة.', en: 'A person using 5 plastic bags daily sends over 1,800 bags per year into the environment.' },
  { ar: 'إعادة تدوير طن بلاستيك توفر حوالي 1,000 لتر ماء و5,700 كيلووات طاقة.', en: 'Recycling one ton of plastic saves ~1,000 liters of water and 5,700 kWh of energy.' },
  { ar: 'ميكروبلاستيك اتواجد في 90% من عينات ملح البحر حول العالم.', en: 'Microplastics were found in 90% of sea salt samples worldwide.' },
  { ar: 'التقليل من البلاستيك أحادي الاستخدام يوم واحده يحمي دماغك من سموم تراكمية.', en: 'Cutting single-use plastic by just one day protects your brain from cumulative toxins.' },
  { ar: 'النانو بلاستيك أصغر من خلية دم بـ 100 مرة وبيعدي حاجز الدم في المخ.', en: 'Nano-plastic is 100x smaller than a blood cell and crosses the blood-brain barrier.' },
  { ar: 'كل 1 كجم بلاستيك تعيدي تدويره بتمنع وصول حوالي 12 جرام سموم للبحر.', en: 'Every 1kg of plastic you recycle prevents ~12g of toxins from reaching the ocean.' },
];

export function getDailyFact(): { ar: string; en: string } {
  const dayIndex = Math.floor(Date.now() / 86400000) % dailyFacts.length;
  return dailyFacts[dayIndex];
}
