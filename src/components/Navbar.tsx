import { Leaf, ScanLine, BarChart3, Brain, Info, Waves, Languages, Wallet, Bike } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { GeoMeaning } from '@/components/Logo';
import { useLang } from '@/i18n/LangContext';

export type PageId = 'home' | 'scan' | 'impact' | 'about' | 'marine' | 'neuro' | 'wallet' | 'driver';

interface NavItem {
  id: PageId;
  labelKey: string;
  icon: LucideIcon;
}

const navItems: NavItem[] = [
  { id: 'home', labelKey: 'nav.home', icon: Leaf },
  { id: 'scan', labelKey: 'nav.scan', icon: ScanLine },
  { id: 'impact', labelKey: 'nav.impact', icon: BarChart3 },
  { id: 'marine', labelKey: 'nav.marine', icon: Waves },
  { id: 'neuro', labelKey: 'nav.neuro', icon: Brain },
  { id: 'about', labelKey: 'nav.about', icon: Info },
];

interface NavbarProps {
  current: PageId;
  onNavigate: (page: PageId) => void;
}

interface WalletButtonProps {
  active: boolean;
  size: 'md' | 'sm';
  onClick: () => void;
}

function WalletButton({ active, size, onClick }: WalletButtonProps) {
  const { lang } = useLang();
  const label = lang === 'ar' ? 'المحفظة الرقمية' : 'Digital wallet';
  const box = size === 'md' ? 'h-10 w-10 rounded-xl' : 'h-9 w-9 rounded-lg';
  const icon = size === 'md' ? 'h-[18px] w-[18px]' : 'h-4 w-4';
  return (
    <button
      onClick={onClick}
      aria-label={label}
      title={label}
      aria-current={active ? 'page' : undefined}
      className={`flex ${box} items-center justify-center border transition-all duration-300 hover:-translate-y-0.5 active:scale-95 ${
        active
          ? 'border-eco-400/40 bg-eco-500/15 text-eco-300 shadow-[0_0_18px_rgba(74,222,128,0.18)]'
          : 'border-white/10 bg-white/[0.03] text-white/70 hover:border-eco-500/30 hover:bg-eco-500/10 hover:text-white'
      }`}
    >
      <Wallet className={icon} strokeWidth={2.2} />
    </button>
  );
}

interface DriverButtonProps {
  active: boolean;
  size: 'md' | 'sm';
  onClick: () => void;
}

function DriverButton({ active, size, onClick }: DriverButtonProps) {
  const { lang } = useLang();
  const label = lang === 'ar' ? 'لوحة السائق' : 'Driver dashboard';
  const box = size === 'md' ? 'h-10 w-10 rounded-xl' : 'h-9 w-9 rounded-lg';
  const icon = size === 'md' ? 'h-[18px] w-[18px]' : 'h-4 w-4';
  return (
    <button
      onClick={onClick}
      aria-label={label}
      title={label}
      aria-current={active ? 'page' : undefined}
      className={`flex ${box} items-center justify-center border transition-all duration-300 hover:-translate-y-0.5 active:scale-95 ${
        active
          ? 'border-ocean-400/40 bg-ocean-500/15 text-ocean-300 shadow-[0_0_18px_rgba(56,189,248,0.18)]'
          : 'border-white/10 bg-white/[0.03] text-white/70 hover:border-ocean-500/30 hover:bg-ocean-500/10 hover:text-white'
      }`}
    >
      <Bike className={icon} strokeWidth={2.2} />
    </button>
  );
}

export function Navbar({ current, onNavigate }: NavbarProps) {
  const { lang, toggle, t } = useLang();

  return (
    <>
      {/* Desktop top bar */}
      <header className="sticky top-0 z-50 hidden border-b border-white/5 bg-[#0b1410]/80 backdrop-blur-xl md:block">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3.5">
          <button onClick={() => onNavigate('home')} className="flex items-center gap-3">
            <img
              src="/geo-logo.svg"
              alt="GEO logo"
              className="h-12 w-12 object-contain drop-shadow-[0_0_14px_rgba(74,222,128,0.2)]"
            />
            <div className="flex flex-col items-start leading-none">
              <span className="text-2xl font-extrabold tracking-tight text-white" style={{ fontFamily: "'Cairo', system-ui, sans-serif" }}>
                GEO
              </span>
              <GeoMeaning size="sm" className="mt-1" />
            </div>
          </button>

          <nav className="flex items-center gap-0.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = current === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  className={`relative flex items-center gap-1.5 rounded-xl px-3 py-2 text-sm font-semibold transition-all ${
                    active ? 'text-eco-300' : 'text-white/60 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {t(item.labelKey)}
                  {active && <span className="absolute inset-x-3 -bottom-px h-0.5 rounded-full bg-eco-400" />}
                </button>
              );
            })}
          </nav>

          {/* Score + language */}
          <div className="flex items-center gap-3">
            <WalletButton size="md" active={current === 'wallet'} onClick={() => onNavigate('wallet')} />
            <DriverButton size="md" active={current === 'driver'} onClick={() => onNavigate('driver')} />

            <button
              onClick={toggle}
              className="flex items-center gap-1.5 rounded-xl border border-white/8 bg-white/[0.03] px-3 py-2 text-xs font-bold text-white/70 transition-all hover:border-eco-500/30 hover:bg-eco-500/5 hover:text-white"
              aria-label="Toggle language"
            >
              <Languages className="h-4 w-4 text-eco-300" />
              {lang === 'ar' ? 'EN' : 'ع'}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile top brand bar */}
      <div className="sticky top-0 z-50 flex items-center justify-between border-b border-white/5 bg-[#0b1410]/80 px-4 py-2 backdrop-blur-xl md:hidden">
        <button onClick={() => onNavigate('home')} className="flex items-center gap-2.5">
          <img src="/geo-logo.svg" alt="GEO" className="h-9 w-9 object-contain" />
          <span className="text-lg font-extrabold tracking-tight text-white">GEO</span>
        </button>

        <div className="flex items-center gap-2">
          <WalletButton size="sm" active={current === 'wallet'} onClick={() => onNavigate('wallet')} />
          <DriverButton size="sm" active={current === 'driver'} onClick={() => onNavigate('driver')} />

          {/* Language */}
          <button
            onClick={toggle}
            className="flex items-center gap-1 rounded-lg border border-white/8 bg-white/[0.03] px-2.5 py-1.5 text-xs font-bold text-white/70"
          >
            <Languages className="h-3.5 w-3.5 text-eco-300" />
            {lang === 'ar' ? 'EN' : 'ع'}
          </button>
        </div>
      </div>

      {/* Mobile bottom nav */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-white/10 bg-[#0b1410]/95 backdrop-blur-xl md:hidden">
        <div className="flex items-center justify-around px-1 py-1.5 pb-[max(0.5rem,env(safe-area-inset-bottom))]">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = current === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`flex flex-1 flex-col items-center gap-0.5 rounded-xl py-1.5 text-[10px] font-semibold transition-all ${
                  active ? 'text-eco-300' : 'text-white/50'
                }`}
              >
                <div className={`flex h-7 w-7 items-center justify-center rounded-lg transition-all ${active ? 'bg-eco-500/20' : ''}`}>
                  <Icon className="h-4.5 w-4.5" />
                </div>
                {t(item.labelKey)}
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}
