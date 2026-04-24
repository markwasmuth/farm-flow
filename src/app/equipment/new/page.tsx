import { Wrench, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { getZones } from '@/lib/data';
import { supabase, PROPERTY_SLUG } from '@/lib/supabase';

export const dynamic = 'force-dynamic';

async function createEquipment(formData: FormData) {
  'use server';
  const name = String(formData.get('name') || '').trim();
  const equipment_type = String(formData.get('equipment_type') || '').trim();
  const make = String(formData.get('make') || '').trim() || null;
  const model = String(formData.get('model') || '').trim() || null;
  const serial_number = String(formData.get('serial_number') || '').trim() || null;
  const purchase_date = String(formData.get('purchase_date') || '').trim() || null;
  const current_hours = Number(formData.get('current_hours') || 0);
  const zone_id = String(formData.get('zone_id') || '').trim() || null;
  const maintenance_notes = String(formData.get('maintenance_notes') || '').trim() || null;

  if (!name || !equipment_type) return;

  // Look up property id
  const { data: prop } = await supabase
    .from('properties').select('id').eq('slug', PROPERTY_SLUG).single();
  if (!prop) return;

  // Create asset row
  const { data: asset, error: assetErr } = await supabase
    .from('assets')
    .insert({
      property_id: prop.id,
      zone_id,
      asset_type: 'equipment',
      name,
      condition_status: 'good',
    })
    .select('id')
    .single();
  if (assetErr || !asset) {
    console.error('asset insert error:', assetErr);
    return;
  }

  // Create equipment row
  const { error: eqErr } = await supabase.from('equipment').insert({
    asset_id: asset.id,
    equipment_type,
    make,
    model,
    serial_number,
    purchase_date,
    current_hours,
    maintenance_notes,
  });
  if (eqErr) {
    console.error('equipment insert error:', eqErr);
    return;
  }

  redirect('/equipment');
}

export default async function NewEquipmentPage() {
  const zones = await getZones();

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <Link href="/equipment" className="flex items-center gap-1 text-sm font-bold text-[var(--rbf-primary)] mb-2">
          <ArrowLeft className="h-4 w-4" /> Back to Equipment
        </Link>
        <h2 className="text-3xl font-extrabold tracking-tight flex items-center gap-3">
          <Wrench className="h-8 w-8 text-[var(--rbf-primary)]" />
          Add Equipment
        </h2>
        <p className="mt-1 text-sm text-[var(--rbf-on-surface-variant)]">Tractor, mower, attachment, tool — anything with hours or service intervals.</p>
      </div>

      <form action={createEquipment} className="space-y-4 rounded-2xl bg-white p-6 shadow-sm">
        <Field label="Name *" name="name" required placeholder="e.g. Kubota L6060" />
        <Field label="Type *" name="equipment_type" required placeholder="e.g. Tractor, Skid Steer, Mower" />
        <div className="grid grid-cols-2 gap-4">
          <Field label="Make" name="make" placeholder="Kubota" />
          <Field label="Model" name="model" placeholder="L6060" />
        </div>
        <Field label="Serial Number" name="serial_number" placeholder="Optional" />
        <div className="grid grid-cols-2 gap-4">
          <Field label="Purchase Date" name="purchase_date" type="date" />
          <Field label="Current Hours" name="current_hours" type="number" defaultValue="0" />
        </div>

        <div>
          <label className="text-xs font-bold uppercase tracking-wide text-[var(--rbf-on-surface-variant)]">Zone (optional)</label>
          <select name="zone_id" className="mt-1 w-full rounded-xl border border-[var(--rbf-outline)] bg-white px-3 py-2 text-sm">
            <option value="">— No zone —</option>
            {zones.map(z => <option key={z.id} value={z.id}>{z.name}</option>)}
          </select>
        </div>

        <div>
          <label className="text-xs font-bold uppercase tracking-wide text-[var(--rbf-on-surface-variant)]">Maintenance Notes</label>
          <textarea name="maintenance_notes" rows={4} className="mt-1 w-full rounded-xl border border-[var(--rbf-outline)] bg-white px-3 py-2 text-sm" placeholder="Service intervals, oil type, attachment notes…" />
        </div>

        <div className="flex gap-3">
          <button type="submit" className="rounded-xl bg-[var(--rbf-primary)] px-5 py-2.5 text-sm font-bold text-white hover:bg-[var(--rbf-primary-container)] transition">
            Save Equipment
          </button>
          <Link href="/equipment" className="rounded-xl bg-[var(--rbf-surface-low)] px-5 py-2.5 text-sm font-bold text-[var(--rbf-on-surface)] hover:bg-[var(--rbf-surface-high)] transition">
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
}

function Field({ label, name, type = 'text', required, placeholder, defaultValue }: {
  label: string; name: string; type?: string; required?: boolean; placeholder?: string; defaultValue?: string;
}) {
  return (
    <div>
      <label className="text-xs font-bold uppercase tracking-wide text-[var(--rbf-on-surface-variant)]">{label}</label>
      <input
        type={type}
        name={name}
        required={required}
        placeholder={placeholder}
        defaultValue={defaultValue}
        className="mt-1 w-full rounded-xl border border-[var(--rbf-outline)] bg-white px-3 py-2 text-sm"
      />
    </div>
  );
}
