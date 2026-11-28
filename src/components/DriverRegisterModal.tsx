import { useState } from 'react';
import { Bike, CheckCircle2, Loader2, Phone, User, MapPin, X } from 'lucide-react';
import { useDrivers } from '@/wallet/DriverContext';
import { RIYADH_AREAS } from '@/data/drivers';

interface DriverRegisterModalProps {
  open: boolean;
  onClose: () => void;
  onRegistered?: () => void;
}

export function DriverRegisterModal({ open, onClose, onRegistered }: DriverRegisterModalProps) {
  const { registerDriver } = useDrivers();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [area, setArea] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  if (!open) return null;

  function reset() {
    setName('');
    setPhone('');
    setArea('');
    setSubmitting(false);
    setSuccess(false);
    setError('');
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    if (name.trim().length < 3) { setError('الرجاء إدخال الاسم كاملاً.'); return; }
    if (!/^[0-9]{8,13}$/.test(phone.replace(/[\s-]/g, ''))) { setError('رقم الهاتف غير صحيح.'); return; }
    if (!area) { setError('الرجاء اختيار المنطقة.'); return; }
    setSubmitting(true);
    setTimeout(() => {
      registerDriver(name, phone, area);
      setSubmitting(false);
      setSuccess(true);
    }, 900);
  }

  function handleClose() {
    if (success) { reset(); onClose(); if (onRegistered) onRegistered(); return; }
    reset();
    onClose();
  }

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={handleClose} />
      <div className="relative w-full max-w-md animate-fade-up overflow-hidden rounded-3xl border border-white/10 bg-[#0f1d14] shadow-2xl">
        {/* Header */}
        <div className="relative overflow-hidden bg-gradient-to-br from-ocean-500/20 to-[#0f1d14] p-6">
          <div className="pointer-events-none absolute -left-10 -top-10 h-32 w-32 rounded-full bg-ocean-500/20 blur-2xl" />
          <button
            onClick={handleClose}
            aria-label="إغلاق"
            className="absolute left-4 top-4 flex h-8 w-8 items-center justify-center rounded-lg text-white/40 transition-all hover:bg-white/10 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
          <div className="relative flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-ocean-500/20 text-ocean-300 ring-1 ring-ocean-400/30">
              <Bike className="h-6 w-6" />
            </div>
            <div>
              <span className="inline-block rounded-full border border-ocean-400/30 bg-ocean-400/10 px-2.5 py-0.5 text-[11px] font-bold tracking-wide text-ocean-300">GEO TRICYCLE</span>
              <h3 className="mt-1 text-xl font-bold text-white">انضم كسائق تروسيكل</h3>
            </div>
          </div>
        </div>

        {success ? (
          <div className="flex flex-col items-center p-8 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-eco-500/15">
              <CheckCircle2 className="h-8 w-8 text-eco-300" />
            </div>
            <h4 className="mt-4 text-lg font-bold text-white">تم تسجيلك بنجاح!</h4>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-white/60">
              سيتم التواصل معك على الرقم الذي أدخلته لتوثيق حسابك وتفعيله كسائق شريك في GEO.
            </p>
            <button onClick={handleClose} className="btn-primary mt-6 w-full justify-center">
              تم
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 p-6">
            <p className="-mt-2 text-sm leading-relaxed text-white/55">
              سجل بيانات لتصبح شريكاً في توصيل الركاب بالتروسيكل داخل مناطق مدينة الرياض.
            </p>

            <Field icon={User} label="الاسم الكامل">
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="مثال: أحمد محمد"
                className="input-field"
                disabled={submitting}
              />
            </Field>

            <Field icon={Phone} label="رقم الهاتف">
              <input
                type="tel"
                inputMode="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="05xxxxxxxx"
                className="input-field"
                disabled={submitting}
                dir="ltr"
              />
            </Field>

            <Field icon={MapPin} label="المنطقة">
              <select
                value={area}
                onChange={(e) => setArea(e.target.value)}
                className="input-field appearance-none"
                disabled={submitting}
              >
                <option value="">اختر منطقتك...</option>
                {RIYADH_AREAS.map((a) => (
                  <option key={a} value={a}>{a}</option>
                ))}
              </select>
            </Field>

            {error && (
              <p className="rounded-xl bg-red-500/10 px-3 py-2 text-xs font-semibold text-red-300">{error}</p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="btn-primary w-full justify-center disabled:opacity-60"
              style={{ background: 'linear-gradient(to left, #0ea5e9, #0369a1)' }}
            >
              {submitting ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" />
                  جاري التسجيل...
                </>
              ) : (
                'تسجيل'
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

function Field({ icon: Icon, label, children }: { icon: typeof User; label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-white/70">
        <Icon className="h-3.5 w-3.5 text-ocean-300" />
        {label}
      </span>
      {children}
    </label>
  );
}
