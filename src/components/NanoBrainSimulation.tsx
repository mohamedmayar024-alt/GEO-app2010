import { useMemo, useRef, useState } from 'react';
import type { PointerEvent, ReactNode } from 'react';
import { Activity, Brain, Clock, Flame, Focus, ShieldAlert, Sun, ZoomIn, ZoomOut } from 'lucide-react';
import bodyImage from './file_0000000083288210a2e83c931592c51c.png';

type DurationKey = 'lt2' | '2to5' | '6to15' | 'gt15';
type HeatKey = 'cold' | 'hot';
type Stage = 'idle' | 'stomach' | 'blood' | 'bbb' | 'brain';

interface DurationOption { key: DurationKey; label: string; weight: number }
interface StageDetail { label: string; color: string; effect: string; advice: string }
interface Particle { id: number; offset: number; group: number; radius: number; opacity: number }

const durationOptions: DurationOption[] = [
  { key: 'lt2', label: 'أقل من سنتين', weight: 1 },
  { key: '2to5', label: '2 - 5 سنوات', weight: 3 },
  { key: '6to15', label: '6 - 15 سنة', weight: 6 },
  { key: 'gt15', label: 'أكثر من 15 سنة', weight: 10 },
];

const heatOptions: { key: HeatKey; label: string; factor: number; icon: typeof Sun }[] = [
  { key: 'cold', label: 'استخدام عادي (بارد)', factor: 1, icon: Activity },
  { key: 'hot', label: 'تعرض للحرارة والشمس', factor: 2, icon: Flame },
];

const stageInfo: Record<Exclude<Stage, 'idle'>, StageDetail> = {
  stomach: { label: 'داخل الجهاز الهضمي', color: '#4ade80', effect: 'الجزيئات النانوية تبدأ بالامتصاص عبر جدار الأمعاء وتدخل مجرى الدم.', advice: 'قلل استخدام البلاستيك اليومي واشرب الماء من زجاجات زجاجية أو ستانلس لتقليل المدخول.' },
  blood: { label: 'في مجرى الدم', color: '#fbbf24', effect: 'تنتقل الجزيئات عبر الأوعية الدموية وتصل إلى أعضاء حساسة بما فيها الدماغ.', advice: 'توقف عن تسخين الطعام في علب بلاستيكية وابتعد عن تعرض العبوات للشمس.' },
  bbb: { label: 'اختراق حاجز الدم في الدماغ', color: '#fb923c', effect: 'الجزيئات النانوية تعبر الحاجز الدموي الدماغي وتدخل أنسجة الدماغ مباشرة.', advice: 'اترك العادة فوراً وراجع طبيباً مختصاً لتقييم حالتك ومنع المزيد من التراكم.' },
  brain: { label: 'تراكم في الخلايا العصبية', color: '#ef4444', effect: 'تراكم كثيف قد يرتبط بالالتهاب العصبي وتأثيرات محتملة على الذاكرة والتركيز.', advice: 'توقف تماماً عن كل مصادر البلاستيك الحراري وراجع طبيباً مختصاً فوراً لإجراء تقييم شامل.' },
};

const paths = [
  'M560 850 C 575 800 620 770 675 785 C 735 800 760 855 730 920 C 710 965 650 975 615 940 C 590 915 600 875 635 865 C 675 852 700 885 685 915',
  'M545 820 C 520 750 505 675 520 595 C 535 520 530 430 550 350 C 565 285 540 220 520 175',
  'M520 175 C 505 145 515 115 545 95 C 575 75 610 82 625 110 C 640 138 620 168 595 178',
  'M595 178 C 570 155 555 125 565 100 C 575 75 610 65 635 85 C 660 105 655 140 630 158',
];

const PARTICLES_PER_GROUP = 14;

function createParticles(groups: number[]): Particle[] {
  return groups.flatMap((group) => Array.from({ length: PARTICLES_PER_GROUP }, (_, index) => ({
    id: group * 100 + index,
    offset: ((index * 1.73 + group * 2.1) % PARTICLES_PER_GROUP) / PARTICLES_PER_GROUP,
    group,
    radius: 4 + ((index * 7 + group) % 5),
    opacity: 0.65 + ((index * 13) % 30) / 100,
  })));
}

function scoreToStage(score: number): Stage {
  if (score === 0) return 'idle';
  if (score <= 3) return 'stomach';
  if (score <= 6) return 'blood';
  if (score <= 12) return 'bbb';
  return 'brain';
}

export function NanoBrainSimulation() {
  const [duration, setDuration] = useState<DurationKey | null>(null);
  const [heat, setHeat] = useState<HeatKey | null>(null);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const dragRef = useRef<{ startX: number; startY: number; panX: number; panY: number } | null>(null);

  const score = useMemo(() => {
    if (!duration || !heat) return 0;
    const durationOption = durationOptions.find((option) => option.key === duration);
    const heatOption = heatOptions.find((option) => option.key === heat);
    return (durationOption?.weight ?? 0) * (heatOption?.factor ?? 0);
  }, [duration, heat]);

  const stage = scoreToStage(score);
  const activeGroups = stage === 'idle' ? [] : stage === 'stomach' ? [0] : stage === 'blood' ? [0, 1] : stage === 'bbb' ? [0, 1, 2] : [0, 1, 2, 3];
  const particles = useMemo(() => createParticles(activeGroups), [activeGroups.join(',')]);
  const stageDetail = stage === 'idle' ? null : stageInfo[stage];

  const zoomIn = () => setZoom((value) => Math.min(3.5, value + 0.4));
  const zoomOut = () => setZoom((value) => Math.max(0.6, value - 0.4));
  const focusBrain = () => { setZoom(2.4); setPan({ x: -280, y: 150 }); };
  const reset = () => { setZoom(1); setPan({ x: 0, y: 0 }); };

  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    dragRef.current = { startX: event.clientX, startY: event.clientY, panX: pan.x, panY: pan.y };
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    if (!dragRef.current) return;
    setPan({ x: dragRef.current.panX + event.clientX - dragRef.current.startX, y: dragRef.current.panY + event.clientY - dragRef.current.startY });
  }

  function onPointerUp() { dragRef.current = null; }

  return (
    <section className="mt-8 glass-strong overflow-hidden rounded-3xl">
      <div className="border-b border-white/10 px-6 py-5">
        <div className="flex items-center gap-2">
          <Brain className="h-5 w-5 text-amber2-300" />
          <div>
            <h3 className="text-xl font-bold text-white">محاكاة تسلل النانو بلاستيك للدماغ</h3>
            <p className="mt-1 text-sm text-white/50">اختر مدة العادة وطريقة الاستخدام لترى كيف تتراكم الجزيئات في جسمك</p>
          </div>
        </div>
      </div>

      <div className="grid gap-5 p-5 md:grid-cols-[1fr_1.3fr] md:p-6">
        <div className="space-y-5">
          <div>
            <p className="mb-2 flex items-center gap-1.5 text-sm font-semibold text-white/80"><Clock className="h-4 w-4 text-eco-300" />منذ متى وأنت مستمر على هذه العادة؟</p>
            <div className="grid grid-cols-2 gap-2">
              {durationOptions.map((option) => (
                <button key={option.key} onClick={() => setDuration(option.key)} className={`rounded-xl border px-3 py-2.5 text-sm font-bold transition-all ${duration === option.key ? 'border-eco-400/60 bg-eco-500/15 text-eco-300' : 'border-white/10 bg-white/[0.03] text-white/60 hover:border-white/20 hover:text-white'}`}>
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-2 flex items-center gap-1.5 text-sm font-semibold text-white/80"><Sun className="h-4 w-4 text-amber2-300" />طريقة الاستخدام؟</p>
            <div className="grid grid-cols-2 gap-2">
              {heatOptions.map((option) => {
                const Icon = option.icon;
                return <button key={option.key} onClick={() => setHeat(option.key)} className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-sm font-bold transition-all ${heat === option.key ? 'border-amber2-400/60 bg-amber2-500/15 text-amber2-300' : 'border-white/10 bg-white/[0.03] text-white/60 hover:border-white/20 hover:text-white'}`}><Icon className="h-4 w-4" />{option.label}</button>;
              })}
            </div>
          </div>

          {score > 0 && stageDetail && <div className="rounded-2xl border p-4" style={{ borderColor: `${stageDetail.color}55`, background: `${stageDetail.color}0d` }}>
            <div className="flex items-center justify-between"><span className="text-xs font-semibold text-white/50">مؤشر الخطر التقديري</span><span className="text-2xl font-extrabold tabular-nums" style={{ color: stageDetail.color }}>{score}</span></div>
            <div className="mt-2 flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full" style={{ background: stageDetail.color, boxShadow: `0 0 10px ${stageDetail.color}` }} /><p className="text-sm font-bold" style={{ color: stageDetail.color }}>{stageDetail.label}</p></div>
          </div>}
        </div>

        <div className="relative">
          <div className="absolute left-3 top-3 z-10 flex gap-1.5">
            <ZoomBtn onClick={zoomIn} label="تكبير"><ZoomIn className="h-4 w-4" /></ZoomBtn>
            <ZoomBtn onClick={zoomOut} label="تصغير"><ZoomOut className="h-4 w-4" /></ZoomBtn>
            <ZoomBtn onClick={focusBrain} label="تركيز على الدماغ"><Focus className="h-4 w-4" /></ZoomBtn>
            {zoom !== 1 && <ZoomBtn onClick={reset} label="إعادة"><Brain className="h-4 w-4" /></ZoomBtn>}
          </div>

          <div className="relative h-[440px] overflow-hidden rounded-2xl border border-white/10 bg-black md:h-[520px]" onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={onPointerUp} onPointerLeave={onPointerUp} style={{ cursor: dragRef.current ? 'grabbing' : 'grab' }}>
            <svg viewBox="0 0 1024 1280" className="h-full w-full touch-none select-none" preserveAspectRatio="xMidYMid meet" aria-label="محاكاة انتقال جزيئات النانو بلاستيك داخل الجسم">
              <defs>
                <filter id="nanoParticleGlow" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="5" result="blur" /><feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
                <filter id="nanoImageGlow" x="-20%" y="-20%" width="140%" height="140%"><feColorMatrix type="saturate" values="1.15" /></filter>
                {['#4ade80', '#fbbf24', '#fb923c', '#ef4444'].map((color, index) => <radialGradient key={color} id={`nanoGradient${index}`} cx="35%" cy="35%" r="65%"><stop offset="0%" stopColor="#ffffff" /><stop offset="28%" stopColor={color} /><stop offset="100%" stopColor={color} stopOpacity="0.2" /></radialGradient>)}
              </defs>

              <g transform={`translate(${pan.x} ${pan.y}) scale(${zoom})`}>
                <image href={bodyImage} x="0" y="0" width="1024" height="1280" preserveAspectRatio="xMidYMid slice" filter="url(#nanoImageGlow)" />
                {particles.map((particle) => {
                  const color = ['#4ade80', '#fbbf24', '#fb923c', '#ef4444'][particle.group];
                  return <g key={particle.id} opacity={particle.opacity}>
                    <circle r={particle.radius * 2.5} fill={color} opacity="0.16" filter="url(#nanoParticleGlow)"><animateMotion dur={`${5.5 - particle.group * 0.7}s`} repeatCount="indefinite" path={paths[particle.group]} begin={`${particle.offset * 5.5}s`} /></circle>
                    <circle r={particle.radius} fill={`url(#nanoGradient${particle.group})`} filter="url(#nanoParticleGlow)"><animateMotion dur={`${5.5 - particle.group * 0.7}s`} repeatCount="indefinite" path={paths[particle.group]} begin={`${particle.offset * 5.5}s`} /></circle>
                    <circle r={particle.radius * 0.32} fill="white" opacity="0.85"><animateMotion dur={`${5.5 - particle.group * 0.7}s`} repeatCount="indefinite" path={paths[particle.group]} begin={`${particle.offset * 5.5}s`} /></circle>
                  </g>;
                })}
              </g>
            </svg>

            {stage === 'idle' && <div className="pointer-events-none absolute inset-0 flex items-center justify-center"><p className="rounded-xl bg-black/65 px-4 py-2 text-sm text-white/65 backdrop-blur-sm">اختر الإجابات لبدء المحاكاة</p></div>}
          </div>
          <p className="mt-2 text-center text-[11px] text-white/30">اسحب الصورة للتحريك • استخدم أزرار التكبير لرؤية التفاصيل</p>
        </div>
      </div>

      {stageDetail && <div className="border-t border-white/10 p-6"><div className="rounded-2xl border p-5" style={{ borderColor: `${stageDetail.color}33`, background: `${stageDetail.color}08` }}><div className="flex items-start gap-3"><div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl" style={{ background: `${stageDetail.color}1a`, color: stageDetail.color }}><ShieldAlert className="h-5 w-5" /></div><div className="min-w-0 flex-1"><h4 className="font-bold text-white">{stageDetail.label}</h4><p className="mt-1.5 text-sm leading-relaxed text-white/65">{stageDetail.effect}</p><div className="mt-3 rounded-xl border border-eco-400/15 bg-eco-400/5 p-3"><p className="text-xs font-bold text-eco-200">نصيحة وقائية</p><p className="mt-1 text-sm leading-relaxed text-white/60">{stageDetail.advice}</p></div></div></div><p className="mt-4 border-t border-white/5 pt-3 text-[10px] leading-relaxed text-white/30">مؤشر توعوي مبني على أبحاث جامعة نبراسكا (2023) وجامعة فيينا الطبية (2023) لتوضيح آلية التراكم الحيوي، وليس قياسًا أو تشخيصًا طبيًا.</p></div></div>}
    </section>
  );
}

function ZoomBtn({ onClick, label, children }: { onClick: () => void; label: string; children: ReactNode }) {
  return <button onClick={onClick} aria-label={label} title={label} className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-black/55 text-white/80 backdrop-blur-sm transition-all hover:bg-white/10 hover:text-white active:scale-90">{children}</button>;
}
