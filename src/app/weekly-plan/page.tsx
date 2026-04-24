import { CalendarRange } from 'lucide-react';
import { getTaskInstances, getZones } from '@/lib/data';
import WeeklyPlanClient from './client';

export const dynamic = 'force-dynamic';

export default async function WeeklyPlanPage() {
  const [taskInstances, zones] = await Promise.all([getTaskInstances(), getZones()]);
  const open = taskInstances.filter(ti => !['completed', 'skipped'].includes(ti.status));

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-black uppercase tracking-[0.35em] text-[var(--rbf-on-surface-variant)]">Primary Action Surface</p>
        <h2 className="mt-1 text-3xl font-extrabold tracking-tight flex items-center gap-3">
          <CalendarRange className="h-8 w-8 text-[var(--rbf-primary)]" />
          Weekly Plan
        </h2>
        <p className="mt-1 text-sm text-[var(--rbf-on-surface-variant)]">What matters this week and why.</p>
      </div>

      {open.length === 0 ? (
        <div className="rounded-2xl bg-white p-8 text-center shadow-sm">
          <CalendarRange className="mx-auto h-12 w-12 text-[var(--rbf-on-surface-variant)]" />
          <p className="mt-3 text-[var(--rbf-on-surface-variant)]">No open tasks for the week. Add one to get started.</p>
        </div>
      ) : (
        <WeeklyPlanClient initialInstances={open} zones={zones} />
      )}
    </div>
  );
}
