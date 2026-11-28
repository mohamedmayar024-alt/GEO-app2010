import { Brain, ScanLine, TrendingUp, Waves, MapPinned, Info, ArrowLeft, Sparkles, Recycle, Leaf, Droplets, Star, Lightbulb, ShieldCheck, Bike } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { LogoBadge, GeoMeaning } from '@/components/Logo';
import type { ScanRecord } from '@/data/materials';
import type { PageId } from '@/components/Navbar';
import { useLang } from '@/i18n/LangContext';
import { getDailyFact } from '@/data/plasticTypes';
import { useState } from 'react';
import { DriverRegisterModal } from '@/components/DriverRegisterModal';
import { RideRequestModal } from '@/components/RideRequestModal';

interface HomePageProps {
  scans: ScanRecord[];
  onNavigate: (page: PageId) => void;
}

interface Tile {
  id: PageId;
  icon: LucideIcon;
  titleKey: string;
  descKey: string;
  glow: string;
  accent: string;
}

const tiles: Tile[] = [
  { id: 'neuro', icon: Brain, titleKey: 'tile.neuro.title', descKey: 'tile.neuro.desc', glow: 'bg-amber2-400/25', accent: '#fbbf24' },
  { id: 'scan', icon: ScanLine, titleKey: 'tile.scan.title', descKey: 'tile.scan.desc', glow: 'bg-eco-400/25', accent: '#4ade80' },
  { id: 'impact', icon: TrendingUp, titleKey: 'tile.impact.title', descKey: 'tile.impact.desc', glow: 'bg-ocean-400/25', accent: '#38bdf8' },
  { id: 'marine', icon: Waves, titleKey: 'tile.marine.title', descKey: 'tile.marine.desc', glow: 'bg-cyan-400/25', accent: '#22d3ee' },
  { id: 'neuro', icon: MapPinned, titleKey: 'tile.map.title', descKey: 'tile.map.desc', glow: 'bg-rose-400/22', accent: '#fb7185' },
  { id: 'about', icon: Info, titleKey: 'tile.about.title', descKey: 'tile.about.desc', glow: 'bg-slate-400/20', accent: '#94a3b8' },
];

export function HomePage({ scans, onNavigate }: HomePageProps) {
  const { lang, t } = useLang();
  const [showDriverModal, setShowDriverModal] = useState(false);
  const [showRideModal, setShowRideModal] = useState(false);
  const totalCo2 = scans.reduce((s, r) => s + r.co2Saved, 0);
  const totalWater = scans.reduce((s, r) => s + r.waterSaved, 0);
  const totalItems = scans.length;
  const brainProtection = Math.max(0, Math.round(totalCo2 * 12));
  const dailyFact = getDailyFact();

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 md:px-6 md:py-10">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-forest-900 via-[#0f1d14] to-[#0b1410] p-6 md:p-10 grid-bg">
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-eco-500/20 blur-3xl" />
        <div className="absolute -left-20 bottom-0 h-60 w-60 rounded-full bg-ocean-500/15 blur-3xl" />

        <div className="relative mb-6 flex items-center gap-4 md:mb-8 md:gap-6">
          <LogoBadge size={52} className="shrink-0" />
          <div className="flex flex-col gap-1">
            <h2 className="text-4xl font-extrabold tracking-tight text-white md:text-5xl" style={{ fontFamily: "'Cairo', system-ui, sans-serif" }}>
              GEO
            </h2>
            <GeoMeaning size="md" />
          </div>
          <div className="ml-auto hidden h-px flex-1 bg-gradient-to-l from-white/10 to-transparent sm:block" />
        </div>

        <div className="relative flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-eco-500/15 px-3 py-1 text-xs font-semibold text-eco-300 ring-1 ring-eco-500/30">
              <Sparkles className="h-3.5 w-3.5" />
              {t('home.subtitle')}
            </span>
            <h1 className="mt-4 text-3xl font-bold leading-tight text-white md:text-5xl text-balance">
              {t('home.title1')}<br />
              <span className="gradient-text">{t('home.title2')}</span>
            </h1>
            <p className="mt-4 text-base text-white/60 md:text-lg leading-relaxed">
              {t('home.desc')}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button onClick={() => onNavigate('scan')} className="btn-primary">
                <ScanLine className="h-5 w-5" />
                {t('home.cta.scan')}
              </button>
              <button onClick={() => onNavigate('impact')} className="btn-ghost">
                <TrendingUp className="h-5 w-5" />
                {t('home.cta.impact')}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Tricycle partner section */}
      <section className="mt-5 overflow-hidden rounded-2xl border border-ocean-400/20 bg-gradient-to-l from-ocean-500/10 via-ocean-500/5 to-transparent p-5 md:p-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-ocean-500/15 text-ocean-300 ring-1 ring-ocean-400/25">
              <Bike className="h-6 w-6" strokeWidth={2.2} />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">شبكة التروسيكل</h3>
              <p className="mt-0.5 text-sm text-white/55">انضم كسائق شريك أو اطلب تروسيكل الآن</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => setShowDriverModal(true)}
              className="flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold text-white shadow-lg transition-all hover:-translate-y-0.5 active:scale-95"
              style={{ background: 'linear-gradient(to left, #0ea5e9, #075985)' }}
            >
              <Bike className="h-4.5 w-4.5" />
              انضم كسائق تروسيكل
            </button>
            <button
              onClick={() => setShowRideModal(true)}
              className="flex items-center gap-2 rounded-xl border border-eco-400/30 bg-eco-500/10 px-4 py-2.5 text-sm font-bold text-eco-300 transition-all hover:-translate-y-0.5 hover:bg-eco-500/20 active:scale-95"
            >
              <ScanLine className="h-4.5 w-4.5" />
              اطلب تروسيكل
            </button>
          </div>
        </div>
      </section>

      <DriverRegisterModal open={showDriverModal} onClose={() => setShowDriverModal(false)} onRegistered={() => onNavigate('driver')} />
      <RideRequestModal open={showRideModal} onClose={() => setShowRideModal(false)} />

      {/* Daily Fact Banner */}
      <section className="mt-5 overflow-hidden rounded-2xl border border-amber2-400/15 bg-gradient-to-l from-amber2-400/8 via-amber2-400/4 to-transparent p-4 md:p-5">
        <div className="flex items-center gap-3 md:gap-4">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber2-400/15 text-amber2-200 ring-1 ring-amber2-400/20">
            <Lightbulb className="h-5 w-5" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-bold uppercase tracking-wider text-amber2-200">{t('home.dailyFact')}</p>
            <p className="mt-0.5 text-sm leading-relaxed text-white/75">{lang === 'ar' ? dailyFact.ar : dailyFact.en}</p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="mt-5 grid grid-cols-2 gap-3 md:mt-6 md:grid-cols-4 md:gap-4">
        <StatBox icon={Recycle} value={totalItems} unit={t('unit.item')} label={t('home.stat.recycled')} color="#4ade80" lang={lang} />
        <StatBox icon={Leaf} value={totalCo2.toFixed(1)} unit={t('unit.kg')} label={t('home.stat.co2')} color="#2bcda0" lang={lang} />
        <StatBox icon={Droplets} value={totalWater >= 1000 ? `${(totalWater / 1000).toFixed(1)}` : `${totalWater.toFixed(0)}`} unit={totalWater >= 1000 ? t('unit.m3') : t('unit.liter')} label={t('home.stat.water')} color="#11b186" lang={lang} />
        <StatBox icon={ShieldCheck} value={brainProtection} unit={t('unit.brain')} label={t('home.stat.brain')} color="#fbbf24" lang={lang} />
      </section>

      {/* Section grid */}
      <section className="mt-6 md:mt-8">
        <div className="mb-4 flex items-end justify-between">
          <div>
            <h2 className="text-xl font-bold text-white md:text-2xl">{t('home.sections')}</h2>
            <p className="mt-1 text-sm text-white/50">{t('home.sectionsDesc')}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {tiles.map((tile, i) => (
            <TileCard key={i} tile={tile} onNavigate={onNavigate} t={t} />
          ))}
        </div>
      </section>
    </div>
  );
}

function StatBox({ icon: Icon, value, unit, label, color, lang }: { icon: LucideIcon; value: number | string; unit: string; label: string; color: string; lang: string }) {
  return (
    <div className="glass flex items-center gap-3 rounded-2xl p-4 md:p-5">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl" style={{ background: `${color}22`, color }}>
        <Icon className="h-5 w-5" />
      </div>
      <div className="min-w-0">
        <p className="text-xl font-extrabold text-white tabular-nums md:text-2xl">{typeof value === 'number' ? value.toLocaleString(lang) : value}</p>
        <p className="truncate text-xs text-white/45">{label}</p>
      </div>
      <span className="mr-auto text-[10px] font-semibold text-white/30">{unit}</span>
    </div>
  );
}

function TileCard({ tile, onNavigate, t }: { tile: Tile; onNavigate: (page: PageId) => void; t: (k: string) => string }) {
  const Icon = tile.icon;
  return (
    <button
      onClick={() => onNavigate(tile.id)}
      className="group relative flex flex-col items-start overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.04] to-transparent p-6 text-right transition-all duration-300 hover:-translate-y-1.5 hover:border-white/20 hover:shadow-2xl"
    >
      <div className={`absolute -left-10 -top-10 h-32 w-32 rounded-full opacity-60 blur-3xl transition-opacity duration-300 group-hover:opacity-100 ${tile.glow}`} />

      <div
        className="relative flex h-14 w-14 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3"
        style={{ background: `${tile.accent}22`, color: tile.accent, boxShadow: `0 8px 30px -10px ${tile.accent}40` }}
      >
        <Icon className="h-7 w-7" strokeWidth={1.9} />
      </div>

      <h3 className="relative mt-4 text-base font-bold text-white md:text-lg">{t(tile.titleKey)}</h3>
      <p className="relative mt-1.5 text-sm leading-relaxed text-white/55">{t(tile.descKey)}</p>

      <div className="relative mt-auto flex items-center gap-1.5 pt-4 text-xs font-bold transition-colors" style={{ color: tile.accent }}>
        {t('tile.enter')}
        <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
      </div>

      <div
        className="absolute bottom-0 left-0 h-1 w-full origin-right scale-x-0 transition-transform duration-300 group-hover:scale-x-100"
        style={{ background: `linear-gradient(to left, ${tile.accent}, transparent)` }}
      />
    </button>
  );
}
