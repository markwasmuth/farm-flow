'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { TaskStatusBadge } from '@/components/ui/status-badge';
import { TriageBadge } from '@/components/ui/triage-badge';
import type { TaskInstance } from '@/lib/types';

const DAY_LABELS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

function toIsoDate(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export default function CalendarClient({ instances }: { instances: TaskInstance[] }) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const [viewMonth, setViewMonth] = useState(new Date(today.getFullYear(), today.getMonth(), 1));
  const [selectedDate, setSelectedDate] = useState<string>(toIsoDate(today));

  // Map ISO date -> instances on that date
  const byDate = useMemo(() => {
    const map = new Map<string, TaskInstance[]>();
    for (const ti of instances) {
      const key = ti.scheduled_for_date;
      if (!key) continue;
      if (!map.has(key)) map.set(key, []);
      map.get(key)!.push(ti);
    }
    return map;
  }, [instances]);

  const year = viewMonth.getFullYear();
  const month = viewMonth.getMonth();
  const firstOfMonth = new Date(year, month, 1);
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const leadingBlanks = firstOfMonth.getDay();

  const cells: (number | null)[] = [];
  for (let i = 0; i < leadingBlanks; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);
  while (cells.length % 7 !== 0) cells.push(null);

  const todayIso = toIsoDate(today);
  const selectedInstances = byDate.get(selectedDate) ?? [];

  return (
    <div className="space-y-4">
      <div className="rounded-2xl bg-white p-4 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <button
            onClick={() => setViewMonth(new Date(year, month - 1, 1))}
            className="flex h-9 w-9 items-center justify-center rounded-lg hover:bg-[var(--rbf-surface-low)] transition"
            aria-label="Previous month"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <h3 className="text-lg font-extrabold tracking-tight">
            {MONTHS[month]} {year}
          </h3>
          <button
            onClick={() => setViewMonth(new Date(year, month + 1, 1))}
            className="flex h-9 w-9 items-center justify-center rounded-lg hover:bg-[var(--rbf-surface-low)] transition"
            aria-label="Next month"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        <div className="grid grid-cols-7 gap-1 mb-2">
          {DAY_LABELS.map(l => (
            <div key={l} className="text-center text-[10px] font-black uppercase tracking-wider text-[var(--rbf-on-surface-variant)] py-1">
              {l}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-1">
          {cells.map((day, i) => {
            if (day === null) return <div key={i} className="aspect-square" />;
            const iso = toIsoDate(new Date(year, month, day));
            const dayInstances = byDate.get(iso) ?? [];
            const isToday = iso === todayIso;
            const isSelected = iso === selectedDate;
            const hasOverdue = dayInstances.some(ti => ti.scheduled_for_date && ti.scheduled_for_date < todayIso && !['completed', 'skipped'].includes(ti.status));
            const hasUrgent = dayInstances.some(ti => ti.triage_status === 'urgent');

            const dotColor = hasOverdue ? 'bg-red-500' : hasUrgent ? 'bg-orange-500' : 'bg-blue-500';

            return (
              <button
                key={i}
                onClick={() => setSelectedDate(iso)}
                className={`aspect-square rounded-lg flex flex-col items-center justify-center text-sm relative transition ${
                  isSelected
                    ? 'bg-[var(--rbf-primary)] text-white font-bold'
                    : isToday
                    ? 'bg-[var(--rbf-primary-container)] font-bold'
                    : 'hover:bg-[var(--rbf-surface-low)]'
                }`}
              >
                <span>{day}</span>
                {dayInstances.length > 0 && (
                  <span
                    className={`absolute bottom-1 h-1.5 w-1.5 rounded-full ${
                      isSelected ? 'bg-white' : dotColor
                    }`}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      <div className="rounded-2xl bg-white p-4 shadow-sm">
        <h3 className="text-sm font-black uppercase tracking-[0.25em] text-[var(--rbf-on-surface-variant)] mb-3">
          {selectedDate}
          <span className="ml-2 rounded-full bg-[var(--rbf-surface-high)] px-2 py-0.5 text-xs font-bold text-[var(--rbf-on-surface)]">
            {selectedInstances.length}
          </span>
        </h3>
        {selectedInstances.length === 0 ? (
          <p className="text-sm text-[var(--rbf-on-surface-variant)]">No tasks scheduled.</p>
        ) : (
          <div className="space-y-2">
            {selectedInstances.map(ti => (
              <Link
                key={ti.id}
                href={`/tasks/${ti.id}`}
                className="block rounded-xl border border-[var(--rbf-outline)] p-3 hover:border-[var(--rbf-primary)] transition"
              >
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <TaskStatusBadge status={ti.status} />
                  <TriageBadge status={ti.triage_status} />
                </div>
                <p className="font-bold text-[var(--rbf-on-surface)]">{ti.task?.title || 'Unknown Task'}</p>
                <p className="text-xs text-[var(--rbf-on-surface-variant)]">
                  {[ti.zone?.name, ti.asset?.name].filter(Boolean).join(' — ')}
                </p>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
