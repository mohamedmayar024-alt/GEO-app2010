export const DAILY_POINTS_LIMIT = 10;
export const CALCULATOR_POINTS = 3;
export const READ_POINTS = 1;
export const STREAK_DAYS_GOAL = 7;
export const STREAK_REWARD = 20;
export const SECTIONS_GOAL = 3;
export const SECTIONS_REWARD = 15;

export const INFO_SECTION_IDS = ['neuro', 'marine', 'impact', 'about'] as const;
export type InfoSectionId = (typeof INFO_SECTION_IDS)[number];

export interface Redemption {
  id: string;
  rewardId: string;
  cost: number;
  code: string;
  date: string;
}

export interface WalletState {
  balance: number;
  lifetimeEarned: number;
  day: { date: string; earned: number; keys: string[] };
  visitDays: string[];
  week: { key: string; sections: string[]; streakClaimed: boolean; sectionsClaimed: boolean };
  redemptions: Redemption[];
}

export interface EarnResult {
  state: WalletState;
  awarded: number;
}

export function localDateKey(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function weekKey(date: Date = new Date()): string {
  const monday = new Date(date);
  const offset = (monday.getDay() + 6) % 7;
  monday.setDate(monday.getDate() - offset);
  return localDateKey(monday);
}

export function createWallet(today: string, week: string): WalletState {
  return {
    balance: 0,
    lifetimeEarned: 0,
    day: { date: today, earned: 0, keys: [] },
    visitDays: [],
    week: { key: week, sections: [], streakClaimed: false, sectionsClaimed: false },
    redemptions: [],
  };
}

export function normalizeWallet(raw: unknown, today: string, week: string): WalletState {
  const fallback = createWallet(today, week);
  if (!raw || typeof raw !== 'object') return fallback;
  const w = raw as Partial<WalletState>;
  const num = (v: unknown) => (typeof v === 'number' && Number.isFinite(v) && v >= 0 ? v : 0);
  const strs = (v: unknown) => (Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string') : []);
  const day = w.day && w.day.date === today
    ? { date: today, earned: num(w.day.earned), keys: strs(w.day.keys) }
    : fallback.day;
  const storedWeek = w.week && w.week.key === week ? w.week : null;
  return {
    balance: num(w.balance),
    lifetimeEarned: num(w.lifetimeEarned),
    day,
    visitDays: strs(w.visitDays).slice(-60),
    week: storedWeek
      ? { key: week, sections: strs(storedWeek.sections), streakClaimed: !!storedWeek.streakClaimed, sectionsClaimed: !!storedWeek.sectionsClaimed }
      : fallback.week,
    redemptions: Array.isArray(w.redemptions) ? w.redemptions : [],
  };
}

export function earnDaily(state: WalletState, key: string, amount: number, today: string): EarnResult {
  const day = state.day.date === today ? state.day : { date: today, earned: 0, keys: [] };
  if (day.keys.includes(key)) return { state, awarded: 0 };
  const awarded = Math.max(0, Math.min(amount, DAILY_POINTS_LIMIT - day.earned));
  const next: WalletState = {
    ...state,
    balance: state.balance + awarded,
    lifetimeEarned: state.lifetimeEarned + awarded,
    day: { date: today, earned: day.earned + awarded, keys: [...day.keys, key] },
  };
  return { state: next, awarded };
}

export function earnBonus(state: WalletState, amount: number): WalletState {
  return { ...state, balance: state.balance + amount, lifetimeEarned: state.lifetimeEarned + amount };
}

export function recordVisit(state: WalletState, today: string): WalletState {
  if (state.visitDays.includes(today)) return state;
  return { ...state, visitDays: [...state.visitDays, today].slice(-60) };
}

export function currentStreak(visitDays: string[], today: string): number {
  const days = new Set(visitDays);
  let streak = 0;
  const cursor = new Date(`${today}T12:00:00`);
  while (days.has(localDateKey(cursor))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

export function recordSection(state: WalletState, section: InfoSectionId, week: string): WalletState {
  const current = state.week.key === week ? state.week : createWallet(state.day.date, week).week;
  if (current.sections.includes(section)) return { ...state, week: current };
  return { ...state, week: { ...current, sections: [...current.sections, section] } };
}

export function isInfoSection(page: string): page is InfoSectionId {
  return (INFO_SECTION_IDS as readonly string[]).includes(page);
}

export function settleWeeklyChallenges(state: WalletState, today: string, week: string): WalletState {
  let next: WalletState = state.week.key === week ? state : { ...state, week: createWallet(today, week).week };
  const streak = currentStreak(next.visitDays, today);
  if (streak >= STREAK_DAYS_GOAL && !next.week.streakClaimed) {
    next = earnBonus(next, STREAK_REWARD);
    next = { ...next, week: { ...next.week, streakClaimed: true } };
  }
  if (next.week.sections.length >= SECTIONS_GOAL && !next.week.sectionsClaimed) {
    next = earnBonus(next, SECTIONS_REWARD);
    next = { ...next, week: { ...next.week, sectionsClaimed: true } };
  }
  return next;
}

export function spend(state: WalletState, cost: number, redemption: Redemption): WalletState | null {
  if (cost > state.balance) return null;
  return { ...state, balance: state.balance - cost, redemptions: [redemption, ...state.redemptions] };
}
