import { useState } from 'react';
import {
  ArrowRight, Brain, Check, Fish, Globe2, MapPinned, ShieldCheck, Sparkles, Waves,
  Calculator, AlertTriangle, TrendingDown, Recycle, Lightbulb,
} from 'lucide-react';
import type { PageId } from '@/components/Navbar';
import { useLang } from '@/i18n/LangContext';
import { getDailyFact } from '@/data/plasticTypes';
import { PlasticGuide } from '@/components/PlasticGuide';
import { NanoBrainSimulation } from '@/components/NanoBrainSimulation';
import { useWallet } from '@/wallet/WalletContext';

interface NeurotoxinsPageProps {
  totalCo2: number;
  onNavigate: (page: PageId) => void;
}

interface Hotspot {
  id: string;
  name: string;
  nameEn: string;
  pollution: string;
  pollutionEn: string;
  detail: string;
  detailEn: string;
  color: string;
  x: string;
  y: string;
  reduction: string;
  reductionEn: string;
}

const hotspots: Hotspot[] = [
  {
    id: 'mediterranean', name: 'البحر المتوسط', nameEn: 'Mediterranean Sea',
    pollution: 'تلوث بلاستيكي مرتفع', pollutionEn: 'High plastic pollution',
    detail: 'تتحول مخلفات البلاستيك إلى جزيئات صغيرة تحملها الأسماك والكائنات البحرية عبر السلسلة الغذائية.',
    detailEn: 'Plastic waste breaks into small particles carried by fish and marine organisms through the food chain.',
    color: '#f59e0b', x: '53%', y: '39%',
    reduction: 'فرز العبوات يقلل وصول البلاستيك للأنهار والساحل.',
    reductionEn: 'Sorting containers reduces plastic reaching rivers and coasts.',
  },
  {
    id: 'gulf', name: 'الخليج العربي', nameEn: 'Arabian Gulf',
    pollution: 'ضغط ساحلي متزايد', pollutionEn: 'Increasing coastal pressure',
    detail: 'العبوات وأدوات الصيد المفقودة قد تبقى في المياه وتؤثر على الأسماك والشعاب الضحلة.',
    detailEn: 'Lost containers and fishing gear persist in waters, affecting fish and shallow reefs.',
    color: '#fb7185', x: '59%', y: '49%',
    reduction: 'إعادة تدوير المعادن والبلاستيك تمنع تسرب المخلفات من المدن الساحلية.',
    reductionEn: 'Recycling metals and plastic prevents waste leakage from coastal cities.',
  },
  {
    id: 'caribbean', name: 'البحر الكاريبي', nameEn: 'Caribbean Sea',
    pollution: 'ميكروبلاستيك في السلسلة الغذائية', pollutionEn: 'Microplastic in food chain',
    detail: 'تلتقط الكائنات الصغيرة الجزيئات الدقيقة، ثم تنتقل إلى الأسماك الأكبر ومنها إلى الإنسان.',
    detailEn: 'Small organisms ingest fine particles, then transfer to larger fish and humans.',
    color: '#38bdf8', x: '32%', y: '49%',
    reduction: 'تقليل المنتجات أحادية الاستخدام يحمي الشعاب والكائنات الصغيرة.',
    reductionEn: 'Reducing single-use products protects reefs and small organisms.',
  },
  {
    id: 'pacific', name: 'شمال المحيط الهادئ', nameEn: 'North Pacific',
    pollution: 'تراكم مخلفات عائم', pollutionEn: 'Floating waste accumulation',
    detail: 'تتجمع المخلفات العائمة مع التيارات، فتزيد فرص ابتلاعها أو تحللها إلى ميكروبلاستيك.',
    detailEn: 'Floating waste gathers with currents, increasing ingestion or breakdown into microplastic.',
    color: '#a78bfa', x: '17%', y: '35%',
    reduction: 'كل عبوة تصل لإعادة التدوير هي عبوة أقل عرضة للوصول إلى البحر.',
    reductionEn: 'Every recycled container is one less likely to reach the ocean.',
  },
];

export function NeurotoxinsPage({ totalCo2, onNavigate }: NeurotoxinsPageProps) {
  const { lang, t } = useLang();
  const { wallet, recordCalculation } = useWallet();
  const lifetimePoints = wallet.lifetimeEarned;
  const [selectedHotspot, setSelectedHotspot] = useState<Hotspot>(hotspots[0]);
  const [plasticPieces, setPlasticPieces] = useState(0);

  const dailyFact = getDailyFact();
  const neurotoxinGrams = Math.max(0, Math.round(totalCo2 * 12));
  const pollutionReduction = Math.min(82, Math.round(totalCo2 * 4 + lifetimePoints * 0.03));

  const riskLevel = plasticPieces > 5 ? 'high' : plasticPieces >= 2 ? 'medium' : 'low';
  const riskColor = riskLevel === 'high' ? '#ef4444' : riskLevel === 'medium' ? '#fbbf24' : '#4ade80';
  const comparisonMax = Math.max(1, plasticPieces);

  // Visual comparison data
  const recyclerPlasticPieces = 0;
  const nonRecyclerPlasticPieces = plasticPieces;
  const recyclerBrainHealth = 85;
  const nonRecyclerBrainHealth = riskLevel === 'high' ? 35 : riskLevel === 'medium' ? 60 : 85;
  const recyclerOceanProtection = 80;
  const nonRecyclerOceanProtection = riskLevel === 'high' ? 25 : riskLevel === 'medium' ? 50 : 80;

  const foodChainSteps = [
    { icon: Waves, title: lang === 'ar' ? 'تصل للمياه' : 'Reaches water', text: lang === 'ar' ? 'مخلفات غير مفرزة تتسرب من الشوارع والمكبات إلى الأنهار والبحار.' : 'Unsorted waste leaks from streets and landfills into rivers and oceans.' },
    { icon: Fish, title: lang === 'ar' ? 'تلتقطها الكائنات' : 'Organisms ingest', text: lang === 'ar' ? 'تبتلع الأسماك والمحاريات جزيئات صغيرة أو تتراكم داخل أجسامها.' : 'Fish and shellfish ingest small particles that accumulate in their bodies.' },
    { icon: Globe2, title: lang === 'ar' ? 'تتحرك في السلسلة' : 'Moves in chain', text: lang === 'ar' ? 'تنتقل الملوثات من كائن أصغر إلى كائن أكبر مع كل وجبة.' : 'Pollutants transfer from smaller to larger organisms with each meal.' },
    { icon: Brain, title: lang === 'ar' ? 'تصل إلى الإنسان' : 'Reaches humans', text: lang === 'ar' ? 'قد نتعرض لها عبر الغذاء أو الماء، لذلك الوقاية تبدأ من تقليل المصدر.' : 'We may be exposed through food or water, so prevention starts at the source.' },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 md:px-6 md:py-10">
      <header className="flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-amber2-300 to-rose-400 text-[#321b18] shadow-lg shadow-amber2-500/10">
          <Brain className="h-6 w-6" strokeWidth={2.2} />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-white md:text-3xl">{t('neuro.title')}</h1>
          <p className="text-sm text-white/50">{t('neuro.desc')}</p>
        </div>
      </header>

      {/* Hero */}
      <section className="relative mt-6 overflow-hidden rounded-3xl border border-amber2-500/15 bg-gradient-to-br from-[#281b21] via-[#142125] to-[#0b1410] p-6 md:p-10">
        <div className="absolute -left-24 -top-20 h-72 w-72 rounded-full bg-amber2-400/12 blur-3xl" />
        <div className="absolute -right-20 bottom-0 h-64 w-64 rounded-full bg-ocean-500/15 blur-3xl" />
        <div className="relative grid gap-8 md:grid-cols-[1.2fr_.8fr] md:items-center">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber2-400/10 px-3 py-1 text-xs font-semibold text-amber2-200 ring-1 ring-amber2-400/25">
              <Sparkles className="h-3.5 w-3.5" />
              {t('neuro.subtitle')}
            </span>
            <h2 className="mt-4 max-w-2xl text-3xl font-bold leading-tight text-white md:text-5xl">
              {t('neuro.heroTitle1')}<br />
              <span className="bg-gradient-to-l from-amber2-200 to-eco-300 bg-clip-text text-transparent">{t('neuro.heroTitle2')}</span>
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-white/65">{t('neuro.heroDesc')}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button onClick={() => onNavigate('scan')} className="btn-primary">
                <ShieldCheck className="h-5 w-5" />
                {t('neuro.cta.scan')}
              </button>
              <button onClick={() => onNavigate('impact')} className="btn-ghost">
                {t('neuro.cta.impact')}
                <ArrowRight className="h-4 w-4 rotate-180" />
              </button>
            </div>
          </div>
          <div className="glass-strong rounded-3xl p-5 text-center">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-amber2-400/15 text-amber2-200 ring-1 ring-amber2-400/20">
              <Brain className="h-10 w-10" />
            </div>
            <p className="mt-4 text-lg font-bold text-white">{t('neuro.recycleBrain')}</p>
            <p className="mt-1 text-xl font-extrabold text-amber2-200">{t('neuro.brainProtection')}</p>
            <p className="mt-3 text-xs leading-relaxed text-white/45">{t('neuro.disclaimer')}</p>
          </div>
        </div>
      </section>

      {/* Daily fact */}
      <section className="mt-5 overflow-hidden rounded-2xl border border-amber2-400/15 bg-gradient-to-l from-amber2-400/8 to-transparent p-4 md:p-5">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber2-400/15 text-amber2-200 ring-1 ring-amber2-400/20">
            <Lightbulb className="h-5 w-5" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-bold uppercase tracking-wider text-amber2-200">{t('home.dailyFact')}</p>
            <p className="mt-0.5 text-sm leading-relaxed text-white/75">{lang === 'ar' ? dailyFact.ar : dailyFact.en}</p>
          </div>
        </div>
      </section>

      {/* Info cards: What is micro/nano plastic */}
      <section className="mt-6 grid gap-4 md:grid-cols-3">
        <InfoCard icon={Waves} title={t('neuro.info.what.title')} text={t('neuro.info.what.text')} color="#38bdf8" />
        <InfoCard icon={Fish} title={t('neuro.info.how.title')} text={t('neuro.info.how.text')} color="#4ade80" />
        <InfoCard icon={Brain} title={t('neuro.info.effect.title')} text={t('neuro.info.effect.text')} color="#fbbf24" />
      </section>

      {/* Health Risk Calculator */}
      <section className="mt-8 glass-strong overflow-hidden rounded-3xl">
        <div className="border-b border-white/10 px-6 py-5">
          <div className="flex items-center gap-2">
            <Calculator className="h-5 w-5 text-amber2-300" />
            <div>
              <h3 className="text-xl font-bold text-white">{t('neuro.calc.title')}</h3>
              <p className="mt-1 text-sm text-white/50">{t('neuro.calc.desc')}</p>
            </div>
          </div>
        </div>
        <div className="p-6">
          <label className="block text-sm font-semibold leading-relaxed text-white/80" htmlFor="plastic-pieces">
            {t('neuro.calc.piecesQuestion')}
          </label>
          <input
            id="plastic-pieces"
            type="number"
            min="0"
            step="1"
            value={plasticPieces}
            onChange={(event) => {
              const value = Math.max(0, Number(event.target.value) || 0);
              setPlasticPieces(value);
              if (value > 0) recordCalculation();
            }}
            className="mt-3 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-2xl font-bold text-white outline-none transition-colors focus:border-amber2-400/60"
          />

          <div className="mt-5 animate-fade-up space-y-4">
            <div className="rounded-2xl border p-5" style={{ borderColor: `${riskColor}44`, background: `${riskColor}0a` }}>
              <p className="text-xs font-semibold text-white/50">{t('neuro.calc.riskLevel')}</p>
              <div className="mt-2 flex items-center gap-2">
                <AlertTriangle className="h-7 w-7" style={{ color: riskColor }} />
                <p className="text-2xl font-extrabold" style={{ color: riskColor }}>
                  {riskLevel === 'high' ? t('neuro.calc.riskHigh') : riskLevel === 'medium' ? t('neuro.calc.riskMedium') : t('neuro.calc.riskLow')}
                </p>
              </div>
            </div>
            <div className="rounded-2xl border border-amber2-400/15 bg-amber2-400/5 p-4">
              <p className="text-sm leading-relaxed text-white/75">{t('neuro.calc.reminder')}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Visual comparison: Recycler vs Non-Recycler */}
      <section className="mt-8">
        <div className="mb-4 flex items-end justify-between">
          <div>
            <h3 className="text-xl font-bold text-white">{t('neuro.compare.title')}</h3>
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {/* Recycler */}
          <div className="rounded-3xl border border-eco-400/20 bg-gradient-to-br from-eco-400/8 to-transparent p-6">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-eco-400/15 text-eco-300">
                <Recycle className="h-6 w-6" />
              </div>
              <h4 className="text-lg font-bold text-eco-300">{t('neuro.compare.recycler')}</h4>
            </div>
            <div className="mt-5 space-y-4">
              <CompareBar label={t('neuro.compare.nanoAvoided')} value={recyclerPlasticPieces} max={comparisonMax} unit={t('neuro.calc.piecesUnit')} color="#4ade80" icon={TrendingDown} />
              <CompareBar label={t('neuro.compare.brainHealth')} value={recyclerBrainHealth} max={100} unit="%" color="#4ade80" icon={Brain} />
              <CompareBar label={t('neuro.compare.oceanProtection')} value={recyclerOceanProtection} max={100} unit="%" color="#38bdf8" icon={Waves} />
            </div>
          </div>

          {/* Non-Recycler */}
          <div className="rounded-3xl border border-red-400/15 bg-gradient-to-br from-red-400/8 to-transparent p-6">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-400/15 text-red-300">
                <AlertTriangle className="h-6 w-6" />
              </div>
              <h4 className="text-lg font-bold text-red-300">{t('neuro.compare.nonRecycler')}</h4>
            </div>
            <div className="mt-5 space-y-4">
              <CompareBar label={t('neuro.compare.nanoAvoided')} value={nonRecyclerPlasticPieces} max={comparisonMax} unit={t('neuro.calc.piecesUnit')} color="#ef4444" icon={TrendingDown} />
              <CompareBar label={t('neuro.compare.brainHealth')} value={nonRecyclerBrainHealth} max={100} unit="%" color="#ef4444" icon={Brain} />
              <CompareBar label={t('neuro.compare.oceanProtection')} value={nonRecyclerOceanProtection} max={100} unit="%" color="#fb7185" icon={Waves} />
            </div>
          </div>
        </div>
      </section>

      <NanoBrainSimulation />

      <PlasticGuide />

      {/* Food chain */}
      <section className="mt-8">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h3 className="text-xl font-bold text-white">{t('neuro.foodChain.title')}</h3>
            <p className="mt-1 text-sm text-white/50">{t('neuro.foodChain.desc')}</p>
          </div>
          <span className="hidden rounded-full bg-ocean-500/10 px-3 py-1 text-xs font-semibold text-ocean-200 sm:inline-flex">{lang === 'ar' ? 'سلسلة غذائية صحية' : 'Food chain'}</span>
        </div>
        <div className="mt-4 grid gap-3 md:grid-cols-4">
          {foodChainSteps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={index} className="glass relative rounded-2xl p-5">
                <span className="absolute left-4 top-4 text-xs font-bold text-white/25">0{index + 1}</span>
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-ocean-500/15 text-ocean-300">
                  <Icon className="h-5 w-5" />
                </div>
                <h4 className="mt-4 font-bold text-white">{step.title}</h4>
                <p className="mt-1.5 text-sm leading-relaxed text-white/55">{step.text}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Pollution map */}
      <section className="mt-8 glass-strong overflow-hidden rounded-3xl">
        <div className="border-b border-white/10 px-6 py-5">
          <div className="flex items-center gap-2">
            <MapPinned className="h-5 w-5 text-ocean-300" />
            <div>
              <h3 className="text-xl font-bold text-white">{t('neuro.map.title')}</h3>
              <p className="mt-1 text-sm text-white/50">{t('neuro.map.desc')}</p>
            </div>
          </div>
        </div>
        <div className="grid gap-5 p-5 md:grid-cols-[1.15fr_.85fr] md:p-6">
          <div className="relative min-h-[290px] overflow-hidden rounded-2xl border border-ocean-500/15 bg-[#082638]">
            <div className="absolute inset-0 opacity-40" style={{ backgroundImage: 'linear-gradient(rgba(56,189,248,.12) 1px, transparent 1px), linear-gradient(90deg, rgba(56,189,248,.12) 1px, transparent 1px)', backgroundSize: '32px 32px' }} />
            <svg viewBox="0 0 600 320" className="absolute inset-0 h-full w-full" aria-label="Ocean map">
              <path d="M90 65c30-28 72-26 98 3l-12 34 26 26-25 35-45-7-16-32-33-14 7-45Zm166-8 48-24 47 14 5 39-31 22-23 42-43-13-16-32 13-48Zm150 55 55-19 51 29-11 42-35 6-27 38-34-23 9-40-17-20 9-13Zm-145 82 34-16 28 21-10 33-33 20-33-16 14-42Z" fill="#195364" stroke="#4c8a8e" strokeWidth="2" opacity=".78" />
              <path d="M52 228c84-28 127-4 193 9 72 14 140-18 219-1 42 9 70 22 100 12v72H52v-92Z" fill="#0d5877" opacity=".9" />
              <path d="M45 237c82-29 135-3 202 9 72 13 143-18 222-2 38 8 72 24 103 14" fill="none" stroke="#38bdf8" strokeWidth="4" opacity=".65" />
              <path d="M61 267c76-22 132-2 193 10 74 15 146-14 218 0 36 7 67 19 91 13" fill="none" stroke="#2bcda0" strokeWidth="2" opacity=".5" />
            </svg>
            {hotspots.map((spot) => (
              <button
                key={spot.id}
                onClick={() => setSelectedHotspot(spot)}
                className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full p-1.5 transition-transform hover:scale-125 ${selectedHotspot.id === spot.id ? 'z-10 scale-125 ring-4 ring-white/20' : ''}`}
                style={{ left: spot.x, top: spot.y, background: spot.color }}
                aria-label={lang === 'ar' ? spot.name : spot.nameEn}
              >
                <span className="block h-2.5 w-2.5 rounded-full bg-white/80" />
              </button>
            ))}
            <div className="absolute bottom-3 right-3 rounded-lg bg-[#061923]/80 px-2.5 py-1.5 text-[10px] text-white/60 backdrop-blur-sm">{lang === 'ar' ? 'خريطة توضيحية تفاعلية' : 'Interactive map'}</div>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-white/8 bg-white/[0.025] p-5">
            <div>
              <span className="inline-flex rounded-full px-2.5 py-1 text-[11px] font-bold" style={{ color: selectedHotspot.color, background: `${selectedHotspot.color}18` }}>
                {lang === 'ar' ? selectedHotspot.pollution : selectedHotspot.pollutionEn}
              </span>
              <h4 className="mt-3 text-xl font-bold text-white">{lang === 'ar' ? selectedHotspot.name : selectedHotspot.nameEn}</h4>
              <p className="mt-3 text-sm leading-relaxed text-white/60">{lang === 'ar' ? selectedHotspot.detail : selectedHotspot.detailEn}</p>
              <div className="mt-4 rounded-xl border border-eco-400/15 bg-eco-400/5 p-3.5">
                <p className="text-xs font-bold text-eco-200">{t('neuro.map.howHelps')}</p>
                <p className="mt-1 text-sm leading-relaxed text-white/60">{lang === 'ar' ? selectedHotspot.reduction : selectedHotspot.reductionEn}</p>
              </div>
            </div>
            <div className="mt-5 border-t border-white/8 pt-4">
              <div className="flex items-center justify-between text-xs">
                <span className="text-white/50">{t('neuro.map.reduction')}</span>
                <span className="font-bold text-eco-300">{pollutionReduction}%</span>
              </div>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/8">
                <div className="h-full rounded-full bg-gradient-to-l from-eco-400 to-ocean-400 transition-all" style={{ width: `${pollutionReduction}%` }} />
              </div>
              <p className="mt-2 text-[11px] text-white/35">{lang === 'ar' ? 'يتغير الرقم مع كل فحص تضيفيه في الحاسبة.' : 'Changes with each scan you add.'}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="mt-6 flex flex-col items-center justify-between gap-4 rounded-2xl border border-amber2-400/15 bg-amber2-400/5 p-5 text-center sm:flex-row sm:text-right">
        <div>
          <p className="font-bold text-white">{t('neuro.cta.bottom')}</p>
          <p className="mt-1 text-sm text-white/50">{lang === 'ar' ? `وصلت إلى ${lifetimePoints.toLocaleString(lang)} نقطة بيئية حتى الآن.` : `You have reached ${lifetimePoints.toLocaleString(lang)} eco points so far.`}</p>
        </div>
        <button onClick={() => onNavigate('scan')} className="btn-primary shrink-0">
          <Check className="h-4 w-4" />
          {t('neuro.cta.addImpact')}
        </button>
      </section>
    </div>
  );
}

function InfoCard({ icon: Icon, title, text, color }: { icon: typeof Brain; title: string; text: string; color: string }) {
  return (
    <article className="glass rounded-2xl p-5 transition-all hover:border-white/15">
      <div className="flex h-11 w-11 items-center justify-center rounded-xl" style={{ background: `${color}22`, color }}>
        <Icon className="h-5 w-5" />
      </div>
      <h3 className="mt-4 font-bold text-white">{title}</h3>
      <p className="mt-1.5 text-sm leading-relaxed text-white/55">{text}</p>
    </article>
  );
}

function CompareBar({ label, value, max, unit, color, icon: Icon }: { label: string; value: number; max: number; unit: string; color: string; icon: typeof Brain }) {
  const pct = max > 0 ? Math.min(100, (value / max) * 100) : 0;
  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between text-xs">
        <span className="flex items-center gap-1.5 text-white/60">
          <Icon className="h-3.5 w-3.5" style={{ color }} />
          {label}
        </span>
        <span className="font-bold tabular-nums" style={{ color }}>{value.toFixed(1)}{unit}</span>
      </div>
      <div className="h-2.5 overflow-hidden rounded-full bg-white/5">
        <div className="h-full rounded-full transition-all duration-500" style={{ width: `${pct}%`, background: color }} />
      </div>
    </div>
  );
}
