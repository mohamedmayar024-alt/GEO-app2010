import { useState, useMemo, useRef, useEffect, useCallback } from 'react';
import {
  ScanLine,
  Search,
  Check,
  Scale,
  Plus,
  Minus,
  Leaf,
  Droplets,
  Zap,
  Clock,
  Trash2,
  Lightbulb,
  ArrowRight,
  Package,
  Star,
  Trophy,
  X,
  Brain,
  ShieldCheck,
  AlertTriangle,
  Recycle,
  MapPin,
  Phone,
  Clock3,
  ArrowLeft,
  Image as ImageIcon,
  Wrench,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import {
  materials,
  recyclabilityMeta,
  computeImpact,
  POINTS_PER_SCAN,
  formatDuration,
  type Material,
  type ScanRecord,
} from '@/data/materials';
import { RecyclabilityBadge } from '@/components/RecyclabilityBadge';
import { ProgressRing } from '@/components/ProgressRing';
import type { PageId } from '@/components/Navbar';
import { useLang } from '@/i18n/LangContext';
import { getUpcycleIdeas, collectionPoints, type UpcycleIdea } from '@/data/upcycleIdeas';

interface ScanPageProps {
  onAddScan: (record: ScanRecord) => void;
  onNavigate: (page: PageId) => void;
}

type Stage = 'select' | 'inspect' | 'result';
type ActionChoice = 'none' | 'upcycle' | 'dispose';

const DANGEROUS_FOR_UPCYCLE = ['battery', 'electronics', 'lightbulb', 'cigarette'];

export function ScanPage({ onAddScan, onNavigate }: ScanPageProps) {
  const { t, lang } = useLang();
  const [stage, setStage] = useState<Stage>('select');
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<Material | null>(null);
  const [weight, setWeight] = useState(0.5);
  const [scanning, setScanning] = useState(false);
  const [lastRecord, setLastRecord] = useState<ScanRecord | null>(null);
  const [actionChoice, setActionChoice] = useState<ActionChoice>('none');
  const [expandedIdea, setExpandedIdea] = useState<string | null>(null);
  const [showCollectionPoints, setShowCollectionPoints] = useState(false);
  const scanTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const scanStateRef = useRef({ selected, weight, onAddScan });
  scanStateRef.current = { selected, weight, onAddScan };

  useEffect(() => {
    return () => {
      if (scanTimeoutRef.current) clearTimeout(scanTimeoutRef.current);
    };
  }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return materials;
    return materials.filter(
      (m) => m.name.toLowerCase().includes(q) || m.nameEn.toLowerCase().includes(q) || m.category.includes(q),
    );
  }, [search]);

  const categories = useMemo(() => {
    const cats = new Map<string, Material[]>();
    filtered.forEach((m) => {
      const arr = cats.get(m.category) ?? [];
      arr.push(m);
      cats.set(m.category, arr);
    });
    return [...cats.entries()];
  }, [filtered]);

  function selectMaterial(m: Material) {
    setSelected(m);
    setStage('inspect');
    setWeight(0.5);
  }

  const runScan = useCallback(() => {
    const { selected: sel, weight: wt, onAddScan: addScan } = scanStateRef.current;
    if (!sel) return;
    setScanning(true);
    scanTimeoutRef.current = setTimeout(() => {
      const impact = computeImpact(sel, wt);
      const record: ScanRecord = {
        id: `${Date.now()}`,
        materialId: sel.id,
        materialName: sel.name,
        weightKg: wt,
        co2Saved: impact.co2Saved,
        waterSaved: impact.waterSaved,
        energySaved: impact.energySaved,
        score: POINTS_PER_SCAN,
        date: new Date().toISOString(),
      };
      setScanning(false);
      setLastRecord(record);
      setStage('result');
      setActionChoice(DANGEROUS_FOR_UPCYCLE.includes(sel.id) ? 'dispose' : 'none');
      setExpandedIdea(null);
      setShowCollectionPoints(false);
      addScan(record);
      scanTimeoutRef.current = null;
    }, 1800);
  }, []);

  function reset() {
    setStage('select');
    setSelected(null);
    setLastRecord(null);
    setSearch('');
    setActionChoice('none');
    setExpandedIdea(null);
    setShowCollectionPoints(false);
  }

  const upcycleIdeas = useMemo(() => {
    if (!selected) return [];
    return getUpcycleIdeas(selected.id);
  }, [selected]);

  const matchedCollectionPoints = useMemo(() => {
    if (!selected) return [];
    return collectionPoints.filter((cp) =>
      cp.types.some((type) => selected.category.includes(type) || type.includes(selected.category)),
    );
  }, [selected]);

  return (
    <div className="mx-auto max-w-4xl px-4 py-6 md:px-6 md:py-10">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-eco-400 to-ocean-500">
          <ScanLine className="h-6 w-6 text-eco-950" strokeWidth={2.3} />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-white md:text-3xl">{t('scan.title')}</h1>
          <p className="text-sm text-white/50">{t('scan.desc')}</p>
        </div>
      </div>

      {/* Stepper */}
      <div className="mt-6 flex items-center gap-2">
        <StepDot n={1} label={t('scan.step1')} active={stage === 'select'} done={stage !== 'select'} />
        <div className={`h-0.5 flex-1 ${stage !== 'select' ? 'bg-eco-500' : 'bg-white/10'}`} />
        <StepDot n={2} label={t('scan.step2')} active={stage === 'inspect'} done={stage === 'result'} />
        <div className={`h-0.5 flex-1 ${stage === 'result' ? 'bg-eco-500' : 'bg-white/10'}`} />
        <StepDot n={3} label={t('scan.step3')} active={stage === 'result'} done={false} />
      </div>

      {/* Stage: Select */}
      {stage === 'select' && (
        <div className="mt-6 animate-fade-up">
          <div className="relative">
            <Search className="absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-white/40" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t('scan.search')}
              className="w-full rounded-2xl border border-white/10 bg-white/5 py-3.5 pr-12 pl-4 text-white placeholder:text-white/35 outline-none transition-all focus:border-eco-500/50 focus:bg-white/[0.07] focus:ring-2 focus:ring-eco-500/20"
            />
          </div>

          <div className="mt-6 space-y-5">
            {categories.map(([category, items]) => (
              <div key={category}>
                <h3 className="mb-2 text-xs font-bold uppercase tracking-wider text-white/40">{category}</h3>
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {items.map((m) => {
                    const Icon = m.icon;
                    const meta = recyclabilityMeta[m.recyclability];
                    return (
                      <button
                        key={m.id}
                        onClick={() => selectMaterial(m)}
                        className="group glass flex items-center gap-3 rounded-2xl p-4 text-right transition-all hover:border-white/20 hover:bg-white/[0.06] hover:shadow-card-hover animate-fade-up"
                      >
                        <div
                          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition-transform group-hover:scale-110"
                          style={{ background: `${m.color}22`, color: m.color }}
                        >
                          <Icon className="h-6 w-6" strokeWidth={2} />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="truncate font-semibold text-white">{m.name}</p>
                          <p className="truncate text-xs text-white/40">{m.nameEn}</p>
                        </div>
                        <div className={`h-2 w-2 shrink-0 rounded-full ${meta.bg.replace('/15', '')}`} style={{ background: m.color }} />
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
            {filtered.length === 0 && (
              <div className="py-12 text-center text-white/40">
                <Package className="mx-auto h-12 w-12 text-white/20" />
                <p className="mt-3">{t('scan.noResults')}</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Stage: Inspect */}
      {stage === 'inspect' && selected && (
        <div className="mt-6 animate-fade-up">
          <div className="glass-strong overflow-hidden rounded-3xl">
            {/* Scanner area */}
            <div className="relative grid-bg flex flex-col items-center justify-center overflow-hidden border-b border-white/10 bg-gradient-to-br from-forest-900/50 to-[#0b1410] px-6 py-10">
              <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-eco-500/15 blur-3xl" />
              {scanning && (
                <>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="h-32 w-32 rounded-full border-2 border-eco-400/50 animate-pulse-ring" />
                  </div>
                  <div className="absolute inset-x-0 top-1/2 h-0.5 bg-gradient-to-r from-transparent via-eco-400 to-transparent shadow-glow" style={{ animation: 'scanline 1.8s ease-in-out infinite' }} />
                  <style>{`@keyframes scanline { 0%,100%{transform:translateY(-60px)} 50%{transform:translateY(60px)} }`}</style>
                </>
              )}
              <div className="relative flex h-28 w-28 items-center justify-center rounded-3xl transition-transform" style={{ background: `${selected.color}22`, color: selected.color, boxShadow: `0 0 40px -8px ${selected.color}66` }}>
                {(() => {
                  const Icon = selected.icon;
                  return <Icon className="h-14 w-14" strokeWidth={1.8} />;
                })()}
              </div>
              <h2 className="relative mt-5 text-xl font-bold text-white">{selected.name}</h2>
              <p className="relative text-sm text-white/50">{selected.nameEn} · {selected.category}</p>

              {scanning && (
                <p className="relative mt-4 flex items-center gap-2 text-sm font-semibold text-eco-300">
                  <span className="flex h-2 w-2 animate-pulse rounded-full bg-eco-400" />
                  {t('scan.scanning')}
                </p>
              )}
            </div>

            {/* Controls */}
            <div className="p-6">
              {!scanning && (
                <>
                  {/* Weight selector */}
                  <div>
                    <label className="flex items-center gap-2 text-sm font-semibold text-white/80">
                      <Scale className="h-4 w-4 text-eco-300" />
                      {t('scan.weight')}
                    </label>
                    <div className="mt-3 flex items-center gap-4">
                      <button
                        onClick={() => setWeight((w) => Math.max(0.1, +(w - 0.1).toFixed(2)))}
                        className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white transition-all hover:bg-white/10 active:scale-95"
                      >
                        <Minus className="h-5 w-5" />
                      </button>
                      <div className="flex-1 text-center">
                        <span className="text-3xl font-bold text-white tabular-nums">{weight.toFixed(2)}</span>
                        <span className="mr-1 text-sm text-white/50">{t('unit.kg')}</span>
                      </div>
                      <button
                        onClick={() => setWeight((w) => +(w + 0.1).toFixed(2))}
                        className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white transition-all hover:bg-white/10 active:scale-95"
                      >
                        <Plus className="h-5 w-5" />
                      </button>
                    </div>
                    <input
                      type="range"
                      min={0.1}
                      max={10}
                      step={0.1}
                      value={weight}
                      onChange={(e) => setWeight(+e.target.value)}
                      className="mt-4 w-full accent-eco-500"
                    />
                    <div className="mt-1 flex justify-between text-xs text-white/30">
                      <span>0.1 {t('unit.kg')}</span>
                      <span>10 {t('unit.kg')}</span>
                    </div>
                  </div>

                  {/* Estimated impact preview */}
                  <div className="mt-5 grid grid-cols-3 gap-3">
                    {(() => {
                      const impact = computeImpact(selected, weight);
                      return (
                        <>
                          <PreviewStat icon={Leaf} value={impact.co2Saved} unit="كجم CO₂" color="#4ade80" />
                          <PreviewStat icon={Droplets} value={impact.waterSaved} unit="لتر" color="#2bcda0" />
                          <PreviewStat icon={Zap} value={impact.energySaved} unit="kWh" color="#ffc94a" />
                        </>
                      );
                    })()}
                  </div>

                  {/* Decomposition + bin */}
                  <div className="mt-5 grid grid-cols-2 gap-3">
                    <InfoTile icon={Clock} label={t('scan.decomp')} value={formatDuration(selected.decompositionDays)} color="#f98e07" />
                    <InfoTile icon={Trash2} label={t('scan.bin')} value={selected.binColor} color="#4ade80" />
                  </div>

                  {/* Health warning */}
                  <div className="mt-5 overflow-hidden rounded-2xl border p-4" style={{
                    borderColor: selected.healthRisk === 'danger' ? '#ef444444' : selected.healthRisk === 'moderate' ? '#fbbf2444' : '#4ade8044',
                    background: selected.healthRisk === 'danger' ? '#ef444408' : selected.healthRisk === 'moderate' ? '#fbbf2408' : '#4ade8008',
                  }}>
                    <div className="flex items-center gap-2 text-sm font-bold" style={{
                      color: selected.healthRisk === 'danger' ? '#ef4444' : selected.healthRisk === 'moderate' ? '#fbbf24' : '#4ade80',
                    }}>
                      {selected.healthRisk === 'safe' ? <ShieldCheck className="h-4 w-4" /> : <AlertTriangle className="h-4 w-4" />}
                      {t('scan.healthWarning')}
                    </div>
                    <p className="mt-2 flex items-start gap-2 text-sm leading-relaxed text-white/70">
                      <Brain className="mt-0.5 h-4 w-4 shrink-0" style={{
                        color: selected.healthRisk === 'danger' ? '#ef4444' : selected.healthRisk === 'moderate' ? '#fbbf24' : '#4ade80',
                      }} />
                      {lang === 'ar' ? selected.healthWarning : selected.healthWarningEn}
                    </p>
                  </div>

                  {/* Two action buttons */}
                  <div className={`mt-5 grid gap-3 ${DANGEROUS_FOR_UPCYCLE.includes(selected.id) ? 'grid-cols-1' : 'sm:grid-cols-2'}`}>
                    {!DANGEROUS_FOR_UPCYCLE.includes(selected.id) && (
                      <button
                        onClick={() => { setActionChoice('upcycle'); setStage('result'); setLastRecord(lastRecord ?? { id: '0', materialId: selected.id, materialName: selected.name, weightKg: weight, co2Saved: 0, waterSaved: 0, energySaved: 0, score: 0, date: new Date().toISOString() }); }}
                        className="group relative flex flex-col items-start overflow-hidden rounded-2xl border border-eco-400/20 bg-gradient-to-br from-eco-400/8 to-transparent p-5 text-right transition-all hover:-translate-y-0.5 hover:border-eco-400/40"
                      >
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-eco-400/15 text-eco-300 ring-1 ring-eco-400/25 transition-transform group-hover:scale-110">
                          <Recycle className="h-5 w-5" strokeWidth={1.9} />
                        </div>
                        <h4 className="mt-3 text-sm font-bold text-white">{t('scan.upcycle')}</h4>
                        <p className="mt-1 text-xs leading-relaxed text-white/55">{t('scan.upcycleDesc')}</p>
                      </button>
                    )}
                    <button
                      onClick={() => { setActionChoice('dispose'); setStage('result'); setLastRecord(lastRecord ?? { id: '0', materialId: selected.id, materialName: selected.name, weightKg: weight, co2Saved: 0, waterSaved: 0, energySaved: 0, score: 0, date: new Date().toISOString() }); }}
                      className="group relative flex flex-col items-start overflow-hidden rounded-2xl border border-amber2-400/20 bg-gradient-to-br from-amber2-400/8 to-transparent p-5 text-right transition-all hover:-translate-y-0.5 hover:border-amber2-400/40"
                    >
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber2-400/15 text-amber2-200 ring-1 ring-amber2-400/25 transition-transform group-hover:scale-110">
                        <ShieldCheck className="h-5 w-5" strokeWidth={1.9} />
                      </div>
                      <h4 className="mt-3 text-sm font-bold text-white">{t('scan.dispose')}</h4>
                      <p className="mt-1 text-xs leading-relaxed text-white/55">{t('scan.disposeDesc')}</p>
                    </button>
                  </div>

                  {/* Actions */}
                  <div className="mt-6 flex gap-3">
                    <button onClick={() => setStage('select')} className="btn-ghost flex-1">
                      {t('scan.back')}
                    </button>
                    <button onClick={runScan} className="btn-primary flex-[2]">
                      <ScanLine className="h-5 w-5" />
                      {t('scan.runScan')}
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Stage: Result */}
      {stage === 'result' && selected && lastRecord && (
        <div className="mt-6 animate-fade-up">
          <div className="glass-strong overflow-hidden rounded-3xl">
            {/* Result header */}
            <div className="relative grid-bg flex flex-col items-center justify-center border-b border-white/10 bg-gradient-to-br from-forest-900/50 to-[#0b1410] px-6 py-8">
              <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-eco-500/20 blur-3xl" />
              <div className="relative flex items-center gap-4">
                <ProgressRing
                  value={recyclabilityMeta[selected.recyclability].score}
                  size={110}
                  stroke={10}
                  color={selected.color}
                  label={`${recyclabilityMeta[selected.recyclability].score}%`}
                  sublabel={t('scan.recyclability')}
                />
                <div className="text-right">
                  <h2 className="text-xl font-bold text-white">{selected.name}</h2>
                  <p className="text-sm text-white/50">{weight} كجم</p>
                  <div className="mt-2">
                    <RecyclabilityBadge level={selected.recyclability} />
                  </div>
                </div>
              </div>
            </div>

            {/* Score banner */}
            <div className="relative overflow-hidden border-b border-white/10 bg-gradient-to-l from-eco-500/15 via-eco-500/5 to-transparent px-6 py-5">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-eco-400 to-ocean-500 shadow-lg">
                  <Trophy className="h-7 w-7 text-eco-950" strokeWidth={2.2} />
                </div>
                <div className="flex-1">
                  <p className="text-xs font-semibold uppercase tracking-wider text-eco-300">{t('scan.scanScore')}</p>
                  <p className="text-3xl font-bold text-white tabular-nums">+{POINTS_PER_SCAN}</p>
                </div>
                <div className="flex items-center gap-1 rounded-full bg-eco-500/15 px-3 py-1.5 text-xs font-bold text-eco-300 ring-1 ring-eco-500/30">
                  <Star className="h-3.5 w-3.5 fill-eco-400 text-eco-400" />
                  {t('scan.ecoPoints')}
                </div>
              </div>
            </div>

            {/* Impact results */}
            <div className="p-6">
              <h3 className="font-bold text-white">{t('scan.impactSaved')}</h3>
              <div className="mt-3 grid grid-cols-3 gap-3">
                <ResultStat icon={Leaf} value={lastRecord.co2Saved} unit={t('unit.kg') + ' CO₂'} color="#4ade80" label={t('scan.co2Saved')} />
                <ResultStat icon={Droplets} value={lastRecord.waterSaved} unit={t('unit.liter')} color="#2bcda0" label={t('scan.waterSaved')} />
                <ResultStat icon={Zap} value={lastRecord.energySaved} unit="kWh" color="#ffc94a" label={t('scan.energySaved')} />
              </div>

              {/* Decomposition comparison */}
              <div className="mt-5 rounded-2xl border border-white/5 bg-white/[0.02] p-4">
                <div className="flex items-center gap-2 text-sm font-semibold text-white">
                  <Clock className="h-4 w-4 text-amber2-300" />
                  {t('scan.ifNotRecycled')}
                </div>
                <p className="mt-2 text-sm leading-relaxed text-white/60">
                  {t('scan.decompDesc')} <span className="font-bold text-amber2-300">{formatDuration(selected.decompositionDays)}</span> {t('scan.decompDesc2')}
                </p>
              </div>

              {/* Health warning */}
              <div className="mt-5 overflow-hidden rounded-2xl border p-4" style={{
                borderColor: selected.healthRisk === 'danger' ? '#ef444444' : selected.healthRisk === 'moderate' ? '#fbbf2444' : '#4ade8044',
                background: selected.healthRisk === 'danger' ? '#ef444408' : selected.healthRisk === 'moderate' ? '#fbbf2408' : '#4ade8008',
              }}>
                <div className="flex items-center gap-2 text-sm font-bold" style={{
                  color: selected.healthRisk === 'danger' ? '#ef4444' : selected.healthRisk === 'moderate' ? '#fbbf24' : '#4ade80',
                }}>
                  {selected.healthRisk === 'safe' ? <ShieldCheck className="h-4 w-4" /> : <AlertTriangle className="h-4 w-4" />}
                  {t('scan.healthWarning')}
                </div>
                <p className="mt-2 flex items-start gap-2 text-sm leading-relaxed text-white/70">
                  <Brain className="mt-0.5 h-4 w-4 shrink-0" style={{
                    color: selected.healthRisk === 'danger' ? '#ef4444' : selected.healthRisk === 'moderate' ? '#fbbf24' : '#4ade80',
                  }} />
                  {lang === 'ar' ? selected.healthWarning : selected.healthWarningEn}
                </p>
              </div>

              {/* Two-option choice */}
              {actionChoice === 'none' && (
                <div className="mt-6 animate-fade-up">
                  <h3 className="text-lg font-bold text-white">{t('scan.chooseAction')}</h3>
                  <p className="mt-1 text-sm text-white/50">{t('scan.chooseActionDesc')}</p>
                  <div className={`mt-4 grid gap-4 ${DANGEROUS_FOR_UPCYCLE.includes(selected.id) ? 'grid-cols-1' : 'sm:grid-cols-2'}`}>
                    {!DANGEROUS_FOR_UPCYCLE.includes(selected.id) && (
                      <button
                        onClick={() => setActionChoice('upcycle')}
                        className="group relative flex flex-col items-start overflow-hidden rounded-3xl border border-eco-400/20 bg-gradient-to-br from-eco-400/8 to-transparent p-6 text-right transition-all hover:-translate-y-1 hover:border-eco-400/40 hover:shadow-xl"
                      >
                        <div className="absolute -left-10 -top-10 h-32 w-32 rounded-full bg-eco-500/15 blur-3xl transition-opacity group-hover:opacity-100" />
                        <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-eco-400/15 text-eco-300 ring-1 ring-eco-400/25 transition-transform group-hover:scale-110">
                          <Recycle className="h-7 w-7" strokeWidth={1.9} />
                        </div>
                        <h4 className="relative mt-4 text-base font-bold text-white">{t('scan.upcycle')}</h4>
                        <p className="relative mt-1.5 text-sm leading-relaxed text-white/55">{t('scan.upcycleDesc')}</p>
                        <div className="relative mt-4 flex items-center gap-1.5 text-xs font-bold text-eco-300">
                          {t('scan.upcycle.ideas')}
                          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
                        </div>
                      </button>
                    )}

                    {/* Safe disposal option */}
                    <button
                      onClick={() => setActionChoice('dispose')}
                      className="group relative flex flex-col items-start overflow-hidden rounded-3xl border border-amber2-400/20 bg-gradient-to-br from-amber2-400/8 to-transparent p-6 text-right transition-all hover:-translate-y-1 hover:border-amber2-400/40 hover:shadow-xl"
                    >
                      <div className="absolute -left-10 -top-10 h-32 w-32 rounded-full bg-amber2-500/15 blur-3xl transition-opacity group-hover:opacity-100" />
                      <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-amber2-400/15 text-amber2-200 ring-1 ring-amber2-400/25 transition-transform group-hover:scale-110">
                        <ShieldCheck className="h-7 w-7" strokeWidth={1.9} />
                      </div>
                      <h4 className="relative mt-4 text-base font-bold text-white">{t('scan.dispose')}</h4>
                      <p className="relative mt-1.5 text-sm leading-relaxed text-white/55">{t('scan.disposeDesc')}</p>
                      <div className="relative mt-4 flex items-center gap-1.5 text-xs font-bold text-amber2-300">
                        {t('scan.dispose.findPoint')}
                        <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
                      </div>
                    </button>
                  </div>
                </div>
              )}

              {/* Upcycling view */}
              {actionChoice === 'upcycle' && (
                <div className="mt-6 animate-fade-up">
                  <div className="mb-4 flex items-center justify-between">
                    <div>
                      <h3 className="flex items-center gap-2 text-lg font-bold text-white">
                        <Recycle className="h-5 w-5 text-eco-300" />
                        {t('scan.upcycle.ideas')}
                      </h3>
                      <p className="mt-1 text-sm text-white/50">{t('scan.upcycle.ideasDesc')}</p>
                    </div>
                    <button
                      onClick={() => setActionChoice('none')}
                      className="flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs font-semibold text-white/60 transition-all hover:bg-white/10 hover:text-white"
                    >
                      <ArrowRight className="h-3.5 w-3.5 rotate-180" />
                      {t('scan.upcycle.backToOptions')}
                    </button>
                  </div>

                  <div className="grid gap-4">
                    {upcycleIdeas.map((idea) => (
                      <UpcycleCard
                        key={idea.id}
                        idea={idea}
                        isExpanded={expandedIdea === idea.id}
                        onToggle={() => setExpandedIdea(expandedIdea === idea.id ? null : idea.id)}
                        accentColor={selected.color}
                        lang={lang}
                        t={t}
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* Safe disposal view */}
              {actionChoice === 'dispose' && (
                <div className="mt-6 animate-fade-up">
                  <div className="mb-4 flex items-center justify-between">
                    <div>
                      <h3 className="flex items-center gap-2 text-lg font-bold text-white">
                        <ShieldCheck className="h-5 w-5 text-amber2-300" />
                        {t('scan.dispose')}
                      </h3>
                    </div>
                    {!DANGEROUS_FOR_UPCYCLE.includes(selected.id) && (
                      <button
                        onClick={() => setActionChoice('none')}
                        className="flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs font-semibold text-white/60 transition-all hover:bg-white/10 hover:text-white"
                      >
                        <ArrowRight className="h-3.5 w-3.5 rotate-180" />
                        {t('scan.dispose.backToOptions')}
                      </button>
                    )}
                  </div>

                  {/* Warning message */}
                  <div className={`rounded-2xl border p-5 ${DANGEROUS_FOR_UPCYCLE.includes(selected.id) ? 'border-red-500/30 bg-gradient-to-br from-red-500/12 to-red-500/3' : 'border-red-400/20 bg-gradient-to-br from-red-500/8 to-amber2-500/5'}`}>
                    <div className="flex items-start gap-3">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-red-500/15 text-red-300">
                        <AlertTriangle className="h-5 w-5" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold leading-relaxed text-white/80">{t('scan.dispose.warning')}</p>
                        {DANGEROUS_FOR_UPCYCLE.includes(selected.id) && (
                          <p className="mt-2 text-sm font-bold leading-relaxed text-red-300">{t('scan.dispose.dangerousMaterial')}</p>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Find collection point button */}
                  {!showCollectionPoints && (
                    <button
                      onClick={() => setShowCollectionPoints(true)}
                      className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber2-400 to-orange-400 px-4 py-3.5 text-sm font-bold text-[#321b18] transition-transform hover:scale-[1.01]"
                    >
                      <MapPin className="h-5 w-5" />
                      {t('scan.dispose.findPoint')}
                    </button>
                  )}

                  {/* Collection points list */}
                  {showCollectionPoints && (
                    <div className="mt-4 animate-fade-up">
                      <div className="mb-3 flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-amber2-300" />
                        <h4 className="text-sm font-bold text-white">{t('scan.dispose.collectionPoints')}</h4>
                      </div>
                      <p className="mb-3 text-xs text-white/40">{t('scan.dispose.collectionPointsDesc')}</p>

                      {matchedCollectionPoints.length > 0 ? (
                        <div className="grid gap-3">
                          {matchedCollectionPoints.map((cp) => (
                            <div
                              key={cp.id}
                              className="rounded-2xl border border-white/8 bg-white/[0.025] p-4 transition-all hover:border-white/15"
                            >
                              <div className="flex items-start gap-3">
                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber2-400/15 text-amber2-200">
                                  <MapPin className="h-5 w-5" />
                                </div>
                                <div className="min-w-0 flex-1">
                                  <h5 className="font-bold text-white">{lang === 'ar' ? cp.name : cp.nameEn}</h5>
                                  <p className="mt-1 flex items-center gap-1.5 text-sm text-white/55">
                                    <MapPin className="h-3.5 w-3.5 text-white/30" />
                                    {lang === 'ar' ? cp.address : cp.addressEn}
                                  </p>
                                  <div className="mt-2 flex flex-wrap gap-2">
                                    {cp.types.map((type) => (
                                      <span key={type} className="rounded-full bg-amber2-400/10 px-2 py-0.5 text-[11px] font-semibold text-amber2-200">
                                        {type}
                                      </span>
                                    ))}
                                  </div>
                                  <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                                    <p className="flex items-center gap-1.5 text-xs text-white/50">
                                      <Clock3 className="h-3.5 w-3.5 text-white/30" />
                                      {lang === 'ar' ? cp.hours : cp.hoursEn}
                                    </p>
                                    <p className="flex items-center gap-1.5 text-xs text-white/50">
                                      <Phone className="h-3.5 w-3.5 text-white/30" />
                                      {cp.phone}
                                    </p>
                                  </div>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="rounded-2xl border border-white/8 bg-white/[0.02] p-6 text-center">
                          <Package className="mx-auto h-10 w-10 text-white/20" />
                          <p className="mt-3 text-sm text-white/50">{t('scan.dispose.noPoints')}</p>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}

              {/* Actions */}
              <div className="mt-6 flex gap-3">
                <button onClick={reset} className="btn-ghost flex-1">
                  <ScanLine className="h-4 w-4" />
                  {t('scan.scanAnother')}
                </button>
                <button onClick={() => onNavigate('impact')} className="btn-primary flex-1">
                  {t('scan.viewImpact')}
                  <ArrowRight className="h-4 w-4 rotate-180" />
                </button>
              </div>

              {/* Close result */}
              <button
                onClick={reset}
                className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-white/5 bg-white/[0.02] py-2.5 text-sm font-medium text-white/50 transition-all hover:bg-white/5 hover:text-white/70"
              >
                <X className="h-4 w-4" />
                {t('scan.closeResult')}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function StepDot({ n, label, active, done }: { n: number; label: string; active: boolean; done: boolean }) {
  return (
    <div className="flex items-center gap-2">
      <div
        className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold transition-all ${
          done
            ? 'bg-eco-500 text-eco-950'
            : active
              ? 'bg-eco-500/20 text-eco-300 ring-2 ring-eco-500/40'
              : 'bg-white/5 text-white/40'
        }`}
      >
        {done ? <Check className="h-4 w-4" /> : n}
      </div>
      <span className={`hidden text-xs font-semibold sm:inline ${active || done ? 'text-white' : 'text-white/40'}`}>
        {label}
      </span>
    </div>
  );
}

function PreviewStat({ icon: Icon, value, unit, color }: { icon: typeof Leaf; value: number; unit: string; color: string }) {
  return (
    <div className="rounded-xl border border-white/5 bg-white/[0.02] p-3 text-center">
      <div className="mx-auto flex h-8 w-8 items-center justify-center rounded-lg" style={{ background: `${color}22`, color }}>
        <Icon className="h-4 w-4" />
      </div>
      <p className="mt-2 text-lg font-bold text-white tabular-nums">{value}</p>
      <p className="text-[10px] text-white/40">{unit}</p>
    </div>
  );
}

function ResultStat({ icon: Icon, value, unit, color, label }: { icon: typeof Leaf; value: number; unit: string; color: string; label: string }) {
  return (
    <div className="rounded-2xl border border-white/5 bg-white/[0.02] p-4 text-center">
      <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl" style={{ background: `${color}22`, color }}>
        <Icon className="h-5 w-5" />
      </div>
      <p className="mt-3 text-2xl font-bold text-white tabular-nums">{value}</p>
      <p className="text-xs text-white/50">{unit}</p>
      <p className="mt-1 text-[11px] text-white/35">{label}</p>
    </div>
  );
}

function InfoTile({ icon: Icon, label, value, color }: { icon: typeof Clock; label: string; value: string; color: string }) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-white/5 bg-white/[0.02] p-3.5">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg" style={{ background: `${color}22`, color }}>
        <Icon className="h-4 w-4" />
      </div>
      <div className="min-w-0">
        <p className="text-[11px] text-white/40">{label}</p>
        <p className="truncate text-sm font-semibold text-white">{value}</p>
      </div>
    </div>
  );
}

function UpcycleCard({
  idea,
  isExpanded,
  onToggle,
  accentColor,
  lang,
  t,
}: {
  idea: UpcycleIdea;
  isExpanded: boolean;
  onToggle: () => void;
  accentColor: string;
  lang: string;
  t: (k: string) => string;
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-white/8 bg-white/[0.02] transition-all hover:border-white/15">
      {/* Image placeholder + title */}
      <button onClick={onToggle} className="flex w-full items-center gap-4 p-4 text-right">
        {idea.image ? (
          <img
            src={idea.image}
            alt={lang === 'ar' ? idea.title : idea.titleEn}
            className="h-20 w-20 shrink-0 rounded-xl object-cover"
          />
        ) : (
          <div
            className="flex h-20 w-20 shrink-0 items-center justify-center rounded-xl"
            style={{ background: `${accentColor}12`, color: `${accentColor}88` }}
          >
            <ImageIcon className="h-8 w-8" />
          </div>
        )}

        <div className="min-w-0 flex-1">
          <h5 className="font-bold text-white">{lang === 'ar' ? idea.title : idea.titleEn}</h5>
          <p className="mt-1 text-sm leading-relaxed text-white/55">{lang === 'ar' ? idea.description : idea.descriptionEn}</p>
        </div>

        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/5 text-white/50">
          {isExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
        </div>
      </button>

      {/* Expanded details */}
      {isExpanded && (
        <div className="animate-fade-up border-t border-white/5 px-4 py-4">
          {/* Required materials */}
          <div>
            <h6 className="flex items-center gap-2 text-sm font-bold text-white">
              <Wrench className="h-4 w-4" style={{ color: accentColor }} />
              {t('scan.upcycle.requiredMaterials')}
            </h6>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {idea.materials.map((mat, i) => (
                <span
                  key={i}
                  className="rounded-full border px-3 py-1.5 text-sm"
                  style={{ borderColor: `${accentColor}30`, background: `${accentColor}0a`, color: '#ffffffaa' }}
                >
                  {mat}
                </span>
              ))}
            </div>
          </div>

          {/* Steps */}
          <div className="mt-5">
            <h6 className="flex items-center gap-2 text-sm font-bold text-white">
              <Lightbulb className="h-4 w-4 text-amber2-300" />
              {t('scan.upcycle.steps')}
            </h6>
            <ol className="mt-3 space-y-2.5">
              {(lang === 'ar' ? idea.steps : idea.stepsEn).map((step, i) => (
                <li key={i} className="flex items-start gap-3 rounded-xl bg-white/[0.02] px-3.5 py-2.5">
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
        </div>
      )}
    </div>
  );
}
