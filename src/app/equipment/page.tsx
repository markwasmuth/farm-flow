import Link from 'next/link';
import { Wrench, Plus } from 'lucide-react';
import { getEquipment, getServiceRules } from '@/lib/data';

export const dynamic = 'force-dynamic';

export default async function EquipmentPage() {
  const [equipment, serviceRules] = await Promise.all([getEquipment(), getServiceRules()]);

  function getServiceStatus(equipmentId: string, currentHours: number) {
    const rules = serviceRules.filter(sr => sr.equipment_id === equipmentId);
    if (rules.length === 0) return { label: 'No Rules', className: 'bg-gray-100 text-gray-500' };
    const overdue = rules.find(r => r.next_due_at_hours && currentHours >= r.next_due_at_hours);
    if (overdue) return { label: 'Overdue', className: 'bg-red-100 text-red-700' };
    const dueSoon = rules.find(r => r.next_due_at_hours && currentHours >= (r.next_due_at_hours - 10));
    if (dueSoon) return { label: 'Due Soon', className: 'bg-yellow-100 text-yellow-700' };
    return { label: 'Current', className: 'bg-green-100 text-green-700' };
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-black uppercase tracking-[0.35em] text-[var(--rbf-on-surface-variant)]">Inventory</p>
          <h2 className="mt-1 text-3xl font-extrabold tracking-tight flex items-center gap-3">
            <Wrench className="h-8 w-8 text-[var(--rbf-primary)]" />
            Equipment
          </h2>
          <p className="mt-1 text-sm text-[var(--rbf-on-surface-variant)]">{equipment.length} pieces tracked</p>
        </div>
        <Link href="/equipment/new" className="flex items-center gap-2 rounded-xl bg-[var(--rbf-primary)] px-4 py-2.5 text-sm font-bold text-white hover:bg-[var(--rbf-primary-container)] transition">
          <Plus className="h-4 w-4" /> Add Equipment
        </Link>
      </div>

      {equipment.length === 0 ? (
        <div className="rounded-2xl bg-white p-8 text-center">
          <Wrench className="mx-auto h-12 w-12 text-[var(--rbf-on-surface-variant)]" />
          <p className="mt-3 text-sm text-[var(--rbf-on-surface-variant)]">No equipment yet. Add your first piece — Kubota L6060, Bobcat T770, etc.</p>
          <Link href="/equipment/new" className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[var(--rbf-primary)] px-4 py-2.5 text-sm font-bold text-white">
            <Plus className="h-4 w-4" /> Add Equipment
          </Link>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {equipment.map(eq => {
            const serviceStatus = getServiceStatus(eq.id, eq.current_hours);
            return (
              <Link key={eq.id} href={`/equipment/${eq.id}`} className="rounded-2xl bg-white p-5 shadow-sm hover:shadow-md transition">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wide text-[var(--rbf-on-surface-variant)]">{eq.equipment_type}</p>
                    <h3 className="text-lg font-extrabold mt-0.5">{eq.asset?.name}</h3>
                    <p className="text-sm text-[var(--rbf-on-surface-variant)]">{eq.make} {eq.model}</p>
                  </div>
                  <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${serviceStatus.className}`}>
                    {serviceStatus.label}
                  </span>
                </div>
                <div className="rounded-xl bg-[var(--rbf-surface-low)] p-3">
                  <p className="text-[10px] font-bold uppercase tracking-wide text-[var(--rbf-on-surface-variant)]">Current Hours</p>
                  <p className="mt-1 text-2xl font-extrabold">{eq.current_hours}</p>
                </div>
                {eq.next_service_at_hours && (
                  <p className="mt-3 text-xs text-[var(--rbf-on-surface-variant)]">
                    Next service: <span className="font-semibold">{eq.next_service_at_hours} hrs</span>
                    {eq.current_hours < eq.next_service_at_hours && <span> ({eq.next_service_at_hours - eq.current_hours} hrs remaining)</span>}
                  </p>
                )}
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
