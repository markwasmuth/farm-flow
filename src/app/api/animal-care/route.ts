import { supabase, PROPERTY_SLUG } from '@/lib/supabase';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function POST(req: Request) {
  let body: { animalId: string; title: string; recurrence: string; notes?: string };
  try {
    body = await req.json();
  } catch {
    return new Response('Invalid JSON', { status: 400 });
  }

  const { animalId, title, recurrence, notes } = body;
  if (!animalId || !title) {
    return new Response('animalId and title required', { status: 400 });
  }

  // Get property id
  const { data: prop } = await supabase
    .from('properties').select('id').eq('slug', PROPERTY_SLUG).single();
  if (!prop) return new Response('Property not found', { status: 404 });

  // Insert task linked to this animal asset
  const { data, error } = await supabase
    .from('tasks')
    .insert({
      property_id: prop.id,
      asset_id: animalId,
      title,
      recurrence_rule: recurrence,
      notes: notes ?? null,
      category: 'general',
      status: 'active',
    })
    .select('id')
    .single();

  if (error) {
    console.error('animal-care POST error:', error.message);
    return new Response(JSON.stringify({ error: error.message }), { status: 500 });
  }

  return new Response(JSON.stringify({ ok: true, id: data.id }), {
    headers: { 'Content-Type': 'application/json' },
  });
}
