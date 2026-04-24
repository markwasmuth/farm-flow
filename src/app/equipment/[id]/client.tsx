'use client';

import { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { Plus } from 'lucide-react';
import { logEquipmentHours } from './actions';
import type { EquipmentHourLog } from '@/lib/types';

export default function EquipmentHoursClient({
  equipmentId, currentHours, logs,
}: {
  equipmentId: string;
  currentHours: number;
  logs: EquipmentHourLog[];
}) {
  const router = useRouter();
  const [showAddHours, setShowAddHours] = useState(false);
  const [hoursToAdd, setHoursToAdd] = useState('');
  const [note, setNote] = useState('');
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  function handleAddHours() {
    const added = Number(hoursToAdd);
    if (!added || added <= 0) {
      setError('Enter a positive number of hours.');
      return;
    }
    setError(null);
    startTransition(async () => {
      try {
        await logEquipmentHours(equipmentId, added, note || null);
        setHoursToAdd('');
        setNote('');
        setShowAddHours(false);
        router.refresh();
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to log hours');
      }
    });
  }

  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-wide text-[var(--rbf-on-surface-variant)]">Current Total Hours</p>
          <p className="mt-1 text-5xl font-extrabold text-[var(--rbf-primary)]">{currentHours}</p>
        </div>
        <button
          onClick={() => setShowAddHours(!showAddHours)}
          className="flex items-center gap-2 rounded-xl bg-[var(--rbf-primary)] px-4 py-2.5 text-sm font-bold text-white hover:bg-[var(--rbf-primary-container)] transition"
        >
          <Plus className="h-4 w-4" /> Add Hours
        </button>
      </div>

      {showAddHours && (
        <div className="mt-4 space-y-3 border-t border-[var(--rbf-outline)] pt-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wide text-[var(--rbf-on-surface-variant)] mb-1">Hours to Add</label>
            <input type="number" step="0.1" value={hoursToAdd} onChange={e => setHoursToAdd(e.target.value)}
              className="w-full rounded-xl border border-[var(--rbf-outline)] p-2.5" placeholder="e.g. 5.5" />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase tracking-wide text-[var(--rbf-on-surface-variant)] mb-1">Note</label>
            <input type="text" value={note} onChange={e => setNote(e.target.value)}
              className="w-full rounded-xl border border-[var(--rbf-outline)] p-2.5" placeholder="What was the work?" />
          </div>
          {error && <p className="text-sm text-red-600">{error}</p>}
          <button onClick={handleAddHours} disabled={isPending}
            className="rounded-xl bg-green-600 px-5 py-2 text-sm font-bold text-white hover:bg-green-700 transition disabled:opacity-50">
            {isPending ? 'Saving…' : 'Log Hours'}
          </button>
        </div>
      )}

      {logs.length > 0 && (
        <div className="mt-6">
          <p className="text-xs font-bold uppercase tracking-wide text-[var(--rbf-on-surface-variant)] mb-2">Recent Hour Log</p>
          <div className="space-y-2">
            {logs.map(log => (
              <div key={log.id} className="flex items-center justify-between rounded-xl bg-[var(--rbf-surface-low)] px-3 py-2 text-sm">
                <span>{log.entry_date} • +{log.hours_added} hrs {log.note && `— ${log.note}`}</span>
                <span className="font-semibold">{log.resulting_total_hours} hrs total</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
