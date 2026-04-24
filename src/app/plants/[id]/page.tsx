import Link from 'next/link';
import { ArrowLeft, Sprout } from 'lucide-react';
import { getPlantById } from '@/lib/data';
import DiagnoseClient from './diagnose';

export const dynamic = 'force-dynamic';

export default async function PlantDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const plant = await getPlantById(id);

  if (!plant) {
    return (
      <div className="space-y-4">
        <Link href="/plants" className="flex items-center gap-2 text-sm font-semibold text-[var(--rbf-primary)]">
          <ArrowLeft className="h-4 w-4" /> Back to Plants
        </Link>
        <div className="rounded-2xl bg-white p-8 text-center shadow-sm">
          <p className="text-[var(--rbf-on-surface-variant)]">Plant not found.</p>
        </div>
      </div>
    );
  }

  const zoneName = plant.asset?.zone?.name ?? 'Unassigned';

  return (
    <div className="space-y-6">
      <Link href="/plants" className="flex items-center gap-2 text-sm font-semibold text-[var(--rbf-primary)]">
        <ArrowLeft className="h-4 w-4" /> Back to Plants
      </Link>

      <div className="rounded-2xl bg-white p-6 shadow-sm space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-wide text-[var(--rbf-on-surface-variant)]">
              {zoneName} {plant.variety ? `• ${plant.variety}` : ''}
            </p>
            <h2 className="mt-1 text-2xl font-extrabold flex items-center gap-2">
              <Sprout className="h-6 w-6 text-[var(--rbf-primary)]" />
              {plant.common_name}
            </h2>
            {plant.scientific_name && (
              <p className="text-sm italic text-[var(--rbf-on-surface-variant)]">{plant.scientific_name}</p>
            )}
          </div>
          {plant.quantity && (
            <span className="rounded-full bg-[var(--rbf-surface-low)] px-3 py-1 text-sm font-bold">
              ×{plant.quantity}
            </span>
          )}
        </div>

        {plant.care_notes && (
          <div className="rounded-xl bg-[var(--rbf-surface-low)] p-4">
            <p className="text-xs font-bold uppercase tracking-wide text-[var(--rbf-on-surface-variant)]">Care Notes</p>
            <p className="mt-1 text-sm whitespace-pre-line">{plant.care_notes}</p>
          </div>
        )}

        <div className="grid gap-3 sm:grid-cols-3">
          <InfoCard label="Planted" value={plant.planted_at ?? 'Unknown'} />
          <InfoCard label="Condition" value={plant.condition_status ?? 'Unknown'} />
          <InfoCard label="Irrigation" value={plant.irrigation_status ?? 'Unknown'} />
        </div>
      </div>

      <DiagnoseClient
        plantName={plant.common_name}
        careNotes={plant.care_notes ?? ''}
        zoneName={zoneName}
      />
    </div>
  );
}

function InfoCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-[var(--rbf-surface-low)] p-3">
      <p className="text-[10px] font-bold uppercase tracking-wide text-[var(--rbf-on-surface-variant)]">{label}</p>
      <p className="mt-1 font-semibold text-sm capitalize">{value}</p>
    </div>
  );
}
