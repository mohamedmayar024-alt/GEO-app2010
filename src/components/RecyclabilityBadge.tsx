import type { Recyclability } from '@/data/materials';
import { recyclabilityMeta } from '@/data/materials';
import { Check, AlertTriangle, XCircle, HelpCircle } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

const icons: Record<Recyclability, LucideIcon> = {
  high: Check,
  medium: AlertTriangle,
  low: HelpCircle,
  'not-recyclable': XCircle,
};

export function RecyclabilityBadge({ level, size = 'md' }: { level: Recyclability; size?: 'sm' | 'md' }) {
  const meta = recyclabilityMeta[level];
  const Icon = icons[level];
  const sizing = size === 'sm' ? 'px-2.5 py-1 text-xs gap-1' : 'px-3 py-1.5 text-sm gap-1.5';
  return (
    <span className={`inline-flex items-center rounded-full font-semibold ring-1 ${meta.color} ${meta.bg} ${meta.ring} ${sizing}`}>
      <Icon className={size === 'sm' ? 'h-3 w-3' : 'h-4 w-4'} />
      {meta.label}
    </span>
  );
}
