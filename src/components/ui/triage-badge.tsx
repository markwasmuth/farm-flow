import type { TriageStatus } from '@/lib/types';

const triageConfig: Record<TriageStatus, { label: string; className: string }> = {
  urgent:         { label: 'Urgent',   className: 'bg-red-600 text-white' },
  soon:           { label: 'Soon',     className: 'bg-orange-500 text-white' },
  later:          { label: 'Later',    className: 'bg-gray-400 text-white' },
  ignore_for_now: { label: 'Deferred', className: 'bg-gray-300 text-gray-600' },
};

export function TriageBadge({ status }: { status: TriageStatus | null }) {
  if (!status) return null;
  const config = triageConfig[status];
  return (
    <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-black uppercase tracking-widest ${config.className}`}>
      {config.label}
    </span>
  );
}
