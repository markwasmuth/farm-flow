import Link from 'next/link';
import { ArrowLeft, Plus } from 'lucide-react';
import { redirect } from 'next/navigation';
import { getZones, getAssets } from '@/lib/data';
import { supabase, PROPERTY_SLUG } from '@/lib/supabase';
import { TASK_CATEGORIES } from '@/lib/types';
import NewTaskForm from './form';

export const dynamic = 'force-dynamic';

async function createTask(formData: FormData) {
  'use server';
  const title = String(formData.get('title') || '').trim();
  const description = String(formData.get('description') || '').trim() || null;
  const category = String(formData.get('category') || 'general');
  const zone_id = String(formData.get('zone_id') || '').trim() || null;
  const asset_id = String(formData.get('asset_id') || '').trim() || null;
  const recurrence_rule = String(formData.get('recurrence_rule') || '').trim() || null;
  const start_date = String(formData.get('start_date') || '').trim() || null;
  const assigned_to = String(formData.get('assigned_to') || '').trim() || null;
  const triage_status = String(formData.get('triage_status') || 'soon');
  const external_deadline = String(formData.get('external_deadline') || '').trim() || null;
  const why_it_matters = String(formData.get('why_it_matters') || '').trim() || null;

  if (!title) return;

  const { data: prop } = await supabase
    .from('properties').select('id').eq('slug', PROPERTY_SLUG).single();
  if (!prop) return;

  const { data: task, error: taskErr } = await supabase
    .from('tasks')
    .insert({
      property_id: prop.id,
      zone_id,
      asset_id,
      title,
      description,
      category,
      recurrence_rule,
      start_date,
      default_assignee_name: assigned_to,
      default_triage_status: triage_status,
      status: 'active',
    })
    .select('id')
    .single();
  if (taskErr || !task) {
    console.error('task insert error:', taskErr);
    return;
  }

  // If start_date is provided, also create the first task_instance
  if (start_date) {
    await supabase.from('task_instances').insert({
      task_id: task.id,
      property_id: prop.id,
      zone_id,
      asset_id,
      scheduled_for_date: start_date,
      status: 'planned',
      triage_status,
      why_it_matters,
      external_deadline,
      assigned_to,
    });
  }

  redirect('/tasks');
}

export default async function NewTaskPage() {
  const [zones, assets] = await Promise.all([getZones(), getAssets()]);

  return (
    <div className="space-y-6 max-w-3xl">
      <Link href="/tasks" className="flex items-center gap-2 text-sm font-semibold text-[var(--rbf-primary)]">
        <ArrowLeft className="h-4 w-4" /> Back to Tasks
      </Link>

      <div>
        <p className="text-xs font-black uppercase tracking-[0.35em] text-[var(--rbf-on-surface-variant)]">New</p>
        <h2 className="mt-1 text-3xl font-extrabold tracking-tight flex items-center gap-3">
          <Plus className="h-8 w-8 text-[var(--rbf-primary)]" />
          Add Task
        </h2>
      </div>

      <NewTaskForm
        zones={zones}
        assets={assets}
        categories={[...TASK_CATEGORIES]}
        action={createTask}
      />
    </div>
  );
}
