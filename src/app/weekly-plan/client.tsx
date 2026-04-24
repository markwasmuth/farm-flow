'use client';

import { useState, useTransition } from 'react';
import Link from 'next/link';
import { Check, Ban, Truck, SkipForward } from 'lucide-react';
import { TaskStatusBadge } from '@/components/ui/status-badge';
import { TriageBadge } from '@/components/ui/triage-badge';
import type { TaskInstance, TriageStatus, Zone } from '@/lib/types';
import { updateTaskInstanceStatus } from './actions';

type GroupMode = 'triage' | 'day' | 'zone';
type FilterTriage = TriageStatus | 'all';

const triageOrder: TriageStatus[] = ['urgent', 'soon', 'later', 'ignore_for_now'];

function getTimingLabel(ti: TaskInstance): string {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const due = ti.scheduled_for_date ? new Date(ti.scheduled_for_date) : null;
  if (!due) return '';
  const diff = Math.floor((due.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
  if (diff < 0) return `${Math.abs(diff)}d overdue`;
  if (diff === 0) return 'Due today';
  if (diff === 1) return 'Tomorrow';
  return `In ${diff} days`;
}

export default function WeeklyPlanClient({
  initialInstances, zones,
}: {
  initialInstances: TaskInstance[];
  zones: Zone[];
}) {
  const [groupMode, setGroupMode] = useState<GroupMode>('triage');
  const [filterTriage, setFilterTriage] = useState<FilterTriage>('all');
  const [instances, setInstances] = useState<TaskInstance[]>(initialInstances);
  const [, startTransition] = useTransition();

  const filtered = filterTriage === 'all' ? instances : instances.filter(ti => ti.triage_status === filterTriage);
  const grouped = groupBy(filtered, groupMode, zones);

  function applyStatus(id: string, status: TaskInstance['status'], blockedReason?: string) {
    setInstances(prev => prev.map(ti => ti.id === id ? { ...ti, status, blocked_reason: blockedReason ?? ti.blocked_reason } : ti));
    startTransition(async () => {
      try {
        await updateTaskInstanceStatus(id, status, blockedReason);
      } catch (err) {
        console.error(err);
      }
    });
  }

  return (
    <>
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex rounded-xl bg-white shadow-sm overflow-hidden">
          {(['triage', 'day', 'zone'] as GroupMode[]).map(mode => (
            <button key={mode} onClick={() => setGroupMode(mode)}
              className={`px-4 py-2 text-sm font-semibold capitalize transition ${groupMode === mode ? 'bg-[var(--rbf-primary)] text-white' : 'text-[var(--rbf-on-surface-variant)] hover:bg-[var(--rbf-surface-low)]'}`}>
              {mode === 'triage' ? 'Priority' : mode}
            </button>
          ))}
        </div>
        <div className="flex rounded-xl bg-white shadow-sm overflow-hidden">
          {(['all', 'urgent', 'soon', 'later'] as FilterTriage[]).map(f => (
            <button key={f} onClick={() => setFilterTriage(f)}
              className={`px-3 py-2 text-xs font-bold uppercase tracking-wide transition ${filterTriage === f ? 'bg-[var(--rbf-primary)] text-white' : 'text-[var(--rbf-on-surface-variant)] hover:bg-[var(--rbf-surface-low)]'}`}>
              {f === 'all' ? 'All' : f}
            </button>
          ))}
        </div>
      </div>

      {grouped.map(group => (
        <section key={group.label} className="space-y-3 mt-6">
          <h3 className="text-lg font-extrabold tracking-tight flex items-center gap-2">
            {group.label}
            <span className="rounded-full bg-[var(--rbf-surface-high)] px-2 py-0.5 text-xs font-bold">{group.items.length}</span>
          </h3>
          <div className="space-y-2">
            {group.items.map(ti => {
              const timing = getTimingLabel(ti);
              return (
                <div key={ti.id} className="rounded-2xl bg-white p-4 shadow-sm">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <TaskStatusBadge status={ti.status} />
                        <TriageBadge status={ti.triage_status} />
                        {timing && <span className="text-[10px] font-bold uppercase text-[var(--rbf-on-surface-variant)]">{timing}</span>}
                        {ti.external_deadline && (
                          <span className="text-[10px] font-bold uppercase text-red-600">
                            Deadline: {ti.external_deadline} ({ti.external_deadline_type})
                          </span>
                        )}
                      </div>
                      <Link href={`/tasks/${ti.id}`} className="font-bold text-[var(--rbf-on-surface)] hover:text-[var(--rbf-primary)] transition">
                        {ti.task?.title || 'Unknown Task'}
                      </Link>
                      <p className="text-sm text-[var(--rbf-on-surface-variant)]">
                        {[ti.zone?.name, ti.asset?.name].filter(Boolean).join(' — ')}
                        {ti.assigned_to && <span className="ml-2">({ti.assigned_to})</span>}
                      </p>
                      {ti.why_it_matters && (
                        <p className="text-xs text-[var(--rbf-on-surface-variant)] mt-1 italic">{ti.why_it_matters}</p>
                      )}
                      {ti.blocked_reason && (
                        <p className="text-xs text-red-600 mt-1">Blocked: {ti.blocked_reason}</p>
                      )}
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2 mt-3 pt-3 border-t border-[var(--rbf-outline)]">
                    <button onClick={() => applyStatus(ti.id, 'completed')} className="flex items-center gap-1.5 rounded-lg bg-green-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-green-700 transition">
                      <Check className="h-3.5 w-3.5" /> Complete
                    </button>
                    <button onClick={() => applyStatus(ti.id, 'blocked', 'Needs investigation')} className="flex items-center gap-1.5 rounded-lg bg-red-100 px-3 py-1.5 text-xs font-bold text-red-700 hover:bg-red-200 transition">
                      <Ban className="h-3.5 w-3.5" /> Block
                    </button>
                    <button onClick={() => applyStatus(ti.id, 'waiting_on_vendor')} className="flex items-center gap-1.5 rounded-lg bg-purple-100 px-3 py-1.5 text-xs font-bold text-purple-700 hover:bg-purple-200 transition">
                      <Truck className="h-3.5 w-3.5" /> Waiting on Vendor
                    </button>
                    <button onClick={() => applyStatus(ti.id, 'skipped')} className="flex items-center gap-1.5 rounded-lg bg-gray-100 px-3 py-1.5 text-xs font-bold text-gray-600 hover:bg-gray-200 transition">
                      <SkipForward className="h-3.5 w-3.5" /> Skip
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      ))}
    </>
  );
}

function groupBy(items: TaskInstance[], mode: GroupMode, zones: Zone[]): { label: string; items: TaskInstance[] }[] {
  const groups = new Map<string, TaskInstance[]>();

  if (mode === 'triage') {
    for (const t of triageOrder) groups.set(t, []);
    groups.set('unset', []);
    for (const item of items) {
      const key = item.triage_status || 'unset';
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key)!.push(item);
    }
  } else if (mode === 'day') {
    for (const item of items) {
      const key = item.scheduled_for_date || 'Unscheduled';
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key)!.push(item);
    }
  } else {
    for (const item of items) {
      const zone = item.zone_id ? zones.find(z => z.id === item.zone_id)?.name : 'No Zone';
      const key = zone || 'No Zone';
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key)!.push(item);
    }
  }

  return Array.from(groups.entries())
    .filter(([, items]) => items.length > 0)
    .map(([label, items]) => ({
      label: mode === 'triage' ? label.charAt(0).toUpperCase() + label.slice(1).replace(/_/g, ' ') : label,
      items,
    }));
}
