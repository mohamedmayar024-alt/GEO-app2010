import { Trophy, X } from 'lucide-react';
import { useLang } from '@/i18n/LangContext';

interface CongratsModalProps {
  open: boolean;
  onClose: () => void;
}

export function CongratsModal({ open, onClose }: CongratsModalProps) {
  const { lang, t } = useLang();
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm animate-fade-in" onClick={onClose} />
      <div className="relative w-full max-w-md animate-scale-in overflow-hidden rounded-3xl border border-eco-500/30 bg-gradient-to-br from-forest-900 via-[#0f1d14] to-[#0b1410] p-8 text-center">
        <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-eco-500/20 blur-3xl" />
        <div className="absolute -left-16 -bottom-16 h-48 w-48 rounded-full bg-ocean-500/15 blur-3xl" />

        <button
          onClick={onClose}
          className="absolute left-4 top-4 flex h-9 w-9 items-center justify-center rounded-lg bg-white/5 text-white/50 transition-colors hover:bg-white/10 hover:text-white"
          aria-label="close"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="relative">
          <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-eco-400 to-ocean-500 shadow-2xl">
            <Trophy className="h-12 w-12 text-eco-950" strokeWidth={2} />
          </div>

          <h2 className="mt-6 text-2xl font-extrabold leading-tight text-white">
            {t('congrats.title')}
          </h2>

          <p className="mt-4 whitespace-pre-line text-base leading-relaxed text-white/70">
            {t('congrats.body')}
          </p>

          <div className="mt-6 flex flex-col gap-2.5">
            <button
              onClick={onClose}
              className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-white/70 transition-colors hover:bg-white/10 hover:text-white"
            >
              {t('congrats.close')}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
