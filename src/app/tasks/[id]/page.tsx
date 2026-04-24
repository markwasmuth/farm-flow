import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { TaskStatusBadge } from '@/components/ui/status-badge';
import { TriageBadge } from '@/components/ui/triage-badge';
import { getTaskInstance } from '@/lib/data';
import TaskDetailClient from './client';

export const dynamic = 'force-dynamic';

export default async function TaskDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const ti = await getTaskInstance(id);

  if (!ti) {
    return (
      <div className="space-y-4">
        <Link href="/tasks" className="flex items-center gap-2 text-sm font-semibold text-[var(--rbf-primary)]">
          <ArrowLeft className="h-4 w-4" /> Back to Tasks
        </Link>
        <div className="rounded-2xl bg-white p-8 text-center shadow-sm">
          <p className="text-[var(--rbf-on-surface-variant)]">Task not found.</p>
        </div>
      </div>
    );
  }

  const task = ti.task;

  return (
    <div className="space-y-6">
      <Link href="/tasks" className="flex items-center gap-2 text-sm font-semibold text-[var(--rbf-primary)]">
        <ArrowLeft className="h-4 w-4" /> Back to Tasks
      </Link>

      <div className="rounded-2xl bg-white p-6 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <TaskStatusBadge status={ti.status} />
          <TriageBadge status={ti.triage_status} />
          {ti.external_deadline && (
            <span className="text-xs font-bold text-red-600 uppercase">Deadline: {ti.external_deadline} ({ti.external_deadline_type})</span>
          )}
        </div>

        <h2 className="text-2xl font-extrabold tracking-tight">{task?.title || 'Unknown Task'}</h2>
        {task?.description && <p className="text-sm text-[var(--rbf-on-surface-variant)]">{task.description}</p>}

        <div className="grid gap-3 sm:grid-cols-2">
          <InfoCard label="Zone" value={ti.zone?.name || 'Unassigned'} />
          <InfoCard label="Asset" value={ti.asset?.name || 'None'} />
          <InfoCard label="Assigned To" value={ti.assigned_to || 'Unassigned'} />
          <InfoCard label="Due Date" value={ti.scheduled_for_date || 'No date'} />
          <InfoCard label="Category" value={task?.category || '-'} />
          <InfoCard label="Recurrence" value={task?.recurrence_rule || 'One-time'} />
        </div>

        {ti.why_it_matters && (
          <div className="rounded-xl bg-[var(--rbf-surface-low)] p-4">
            <p className="text-xs font-bold uppercase tracking-wide text-[var(--rbf-on-surface-variant)]">Why It Matters Now</p>
            <p className="mt-1 text-sm italic">{ti.why_it_matters}</p>
          </div>
        )}

        {ti.blocked_reason && (
          <div className="rounded-xl bg-red-50 p-4">
            <p className="text-xs font-bold uppercase tracking-wide text-red-700">Blocked Reason</p>
            <p className="mt-1 text-sm text-red-700">{ti.blocked_reason}</p>
          </div>
        )}

        {ti.completion_notes && (
          <div className="rounded-xl bg-green-50 p-4">
            <p className="text-xs font-bold uppercase tracking-wide text-green-700">Completion Notes</p>
            <p className="mt-1 text-sm">{ti.completion_notes}</p>
            {ti.completed_at && (
              <p className="mt-1 text-xs text-[var(--rbf-on-surface-variant)]">
                Completed {new Date(ti.completed_at).toLocaleString()}
              </p>
            )}
          </div>
        )}
      </div>

      <TaskDetailClient instance={ti} />
    </div>
  );
}

function InfoCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-[var(--rbf-surface-low)] p-3">
      <p className="text-[10px] font-bold uppercase tracking-wide text-[var(--rbf-on-surface-variant)]">{label}</p>
      <p className="mt-1 font-semibold text-sm">{value}</p>
    </div>
  );
}
