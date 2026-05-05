import { supabase, PROPERTY_SLUG } from '@/lib/supabase';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

// POST /api/complete-task
// Marks a task as complete: creates a task_instance record with status=completed
// and logs the completion date so it shows on the calendar.
export async function POST(req: Request) {
  let body: { taskId: string; notes?: string };
  try { body = await req.json(); }
  catch { return new Response('Invalid JSON', { status: 400 }); }

  const { taskId, notes } = body;
  if (!taskId) return new Response('taskId required', { status: 400 });

  const { data: prop } = await supabase
    .from('properties').select('id').eq('slug', PROPERTY_SLUG).single();
  if (!prop) return new Response('Property not found', { status: 404 });

  // Get the task so we know its asset/zone
  const { data: task, error: taskErr } = await supabase
    .from('tasks').select('*').eq('id', taskId).single();
  if (taskErr || !task) return new Response('Task not found', { status: 404 });

  const now = new Date().toISOString();
  const today = now.split('T')[0];

  // Check if already completed today
  const { data: existing } = await supabase
    .from('task_instances')
    .select('id')
    .eq('task_id', taskId)
    .eq('scheduled_for_date', today)
    .eq('status', 'completed')
    .maybeSingle();

  if (existing) {
    return new Response(JSON.stringify({ ok: true, alreadyDone: true }), {
      headers: { 'Content-Type': 'application/json' },
    });
  }

  // Create completed instance
  const { data, error } = await supabase
    .from('task_instances')
    .insert({
      task_id: taskId,
      property_id: prop.id,
      zone_id: task.zone_id,
      asset_id: task.asset_id,
      status: 'completed',
      scheduled_for_date: today,
      completed_at: now,
      completion_notes: notes ?? null,
    })
    .select('id')
    .single();

  if (error) {
    console.error('complete-task error:', error.message);
    return new Response(JSON.stringify({ error: error.message }), { status: 500 });
  }

  return new Response(JSON.stringify({ ok: true, instanceId: data.id, completedAt: now }), {
    headers: { 'Content-Type': 'application/json' },
  });
}
