import Link from 'next/link';
import { ArrowLeft, Wrench, Pencil } from 'lucide-react';
import { getEquipmentById, getServiceRulesForEquipment } from '@/lib/data';
import { supabase } from '@/lib/supabase';
import EquipmentHoursClient from './client';

export const dynamic = 'force-dynamic';

export default async function EquipmentDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const eq = await getEquipmentById(id);

  if (!eq) {
    return (
      <div className="space-y-4">
        <Link href="/equipment" className="flex items-center gap-2 text-sm font-semibold text-[var(--rbf-primary)]">
          <ArrowLeft className="h-4 w-4" /> Back to Equipment
        </Link>
        <div className="rounded-2xl bg-white p-8 text-center shadow-sm">
          <p className="text-[var(--rbf-on-surface-variant)]">Equipment not found.</p>
        </div>
      </div>
    );
  }

  const [rules, logsResult] = await Promise.all([
    getServiceRulesForEquipment(eq.id),
    supabase
      .from('equipment_hour_logs')
      .select('*')
      .eq('equipment_id', eq.id)
      .order('logged_at', { ascending: false })
      .limit(20),
  ]);
  const logs = logsResult.data ?? [];

  return (
    <div className="space-y-6">
      <Link href="/equipment" className="flex items-center gap-2 text-sm font-semibold text-[var(--rbf-primary)]">
        <ArrowLeft className="h-4 w-4" /> Back to Equipment
      </Link>

      {/* Identity */}
      <div className="rounded-2xl bg-white p-6 shadow-sm">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-wide text-[var(--rbf-on-surface-variant)]">{eq.equipment_type}</p>
            <h2 className="mt-1 text-2xl font-extrabold">{eq.asset?.name}</h2>
            <p className="text-sm text-[var(--rbf-on-surface-variant)]">
              {eq.make} {eq.model}{eq.serial_number ? ` — SN: ${eq.serial_number}` : ''}
            </p>
          </div>
          <Link href={`/equipment/${eq.id}/edit`}
            className="flex items-center gap-1.5 rounded-xl bg-[var(--rbf-surface-low)] px-3 py-2 text-xs font-bold hover:bg-[var(--rbf-surface-high)] transition">
            <Pencil className="h-3.5 w-3.5" /> Edit
          </Link>
        </div>
        {eq.maintenance_notes && <p className="mt-3 text-sm">{eq.maintenance_notes}</p>}
      </div>

      {/* Hours + Log (interactive) */}
      <EquipmentHoursClient equipmentId={eq.id} currentHours={eq.current_hours} logs={logs} />

      {/* Service Rules */}
      <div className="rounded-2xl bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-lg font-extrabold flex items-center gap-2">
            <Wrench className="h-5 w-5" /> Service Rules
          </h3>
        </div>
        {rules.length > 0 ? (
          <div className="space-y-2">
            {rules.map(rule => {
              const isOverdue = rule.next_due_at_hours && eq.current_hours >= rule.next_due_at_hours;
              const isDueSoon = rule.next_due_at_hours && eq.current_hours >= (rule.next_due_at_hours - 10);
              const status = isOverdue ? { label: 'Overdue', className: 'bg-red-100 text-red-700' }
                : isDueSoon ? { label: 'Due Soon', className: 'bg-yellow-100 text-yellow-700' }
                : { label: 'Current', className: 'bg-green-100 text-green-700' };
              return (
                <div key={rule.id} className="rounded-xl bg-[var(--rbf-surface-low)] p-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-bold">{rule.service_type}</p>
                      <p className="text-xs text-[var(--rbf-on-surface-variant)]">
                        Every {rule.interval_hours ? `${rule.interval_hours} hrs` : `${rule.interval_days} days`}
                        {rule.next_due_at_hours && ` • Next: ${rule.next_due_at_hours} hrs`}
                      </p>
                      {rule.notes && <p className="text-xs italic mt-1">{rule.notes}</p>}
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${status.className}`}>{status.label}</span>
                      <span className="text-[10px] text-[var(--rbf-on-surface-variant)]">{rule.source.replace(/_/g, ' ')}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <p className="text-sm text-[var(--rbf-on-surface-variant)]">No service rules yet. Add one or research intervals from manufacturer specs.</p>
        )}
      </div>
    </div>
  );
}
