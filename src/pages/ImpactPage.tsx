import { useState } from 'react';
import { Leaf, Droplets, Zap, Recycle, Trash2, TrendingUp, Sprout, Star, Award, Waves, ArrowRight, AlertTriangle, X, Brain, Share2, Copy, CheckCircle2, ShieldCheck } from 'lucide-react';
import { StatCard } from '@/components/StatCard';
import { ProgressRing } from '@/components/ProgressRing';
import { ECO_POINTS_MILESTONE, type ScanRecord } from '@/data/materials';
import type { PageId } from '@/components/Navbar';
import { useLang } from '@/i18n/LangContext';
import { useWallet } from '@/wallet/WalletContext';

interface ImpactPageProps {
  scans: ScanRecord[];
  onNavigate: (page: PageId) => void;
  onClearScans: () => void;
}

export function ImpactPage({ scans, onNavigate, onClearScans }: ImpactPageProps) {
  const { lang, t } = useLang();
  const { wallet } = useWallet();
  const lifetimePoints = wallet.lifetimeEarned;
  const [showConfirm, setShowConfirm] = useState(false);
  const [shareStatus, setShareStatus] = useState<'idle' | 'copied' | 'error'>('idle');
  const totalCo2 = scans.reduce((s, r) => s + r.co2Saved, 0);
  const totalWater = scans.reduce((s, r) => s + r.waterSaved, 0);
  const totalEnergy = scans.reduce((s, r) => s + r.energySaved, 0);
  const totalItems = scans.length;

  // Level system
  const level = lifetimePoints >= 500 ? 5 : lifetimePoints >= 300 ? 4 : lifetimePoints >= 150 ? 3 : lifetimePoints >= 50 ? 2 : lifetimePoints > 0 ? 1 : 0;
  const levelMeta = [
    { label: 'مبتدئ', color: '#64748b' },
    { label: 'مستكشف أخضر', color: '#4ade80' },
    { label: 'حامي البيئة', color: '#2bcda0' },
    { label: 'بطل المياه', color: '#38bdf8' },
    { label: 'صديق المحيط', color: '#0ea5e9' },
    { label: 'أسطورة GEO', color: '#fbbf24' },
  ];
  const nextLevelThreshold = [0, 50, 150, 300, 500, Infinity];
  const progressInLevel = level < 5 ? Math.round(((lifetimePoints - nextLevelThreshold[level]) / (nextLevelThreshold[level + 1] - nextLevelThreshold[level])) * 100) : 100;

  // Equivalencies
  const treesEquivalent = Math.round(totalCo2 / 22); // 1 tree ~ 22kg CO2/year
  const phoneCharges = Math.round(totalEnergy / 0.015); // 0.015 kWh per charge
  const showerMinutes = Math.round(totalWater / 9); // ~9L per minute
  const neurotoxinGrams = Math.max(0, Math.round(totalCo2 * 12));
  const brainProtectionPct = Math.min(100, Math.round(neurotoxinGrams / 50 * 100));
  const shareThreshold = 150;
  const shareMessage = `حققت ${lifetimePoints} نقطة مع GEO ووفرت ${totalCo2.toFixed(1)} كجم من CO₂. إنت كده منعت ${neurotoxinGrams} جرام من السموم العصبية توصل للأسماك. إعادة التدوير مش بس بيئة، دي حماية لدماغك. #GEO #إعادة_التدوير`;

  // group by category
  const byMaterial = new Map<string, { count: number; co2: number }>();
  scans.forEach((s) => {
    const e = byMaterial.get(s.materialName) ?? { count: 0, co2: 0 };
    e.count += 1;
    e.co2 += s.co2Saved;
    byMaterial.set(s.materialName, e);
  });
  const topMaterials = [...byMaterial.entries()].sort((a, b) => b[1].co2 - a[1].co2).slice(0, 6);
  const maxCo2 = topMaterials.length ? Math.max(...topMaterials.map(([, v]) => v.co2)) : 1;

  const sorted = [...scans].reverse();

  async function shareResults() {
    try {
      if (navigator.share) {
        await navigator.share({ title: 'نتيجتي مع GEO', text: shareMessage });
        setShareStatus('idle');
        return;
      }
      await navigator.clipboard.writeText(shareMessage);
      setShareStatus('copied');
    } catch {
      setShareStatus('error');
    }
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 md:px-6 md:py-10">
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-eco-400 to-ocean-500">
          <TrendingUp className="h-6 w-6 text-eco-950" strokeWidth={2.3} />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-white md:text-3xl">الأثر البيئي</h1>
          <p className="text-sm text-white/50">تتبع مساهمتك في حماية الكوكب</p>
        </div>
      </div>

      {scans.length === 0 ? (
        <div className="mt-10 flex flex-col items-center justify-center rounded-3xl border border-white/10 bg-white/[0.02] py-16 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-eco-500/10">
            <Leaf className="h-8 w-8 text-eco-300" />
          </div>
          <h2 className="mt-4 text-xl font-bold text-white">لا يوجد أثر بعد</h2>
          <p className="mt-1 text-sm text-white/50">ابدأ بفحص موادك لتتبع أثرك البيئي</p>
          <button onClick={() => onNavigate('scan')} className="mt-5 btn-primary">
            <Recycle className="h-5 w-5" />
            ابدأ الفحص
          </button>
        </div>
      ) : (
        <>
          {/* Score + summary */}
          <section className="mt-6 grid gap-4 md:grid-cols-3">
            <div className="glass flex flex-col items-center justify-center rounded-2xl p-6 md:col-span-1">
              <ProgressRing
                value={Math.min(100, Math.round((lifetimePoints / ECO_POINTS_MILESTONE) * 100))}
                size={130}
                stroke={11}
                color={levelMeta[level].color}
                label={`${lifetimePoints}`}
                sublabel="نقطة بيئية"
              />
              <div className="mt-3 flex items-center gap-2">
                <Award className="h-4 w-4" style={{ color: levelMeta[level].color }} />
                <p className="text-sm font-bold" style={{ color: levelMeta[level].color }}>{levelMeta[level].label}</p>
              </div>
              <p className="mt-1 text-xs text-white/40">{totalItems} عنصر مُعاد تدويره</p>
              {level < 5 && (
                <div className="mt-3 w-full">
                  <div className="flex justify-between text-[10px] text-white/40">
                    <span>المستوى {level}</span>
                    <span>المستوى {level + 1}</span>
                  </div>
                  <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-white/5">
                    <div className="h-full rounded-full transition-all" style={{ width: `${progressInLevel}%`, background: levelMeta[level].color }} />
                  </div>
                </div>
              )}
            </div>

            <div className="grid grid-cols-2 gap-3 md:col-span-2">
              <StatCard icon={Star} label="رصيدك الحالي" value={`${wallet.balance}`} unit="نقطة" color="#ffc94a" delay={0} />
              <StatCard icon={Recycle} label="عناصر مُعاد تدويرها" value={`${totalItems}`} unit="عنصر" color="#11b186" delay={60} />
              <StatCard icon={Leaf} label="CO₂ مُوفّر" value={`${totalCo2.toFixed(1)}`} unit="كجم" color="#4ade80" delay={120} />
              <StatCard icon={Droplets} label="مياه مُوفّرة" value={totalWater >= 1000 ? `${(totalWater / 1000).toFixed(1)}` : `${totalWater.toFixed(0)}`} unit={totalWater >= 1000 ? 'م³' : 'لتر'} color="#2bcda0" delay={180} />
            </div>
          </section>

          {/* Marine life CTA */}
          <section className="mt-6">
            <button onClick={() => onNavigate('marine')} className="group glass-strong relative w-full overflow-hidden rounded-2xl p-5 text-right transition-all hover:border-ocean-400/30">
              <div className="absolute -left-10 -top-10 h-32 w-32 rounded-full bg-ocean-500/15 blur-3xl transition-all group-hover:bg-ocean-500/25" />
              <div className="relative flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-ocean-400 to-ocean-600">
                  <Waves className="h-6 w-6 text-white" strokeWidth={2.2} />
                </div>
                <div className="flex-1">
                  <p className="font-bold text-white">تأثيرك على الحياة البحرية</p>
                  <p className="text-sm text-white/50">اكتف كيف تحمي الكائنات البحرية بإعادة التدوير</p>
                </div>
                <ArrowRight className="h-5 w-5 rotate-180 text-white/40 transition-all group-hover:text-ocean-300" />
              </div>
            </button>
          </section>

          {/* Neurotoxin estimate + Brain protection meter */}
          <section className="mt-6 grid gap-4 md:grid-cols-[1.15fr_.85fr]">
            <button onClick={() => onNavigate('neuro')} className="group relative overflow-hidden rounded-2xl border border-amber2-400/15 bg-gradient-to-br from-amber2-400/10 to-transparent p-5 text-right transition-all hover:border-amber2-400/30">
              <div className="absolute -left-8 -top-8 h-32 w-32 rounded-full bg-amber2-400/10 blur-3xl" />
              <div className="relative flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-amber2-400/15 text-amber2-200">
                  <Brain className="h-6 w-6" />
                </div>
                <div>
                  <p className="font-bold text-white">{t('impact.brain.title')}</p>
                  <p className="mt-1 text-3xl font-extrabold text-amber2-200">{neurotoxinGrams.toLocaleString(lang)} {t('unit.brain')}</p>
                  <p className="mt-1 text-xs leading-relaxed text-white/50">{lang === 'ar' ? `إنت كده منعت ${neurotoxinGrams.toLocaleString(lang)} جرام من النانو بلاستيك توصل للمخ.` : `You prevented ${neurotoxinGrams.toLocaleString(lang)}g of nano-plastic from reaching your brain.`}</p>
                </div>
              </div>
              {/* Brain protection progress bar */}
              <div className="relative mt-4 border-t border-white/8 pt-3">
                <div className="mb-1.5 flex items-center justify-between text-xs">
                  <span className="flex items-center gap-1.5 text-white/50">
                    <ShieldCheck className="h-3.5 w-3.5 text-amber2-300" />
                    {t('impact.brain.progress')}
                  </span>
                  <span className="font-bold text-amber2-300 tabular-nums">{brainProtectionPct}%</span>
                </div>
                <div className="h-2.5 overflow-hidden rounded-full bg-white/5">
                  <div className="h-full rounded-full bg-gradient-to-r from-amber2-400 to-eco-400 transition-all duration-500" style={{ width: `${brainProtectionPct}%` }} />
                </div>
              </div>
            </button>
            <div className="rounded-2xl border border-white/8 bg-white/[0.025] p-5">
              <p className="text-sm font-bold text-white">{t('impact.brain.desc')}</p>
              <p className="mt-2 text-sm leading-relaxed text-white/55">{lang === 'ar' ? 'كل كمية بلاستيك تعيدي تدويرها بتمنع وصول نانو بلاستيك للمخ عبر السلسلة الغذائية. الرقم تقديري للأغراض التوعوية.' : 'Every plastic you recycle prevents nano-plastic from reaching your brain through the food chain. Figure is for awareness only.'}</p>
              <p className="mt-3 text-xs font-semibold text-eco-300">{t('neuro.recycleBrain')} {t('neuro.brainProtection')}</p>
            </div>
          </section>

          {/* Share results */}
          <section className="mt-6 overflow-hidden rounded-2xl border border-eco-400/15 bg-gradient-to-l from-eco-400/10 to-ocean-400/5 p-5">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-eco-400/15 text-eco-200">
                  <Share2 className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-bold text-white">شارك نتيجتك</h3>
                  {lifetimePoints >= shareThreshold ? (
                    <p className="mt-1 text-sm text-white/55">وصلت لمستوى يسمح لك بنشر أثر GEO وتوعية أصحابك.</p>
                  ) : (
                    <p className="mt-1 text-sm text-white/55">اجمع {Math.max(0, shareThreshold - lifetimePoints)} نقطة إضافية لفتح المشاركة.</p>
                  )}
                </div>
              </div>
              <button onClick={shareResults} disabled={lifetimePoints < shareThreshold} className="flex shrink-0 items-center justify-center gap-2 rounded-xl bg-eco-400 px-4 py-2.5 text-sm font-bold text-eco-950 transition-all hover:bg-eco-300 disabled:cursor-not-allowed disabled:opacity-35">
                {shareStatus === 'copied' ? <CheckCircle2 className="h-4 w-4" /> : shareStatus === 'error' ? <Copy className="h-4 w-4" /> : <Share2 className="h-4 w-4" />}
                {shareStatus === 'copied' ? 'تم نسخ الرسالة' : shareStatus === 'error' ? 'حاول مرة أخرى' : 'شارك الآن'}
              </button>
            </div>
          </section>

          {/* Equivalencies */}
          <section className="mt-6">
            <h3 className="mb-3 text-lg font-bold text-white">ما يعادل أثرك...</h3>
            <div className="grid gap-3 md:grid-cols-3">
              <EquivalenceCard
                icon={Sprout}
                color="#4ade80"
                value={treesEquivalent}
                label="شجرة تمتص CO₂ لمدة سنة"
                sub="كل شجرة تمتص ~22 كجم CO₂ سنوياً"
              />
              <EquivalenceCard
                icon={Zap}
                color="#ffc94a"
                value={phoneCharges}
                label="شحنة هاتف محمول"
                sub="كل شحنة تستهلك ~0.015 kWh"
              />
              <EquivalenceCard
                icon={Droplets}
                color="#2bcda0"
                value={showerMinutes}
                label="دقيقة استحمام"
                sub="كل دقيقة تستهلك ~9 لتر ماء"
              />
            </div>
          </section>

          {/* Top materials */}
          {topMaterials.length > 0 && (
            <section className="mt-6">
              <h3 className="mb-3 text-lg font-bold text-white">المواد الأكثر مساهمة</h3>
              <div className="glass rounded-2xl p-5">
                <div className="space-y-3">
                  {topMaterials.map(([name, v]) => (
                    <div key={name}>
                      <div className="flex items-center justify-between text-sm">
                        <span className="font-semibold text-white">{name}</span>
                        <span className="text-white/50">{v.co2.toFixed(1)} كجم CO₂ · {v.count}× </span>
                      </div>
                      <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-white/5">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-eco-500 to-ocean-400 transition-all"
                          style={{ width: `${(v.co2 / maxCo2) * 100}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* History */}
          <section className="mt-6">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-lg font-bold text-white">سجل الفحوصات</h3>
              <button
                onClick={() => setShowConfirm(true)}
                className="flex items-center gap-1.5 rounded-xl border border-red-500/20 bg-red-500/10 px-3 py-2 text-xs font-semibold text-red-300 transition-all hover:bg-red-500/20 hover:border-red-500/30"
              >
                <Trash2 className="h-3.5 w-3.5" />
                مسح السجل
              </button>
            </div>
            <div className="glass overflow-hidden rounded-2xl">
              <ul className="divide-y divide-white/5">
                {sorted.map((scan) => (
                  <li key={scan.id} className="flex items-center justify-between px-4 py-3 transition-colors hover:bg-white/[0.02]">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-eco-500/15">
                        <Recycle className="h-4 w-4 text-eco-300" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-white">{scan.materialName}</p>
                        <p className="text-xs text-white/40">{new Date(scan.date).toLocaleDateString('ar', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}</p>
                      </div>
                    </div>
                    <div className="text-left">
                      <p className="text-sm font-bold text-eco-300">{scan.co2Saved} كجم CO₂</p>
                      <p className="text-xs text-white/40">{scan.weightKg} كجم</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </>
      )}

      {/* Clear confirmation modal */}
      {showConfirm && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowConfirm(false)} />
          <div className="relative w-full max-w-md animate-fade-up rounded-3xl border border-white/10 bg-[#0f1d14] p-6 shadow-2xl">
            <button
              onClick={() => setShowConfirm(false)}
              className="absolute left-4 top-4 flex h-8 w-8 items-center justify-center rounded-lg text-white/40 transition-all hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
            <div className="flex flex-col items-center text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-red-500/15">
                <AlertTriangle className="h-7 w-7 text-red-400" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-white">مسح كل السجل؟</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/60">
                سيتم حذف جميع الفحوصات والأثر البيئي المسجل. رصيد نقاطك لن يتأثر. لا يمكن التراجع عن هذا الإجراء.
              </p>
              <div className="mt-5 flex w-full gap-3">
                <button onClick={() => setShowConfirm(false)} className="btn-ghost flex-1">
                  إلغاء
                </button>
                <button
                  onClick={() => {
                    onClearScans();
                    setShowConfirm(false);
                  }}
                  className="flex flex-[2] items-center justify-center gap-2 rounded-xl bg-red-500 px-5 py-3 font-semibold text-white transition-all hover:bg-red-400 active:scale-[0.98]"
                >
                  <Trash2 className="h-5 w-5" />
                  نعم، امسح الكل
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function EquivalenceCard({ icon: Icon, color, value, label, sub }: { icon: typeof Leaf; color: string; value: number; label: string; sub: string }) {
  return (
    <div className="glass rounded-2xl p-5 transition-all hover:border-white/20">
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl" style={{ background: `${color}22`, color }}>
          <Icon className="h-5 w-5" />
        </div>
        <p className="text-3xl font-bold text-white tabular-nums">{value.toLocaleString('ar')}</p>
      </div>
      <p className="mt-3 text-sm font-semibold text-white">{label}</p>
      <p className="mt-0.5 text-xs text-white/40">{sub}</p>
    </div>
  );
}
