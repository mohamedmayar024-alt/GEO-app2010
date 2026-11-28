import { useState } from 'react';
import { Bike, CheckCircle2, Loader2, MapPin, Navigation, Phone, User, X, Search } from 'lucide-react';
import { useDrivers } from '@/wallet/DriverContext';
import { RIYADH_AREAS } from '@/data/drivers';

interface RideRequestModalProps {
  open: boolean;
  onClose: () => void;
}

type Phase = 'form' | 'searching' | 'dispatched';

export function RideRequestModal({ open, onClose }: RideRequestModalProps) {
  const { requestRide, driversForArea } = useDrivers();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [area, setArea] = useState('');
  const [pickupNote, setPickupNote] = useState('');
  const [phase, setPhase] = useState<Phase>('form');
  const [error, setError] = useState('');
  const [availableCount, setAvailableCount] = useState(0);
  const [dots, setDots] = useState(1);

  if (!open) return null;

  function reset() {
    setName(''); setPhone(''); setArea(''); setPickupNote('');
    setPhase('form'); setError(''); setAvailableCount(0); setDots(1);
  }

  function handleClose() { reset(); onClose(); }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    if (name.trim().length < 3) { setError('الرجاء إدخال الاسم.'); return; }
    if (!/^[0-9]{8,13}$/.test(phone.replace(/[\s-]/g, ''))) { setError('رقم الهاتف غير صحيح.'); return; }
    if (!area) { setError('الرجاء اختيار المنطقة.'); return; }

    const count = driversForArea(area).length;
    setAvailableCount(count);
    setPhase('searching');

    let elapsed = 0;
    const interval = setInterval(() => {
      elapsed += 500;
      setDots((d) => (d % 3) + 1);
      if (elapsed >= 2500) {
        clearInterval(interval);
        requestRide(area, pickupNote, name, phone);
        setPhase('dispatched');
      }
    }, 500);
  }

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={handleClose} />
      <div className="relative w-full max-w-md animate-fade-up overflow-hidden rounded-3xl border border-white/10 bg-[#0f1d14] shadow-2xl">
        <div className="relative overflow-hidden bg-gradient-to-br from-eco-500/20 to-[#0f1d14] p-6">
          <div className="pointer-events-none absolute -left-10 -top-10 h-32 w-32 rounded-full bg-eco-500/20 blur-2xl" />
          <button
            onClick={handleClose}
            aria-label="إغلاق"
            className="absolute left-4 top-4 flex h-8 w-8 items-center justify-center rounded-lg text-white/40 transition-all hover:bg-white/10 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
          <div className="relative flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-eco-500/20 text-eco-300 ring-1 ring-eco-400/30">
              <Bike className="h-6 w-6" />
            </div>
            <div>
              <span className="inline-block rounded-full border border-eco-400/30 bg-eco-400/10 px-2.5 py-0.5 text-[11px] font-bold tracking-wide text-eco-300">GEO RIDE</span>
              <h3 className="mt-1 text-xl font-bold text-white">اطلب تروسيكل</h3>
            </div>
          </div>
        </div>

        {phase === 'form' && (
          <form onSubmit={handleSubmit} className="space-y-4 p-6">
            <p className="-mt-2 text-sm leading-relaxed text-white/55">
              سجل طلبك وسيتم إرساله لأقرب سائق تروسيكل شريك في منطقتك.
            </p>

            <RideField icon={User} label="الاسم">
              <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="اسمك" className="input-field" />
            </RideField>

            <RideField icon={Phone} label="رقم الهاتف">
              <input type="tel" inputMode="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="05xxxxxxxx" className="input-field" dir="ltr" />
            </RideField>

            <RideField icon={MapPin} label="المنطقة">
              <select value={area} onChange={(e) => setArea(e.target.value)} className="input-field appearance-none">
                <option value="">اختر منطقتك...</option>
                {RIYADH_AREAS.map((a) => <option key={a} value={a}>{a}</option>)}
              </select>
            </RideField>

            <RideField icon={Navigation} label="ملاحظة الالتقاط (اختياري)">
              <input type="text" value={pickupNote} onChange={(e) => setPickupNote(e.target.value)} placeholder="مثال: بجانب المسجد" className="input-field" />
            </RideField>

            {error && <p className="rounded-xl bg-red-500/10 px-3 py-2 text-xs font-semibold text-red-300">{error}</p>}

            <button type="submit" className="btn-primary w-full justify-center">
              <Search className="h-5 w-5" />
              طلب تروسيكل
            </button>
          </form>
        )}

        {phase === 'searching' && (
          <div className="flex flex-col items-center p-8 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-ocean-500/15">
              <Loader2 className="h-8 w-8 animate-spin text-ocean-300" />
            </div>
            <h4 className="mt-4 text-lg font-bold text-white">جاري إرسال الطلب</h4>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-white/60">
              جاري إرسال الطلب للسائقين في منطقة <span className="font-bold text-ocean-300">{area}</span>{'.'.repeat(dots)}
            </p>
            {availableCount > 0 ? (
              <p className="mt-3 rounded-xl bg-eco-500/10 px-3 py-1.5 text-xs font-semibold text-eco-300">
                يوجد {availableCount} سائق متاح في منطقتك
              </p>
            ) : (
              <p className="mt-3 rounded-xl bg-amber2-500/10 px-3 py-1.5 text-xs font-semibold text-amber2-300">
                لا يوجد سائقون موثقون في منطقتك حالياً، سنرسل الطلب فور توفر سائق
              </p>
            )}
          </div>
        )}

        {phase === 'dispatched' && (
          <div className="flex flex-col items-center p-8 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-eco-500/15">
              <CheckCircle2 className="h-8 w-8 text-eco-300" />
            </div>
            <h4 className="mt-4 text-lg font-bold text-white">تم إرسال طلبك!</h4>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-white/60">
              {availableCount > 0
                ? 'تم إرسال الطلب للسائقين في منطقتك. سيتواصل معك أقرب سائق قريباً.'
                : 'تم تسجيل طلبك. سيتم إرساله لأقرب سائق فور توفره في منطقتك.'}
            </p>
            <div className="mt-4 w-full rounded-xl border border-white/8 bg-white/[0.02] p-4 text-start">
              <div className="flex items-center gap-2 text-sm">
                <MapPin className="h-4 w-4 text-eco-300" />
                <span className="font-semibold text-white">{area}</span>
              </div>
              {pickupNote && <p className="mt-1 text-xs text-white/45">{pickupNote}</p>}
            </div>
            <button onClick={handleClose} className="btn-primary mt-5 w-full justify-center">تم</button>
          </div>
        )}
      </div>
    </div>
  );
}

function RideField({ icon: Icon, label, children }: { icon: typeof User; label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-white/70">
        <Icon className="h-3.5 w-3.5 text-eco-300" />
        {label}
      </span>
      {children}
    </label>
  );
}
