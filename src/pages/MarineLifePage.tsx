import { Waves, Fish, Turtle, Trash2, Recycle, Droplet, Skull, Heart, ShieldCheck, ArrowRight, Sparkles, AlertTriangle } from 'lucide-react';
import type { ScanRecord } from '@/data/materials';
import type { PageId } from '@/components/Navbar';
import { ProgressRing } from '@/components/ProgressRing';

interface MarineLifePageProps {
  scans: ScanRecord[];
  onNavigate: (page: PageId) => void;
}

interface Threat {
  icon: typeof Fish;
  title: string;
  stat: string;
  desc: string;
  color: string;
}

const threats: Threat[] = [
  {
    icon: Fish,
    title: 'ابتلاع البلاستيك',
    stat: '100 ألف حيوان بحري',
    desc: 'تموت سنوياً بسبب ابتلاع البلاستيك أو الاختناق به. السلاحف والأسماك والحيتان تبتلع أجزاء بلاستيكية ظناً منها أنها قنديل بحري.',
    color: '#f87171',
  },
  {
    icon: Turtle,
    title: 'تشابك السلاحف',
    stat: '52% من السلاحف',
    desc: 'من السلاحف البحرية في جميع أنحاء العالم ابتلعت بلاستيكاً. الأكياس البلاستيكية تشبه قناديل البحر التي تتغذى عليها السلاحف.',
    color: '#fbbf24',
  },
  {
    icon: Skull,
    title: 'الميكروبلاستيك',
    stat: '11 مليون طن',
    desc: 'من البلاستيك تدخل المحيطات سنوياً. تتحلل إلى جزيئات دقيقة (ميكروبلاستيك) تدخل السلسلة الغذائية البحرية وتصل إلى طعامنا.',
    color: '#f98e07',
  },
  {
    icon: Droplet,
    title: 'تلوث المياه',
    stat: '80% من مياه الصرف',
    desc: 'ترفض المحيطات تحمل مياه الصرف غير المعالجة التي تحمل مواد كيميائية سامة تضر بالشعاب المرجانية والكائنات البحرية.',
    color: '#38bdf8',
  },
];

interface Solution {
  icon: typeof Recycle;
  title: string;
  desc: string;
  color: string;
}

const solutions: Solution[] = [
  {
    icon: Recycle,
    title: 'إعادة تدوير البلاستيك',
    desc: 'كل زجاجة بلاستيكية تعيد تدويرها = زجاجة أقل في المحيط. إعادة تدوير 1 طن بلاستيك يوفر 5.7 م³ من مساحة المكبات.',
    color: '#4ade80',
  },
  {
    icon: ShieldCheck,
    title: 'الفصل الصحيح للنفايات',
    desc: 'فصل الزجاج والمعدن والورق يضمن وصولها لمرافق التدوير بدلاً من تسربها للبحار والأنهار.',
    color: '#2bcda0',
  },
  {
    icon: Heart,
    title: 'تقليل الاستخدام',
    desc: 'استخدام أكياس قابلة لإعادة الاستخدام وقوارير دائمة يقلل من إنتاج النفايات منذ البداية.',
    color: '#ffc94a',
  },
  {
    icon: Waves,
    title: 'حماية الشعاب المرجانية',
    desc: 'تقليل النفايات البلاستيكية يحمي الشعاب المرجانية من التبييض والموت، وهي موطن لـ 25% من الكائنات البحرية.',
    color: '#0ea5e9',
  },
];

interface Fact {
  num: string;
  label: string;
  color: string;
}

const oceanFacts: Fact[] = [
  { num: '71%', label: 'من سطح الأرض مغطى بالمحيطات', color: '#38bdf8' },
  { num: '50%', label: 'من الأكسجين يأتي من المحيطات', color: '#2bcda0' },
  { num: '8 ملايين', label: 'طن بلاستيك تدخل المحيط سنوياً', color: '#f87171' },
  { num: '500 سنة', label: 'لتحلل زجاجة بلاستيكية في البحر', color: '#fbbf24' },
];

export function MarineLifePage({ scans, onNavigate }: MarineLifePageProps) {
  const totalCo2 = scans.reduce((s, r) => s + r.co2Saved, 0);
  const totalWater = scans.reduce((s, r) => s + r.waterSaved, 0);
  const totalScore = scans.reduce((s, r) => s + (r.score ?? 0), 0);

  // How many "ocean protection points" the user has
  const oceanProtectionScore = Math.min(100, Math.round(totalScore * 0.3 + totalCo2 * 2));
  const plasticScans = scans.filter((s) => s.materialId.includes('plastic') || s.materialId.includes('pet')).length;
  const bottlesSaved = Math.round(totalCo2 / 1.5);

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 md:px-6 md:py-10">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-ocean-400 to-ocean-600">
          <Waves className="h-6 w-6 text-white" strokeWidth={2.3} />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-white md:text-3xl">الحياة البحرية وإعادة التدوير</h1>
          <p className="text-sm text-white/50">كيف يحمي إعادة تدويرك الكائنات البحرية والبيئة المائية</p>
        </div>
      </div>

      {/* Hero: Ocean impact visual */}
      <section className="relative mt-6 overflow-hidden rounded-3xl border border-ocean-500/15 bg-gradient-to-br from-ocean-950/60 via-[#0a1620] to-[#0b1410] p-6 md:p-10 grid-bg">
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-ocean-500/20 blur-3xl" />
        <div className="absolute -left-20 bottom-0 h-60 w-60 rounded-full bg-eco-500/10 blur-3xl" />
        <div className="relative flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-ocean-500/15 px-3 py-1 text-xs font-semibold text-ocean-300 ring-1 ring-ocean-500/30">
              <Sparkles className="h-3.5 w-3.5" />
              محمية GEO البحرية
            </span>
            <h2 className="mt-4 text-2xl font-bold leading-tight text-white md:text-4xl text-balance">
              كل قطعة تعيد تدويرها
              <br />
              <span className="bg-gradient-to-l from-ocean-300 to-eco-300 bg-clip-text text-transparent">تنقذ حياة بحرية</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/60">
              المحيطات هي رئة كوكبنا، لكنها تختنق بالنفايات. بإعادة تدويرك للمواد، تمنع وصولها إلى البحار والأنهار
              وتحمي ملايين الكائنات البحرية من الموت.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button onClick={() => onNavigate('scan')} className="btn-primary">
                <Recycle className="h-5 w-5" />
                ابدأ الفحص الآن
              </button>
              <button onClick={() => onNavigate('impact')} className="btn-ghost">
                عرض أثرك الكلي
              </button>
            </div>
          </div>

          {/* Ocean protection score */}
          <div className="glass-strong flex flex-col items-center gap-3 rounded-2xl p-6 animate-scale-in">
            <ProgressRing
              value={oceanProtectionScore}
              size={140}
              stroke={12}
              color={oceanProtectionScore > 0 ? '#38bdf8' : '#475569'}
              label={`${oceanProtectionScore}`}
              sublabel="نقطة حماية"
            />
            <div className="text-center">
              <p className="text-sm font-semibold text-white">مؤشر حماية المحيط</p>
              <p className="text-xs text-white/50">
                {oceanProtectionScore === 0 ? 'ابدأ الفحص لحماية المحيط' : oceanProtectionScore < 50 ? 'حامي مبتدئ' : 'بطل المحيط!'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Ocean facts */}
      <section className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
        {oceanFacts.map((fact, i) => (
          <div
            key={i}
            className="glass rounded-2xl p-4 text-center animate-fade-up"
            style={{ animationDelay: `${i * 80}ms` }}
          >
            <p className="text-2xl font-bold tabular-nums md:text-3xl" style={{ color: fact.color }}>
              {fact.num}
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-white/55">{fact.label}</p>
          </div>
        ))}
      </section>

      {/* User's marine impact */}
      {scans.length > 0 && (
        <section className="mt-6 glass-strong overflow-hidden rounded-3xl">
          <div className="border-b border-white/10 bg-gradient-to-l from-ocean-500/15 to-transparent px-6 py-4">
            <h3 className="flex items-center gap-2 text-lg font-bold text-white">
              <Fish className="h-5 w-5 text-ocean-300" />
              تأثيرك على الحياة البحرية
            </h3>
          </div>
          <div className="grid gap-4 p-6 sm:grid-cols-3">
            <div className="rounded-2xl border border-ocean-500/10 bg-ocean-500/5 p-5 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-ocean-500/15">
                <Recycle className="h-6 w-6 text-ocean-300" />
              </div>
              <p className="mt-3 text-3xl font-bold text-white tabular-nums">{bottlesSaved}</p>
              <p className="text-xs text-white/50">زجاجة محمية من المحيط</p>
            </div>
            <div className="rounded-2xl border border-eco-500/10 bg-eco-500/5 p-5 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-eco-500/15">
                <Droplet className="h-6 w-6 text-eco-300" />
              </div>
              <p className="mt-3 text-3xl font-bold text-white tabular-nums">
                {totalWater >= 1000 ? `${(totalWater / 1000).toFixed(1)}` : `${totalWater.toFixed(0)}`}
              </p>
              <p className="text-xs text-white/50">{totalWater >= 1000 ? 'م³ مياه محمية' : 'لتر مياه محمية'}</p>
            </div>
            <div className="rounded-2xl border border-amber2-500/10 bg-amber2-500/5 p-5 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-amber2-500/15">
                <Waves className="h-6 w-6 text-amber2-300" />
              </div>
              <p className="mt-3 text-3xl font-bold text-white tabular-nums">{plasticScans}</p>
              <p className="text-xs text-white/50">فحص بلاستيك ساهم به</p>
            </div>
          </div>
        </section>
      )}

      {/* Threats section */}
      <section className="mt-6">
        <div className="flex items-center gap-2">
          <AlertTriangle className="h-5 w-5 text-red-400" />
          <h3 className="text-lg font-bold text-white">الخطر على الكائنات البحرية</h3>
        </div>
        <p className="mt-1 text-sm text-white/50">عدم إعادة التدوير يؤدي إلى هذه الكوارث البيئية</p>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {threats.map((threat, i) => (
            <div
              key={i}
              className="glass relative overflow-hidden rounded-2xl p-5 transition-all hover:border-white/15 animate-fade-up"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <div
                className="absolute -left-8 -top-8 h-24 w-24 rounded-full opacity-10 blur-2xl"
                style={{ background: threat.color }}
              />
              <div className="relative flex items-start gap-4">
                <div
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl"
                  style={{ background: `${threat.color}22`, color: threat.color }}
                >
                  <threat.icon className="h-6 w-6" strokeWidth={2} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h4 className="font-bold text-white">{threat.title}</h4>
                    <span className="text-sm font-bold tabular-nums" style={{ color: threat.color }}>
                      {threat.stat}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-white/60">{threat.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Solutions section */}
      <section className="mt-8">
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-5 w-5 text-eco-300" />
          <h3 className="text-lg font-bold text-white">كيف يحمي إعادة التدوير المحيطات؟</h3>
        </div>
        <p className="mt-1 text-sm text-white/50">كل خطوة صغيرة تصنع فرقاً كبيراً</p>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {solutions.map((sol, i) => (
            <div
              key={i}
              className="glass-strong relative overflow-hidden rounded-2xl p-5 transition-all hover:border-white/15 animate-fade-up"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <div
                className="absolute -right-8 -bottom-8 h-24 w-24 rounded-full opacity-10 blur-2xl"
                style={{ background: sol.color }}
              />
              <div className="relative flex items-start gap-4">
                <div
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl"
                  style={{ background: `${sol.color}22`, color: sol.color }}
                >
                  <sol.icon className="h-6 w-6" strokeWidth={2} />
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-white">{sol.title}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-white/60">{sol.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Before / After comparison */}
      <section className="mt-8 grid gap-4 md:grid-cols-2">
        {/* Without recycling */}
        <div className="relative overflow-hidden rounded-3xl border border-red-500/15 bg-gradient-to-br from-red-950/30 to-[#0b1410] p-6">
          <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-red-500/10 blur-3xl" />
          <div className="relative">
            <div className="flex items-center gap-2">
              <Trash2 className="h-5 w-5 text-red-400" />
              <h4 className="text-lg font-bold text-white">لو لم تُعِد التدوير...</h4>
            </div>
            <ul className="mt-4 space-y-3">
              {[
                'البلاستيك يتراكم في المحيطات ويقتل ملايين الكائنات',
                'المعادن الثقيلة تتسرب وتلوث المياه الجوفية',
                'الزجاج يبقى 4000 سنة دون تحلل في البيئة',
                'الإلكترونيات تطلق مواد سامة في الأنهار والبحار',
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm text-white/60">
                  <Skull className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* With recycling */}
        <div className="relative overflow-hidden rounded-3xl border border-eco-500/20 bg-gradient-to-br from-eco-950/30 to-[#0b1410] p-6">
          <div className="absolute -left-10 -top-10 h-32 w-32 rounded-full bg-eco-500/10 blur-3xl" />
          <div className="relative">
            <div className="flex items-center gap-2">
              <Heart className="h-5 w-5 text-eco-300" />
              <h4 className="text-lg font-bold text-white">بإعادة التدوير...</h4>
            </div>
            <ul className="mt-4 space-y-3">
              {[
                'تقلل البلاستيك في المحيطات وتنقذ حياة بحرية',
                'توفر الموارد الخام وتقلل التعدين الملوث للمياه',
                'تقلل انبعاثات CO₂ التي تحمض المحيطات',
                'تساهم في اقتصاد دائري يحمي البيئة المائية',
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm text-white/70">
                  <Heart className="mt-0.5 h-4 w-4 shrink-0 fill-eco-400 text-eco-400" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mt-8 flex flex-col items-center justify-center rounded-3xl border border-ocean-500/15 bg-gradient-to-br from-ocean-500/10 to-transparent p-8 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-ocean-400 to-ocean-600">
          <Waves className="h-8 w-8 text-white" strokeWidth={2} />
        </div>
        <h3 className="mt-4 text-xl font-bold text-white">كن بطل المحيط</h3>
        <p className="mt-2 max-w-md text-sm text-white/60">
          كل مادة تعيد تدويرها هي خطوة نحو محيط أنظف وحياة بحرية آمنة. ابدأ الآن!
        </p>
        <button onClick={() => onNavigate('scan')} className="mt-5 btn-primary">
          <Recycle className="h-5 w-5" />
          ابدأ فحص مادة
          <ArrowRight className="h-4 w-4 rotate-180" />
        </button>
      </section>
    </div>
  );
}
