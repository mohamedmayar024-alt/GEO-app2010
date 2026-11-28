import { useEffect } from 'react';
import { AlertTriangle, Recycle, ShieldCheck, ShoppingBag, X } from 'lucide-react';
import { useLang } from '@/i18n/LangContext';
import type { PlasticType } from '@/data/plasticTypes';
import { severityColor, severityLabelKey, recyclabilityColorClass, recyclabilityLabelKey } from '@/data/plasticSeverity';
import { RecyclingTriangle } from '@/components/RecyclingTriangle';

interface PlasticDetailModalProps {
  plastic: PlasticType | null;
  onClose: () => void;
}

export function PlasticDetailModal({ plastic, onClose }: PlasticDetailModalProps) {
  const { lang, t } = useLang();

  useEffect(() => {
    if (!plastic) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [plastic, onClose]);

  if (!plastic) return null;

  const color = severityColor[plastic.severity];
  const isAr = lang === 'ar';

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm animate-fade-in" onClick={onClose} />
      <div
        role="dialog"
        aria-modal="true"
        className="glass-strong relative flex max-h-[90vh] w-full max-w-lg animate-scale-in flex-col overflow-y-auto rounded-3xl"
      >
        <div className="relative h-44 shrink-0 overflow-hidden">
          <img src={plastic.image} alt={isAr ? plastic.name : plastic.nameEn} className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
          <button
            onClick={onClose}
            aria-label={t('guide.close')}
            className="absolute end-4 top-4 flex h-9 w-9 items-center justify-center rounded-lg bg-black/40 text-white/80 backdrop-blur transition-colors hover:bg-black/60 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
          <div className="absolute inset-x-5 bottom-4 flex items-end gap-3">
            <div className="rounded-2xl bg-black/40 p-1.5 backdrop-blur">
              <RecyclingTriangle code={plastic.code} color={color} className="h-14 w-14" />
            </div>
            <div className="min-w-0 pb-1">
              <p className="text-2xl font-extrabold text-white">{plastic.shortName} - {plastic.code}</p>
              <p className="truncate text-sm text-white/80">{isAr ? plastic.name : plastic.nameEn}</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 p-5 sm:p-6">
          <div
            className="flex items-center justify-between gap-3 rounded-xl border p-4"
            style={{ borderColor: `${color}55`, background: `${color}14` }}
          >
            <div>
              <p className="text-[11px] font-semibold text-white/50">{t('guide.severity.label')}</p>
              <p className="mt-0.5 text-lg font-extrabold" style={{ color }}>{t(severityLabelKey[plastic.severity])}</p>
            </div>
            <span className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold ${recyclabilityColorClass[plastic.recyclability]}`}>
              <Recycle className="h-3.5 w-3.5" />
              {t(recyclabilityLabelKey[plastic.recyclability])}
            </span>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
            <p className="flex items-center gap-2 text-[11px] font-semibold text-white/50">
              <ShoppingBag className="h-3.5 w-3.5" />
              {t('guide.uses')}
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-white/80">{isAr ? plastic.uses : plastic.usesEn}</p>
          </div>

          <div className="rounded-xl border p-4" style={{ borderColor: `${color}40`, background: `${color}0d` }}>
            <p className="flex items-center gap-2 text-[11px] font-semibold" style={{ color }}>
              <AlertTriangle className="h-3.5 w-3.5" />
              {t('guide.warning')}
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-white/85">{isAr ? plastic.warning : plastic.warningEn}</p>
          </div>

          <div className="rounded-xl border border-eco-400/20 bg-eco-400/5 p-4">
            <p className="flex items-center gap-2 text-[11px] font-semibold text-eco-300">
              <ShieldCheck className="h-3.5 w-3.5" />
              {t('guide.alternative')}
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-white/85">{isAr ? plastic.alternative : plastic.alternativeEn}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
