'use client';

import { useState } from 'react';
import { CheckCircle2, Circle, Loader2, ChevronDown, ChevronUp, Clock } from 'lucide-react';

type Task = {
  id: string;
  title: string;
  recurrence_rule: string | null;
  notes: string | null;
  category: string | null;
};

type CompletedToday = Set<string>;

function recurLabel(rule: string | null) {
  const map: Record<string, string> = {
    daily: 'Daily', twice_daily: '2× daily', weekly: 'Weekly',
    monthly: 'Monthly', seasonal: 'Seasonal', as_needed: 'As needed',
  };
  return rule ? (map[rule] ?? rule) : 'As needed';
}

function recurBadgeColor(rule: string | null) {
  if (rule === 'daily' || rule === 'twice_daily') return 'bg-emerald-100 text-emerald-700';
  if (rule === 'weekly') return 'bg-blue-100 text-blue-700';
  if (rule === 'monthly') return 'bg-purple-100 text-purple-700';
  return 'bg-[var(--rbf-surface-low)] text-[var(--rbf-on-surface-variant)]';
}

export function TaskChecklist({
  tasks,
  completedTodayIds,
  entityName,
}: {
  tasks: Task[];
  completedTodayIds: string[];
  entityName: string;
}) {
  const [done, setDone] = useState<CompletedToday>(new Set(completedTodayIds));
  const [loading, setLoading] = useState<Set<string>>(new Set());
  const [expanded, setExpanded] = useState(true);
  const [justDone, setJustDone] = useState<string[]>([]);

  const total = tasks.length;
  const doneCount = done.size;
  const allDone = total > 0 && doneCount >= total;

  async function complete(taskId: string) {
    if (done.has(taskId) || loading.has(taskId)) return;
    setLoading(l => new Set([...l, taskId]));
    try {
      const res = await fetch('/rockbottom/api/complete-task', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ taskId }),
      });
      if (res.ok) {
        setDone(d => new Set([...d, taskId]));
        const task = tasks.find(t => t.id === taskId);
        if (task) setJustDone(j => [...j, task.title]);
      }
    } catch {
      // silently fail — UI is optimistic
    } finally {
      setLoading(l => { const n = new Set(l); n.delete(taskId); return n; });
    }
  }

  if (tasks.length === 0) return null;

  return (
    <div className="rounded-3xl bg-white border border-[var(--rbf-outline-variant)] shadow-sm overflow-hidden">
      {/* Header */}
      <button
        onClick={() => setExpanded(e => !e)}
        className="w-full flex items-center justify-between px-6 py-4 hover:bg-[var(--rbf-surface-low)] transition"
      >
        <div className="flex items-center gap-3">
          <Clock className="h-5 w-5 text-[var(--rbf-primary)]" />
          <div className="text-left">
            <p className="font-extrabold text-sm">Care Tasks</p>
            <p className="text-xs text-[var(--rbf-on-surface-variant)]">
              {allDone ? '✅ All done today!' : `${doneCount} of ${total} done today`}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          {/* Progress bar */}
          <div className="hidden sm:block w-24 h-2 rounded-full bg-[var(--rbf-surface-low)] overflow-hidden">
            <div
              className="h-full bg-[var(--rbf-primary)] rounded-full transition-all"
              style={{ width: `${total > 0 ? (doneCount / total) * 100 : 0}%` }}
            />
          </div>
          {expanded ? <ChevronUp className="h-4 w-4 text-[var(--rbf-on-surface-variant)]" /> : <ChevronDown className="h-4 w-4 text-[var(--rbf-on-surface-variant)]" />}
        </div>
      </button>

      {/* Task list */}
      {expanded && (
        <div className="divide-y divide-[var(--rbf-outline-variant)]">
          {tasks.map(task => {
            const isDone = done.has(task.id);
            const isLoading = loading.has(task.id);
            return (
              <button
                key={task.id}
                onClick={() => complete(task.id)}
                disabled={isDone || isLoading}
                className={`w-full flex items-center gap-4 px-6 py-4 text-left transition ${
                  isDone
                    ? 'bg-emerald-50 cursor-default'
                    : 'hover:bg-[var(--rbf-surface-low)] active:scale-[0.99]'
                }`}
              >
                {/* Check icon */}
                <div className="flex-shrink-0">
                  {isLoading ? (
                    <Loader2 className="h-6 w-6 animate-spin text-[var(--rbf-primary)]" />
                  ) : isDone ? (
                    <CheckCircle2 className="h-6 w-6 text-emerald-600" />
                  ) : (
                    <Circle className="h-6 w-6 text-[var(--rbf-outline)]" />
                  )}
                </div>

                {/* Task info */}
                <div className="flex-1 min-w-0">
                  <p className={`font-semibold text-sm ${isDone ? 'line-through text-[var(--rbf-on-surface-variant)]' : ''}`}>
                    {task.title}
                  </p>
                  {task.notes && !isDone && (
                    <p className="text-xs text-[var(--rbf-on-surface-variant)] mt-0.5 truncate">{task.notes}</p>
                  )}
                  {isDone && (
                    <p className="text-xs text-emerald-600 mt-0.5 font-medium">Logged ✓</p>
                  )}
                </div>

                {/* Recurrence badge */}
                <span className={`flex-shrink-0 text-[10px] font-black uppercase tracking-wide px-2 py-1 rounded-full ${recurBadgeColor(task.recurrence_rule)}`}>
                  {recurLabel(task.recurrence_rule)}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {/* All done celebration */}
      {allDone && expanded && (
        <div className="px-6 py-4 bg-emerald-50 border-t border-emerald-100 text-sm font-bold text-emerald-700 text-center">
          🎉 All care tasks done for {entityName} today
        </div>
      )}
    </div>
  );
}
