import { BookOpen, Calculator, Coins, Flame, Layers, Recycle, ScanLine, Ticket, Wallet, type LucideIcon } from 'lucide-react';
import { useWallet } from '@/wallet/WalletContext';
import { RewardStore } from '@/components/RewardStore';
import { POINTS_PER_SCAN } from '@/data/materials';
import { findReward } from '@/data/rewards';
import {
  CALCULATOR_POINTS,
  DAILY_POINTS_LIMIT,
  READ_POINTS,
  SECTIONS_GOAL,
  SECTIONS_REWARD,
  STREAK_DAYS_GOAL,
  STREAK_REWARD,
  currentStreak,
  localDateKey,
} from '@/data/walletRules';

export function WalletPage() {
  const { wallet } = useWallet();
  const today = localDateKey();
  const dailyUsed = wallet.day.date === today ? wallet.day.earned : 0;
  const dailyPct = Math.min(100, Math.round((dailyUsed / DAILY_POINTS_LIMIT) * 100));
  const streak = Math.min(STREAK_DAYS_GOAL, currentStreak(wallet.visitDays, today));
  const sectionsDone = Math.min(SECTIONS_GOAL, wallet.week.sections.length);

  return (
    <div className="mx-auto max-w-5xl space-y-6 px-4 py-6 md:px-6 md:py-10">
      <section className="relative overflow-hidden rounded-3xl border border-eco-400/20 bg-gradient-to-br from-eco-500/15 via-white/[0.03] to-ocean-500/10 p-6 md:p-8">
        <div className="pointer-events-none absolute -left-16 -top-16 h-56 w-56 rounded-full bg-eco-400/15 blur-3xl" />
        <div className="relative flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-eco-400 to-ocean-500 shadow-lg shadow-eco-500/20">
              <Wallet className="h-8 w-8 text-eco-950" strokeWidth={2.3} />
            </div>
            <div>
              <span className="inline-block rounded-full border border-eco-400/30 bg-eco-400/10 px-2.5 py-0.5 text-[11px] font-bold tracking-wide text-eco-300">GEO WALLET</span>
              <h1 className="mt-1.5 text-3xl font-extrabold text-white md:text-4xl">المحفظة الرقمية</h1>
            </div>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-white/60 md:text-end">
            محفظتك تجمع نقاط كل عادة بيئية تقوم بها في GEO، ثم تستبدلها بمكافآت حقيقية للبيئة أو لك.
          </p>
        </div>

        <ol className="relative mt-6 grid gap-3 md:grid-cols-3">
          <HowStep n={1} icon={ScanLine} title="اجمع النقاط" text="افحص المواد، واستخدم الحاسبة، واقرأ الأقسام." />
          <HowStep n={2} icon={Flame} title="أكمل التحديات" text="تحديات أسبوعية تمنحك نقاطاً إضافية." />
          <HowStep n={3} icon={Ticket} title="استبدل مكافآتك" text="كوبونات، تبرعات، وأشجار رقمية." />
        </ol>
      </section>

      <section className="glass-strong grid gap-4 rounded-3xl p-6 md:grid-cols-2">
        <div>
          <p className="text-xs font-semibold text-white/50">رصيدك الحالي</p>
          <p className="mt-1 text-5xl font-extrabold tabular-nums text-eco-300">{wallet.balance.toLocaleString('ar')}</p>
          <p className="mt-1 text-sm text-white/50">نقطة قابلة للاستبدال</p>
        </div>
        <div className="flex flex-col justify-center gap-1 md:items-end md:text-end">
          <p className="text-xs font-semibold text-white/50">إجمالي ما كسبته</p>
          <p className="text-2xl font-bold tabular-nums text-white">{wallet.lifetimeEarned.toLocaleString('ar')} نقطة</p>
        </div>
      </section>

      <section className="glass rounded-2xl p-5">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h3 className="font-bold text-white">الحد اليومي</h3>
            <p className="mt-0.5 text-xs text-white/50">أقصى ما تكسبه يومياً من الحاسبة والقراءة</p>
          </div>
          <span className="text-sm font-extrabold tabular-nums text-amber2-300">
            {dailyUsed} / {DAILY_POINTS_LIMIT}
          </span>
        </div>
        <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-white/5">
          <div className="h-full rounded-full bg-gradient-to-r from-eco-500 to-amber2-400 transition-all duration-500" style={{ width: `${dailyPct}%` }} />
        </div>
        {dailyUsed >= DAILY_POINTS_LIMIT && (
          <p className="mt-2 text-xs text-amber2-300">وصلت للحد اليومي. عد غداً لتكسب نقاطاً جديدة.</p>
        )}
        <ul className="mt-4 grid gap-2 text-sm text-white/65 sm:grid-cols-3">
          <EarnRow icon={Recycle} label="فحص مادة" points={POINTS_PER_SCAN} />
          <EarnRow icon={Calculator} label="استخدام الحاسبة (مرة يومياً)" points={CALCULATOR_POINTS} />
          <EarnRow icon={BookOpen} label="قراءة قسم أو معلومة (لكل عنصر يومياً)" points={READ_POINTS} />
        </ul>
      </section>

      <section>
        <h3 className="mb-3 text-lg font-bold text-white">تحديات الأسبوع</h3>
        <div className="grid gap-3 md:grid-cols-2">
          <ChallengeCard
            icon={Flame}
            color="#fb923c"
            title={`سجّل دخولك ${STREAK_DAYS_GOAL} أيام متتالية`}
            progress={`${streak} / ${STREAK_DAYS_GOAL} يوم`}
            pct={(streak / STREAK_DAYS_GOAL) * 100}
            reward={STREAK_REWARD}
            done={wallet.week.streakClaimed}
          />
          <ChallengeCard
            icon={Layers}
            color="#38bdf8"
            title={`اقرأ ${SECTIONS_GOAL} أقسام مختلفة`}
            progress={`${sectionsDone} / ${SECTIONS_GOAL} أقسام`}
            pct={(sectionsDone / SECTIONS_GOAL) * 100}
            reward={SECTIONS_REWARD}
            done={wallet.week.sectionsClaimed}
          />
        </div>
      </section>

      <RewardStore />

      {wallet.redemptions.length > 0 && (
        <section>
          <h3 className="mb-3 text-lg font-bold text-white">سجل الاستبدال</h3>
          <ul className="glass divide-y divide-white/5 overflow-hidden rounded-2xl">
            {wallet.redemptions.map((r) => (
              <li key={r.id} className="flex items-center justify-between gap-3 px-4 py-3">
                <div className="flex items-center gap-3">
                  <Coins className="h-4 w-4 shrink-0 text-amber2-300" />
                  <div>
                    <p className="text-sm font-semibold text-white">{findReward(r.rewardId)?.title ?? 'مكافأة'}</p>
                    <p className="font-mono text-xs text-white/40">{r.code}</p>
                  </div>
                </div>
                <div className="text-end">
                  <p className="text-sm font-bold text-white/70">-{r.cost.toLocaleString('ar')}</p>
                  <p className="text-xs text-white/40">{new Date(r.date).toLocaleDateString('ar', { day: 'numeric', month: 'short' })}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}

function HowStep({ n, icon: Icon, title, text }: { n: number; icon: LucideIcon; title: string; text: string }) {
  return (
    <li className="flex items-start gap-3 rounded-2xl border border-white/8 bg-white/[0.03] p-4">
      <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-eco-500/15 text-eco-300">
        <Icon className="h-5 w-5" />
        <span className="absolute -end-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-eco-400 text-[11px] font-extrabold text-eco-950">{n}</span>
      </div>
      <div className="min-w-0">
        <p className="font-bold text-white">{title}</p>
        <p className="mt-0.5 text-xs leading-relaxed text-white/55">{text}</p>
      </div>
    </li>
  );
}

function EarnRow({ icon: Icon, label, points }: { icon: LucideIcon; label: string; points: number }) {
  return (
    <li className="flex items-center gap-2.5 rounded-xl border border-white/8 bg-white/[0.025] px-3 py-2.5">
      <Icon className="h-4 w-4 shrink-0 text-eco-300" />
      <span className="flex-1 text-xs leading-snug">{label}</span>
      <span className="text-xs font-extrabold text-eco-300">+{points}</span>
    </li>
  );
}

function ChallengeCard({
  icon: Icon, color, title, progress, pct, reward, done,
}: { icon: LucideIcon; color: string; title: string; progress: string; pct: number; reward: number; done: boolean }) {
  return (
    <div className="glass rounded-2xl p-5">
      <div className="flex items-start gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl" style={{ background: `${color}22`, color }}>
          <Icon className="h-5 w-5" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="font-bold text-white">{title}</p>
          <p className="mt-0.5 text-xs text-white/50">المكافأة: +{reward} نقطة</p>
        </div>
        <span className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${done ? 'bg-eco-500/15 text-eco-300' : 'bg-white/5 text-white/50'}`}>
          {done ? 'مكتمل' : 'جارٍ'}
        </span>
      </div>
      <div className="mt-4 flex justify-between text-xs text-white/50">
        <span>التقدم</span>
        <span className="font-semibold tabular-nums text-white/70">{progress}</span>
      </div>
      <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-white/5">
        <div className="h-full rounded-full transition-all duration-500" style={{ width: `${Math.min(100, pct)}%`, background: color }} />
      </div>
    </div>
  );
}
