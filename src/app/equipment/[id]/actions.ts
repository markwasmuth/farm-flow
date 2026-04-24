'use server';

import { revalidatePath } from 'next/cache';
import { supabase } from '@/lib/supabase';

export async function logEquipmentHours(
  equipmentId: string,
  hoursAdded: number,
  note: string | null,
) {
  if (hoursAdded <= 0) throw new Error('Hours must be greater than zero.');

  const { data: eq, error: fetchErr } = await supabase
    .from('equipment')
    .select('current_hours')
    .eq('id', equipmentId)
    .single();
  if (fetchErr || !eq) throw new Error(fetchErr?.message ?? 'Equipment not found');

  const resulting = Number(eq.current_hours) + hoursAdded;

  const { error: logErr } = await supabase.from('equipment_hour_logs').insert({
    equipment_id: equipmentId,
    entry_date: new Date().toISOString().slice(0, 10),
    hours_added: hoursAdded,
    resulting_total_hours: resulting,
    note,
  });
  if (logErr) throw new Error(logErr.message);

  const { error: updErr } = await supabase
    .from('equipment')
    .update({ current_hours: resulting })
    .eq('id', equipmentId);
  if (updErr) throw new Error(updErr.message);

  revalidatePath(`/equipment/${equipmentId}`);
  revalidatePath('/equipment');
  revalidatePath('/');
}
