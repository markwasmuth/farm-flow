import Link from 'next/link';
import { Sprout, Plus } from 'lucide-react';
import { getPlants } from '@/lib/data';

export const dynamic = 'force-dynamic';

export default async function PlantsPage() {
  const plants = await getPlants();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-black uppercase tracking-[0.35em] text-[var(--rbf-on-surface-variant)]">Inventory</p>
          <h2 className="mt-1 text-3xl font-extrabold tracking-tight flex items-center gap-3">
            <Sprout className="h-8 w-8 text-[var(--rbf-primary)]" />
            Plants &amp; Gardens
          </h2>
          <p className="mt-1 text-sm text-[var(--rbf-on-surface-variant)]">{plants.length} plants tracked</p>
        </div>
        <button className="flex items-center gap-2 rounded-xl bg-[var(--rbf-primary)] px-4 py-2.5 text-sm font-bold text-white hover:bg-[var(--rbf-primary-container)] transition">
          <Plus className="h-4 w-4" /> Add Plant
        </button>
      </div>

      {plants.length === 0 ? (
        <div className="rounded-2xl bg-white p-8 text-center text-sm text-[var(--rbf-on-surface-variant)]">
          No plants found.
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {plants.map(p => {
            const zone = p.asset?.zone;
            return (
              <Link key={p.id} href={`/plants/${p.id}`} className="rounded-2xl bg-white p-5 shadow-sm hover:shadow-md transition block">
                <div className="flex items-start justify-between mb-2">
                  <div className="min-w-0">
                    <p className="text-xs font-bold uppercase tracking-wide text-[var(--rbf-primary)]">{p.condition_status || 'good'}</p>
                    <h3 className="text-lg font-extrabold mt-0.5">{p.common_name}</h3>
                    {p.scientific_name && <p className="text-xs italic text-[var(--rbf-on-surface-variant)] truncate">{p.scientific_name}</p>}
                  </div>
                  <div className="rounded-xl bg-[var(--rbf-surface-low)] px-3 py-2 text-right">
                    <p className="text-[10px] font-bold uppercase tracking-wide text-[var(--rbf-on-surface-variant)]">Qty</p>
                    <p className="text-lg font-extrabold">{p.quantity ?? '—'}</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2 mt-3">
                  <div className="rounded-lg bg-[var(--rbf-surface-low)] p-2">
                    <p className="text-[10px] font-bold uppercase tracking-wide text-[var(--rbf-on-surface-variant)]">Zone</p>
                    <p className="text-sm font-semibold mt-0.5">{zone?.name || '—'}</p>
                  </div>
                  <div className="rounded-lg bg-[var(--rbf-surface-low)] p-2">
                    <p className="text-[10px] font-bold uppercase tracking-wide text-[var(--rbf-on-surface-variant)]">Irrigation</p>
                    <p className="text-sm font-semibold mt-0.5">{p.irrigation_status || '—'}</p>
                  </div>
                </div>
                {p.care_notes && (
                  <p className="text-xs text-[var(--rbf-on-surface-variant)] mt-3 whitespace-pre-line">{p.care_notes}</p>
                )}
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
