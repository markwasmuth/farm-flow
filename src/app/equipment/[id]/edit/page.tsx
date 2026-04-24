import { Wrench, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { redirect, notFound } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { getZones, getEquipmentById } from '@/lib/data';
import { supabase } from '@/lib/supabase';

export const dynamic = 'force-dynamic';

export default async function EditEquipmentPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [eq, zones] = await Promise.all([getEquipmentById(id), getZones()]);
  if (!eq) notFound();

  async function updateEquipment(formData: FormData) {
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

    // Update asset name + zone
    const { error: assetErr } = await supabase
      .from('assets')
      .update({ name, zone_id })
      .eq('id', eq!.asset_id);
    if (assetErr) {
      console.error('asset update error:', assetErr);
      return;
    }

    // Update equipment fields
    const { error: eqErr } = await supabase
      .from('equipment')
      .update({
        equipment_type, make, model, serial_number,
        purchase_date, current_hours, maintenance_notes,
      })
      .eq('id', eq!.id);
    if (eqErr) {
      console.error('equipment update error:', eqErr);
      return;
    }

    revalidatePath('/equipment');
    revalidatePath(`/equipment/${eq!.id}`);
    redirect(`/equipment/${eq!.id}`);
  }

  async function deleteEquipment() {
    'use server';
    const { error: eqErr } = await supabase.from('equipment').delete().eq('id', eq!.id);
    if (eqErr) {
      console.error('equipment delete error:', eqErr);
      return;
    }
    const { error: assetErr } = await supabase.from('assets').delete().eq('id', eq!.asset_id);
    if (assetErr) {
      console.error('asset delete error:', assetErr);
      return;
    }
    revalidatePath('/equipment');
    redirect('/equipment');
  }

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <Link href={`/equipment/${eq.id}`} className="flex items-center gap-1 text-sm font-bold text-[var(--rbf-primary)] mb-2">
          <ArrowLeft className="h-4 w-4" /> Back
        </Link>
        <h2 className="text-3xl font-extrabold tracking-tight flex items-center gap-3">
          <Wrench className="h-8 w-8 text-[var(--rbf-primary)]" />
          Edit Equipment
        </h2>
      </div>

      <form action={updateEquipment} className="space-y-4 rounded-2xl bg-white p-6 shadow-sm">
        <Field label="Name *" name="name" required defaultValue={eq.asset?.name ?? ''} />
        <Field label="Type *" name="equipment_type" required defaultValue={eq.equipment_type} />
        <div className="grid grid-cols-2 gap-4">
          <Field label="Make" name="make" defaultValue={eq.make ?? ''} />
          <Field label="Model" name="model" defaultValue={eq.model ?? ''} />
        </div>
        <Field label="Serial Number" name="serial_number" defaultValue={eq.serial_number ?? ''} />
        <div className="grid grid-cols-2 gap-4">
          <Field label="Purchase Date" name="purchase_date" type="date" defaultValue={eq.purchase_date ?? ''} />
          <Field label="Current Hours" name="current_hours" type="number" defaultValue={String(eq.current_hours)} />
        </div>

        <div>
          <label className="text-xs font-bold uppercase tracking-wide text-[var(--rbf-on-surface-variant)]">Zone (optional)</label>
          <select name="zone_id" defaultValue={eq.asset?.zone_id ?? ''} className="mt-1 w-full rounded-xl border border-[var(--rbf-outline)] bg-white px-3 py-2 text-sm">
            <option value="">— No zone —</option>
            {zones.map(z => <option key={z.id} value={z.id}>{z.name}</option>)}
          </select>
        </div>

        <div>
          <label className="text-xs font-bold uppercase tracking-wide text-[var(--rbf-on-surface-variant)]">Maintenance Notes</label>
          <textarea name="maintenance_notes" rows={4} defaultValue={eq.maintenance_notes ?? ''}
            className="mt-1 w-full rounded-xl border border-[var(--rbf-outline)] bg-white px-3 py-2 text-sm" />
        </div>

        <div className="flex gap-3 pt-2">
          <button type="submit" className="rounded-xl bg-[var(--rbf-primary)] px-5 py-2.5 text-sm font-bold text-white hover:bg-[var(--rbf-primary-container)] transition">
            Save Changes
          </button>
          <Link href={`/equipment/${eq.id}`} className="rounded-xl bg-[var(--rbf-surface-low)] px-5 py-2.5 text-sm font-bold text-[var(--rbf-on-surface)] hover:bg-[var(--rbf-surface-high)] transition">
            Cancel
          </Link>
        </div>
      </form>

      <form action={deleteEquipment} className="rounded-2xl bg-red-50 p-6 shadow-sm">
        <h3 className="text-sm font-extrabold text-red-700 uppercase tracking-wide">Danger Zone</h3>
        <p className="mt-1 text-sm text-red-700">Delete this equipment and its asset record. Service rules and hour logs will be cascaded by the database.</p>
        <button type="submit"
          className="mt-3 rounded-xl bg-red-600 px-4 py-2 text-sm font-bold text-white hover:bg-red-700 transition">
          Delete Equipment
        </button>
      </form>
    </div>
  );
}

function Field({ label, name, type = 'text', required, defaultValue }: {
  label: string; name: string; type?: string; required?: boolean; defaultValue?: string;
}) {
  return (
    <div>
      <label className="text-xs font-bold uppercase tracking-wide text-[var(--rbf-on-surface-variant)]">{label}</label>
      <input
        type={type}
        name={name}
        required={required}
        defaultValue={defaultValue}
        className="mt-1 w-full rounded-xl border border-[var(--rbf-outline)] bg-white px-3 py-2 text-sm"
      />
    </div>
  );
}
