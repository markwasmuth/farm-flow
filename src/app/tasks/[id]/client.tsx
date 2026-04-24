'use client';

import { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { Check, Camera, AlertTriangle } from 'lucide-react';
import type { TaskInstance } from '@/lib/types';
import { completeTaskInstance } from '@/app/weekly-plan/actions';

export default function TaskDetailClient({ instance: ti }: { instance: TaskInstance }) {
  const router = useRouter();
  const [showComplete, setShowComplete] = useState(false);
  const [completionNotes, setCompletionNotes] = useState('');
  const [anomalyFlag, setAnomalyFlag] = useState(false);
  const [followUpDate, setFollowUpDate] = useState('');
  const [verifyDate, setVerifyDate] = useState('');
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  const isClosed = ['completed', 'skipped'].includes(ti.status);

  function handleSubmit() {
    setError(null);
    startTransition(async () => {
      try {
        await completeTaskInstance(ti.id, {
          notes: completionNotes || undefined,
          anomaly: anomalyFlag,
          followUpDate: followUpDate || undefined,
          verifyDate: verifyDate || undefined,
        });
        setShowComplete(false);
        router.refresh();
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to complete');
      }
    });
  }

  if (isClosed) return null;

  return (
    <>
      {!showComplete && (
        <button
          onClick={() => setShowComplete(true)}
          className="flex items-center gap-2 rounded-xl bg-green-600 px-5 py-3 text-sm font-bold text-white hover:bg-green-700 transition w-full sm:w-auto justify-center"
        >
          <Check className="h-4 w-4" /> Mark Complete
        </button>
      )}

      {showComplete && (
        <div className="rounded-2xl bg-white p-6 shadow-sm space-y-4">
          <h3 className="text-lg font-extrabold">Complete Task</h3>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wide text-[var(--rbf-on-surface-variant)] mb-1">Completion Notes</label>
            <textarea value={completionNotes} onChange={e => setCompletionNotes(e.target.value)} rows={3}
              className="w-full rounded-xl border border-[var(--rbf-outline)] p-3 text-sm" placeholder="What was done? Any observations?" />
          </div>

          <div className="flex items-center gap-3">
            <button disabled className="flex items-center gap-2 rounded-xl bg-[var(--rbf-surface-low)] px-4 py-2.5 text-sm font-semibold opacity-50 cursor-not-allowed">
              <Camera className="h-4 w-4" /> Add Proof Photo (soon)
            </button>
          </div>

          <div className="flex items-center gap-3">
            <input type="checkbox" id="anomaly" checked={anomalyFlag} onChange={e => setAnomalyFlag(e.target.checked)} className="rounded" />
            <label htmlFor="anomaly" className="flex items-center gap-1.5 text-sm font-semibold">
              <AlertTriangle className="h-4 w-4 text-orange-500" /> Something unexpected?
            </label>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wide text-[var(--rbf-on-surface-variant)] mb-1">Follow-Up Date</label>
              <input type="date" value={followUpDate} onChange={e => setFollowUpDate(e.target.value)}
                className="w-full rounded-xl border border-[var(--rbf-outline)] p-2.5 text-sm" />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wide text-[var(--rbf-on-surface-variant)] mb-1">Verify Result Date</label>
              <input type="date" value={verifyDate} onChange={e => setVerifyDate(e.target.value)}
                className="w-full rounded-xl border border-[var(--rbf-outline)] p-2.5 text-sm" />
            </div>
          </div>

          {error && <p className="text-sm text-red-600">{error}</p>}

          <div className="flex gap-3 pt-2">
            <button onClick={handleSubmit} disabled={isPending}
              className="flex items-center gap-2 rounded-xl bg-green-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-green-700 transition disabled:opacity-50">
              <Check className="h-4 w-4" /> {isPending ? 'Saving…' : 'Confirm Complete'}
            </button>
            <button onClick={() => setShowComplete(false)} disabled={isPending}
              className="rounded-xl bg-[var(--rbf-surface-high)] px-5 py-2.5 text-sm font-bold hover:bg-[var(--rbf-surface-highest)] transition">
              Cancel
            </button>
          </div>
        </div>
      )}
    </>
  );
}
