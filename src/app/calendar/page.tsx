import { Calendar } from 'lucide-react';
import { getTaskInstances } from '@/lib/data';
import CalendarClient from './client';

export const dynamic = 'force-dynamic';

export default async function CalendarPage() {
  const taskInstances = await getTaskInstances();

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-black uppercase tracking-[0.35em] text-[var(--rbf-on-surface-variant)]">Schedule</p>
        <h2 className="mt-1 text-3xl font-extrabold tracking-tight flex items-center gap-3">
          <Calendar className="h-8 w-8 text-[var(--rbf-primary)]" />
          Calendar
        </h2>
      </div>

      <CalendarClient instances={taskInstances} />
    </div>
  );
}
