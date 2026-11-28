import { useEffect, useState } from 'react';
import { Bike, CheckCircle2, Clock, MapPin, Phone, User, X, Navigation, ListChecks } from 'lucide-react';
import { useDrivers } from '@/wallet/DriverContext';
import type { RideRequest, RideStatus } from '@/data/drivers';

export function DriverDashboardPage() {
  const { rides, drivers, updateRideStatus } = useDrivers();
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => setTick((t) => t + 1), 1500);
    return () => clearInterval(interval);
  }, []);

  const searching = rides.filter((r) => r.status === 'searching');
  const active = rides.filter((r) => r.status === 'accepted');
  const done = rides.filter((r) => r.status === 'completed' || r.status === 'cancelled');
  const pendingDrivers = drivers.filter((d) => d.status === 'pending');
  const verifiedDrivers = drivers.filter((d) => d.status === 'verified');

  return (
    <div className="mx-auto max-w-5xl space-y-6 px-4 py-6 md:px-6 md:py-10">
      {/* Header */}
      <section className="relative overflow-hidden rounded-3xl border border-ocean-400/20 bg-gradient-to-br from-ocean-500/15 via-white/[0.03] to-[#0f1d14] p-6 md:p-8">
        <div className="pointer-events-none absolute -left-16 -top-16 h-56 w-56 rounded-full bg-ocean-400/15 blur-3xl" />
        <div className="relative flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-ocean-400 to-ocean-600 shadow-lg shadow-ocean-500/20">
              <Bike className="h-8 w-8 text-white" strokeWidth={2.3} />
            </div>
            <div>
              <span className="inline-block rounded-full border border-ocean-400/30 bg-ocean-400/10 px-2.5 py-0.5 text-[11px] font-bold tracking-wide text-ocean-300">DRIVER DASHBOARD</span>
              <h1 className="mt-1.5 text-3xl font-extrabold text-white md:text-4xl">لوحة السائق</h1>
            </div>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-white/60 md:text-end">
            تجربة توضيحية تعرض طلبات المواطنين في الوقت الفعلي، وبيانات السائقين المسجلين.
          </p>
        </div>

        <div className="relative mt-6 grid grid-cols-3 gap-3">
          <StatPill label="طلبات نشطة" value={searching.length + active.length} color="#38bdf8" />
          <StatPill label="سائقون موثقون" value={verifiedDrivers.length} color="#4ade80" />
          <StatPill label="بانتظار التوثيق" value={pendingDrivers.length} color="#fbbf24" />
        </div>
      </section>

      {/* Incoming requests */}
      <section>
        <div className="mb-3 flex items-center gap-2">
          <Navigation className="h-5 w-5 text-ocean-300" />
          <h2 className="text-lg font-bold text-white">طلبات الركاب</h2>
          {searching.length > 0 && (
            <span className="flex items-center gap-1 rounded-full bg-ocean-500/15 px-2 py-0.5 text-[11px] font-bold text-ocean-300">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-ocean-400" />
              {searching.length} قيد البحث
            </span>
          )}
        </div>

        {rides.length === 0 ? (
          <div className="glass flex flex-col items-center rounded-2xl py-12 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/5">
              <ListChecks className="h-7 w-7 text-white/30" />
            </div>
            <p className="mt-3 text-sm text-white/50">لا توجد طلبات حتى الآن</p>
            <p className="mt-1 text-xs text-white/30">عندما يطلب مواطن تروسيكل، سيظهر الطلب هنا فوراً</p>
          </div>
        ) : (
          <ul className="space-y-3">
            {searching.map((ride) => (
              <RideCard
                key={ride.id}
                ride={ride}
                tick={tick}
                onAccept={() => updateRideStatus(ride.id, 'accepted', 'demo-drv')}
                onComplete={() => updateRideStatus(ride.id, 'completed')}
                onCancel={() => updateRideStatus(ride.id, 'cancelled')}
              />
            ))}
            {active.map((ride) => (
              <RideCard
                key={ride.id}
                ride={ride}
                tick={tick}
                onAccept={() => updateRideStatus(ride.id, 'accepted', 'demo-drv')}
                onComplete={() => updateRideStatus(ride.id, 'completed')}
                onCancel={() => updateRideStatus(ride.id, 'cancelled')}
              />
            ))}
          </ul>
        )}
      </section>

      {/* Ride history */}
      {done.length > 0 && (
        <section>
          <h2 className="mb-3 text-lg font-bold text-white">سجل الرحلات</h2>
          <ul className="glass divide-y divide-white/5 overflow-hidden rounded-2xl">
            {done.slice(0, 10).map((r) => (
              <li key={r.id} className="flex items-center justify-between gap-3 px-4 py-3">
                <div className="flex items-center gap-3">
                  <MapPin className="h-4 w-4 shrink-0 text-white/40" />
                  <div>
                    <p className="text-sm font-semibold text-white">{r.area}</p>
                    <p className="text-xs text-white/40">{r.passengerName} • {new Date(r.createdAt).toLocaleTimeString('ar', { hour: '2-digit', minute: '2-digit' })}</p>
                  </div>
                </div>
                <StatusBadge status={r.status} />
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Registered drivers */}
      <section>
        <h2 className="mb-3 text-lg font-bold text-white">السائقون المسجلون</h2>
        {drivers.length === 0 ? (
          <div className="glass rounded-2xl py-10 text-center text-sm text-white/50">لا يوجد سائقون مسجلون بعد</div>
        ) : (
          <ul className="grid gap-3 sm:grid-cols-2">
            {drivers.map((d) => (
              <li key={d.id} className="glass flex items-center gap-3 rounded-2xl p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-ocean-500/15 text-ocean-300">
                  <Bike className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-bold text-white">{d.name}</p>
                  <p className="truncate text-xs text-white/45">{d.area} • {d.phone}</p>
                </div>
                <span className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${d.status === 'verified' ? 'bg-eco-500/15 text-eco-300' : 'bg-amber2-500/15 text-amber2-300'}`}>
                  {d.status === 'verified' ? 'موثق' : 'بانتظار التوثيق'}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

function RideCard({ ride, tick, onAccept, onComplete, onCancel }: {
  ride: RideRequest;
  tick: number;
  onAccept: () => void;
  onComplete: () => void;
  onCancel: () => void;
}) {
  const dots = '.'.repeat((tick % 3) + 1);
  const isSearching = ride.status === 'searching';

  return (
    <li className={`glass rounded-2xl p-5 transition-all ${isSearching ? 'ring-1 ring-ocean-400/30' : ''}`}>
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${isSearching ? 'bg-ocean-500/15 text-ocean-300' : 'bg-eco-500/15 text-eco-300'}`}>
            <MapPin className="h-5 w-5" />
          </div>
          <div>
            <p className="font-bold text-white">{ride.area}</p>
            {ride.pickupNote && <p className="mt-0.5 text-sm text-white/55">{ride.pickupNote}</p>}
            <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-white/45">
              <span className="flex items-center gap-1"><User className="h-3 w-3" /> {ride.passengerName}</span>
              <span className="flex items-center gap-1"><Phone className="h-3 w-3" /> {ride.passengerPhone}</span>
              <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {new Date(ride.createdAt).toLocaleTimeString('ar', { hour: '2-digit', minute: '2-digit' })}</span>
            </div>
          </div>
        </div>
        <StatusBadge status={ride.status} />
      </div>

      {isSearching ? (
        <div className="mt-4 flex items-center gap-3">
          <p className="flex-1 text-sm text-ocean-300">جاري إرسال الطلب للسائقين{dots}</p>
          <button onClick={onAccept} className="flex items-center gap-1.5 rounded-xl bg-ocean-500 px-4 py-2 text-xs font-bold text-white transition-all hover:bg-ocean-400 active:scale-95">
            <CheckCircle2 className="h-4 w-4" />
            قبول الطلب
          </button>
          <button onClick={onCancel} className="flex items-center gap-1.5 rounded-xl border border-white/10 px-3 py-2 text-xs font-bold text-white/60 transition-all hover:bg-white/5">
            <X className="h-4 w-4" />
            تجاهل
          </button>
        </div>
      ) : ride.status === 'accepted' ? (
        <div className="mt-4 flex items-center gap-3">
          <p className="flex-1 text-sm text-eco-300">تم قبول الطلب — في الطريق إليك</p>
          <button onClick={onComplete} className="flex items-center gap-1.5 rounded-xl bg-eco-500 px-4 py-2 text-xs font-bold text-eco-950 transition-all hover:bg-eco-400 active:scale-95">
            <CheckCircle2 className="h-4 w-4" />
            إنهاء الرحلة
          </button>
        </div>
      ) : null}
    </li>
  );
}

function StatusBadge({ status }: { status: RideStatus }) {
  const map: Record<RideStatus, { label: string; cls: string }> = {
    searching: { label: 'قيد البحث', cls: 'bg-ocean-500/15 text-ocean-300' },
    accepted: { label: 'مقبول', cls: 'bg-eco-500/15 text-eco-300' },
    completed: { label: 'مكتمل', cls: 'bg-white/5 text-white/50' },
    cancelled: { label: 'ملغي', cls: 'bg-red-500/10 text-red-300' },
  };
  const s = map[status];
  return <span className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${s.cls}`}>{s.label}</span>;
}

function StatPill({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div className="rounded-2xl border border-white/8 bg-white/[0.03] p-4 text-center">
      <p className="text-2xl font-extrabold tabular-nums" style={{ color }}>{value}</p>
      <p className="mt-0.5 text-[11px] text-white/50">{label}</p>
    </div>
  );
}
