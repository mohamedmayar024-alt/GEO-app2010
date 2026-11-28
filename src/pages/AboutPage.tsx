import { useState } from 'react';
import { BarChart3, BookOpen, Brain, Calculator, ChevronDown, Heart, Leaf, ScanLine, Waves, ArrowLeft } from 'lucide-react';
import type { PageId } from '@/components/Navbar';
import { useWallet } from '@/wallet/WalletContext';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
}

interface GuideSection {
  id: number;
  title: string;
  icon: typeof Leaf;
  color: string;
  target: PageId;
  howTo: string[];
  outcome: string;
  options?: { label: string; note: string }[];
}

const guideSections: GuideSection[] = [
  {
    id: 1,
    title: 'فحص المواد',
    icon: ScanLine,
    color: '#4ade80',
    target: 'scan',
    howTo: [
      'اضغط على أيقونة الفحص في الأسفل.',
      'اختر المادة التي تريد التخلص منها (بلاستيك، بطارية، زجاج، إلخ).',
    ],
    outcome: 'سيعرض لك التطبيق تأثير هذه المادة على صحتك العصبية والبيئة، وسيعطيك خيارين:',
    options: [
      { label: 'أعد تدويرها في البيت', note: 'لعرض أفكار ديكور' },
      { label: 'تخلص منها بأمان', note: 'للمواد الخطرة' },
    ],
  },
  {
    id: 2,
    title: 'السموم العصبية',
    icon: Brain,
    color: '#a3e635',
    target: 'neuro',
    howTo: ['اضغط على أيقونة المخ في الأسفل.'],
    outcome: 'ستجد شرحاً مبسطاً لرحلة النانو بلاستيك، وكيف يخترق الحاجز الدموي الدماغي، بالإضافة إلى دليل أنواع البلاستيك السبعة ومستوى خطورة كل نوع.',
  },
  {
    id: 3,
    title: 'حاسبة الخطر',
    icon: Calculator,
    color: '#fbbf24',
    target: 'neuro',
    howTo: [
      'افتح قسم السموم العصبية من الأسفل.',
      'اضغط على "احسب الخطر".',
    ],
    outcome: 'أدخل عدد الأكياس والزجاجات التي تستخدمها يومياً أو أسبوعياً، وسيقوم التطبيق بحساب مستوى تعرضك التقريبي للجسيمات الدقيقة، ويعرض لك نصائح لتقليله.',
  },
  {
    id: 4,
    title: 'الحياة البحرية',
    icon: Waves,
    color: '#38bdf8',
    target: 'marine',
    howTo: [
      'اضغط على أيقونة الموجة في الأسفل.',
      'اختر البحر (المتوسط، الأحمر، إلخ) من الخريطة التفاعلية.',
    ],
    outcome: 'ستعرف كيف ينتقل التلوث من الشواطئ إلى الأسماك، وكيف يعود إليك عبر السلسلة الغذائية.',
  },
  {
    id: 5,
    title: 'الأثر البيئي',
    icon: BarChart3,
    color: '#2bcda0',
    target: 'impact',
    howTo: [
      'في كل مرة تفحص فيها مادة، تُضاف نقاطها إلى محفظتك الرقمية. الحاسبة والقراءة تمنحان نقاطاً أيضاً، لكن بحد يومي 10 نقاط.',
    ],
    outcome: 'تابع تأثيرك البيئي ومقارنة أثرك الإيجابي على الكوكب في قسم الأثر البيئي.',
  },
];

export function AboutPage({ onNavigate }: AboutPageProps) {
  const { recordReading } = useWallet();
  const [openId, setOpenId] = useState<number | null>(1);

  return (
    <div className="mx-auto max-w-3xl px-4 py-6 md:px-6 md:py-10">
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-eco-400 to-ocean-500">
          <BookOpen className="h-6 w-6 text-eco-950" strokeWidth={2.3} />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-white md:text-3xl">دليل الاستخدام التفاعلي</h1>
          <p className="text-sm text-white/50">خطوة بخطوة لكل قسم في GEO</p>
        </div>
      </div>

      <div className="glass mt-6 flex gap-4 rounded-2xl p-5 md:p-6">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-eco-500/15 text-eco-300">
          <Leaf className="h-5 w-5" />
        </div>
        <p className="text-base leading-relaxed text-white/70">
          مرحباً بك في <span className="font-bold text-white">GEO</span>! تطبيقك الشخصي لربط إعادة التدوير بحماية صحتك العصبية.
          إليك دليل سريع لكيفية استخدام التطبيق:
        </p>
      </div>

      <ol className="mt-6 space-y-3">
        {guideSections.map((section) => (
          <GuideCard
            key={section.id}
            section={section}
            open={openId === section.id}
            onToggle={() => {
              if (openId !== section.id) recordReading(`guide:${section.id}`);
              setOpenId(openId === section.id ? null : section.id);
            }}
            onOpen={() => onNavigate(section.target)}
          />
        ))}
      </ol>

      <div className="mt-8 flex items-center justify-center gap-2 text-sm text-white/40">
        <Heart className="h-4 w-4 text-eco-400" />
        صُمم من أجل كوكب أفضل
      </div>
    </div>
  );
}

function GuideCard({ section, open, onToggle, onOpen }: { section: GuideSection; open: boolean; onToggle: () => void; onOpen: () => void }) {
  const Icon = section.icon;
  return (
    <li className="glass overflow-hidden rounded-2xl transition-colors" style={{ borderColor: open ? `${section.color}40` : undefined }}>
      <button
        onClick={onToggle}
        aria-expanded={open}
        className="flex w-full items-center gap-4 p-4 text-right transition-colors hover:bg-white/[0.03] md:p-5"
      >
        <span
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-base font-extrabold"
          style={{ background: `${section.color}1f`, color: section.color }}
        >
          {section.id}
        </span>
        <div className="flex min-w-0 flex-1 items-center gap-3">
          <Icon className="h-5 w-5 shrink-0" style={{ color: section.color }} />
          <h2 className="truncate text-lg font-bold text-white">{section.title}</h2>
        </div>
        <ChevronDown className={`h-5 w-5 shrink-0 text-white/50 transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
      </button>

      <div className={`grid transition-all duration-300 ease-out ${open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
        <div className="overflow-hidden">
          <div className="space-y-5 border-t border-white/5 px-4 pb-5 pt-4 md:px-5">
            <div>
              <p className="mb-2 text-xs font-bold uppercase tracking-wide text-white/40">كيف تستخدمه</p>
              <ol className="space-y-2.5">
                {section.howTo.map((step, index) => (
                  <li key={step} className="flex items-start gap-3">
                    <span
                      className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold"
                      style={{ background: `${section.color}22`, color: section.color }}
                    >
                      {index + 1}
                    </span>
                    <p className="text-sm leading-relaxed text-white/75">{step}</p>
                  </li>
                ))}
              </ol>
            </div>

            <div>
              <p className="mb-2 text-xs font-bold uppercase tracking-wide text-white/40">ماذا سيحدث</p>
              <p className="text-sm leading-relaxed text-white/75">{section.outcome}</p>
              {section.options && (
                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  {section.options.map((option) => (
                    <div key={option.label} className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
                      <p className="text-sm font-bold text-white">{option.label}</p>
                      <p className="mt-0.5 text-xs text-white/50">{option.note}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <button
              onClick={onOpen}
              className="group flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors"
              style={{ background: `${section.color}1a`, color: section.color }}
            >
              افتح القسم
              <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
            </button>
          </div>
        </div>
      </div>
    </li>
  );
}
