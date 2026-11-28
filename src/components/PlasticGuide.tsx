import { useState } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { useLang } from '@/i18n/LangContext';
import { useWallet } from '@/wallet/WalletContext';
import { plasticTypes, type PlasticType } from '@/data/plasticTypes';
import { severityColor, severityLabelKey, recyclabilityColorClass, recyclabilityLabelKey } from '@/data/plasticSeverity';
import { RecyclingTriangle } from '@/components/RecyclingTriangle';
import { PlasticDetailModal } from '@/components/PlasticDetailModal';

const severityOrder = ['safe', 'moderate', 'danger'] as const;

export function PlasticGuide() {
  const { lang, t } = useLang();
  const { recordReading } = useWallet();
  const [selected, setSelected] = useState<PlasticType | null>(null);
  const Chevron = lang === 'ar' ? ChevronLeft : ChevronRight;

  return (
    <section className="mt-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h3 className="text-xl font-bold text-white">{t('neuro.plasticTypes.title')}</h3>
          <p className="mt-1 text-sm text-white/50">{t('neuro.plasticTypes.desc')}</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {severityOrder.map((level) => (
            <span
              key={level}
              className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs font-semibold text-white/70"
            >
              <span className="h-2 w-2 rounded-full" style={{ background: severityColor[level] }} />
              {t(severityLabelKey[level])}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {plasticTypes.map((pt) => {
          const color = severityColor[pt.severity];
          return (
            <button
              key={pt.code}
              onClick={() => {
                setSelected(pt);
                recordReading(`plastic:${pt.code}`);
              }}
              className="group glass-strong relative flex overflow-hidden rounded-2xl text-start transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-eco-400"
            >
              <span className="w-1.5 shrink-0" style={{ background: color }} />
              <div className="flex flex-1 flex-col gap-4 p-5">
                <div className="flex items-start gap-3">
                  <RecyclingTriangle code={pt.code} color={color} className="h-12 w-12" />
                  <div className="min-w-0 flex-1">
                    <p className="font-bold text-white">{pt.shortName}</p>
                    <p className="truncate text-xs text-white/50">{lang === 'ar' ? pt.name : pt.nameEn}</p>
                  </div>
                  {pt.recommended && (
                    <span className="flex shrink-0 items-center gap-1 rounded-full bg-eco-500/15 px-2 py-0.5 text-[10px] font-bold text-eco-300">
                      <Star className="h-3 w-3" />
                      {t('neuro.best.badge')}
                    </span>
                  )}
                </div>

                <span
                  className="w-fit rounded-full px-2.5 py-1 text-[11px] font-bold"
                  style={{ color, background: `${color}1f` }}
                >
                  {t(severityLabelKey[pt.severity])}
                </span>

                <p className="line-clamp-2 text-sm leading-relaxed text-white/65">
                  {lang === 'ar' ? pt.uses : pt.usesEn}
                </p>

                <div className="mt-auto flex items-center justify-between gap-2">
                  <span className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${recyclabilityColorClass[pt.recyclability]}`}>
                    {t(recyclabilityLabelKey[pt.recyclability])}
                  </span>
                  <span className="flex items-center gap-1 text-xs font-semibold text-white/40 transition-colors group-hover:text-eco-300">
                    {t('guide.tapToOpen')}
                    <Chevron className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-x-0.5" />
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      <PlasticDetailModal plastic={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
