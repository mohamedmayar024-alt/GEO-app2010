import type { Recyclability, Severity } from '@/data/plasticTypes';

export const severityColor: Record<Severity, string> = {
  safe: '#4ade80',
  moderate: '#fbbf24',
  danger: '#ef4444',
};

export const severityLabelKey: Record<Severity, string> = {
  safe: 'guide.severity.safe',
  moderate: 'guide.severity.moderate',
  danger: 'guide.severity.danger',
};

export const recyclabilityColorClass: Record<Recyclability, string> = {
  easy: 'bg-eco-500/15 text-eco-300',
  moderate: 'bg-amber2-500/15 text-amber2-300',
  hard: 'bg-red-500/15 text-red-300',
};

export const recyclabilityLabelKey: Record<Recyclability, string> = {
  easy: 'neuro.plasticTypes.easy',
  moderate: 'neuro.plasticTypes.moderate',
  hard: 'neuro.plasticTypes.hard',
};
