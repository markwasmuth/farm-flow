'use server';

import { revalidatePath } from 'next/cache';
import { supabase } from '@/lib/supabase';
import type { TaskInstanceStatus } from '@/lib/types';

export async function updateTaskInstanceStatus(id: string, status: TaskInstanceStatus, blockedReason?: string) {
  const patch: Record<string, unknown> = { status };
  if (status === 'completed') {
    patch.completed_at = new Date().toISOString();
  }
  if (status === 'blocked' && blockedReason) {
    patch.blocked_reason = blockedReason;
  }
  const { error } = await supabase.from('task_instances').update(patch).eq('id', id);
  if (error) {
    console.error('updateTaskInstanceStatus error:', error.message);
    throw new Error(error.message);
  }
  revalidatePath('/weekly-plan');
  revalidatePath('/');
  revalidatePath('/tasks');
}

export async function completeTaskInstance(
  id: string,
  opts: { notes?: string; anomaly?: boolean; followUpDate?: string; verifyDate?: string },
) {
  const patch: Record<string, unknown> = {
    status: 'completed',
    completed_at: new Date().toISOString(),
  };
  if (opts.notes) patch.completion_notes = opts.notes;
  if (opts.anomaly) patch.anomaly_flag = true;
  if (opts.followUpDate) patch.follow_up_date = opts.followUpDate;
  if (opts.verifyDate) patch.verify_result_date = opts.verifyDate;

  const { error } = await supabase.from('task_instances').update(patch).eq('id', id);
  if (error) {
    console.error('completeTaskInstance error:', error.message);
    throw new Error(error.message);
  }
  revalidatePath('/weekly-plan');
  revalidatePath('/');
  revalidatePath('/tasks');
  revalidatePath(`/tasks/${id}`);
}
