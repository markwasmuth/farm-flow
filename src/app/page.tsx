import Link from 'next/link';
import { AlertTriangle, Clock, Ban, Eye, Wrench, Truck, CalendarRange } from 'lucide-react';
import { TaskStatusBadge } from '@/components/ui/status-badge';
import { TriageBadge } from '@/components/ui/triage-badge';
import {
  getTaskInstances, getEquipment, getServiceRules, getVendorJobs,
} from '@/lib/data';
import type { TaskInstance } from '@/lib/types';

export const dynamic = 'force-dynamic';

function todayIso(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export default async function DashboardPage() {
  const [taskInstances, equipment, serviceRules, vendorJobs] = await Promise.all([
    getTaskInstances(), getEquipment(), getServiceRules(), getVendorJobs(),
  ]);

  const today = todayIso();

  const todayTasks = taskInstances.filter(ti => ti.scheduled_for_date === today && !['completed', 'skipped'].includes(ti.status));
  const overdueTasks = taskInstances.filter(
    ti => ti.status === 'overdue' ||
      (ti.scheduled_for_date && ti.scheduled_for_date < today && !['completed', 'skipped'].includes(ti.status))
  );
  const blockedTasks = taskInstances.filter(ti => ['blocked', 'waiting', 'waiting_on_vendor'].includes(ti.status));
  const followUpsDue = taskInstances.filter(ti => ti.follow_up_date === today || ti.verify_result_date === today);
  const vendorJobsActive = vendorJobs.filter(vj => ['waiting_on_vendor', 'follow_up_needed', 'scheduled'].includes(vj.status));

  const equipmentDue = equipment.filter(eq => {
    const rules = serviceRules.filter(sr => sr.equipment_id === eq.id);
    return rules.some(sr => sr.next_due_at_hours && eq.current_hours >= (sr.next_due_at_hours - 10));
  });

  const greeting = new Date().getHours() < 12 ? 'Good morning' : new Date().getHours() < 18 ? 'Good afternoon' : 'Good evening';
  const todayLabel = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });

  return (
    <div className="space-y-8">
      <div>
        <p className="text-xs font-black uppercase tracking-[0.35em] text-[var(--rbf-on-surface-variant)]">Dashboard</p>
        <h2 className="mt-1 text-3xl font-extrabold tracking-tight">{greeting}, Mark</h2>
        <p className="mt-1 text-sm text-[var(--rbf-on-surface-variant)]">{todayLabel}</p>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <KpiCard label="Due Today" value={todayTasks.length} accent={todayTasks.length > 0 ? 'blue' : 'gray'} />
        <KpiCard label="Overdue" value={overdueTasks.length} accent={overdueTasks.length > 0 ? 'red' : 'gray'} />
        <KpiCard label="Blocked / Waiting" value={blockedTasks.length} accent={blockedTasks.length > 0 ? 'orange' : 'gray'} />
        <KpiCard label="Follow-Ups Due" value={followUpsDue.length} accent={followUpsDue.length > 0 ? 'yellow' : 'gray'} />
      </div>

      {/* Today's Tasks */}
      <DashboardSection icon={<Clock className="h-5 w-5" />} title="Today&apos;s Tasks" count={todayTasks.length} emptyText="Nothing due today." linkHref="/weekly-plan" linkText="Open Weekly Plan">
        {todayTasks.map(ti => <TaskRow key={ti.id} instance={ti} />)}
      </DashboardSection>

      {/* Overdue */}
      {overdueTasks.length > 0 && (
        <DashboardSection icon={<AlertTriangle className="h-5 w-5 text-red-600" />} title="Overdue" count={overdueTasks.length}>
          {overdueTasks.map(ti => <TaskRow key={ti.id} instance={ti} />)}
        </DashboardSection>
      )}

      {/* Blocked / Waiting */}
      {blockedTasks.length > 0 && (
        <DashboardSection icon={<Ban className="h-5 w-5 text-orange-600" />} title="Blocked / Waiting" count={blockedTasks.length}>
          {blockedTasks.map(ti => <TaskRow key={ti.id} instance={ti} />)}
        </DashboardSection>
      )}

      {/* Follow-Ups Due */}
      {followUpsDue.length > 0 && (
        <DashboardSection icon={<Eye className="h-5 w-5 text-yellow-600" />} title="Follow-Ups Due Today" count={followUpsDue.length}>
          {followUpsDue.map(ti => <TaskRow key={ti.id} instance={ti} />)}
        </DashboardSection>
      )}

      {/* Equipment Service Due */}
      {equipmentDue.length > 0 && (
        <DashboardSection icon={<Wrench className="h-5 w-5 text-[var(--rbf-primary)]" />} title="Equipment Service Due" count={equipmentDue.length} linkHref="/equipment" linkText="All Equipment">
          {equipmentDue.map(eq => {
            const rules = serviceRules.filter(sr => sr.equipment_id === eq.id);
            const urgentRule = rules.find(sr => sr.next_due_at_hours && eq.current_hours >= (sr.next_due_at_hours - 10));
            return (
              <Link key={eq.id} href={`/equipment/${eq.id}`} className="flex items-center justify-between gap-4 rounded-2xl bg-white p-4 shadow-sm hover:shadow-md transition">
                <div>
                  <p className="font-bold">{eq.asset?.name || eq.equipment_type}</p>
                  <p className="text-sm text-[var(--rbf-on-surface-variant)]">{eq.make} {eq.model} — {eq.current_hours} hrs</p>
                  {urgentRule && <p className="text-xs font-semibold text-red-600 mt-1">{urgentRule.service_type} due at {urgentRule.next_due_at_hours} hrs</p>}
                </div>
                <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold uppercase ${eq.current_hours >= (urgentRule?.next_due_at_hours ?? Infinity) ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'}`}>
                  {eq.current_hours >= (urgentRule?.next_due_at_hours ?? Infinity) ? 'Overdue' : 'Due Soon'}
                </span>
              </Link>
            );
          })}
        </DashboardSection>
      )}

      {/* Vendor Jobs */}
      {vendorJobsActive.length > 0 && (
        <DashboardSection icon={<Truck className="h-5 w-5 text-purple-600" />} title="Vendor Jobs" count={vendorJobsActive.length} linkHref="/vendors" linkText="All Vendors">
          {vendorJobsActive.map(vj => (
            <Link key={vj.id} href="/vendors" className="flex items-center justify-between gap-4 rounded-2xl bg-white p-4 shadow-sm hover:shadow-md transition">
              <div>
                <p className="font-bold">{vj.title}</p>
                <p className="text-sm text-[var(--rbf-on-surface-variant)]">{vj.vendor?.name} — {vj.latest_update}</p>
              </div>
              <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold uppercase ${vj.status === 'waiting_on_vendor' ? 'bg-purple-100 text-purple-700' : vj.status === 'scheduled' ? 'bg-blue-100 text-blue-700' : 'bg-yellow-100 text-yellow-700'}`}>
                {vj.status.replace(/_/g, ' ')}
              </span>
            </Link>
          ))}
        </DashboardSection>
      )}

      {/* Quick Link */}
      <Link href="/weekly-plan" className="flex items-center gap-3 rounded-2xl bg-[var(--rbf-primary)] p-5 text-white shadow-lg hover:bg-[var(--rbf-primary-container)] transition">
        <CalendarRange className="h-6 w-6" />
        <div>
          <p className="font-extrabold text-lg">Open Weekly Plan</p>
          <p className="text-sm text-white/80">See everything that matters this week</p>
        </div>
      </Link>
    </div>
  );
}

function KpiCard({ label, value, accent }: { label: string; value: number; accent: string }) {
  const colors: Record<string, string> = {
    red: 'text-red-600', orange: 'text-orange-600', blue: 'text-blue-600',
    yellow: 'text-yellow-600', gray: 'text-gray-400', green: 'text-green-600',
  };
  return (
    <div className="rounded-2xl bg-white p-4 shadow-sm">
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--rbf-on-surface-variant)]">{label}</p>
      <p className={`mt-2 text-3xl font-extrabold ${colors[accent] || colors.gray}`}>{value}</p>
    </div>
  );
}

function DashboardSection({ icon, title, count, emptyText, linkHref, linkText, children }: {
  icon: React.ReactNode; title: string; count: number;
  emptyText?: string; linkHref?: string; linkText?: string; children: React.ReactNode;
}) {
  return (
    <section className="space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          {icon}
          <h3 className="text-xl font-extrabold tracking-tight">{title}</h3>
          <span className="rounded-full bg-[var(--rbf-surface-high)] px-2 py-0.5 text-xs font-bold">{count}</span>
        </div>
        {linkHref && <Link href={linkHref} className="text-sm font-bold text-[var(--rbf-primary)]">{linkText}</Link>}
      </div>
      {count === 0 && emptyText ? (
        <p className="rounded-2xl bg-white p-4 text-sm text-[var(--rbf-on-surface-variant)]">{emptyText}</p>
      ) : (
        <div className="space-y-2">{children}</div>
      )}
    </section>
  );
}

function TaskRow({ instance: ti }: { instance: TaskInstance }) {
  return (
    <Link href={`/tasks/${ti.id}`} className="flex items-center justify-between gap-4 rounded-2xl bg-white p-4 shadow-sm hover:shadow-md transition">
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2 mb-1">
          <TaskStatusBadge status={ti.status} />
          <TriageBadge status={ti.triage_status} />
          {ti.external_deadline && (
            <span className="text-[10px] font-bold uppercase text-red-600">Deadline: {ti.external_deadline}</span>
          )}
        </div>
        <p className="font-bold truncate">{ti.task?.title || 'Unknown Task'}</p>
        <p className="text-sm text-[var(--rbf-on-surface-variant)] truncate">
          {[ti.zone?.name, ti.asset?.name, ti.assigned_to].filter(Boolean).join(' — ')}
        </p>
        {ti.why_it_matters && (
          <p className="text-xs text-[var(--rbf-on-surface-variant)] mt-1 italic truncate">{ti.why_it_matters}</p>
        )}
        {ti.blocked_reason && (
          <p className="text-xs text-red-600 mt-1">Blocked: {ti.blocked_reason}</p>
        )}
      </div>
    </Link>
  );
}
