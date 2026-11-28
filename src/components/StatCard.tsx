import type { LucideIcon } from 'lucide-react';

interface StatCardProps {
  icon: LucideIcon;
  label: string;
  value: string;
  unit: string;
  color: string;
  delay?: number;
}

export function StatCard({ icon: Icon, label, value, unit, color, delay = 0 }: StatCardProps) {
  return (
    <div
      className="glass relative overflow-hidden rounded-2xl p-5 transition-all hover:border-white/20 animate-fade-up"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div
        className="absolute -left-6 -top-6 h-24 w-24 rounded-full opacity-20 blur-2xl"
        style={{ background: color }}
      />
      <div className="relative flex items-start justify-between">
        <div>
          <p className="text-sm text-white/60">{label}</p>
          <p className="mt-2 text-3xl font-bold text-white tabular-nums">{value}</p>
          <p className="mt-1 text-xs text-white/40">{unit}</p>
        </div>
        <div
          className="flex h-11 w-11 items-center justify-center rounded-xl"
          style={{ background: `${color}22`, color }}
        >
          <Icon className="h-5 w-5" strokeWidth={2.2} />
        </div>
      </div>
    </div>
  );
}
