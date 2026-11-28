import { useState } from 'react';
import { CheckCircle2, HeartHandshake, Lock, Sprout, Ticket, X, type LucideIcon } from 'lucide-react';
import { useWallet } from '@/wallet/WalletContext';
import { rewards, type Reward, type RewardKind } from '@/data/rewards';
import type { Redemption } from '@/data/walletRules';

const kindMeta: Record<RewardKind, { icon: LucideIcon; color: string }> = {
  coupon: { icon: Ticket, color: '#fbbf24' },
  donation: { icon: HeartHandshake, color: '#38bdf8' },
  tree: { icon: Sprout, color: '#4ade80' },
};

interface ActiveRedemption {
  reward: Reward;
  redemption?: Redemption;
}

export function RewardStore() {
  const { wallet, redeem } = useWallet();
  const [active, setActive] = useState<ActiveRedemption | null>(null);

  function confirm(reward: Reward) {
    const redemption = redeem(reward);
    if (redemption) setActive({ reward, redemption });
  }

  return (
    <section>
      <div className="mb-3">
        <h3 className="text-lg font-bold text-white">متجر الاستبدال</h3>
        <p className="mt-0.5 text-sm text-white/50">استبدل نقاطك بمكافآت حقيقية للبيئة أو لك</p>
      </div>

      <div className="grid gap-3 md:grid-cols-3">
        {rewards.map((reward) => {
          const { icon: Icon, color } = kindMeta[reward.kind];
          const affordable = wallet.balance >= reward.cost;
          const missing = reward.cost - wallet.balance;
          return (
            <div key={reward.id} className="glass flex flex-col rounded-2xl p-5">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl" style={{ background: `${color}22`, color }}>
                <Icon className="h-5 w-5" />
              </div>
              <h4 className="mt-3 font-bold text-white">{reward.title}</h4>
              <p className="mt-1 flex-1 text-sm leading-relaxed text-white/55">{reward.description}</p>
              <div className="mt-4 flex items-center justify-between gap-2">
                <span className="text-sm font-extrabold tabular-nums" style={{ color }}>{reward.cost.toLocaleString('ar')} نقطة</span>
                <button
                  onClick={() => setActive({ reward })}
                  disabled={!affordable}
                  className="flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold transition-all disabled:cursor-not-allowed disabled:opacity-50"
                  style={affordable ? { background: color, color: '#0b1410' } : { background: 'rgba(255,255,255,0.05)', color: 'rgba(255,255,255,0.5)' }}
                >
                  {!affordable && <Lock className="h-3.5 w-3.5" />}
                  {affordable ? 'استبدل' : `تحتاج ${missing.toLocaleString('ar')} نقطة`}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {active && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setActive(null)} />
          <div className="relative w-full max-w-md animate-fade-up rounded-3xl border border-white/10 bg-[#0f1d14] p-6 shadow-2xl">
            <button
              onClick={() => setActive(null)}
              aria-label="إغلاق"
              className="absolute left-4 top-4 flex h-8 w-8 items-center justify-center rounded-lg text-white/40 transition-all hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            {active.redemption ? (
              <div className="flex flex-col items-center text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-eco-500/15">
                  <CheckCircle2 className="h-7 w-7 text-eco-300" />
                </div>
                <h3 className="mt-4 text-lg font-bold text-white">تم الاستبدال</h3>
                <p className="mt-2 text-sm text-white/60">{active.reward.title}</p>
                <div className="mt-4 w-full rounded-xl border border-dashed border-eco-400/40 bg-eco-400/5 p-4">
                  <p className="text-[11px] font-semibold text-white/50">الرقم المرجعي</p>
                  <p className="mt-1 font-mono text-xl font-extrabold tracking-widest text-eco-300">{active.redemption.code}</p>
                </div>
                <button onClick={() => setActive(null)} className="btn-primary mt-5 w-full justify-center">
                  تم
                </button>
              </div>
            ) : (
              <div className="flex flex-col items-center text-center">
                <h3 className="mt-2 text-lg font-bold text-white">تأكيد الاستبدال</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/60">
                  سيتم خصم {active.reward.cost.toLocaleString('ar')} نقطة من رصيدك مقابل {active.reward.title}. هل تريد المتابعة؟
                </p>
                <div className="mt-5 flex w-full gap-3">
                  <button onClick={() => setActive(null)} className="btn-ghost flex-1">
                    إلغاء
                  </button>
                  <button onClick={() => confirm(active.reward)} className="btn-primary flex-[2] justify-center">
                    نعم، استبدل
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
