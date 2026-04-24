import Link from 'next/link';
import { ListTodo, Plus } from 'lucide-react';
import { TaskStatusBadge } from '@/components/ui/status-badge';
import { TriageBadge } from '@/components/ui/triage-badge';
import { getTaskInstances, getTasks } from '@/lib/data';

export const dynamic = 'force-dynamic';

export default async function TasksPage() {
  const [taskInstances, tasks] = await Promise.all([getTaskInstances(), getTasks()]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-black uppercase tracking-[0.35em] text-[var(--rbf-on-surface-variant)]">All Tasks</p>
          <h2 className="mt-1 text-3xl font-extrabold tracking-tight flex items-center gap-3">
            <ListTodo className="h-8 w-8 text-[var(--rbf-primary)]" />
            Tasks
          </h2>
          <p className="mt-1 text-sm text-[var(--rbf-on-surface-variant)]">
            {tasks.length} task templates · {taskInstances.length} instances
          </p>
        </div>
        <Link href="/tasks/new" className="flex items-center gap-2 rounded-xl bg-[var(--rbf-primary)] px-4 py-2.5 text-sm font-bold text-white hover:bg-[var(--rbf-primary-container)] transition">
          <Plus className="h-4 w-4" /> Add Task
        </Link>
      </div>

      {taskInstances.length === 0 && tasks.length === 0 ? (
        <div className="rounded-2xl bg-white p-8 text-center shadow-sm">
          <ListTodo className="mx-auto h-12 w-12 text-[var(--rbf-on-surface-variant)]" />
          <p className="mt-3 text-sm text-[var(--rbf-on-surface-variant)]">No tasks yet. Create your first one to start tracking work.</p>
          <Link href="/tasks/new" className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[var(--rbf-primary)] px-4 py-2.5 text-sm font-bold text-white">
            <Plus className="h-4 w-4" /> Add Task
          </Link>
        </div>
      ) : taskInstances.length > 0 ? (
        <div className="space-y-2">
          {taskInstances.map(ti => (
            <Link key={ti.id} href={`/tasks/${ti.id}`} className="flex items-center justify-between gap-4 rounded-2xl bg-white p-4 shadow-sm hover:shadow-md transition">
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <TaskStatusBadge status={ti.status} />
                  <TriageBadge status={ti.triage_status} />
                  {ti.scheduled_for_date && <span className="text-[10px] font-bold uppercase text-[var(--rbf-on-surface-variant)]">{ti.scheduled_for_date}</span>}
                </div>
                <p className="font-bold truncate">{ti.task?.title || 'Unknown Task'}</p>
                <p className="text-sm text-[var(--rbf-on-surface-variant)] truncate">
                  {[ti.zone?.name, ti.asset?.name, ti.assigned_to && `(${ti.assigned_to})`].filter(Boolean).join(' — ')}
                </p>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="space-y-2">
          <p className="text-xs font-bold uppercase tracking-wide text-[var(--rbf-on-surface-variant)]">Task Templates</p>
          {tasks.map(t => (
            <div key={t.id} className="rounded-2xl bg-white p-4 shadow-sm">
              <p className="font-bold">{t.title}</p>
              <p className="text-sm text-[var(--rbf-on-surface-variant)]">{[t.zone?.name, t.asset?.name].filter(Boolean).join(' — ')}</p>
              {t.description && <p className="text-xs mt-1 text-[var(--rbf-on-surface-variant)]">{t.description}</p>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
