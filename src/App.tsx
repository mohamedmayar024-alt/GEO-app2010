import { useState, useEffect, useCallback, useRef } from 'react';
import { Navbar, type PageId } from '@/components/Navbar';
import { HomePage } from '@/pages/HomePage';
import { ScanPage } from '@/pages/ScanPage';
import { ImpactPage } from '@/pages/ImpactPage';
import { AboutPage } from '@/pages/AboutPage';
import { MarineLifePage } from '@/pages/MarineLifePage';
import { NeurotoxinsPage } from '@/pages/NeurotoxinsPage';
import { WalletPage } from '@/pages/WalletPage';
import { DriverDashboardPage } from '@/pages/DriverDashboardPage';
import { CongratsModal } from '@/components/CongratsModal';
import { LangProvider, useLang } from '@/i18n/LangContext';
import { WalletProvider, useWallet } from '@/wallet/WalletContext';
import { DriverProvider } from '@/wallet/DriverContext';
import { ECO_POINTS_MILESTONE, type ScanRecord } from '@/data/materials';
import { isInfoSection } from '@/data/walletRules';

const STORAGE_KEY = 'ecolens_scans_v1';

function loadScans(): ScanRecord[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed;
  } catch {
    return [];
  }
}

function AppInner() {
  const { t } = useLang();
  const { wallet, earnScan, recordInfoVisit } = useWallet();
  const [page, setPage] = useState<PageId>('home');
  const [scans, setScans] = useState<ScanRecord[]>([]);
  const [showCongrats, setShowCongrats] = useState(false);
  const reachedRef = useRef(false);

  useEffect(() => {
    setScans(loadScans());
  }, []);

  const persist = useCallback((next: ScanRecord[]) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch { /* ignore */ }
  }, []);

  const lifetimePoints = wallet.lifetimeEarned;

  useEffect(() => {
    if (lifetimePoints >= ECO_POINTS_MILESTONE && !reachedRef.current) {
      reachedRef.current = true;
      setShowCongrats(true);
    }
  }, [lifetimePoints]);

  const addScan = useCallback(
    (record: ScanRecord) => {
      setScans((prev) => {
        const next = [...prev, record];
        persist(next);
        return next;
      });
      earnScan();
    },
    [persist, earnScan],
  );

  const clearScans = useCallback(() => {
    setScans([]);
    persist([]);
  }, [persist]);

  const navigate = useCallback(
    (p: PageId) => {
      setPage(p);
      if (isInfoSection(p)) recordInfoVisit(p);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [recordInfoVisit],
  );

  return (
    <div className="min-h-screen bg-[#0b1410] text-white">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-40 top-0 h-96 w-96 rounded-full bg-eco-600/8 blur-[120px]" />
        <div className="absolute right-0 top-1/3 h-80 w-80 rounded-full bg-ocean-600/8 blur-[120px]" />
      </div>

      <div className="relative">
        <Navbar current={page} onNavigate={navigate} />

        <main className="pb-24 md:pb-10">
          <div className={page === 'home' ? '' : 'hidden'}>
            <HomePage scans={scans} onNavigate={navigate} />
          </div>
          <div className={page === 'scan' ? '' : 'hidden'}>
            <ScanPage onAddScan={addScan} onNavigate={navigate} />
          </div>
          <div className={page === 'impact' ? '' : 'hidden'}>
            <ImpactPage scans={scans} onNavigate={navigate} onClearScans={clearScans} />
          </div>
          <div className={page === 'marine' ? '' : 'hidden'}>
            <MarineLifePage scans={scans} onNavigate={navigate} />
          </div>
          <div className={page === 'neuro' ? '' : 'hidden'}>
            <NeurotoxinsPage totalCo2={scans.reduce((sum, scan) => sum + scan.co2Saved, 0)} onNavigate={navigate} />
          </div>
          <div className={page === 'wallet' ? '' : 'hidden'}>
            <WalletPage />
          </div>
          <div className={page === 'driver' ? '' : 'hidden'}>
            <DriverDashboardPage />
          </div>
          <div className={page === 'about' ? '' : 'hidden'}>
            <AboutPage onNavigate={navigate} />
          </div>
        </main>

        <footer className="hidden border-t border-white/5 py-6 text-center text-xs text-white/30 md:block">
          <p>{t('footer')}</p>
        </footer>
      </div>

      <CongratsModal
        open={showCongrats}
        onClose={() => setShowCongrats(false)}
      />
    </div>
  );
}

function App() {
  return (
    <LangProvider>
      <WalletProvider>
        <DriverProvider>
          <AppInner />
        </DriverProvider>
      </WalletProvider>
    </LangProvider>
  );
}

export default App;
