import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { POINTS_PER_SCAN } from '@/data/materials';
import type { Reward } from '@/data/rewards';
import {
  CALCULATOR_POINTS,
  READ_POINTS,
  earnBonus,
  earnDaily,
  localDateKey,
  normalizeWallet,
  recordSection,
  recordVisit,
  settleWeeklyChallenges,
  spend,
  weekKey,
  type InfoSectionId,
  type Redemption,
  type WalletState,
} from '@/data/walletRules';

const WALLET_KEY = 'geo_wallet_v1';
const CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

interface Clock {
  today: string;
  week: string;
}

type Change = (state: WalletState, clock: Clock) => WalletState;

interface WalletContextValue {
  wallet: WalletState;
  earnScan: () => void;
  recordCalculation: () => void;
  recordReading: (key: string) => void;
  recordInfoVisit: (section: InfoSectionId) => void;
  redeem: (reward: Reward) => Redemption | null;
}

const WalletContext = createContext<WalletContextValue | null>(null);

function currentClock(): Clock {
  const now = new Date();
  return { today: localDateKey(now), week: weekKey(now) };
}

function advance(state: WalletState, clock: Clock): WalletState {
  return settleWeeklyChallenges(recordVisit(state, clock.today), clock.today, clock.week);
}

function loadWallet(): WalletState {
  const clock = currentClock();
  let raw: unknown = null;
  try {
    raw = JSON.parse(localStorage.getItem(WALLET_KEY) ?? 'null');
  } catch {
    raw = null;
  }
  return advance(normalizeWallet(raw, clock.today, clock.week), clock);
}

function makeRedemptionCode(): string {
  let code = '';
  for (let i = 0; i < 6; i++) {
    code += CODE_CHARS[Math.floor(Math.random() * CODE_CHARS.length)];
  }
  return `GEO-${code}`;
}

export function WalletProvider({ children }: { children: ReactNode }) {
  const [wallet, setWallet] = useState<WalletState>(loadWallet);

  useEffect(() => {
    try {
      localStorage.setItem(WALLET_KEY, JSON.stringify(wallet));
    } catch {
      /* storage may be unavailable; the wallet still works for this session */
    }
  }, [wallet]);

  const update = useCallback((change: Change) => {
    setWallet((prev) => {
      const clock = currentClock();
      return advance(change(prev, clock), clock);
    });
  }, []);

  const earnScan = useCallback(
    () => update((s) => earnBonus(s, POINTS_PER_SCAN)),
    [update],
  );

  const recordCalculation = useCallback(
    () => update((s, { today }) => earnDaily(s, 'calc', CALCULATOR_POINTS, today).state),
    [update],
  );

  const recordReading = useCallback(
    (key: string) => update((s, { today }) => earnDaily(s, `read:${key}`, READ_POINTS, today).state),
    [update],
  );

  const recordInfoVisit = useCallback(
    (section: InfoSectionId) =>
      update((s, { today, week }) => recordSection(earnDaily(s, `read:${section}`, READ_POINTS, today).state, section, week)),
    [update],
  );

  const redeem = useCallback(
    (reward: Reward): Redemption | null => {
      if (wallet.balance < reward.cost) return null;
      const redemption: Redemption = {
        id: `${Date.now()}`,
        rewardId: reward.id,
        cost: reward.cost,
        code: makeRedemptionCode(),
        date: new Date().toISOString(),
      };
      update((s) => spend(s, reward.cost, redemption) ?? s);
      return redemption;
    },
    [wallet.balance, update],
  );

  const value = useMemo(
    () => ({ wallet, earnScan, recordCalculation, recordReading, recordInfoVisit, redeem }),
    [wallet, earnScan, recordCalculation, recordReading, recordInfoVisit, redeem],
  );

  return <WalletContext.Provider value={value}>{children}</WalletContext.Provider>;
}

export function useWallet(): WalletContextValue {
  const ctx = useContext(WalletContext);
  if (!ctx) throw new Error('useWallet must be used within WalletProvider');
  return ctx;
}
