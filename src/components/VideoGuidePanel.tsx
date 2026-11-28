import { useState } from 'react';
import { ArrowLeft, ListChecks, X, Image } from 'lucide-react';
import type { VideoGuide } from '@/data/materials';
import { useLang } from '@/i18n/LangContext';

interface VideoGuidePanelProps {
  guide: VideoGuide;
  accentColor: string;
}

export function VideoGuidePanel({ guide, accentColor }: VideoGuidePanelProps) {
  const { t } = useLang();
  const [showSteps, setShowSteps] = useState(false);

  return (
    <div className="mt-5 overflow-hidden rounded-2xl border border-white/8 bg-white/[0.02]">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-white/5 px-5 py-3.5">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg" style={{ background: `${accentColor}22`, color: accentColor }}>
            <Image className="h-5 w-5" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-white">{guide.title}</h4>
            <p className="text-[11px] text-white/40">{guide.description}</p>
          </div>
        </div>
      </div>

      {/* Illustration placeholder */}
      <div
        className="flex aspect-video w-full flex-col items-center justify-center gap-3 bg-white/[0.015]"
        style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}
      >
        <div
          className="flex h-20 w-20 items-center justify-center rounded-2xl opacity-30"
          style={{ background: `${accentColor}22`, color: accentColor }}
        >
          <Image className="h-10 w-10" />
        </div>
        <p className="text-sm text-white/25">{t('guide.imagePlaceholder')}</p>
      </div>

      {/* Steps section */}
      <div className="px-5 py-4">
        <div className="border-t border-white/5 pt-4">
          {!showSteps ? (
            <button
              onClick={() => setShowSteps(true)}
              className="flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-bold transition-transform hover:scale-[1.01]"
              style={{ background: `${accentColor}22`, color: accentColor, border: `1px solid ${accentColor}44` }}
            >
              <ListChecks className="h-4 w-4" />
              {t('video.applyNow')}
              <ArrowLeft className="h-4 w-4" />
            </button>
          ) : (
            <div className="animate-fade-up">
              <div className="mb-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <ListChecks className="h-4 w-4" style={{ color: accentColor }} />
                  <h6 className="text-sm font-bold text-white">{t('video.steps')}</h6>
                </div>
                <button
                  onClick={() => setShowSteps(false)}
                  className="flex h-7 w-7 items-center justify-center rounded-lg bg-white/5 text-white/50 transition-colors hover:bg-white/10 hover:text-white"
                  aria-label="إخفاء الخطوات"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
              <ol className="space-y-2.5">
                {guide.steps.map((step, i) => (
                  <li key={i} className="flex items-start gap-3 rounded-xl bg-white/[0.02] px-3 py-2.5">
                    <span
                      className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold"
                      style={{ background: `${accentColor}22`, color: accentColor, border: `1px solid ${accentColor}44` }}
                    >
                      {i + 1}
                    </span>
                    <p className="text-sm leading-relaxed text-white/70">{step}</p>
                  </li>
                ))}
              </ol>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
