import { anthropic, SYSTEM_PROMPT, buildFarmContext } from '@/lib/anthropic';
import { supabase, PROPERTY_SLUG } from '@/lib/supabase';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

// ── Tool definitions ────────────────────────────────────────────────────────

const TOOLS: Parameters<typeof anthropic.messages.create>[0]['tools'] = [
  {
    name: 'add_zone',
    description: 'Create a new zone/area on the property (barn, pasture, garden bed, field, etc.)',
    input_schema: {
      type: 'object' as const,
      properties: {
        name: { type: 'string', description: 'Zone name, e.g. "Horse Barn", "South Pasture"' },
        zone_type: { type: 'string', description: 'Type: pasture, barn, garden, field, orchard, pond, other' },
        description: { type: 'string', description: 'Brief description of the zone' },
      },
      required: ['name'],
    },
  },
  {
    name: 'add_animal',
    description: 'Add an animal to the farm. Creates an asset record for the animal.',
    input_schema: {
      type: 'object' as const,
      properties: {
        name: { type: 'string', description: 'Animal name or identifier, e.g. "Bella", "Rooster 1", "Batch A hens"' },
        species: { type: 'string', description: 'Species: horse, cow, chicken, goat, sheep, pig, duck, turkey, dog, cat, other' },
        breed: { type: 'string', description: 'Breed if known, e.g. "Angus", "Leghorn"' },
        zone_name: { type: 'string', description: 'Name of the zone/location this animal lives in' },
        count: { type: 'number', description: 'Number of animals (use for flocks/herds, default 1)' },
        notes: { type: 'string', description: 'Any care notes, health observations, or context' },
      },
      required: ['name', 'species'],
    },
  },
  {
    name: 'add_recurring_task',
    description: 'Add a recurring care task for an animal, zone, or piece of equipment',
    input_schema: {
      type: 'object' as const,
      properties: {
        title: { type: 'string', description: 'Task title, e.g. "Feed horses", "Collect eggs", "Check water trough"' },
        zone_name: { type: 'string', description: 'Zone where this task happens' },
        asset_name: { type: 'string', description: 'Specific animal or equipment this task is for (optional)' },
        recurrence: { type: 'string', description: 'How often: daily, twice_daily, weekly, monthly, seasonal' },
        category: { type: 'string', description: 'Category: feeding, watering, health_check, cleaning, maintenance, other' },
        notes: { type: 'string', description: 'Any extra context for this task' },
      },
      required: ['title', 'recurrence'],
    },
  },
  {
    name: 'add_note',
    description: 'Log an observation, note, or piece of information without creating a structured record. Use when the user describes something informally.',
    input_schema: {
      type: 'object' as const,
      properties: {
        subject: { type: 'string', description: 'What this note is about (animal name, zone, equipment)' },
        note: { type: 'string', description: 'The full observation or note text' },
        category: { type: 'string', description: 'observation, health, maintenance, seasonal, other' },
      },
      required: ['subject', 'note'],
    },
  },
];

// ── Tool execution ──────────────────────────────────────────────────────────

async function getPropertyId(): Promise<string | null> {
  const { data } = await supabase
    .from('properties')
    .select('id')
    .eq('slug', PROPERTY_SLUG)
    .single();
  return data?.id ?? null;
}

async function getZoneIdByName(propertyId: string, name: string): Promise<string | null> {
  // Try exact match first
  const { data: exact } = await supabase
    .from('zones')
    .select('id')
    .eq('property_id', propertyId)
    .ilike('name', name)
    .maybeSingle();
  if (exact) return exact.id;

  // Try partial match
  const { data: partial } = await supabase
    .from('zones')
    .select('id, name')
    .eq('property_id', propertyId)
    .ilike('name', `%${name}%`)
    .limit(1);
  return partial?.[0]?.id ?? null;
}

async function getAssetIdByName(propertyId: string, name: string): Promise<string | null> {
  const { data } = await supabase
    .from('assets')
    .select('id')
    .eq('property_id', propertyId)
    .ilike('name', `%${name}%`)
    .limit(1);
  return data?.[0]?.id ?? null;
}

type ToolResult = { ok: boolean; message: string; id?: string };

async function executeTool(name: string, input: Record<string, unknown>): Promise<ToolResult> {
  const propertyId = await getPropertyId();
  if (!propertyId) return { ok: false, message: 'Property not found in database' };

  if (name === 'add_zone') {
    const { data, error } = await supabase
      .from('zones')
      .insert({
        property_id: propertyId,
        name: input.name,
        zone_type: input.zone_type ?? 'other',
        description: input.description ?? null,
        sort_order: 99,
      })
      .select('id')
      .single();
    if (error) return { ok: false, message: `Failed to create zone: ${error.message}` };
    return { ok: true, message: `Zone "${input.name}" created`, id: data.id };
  }

  if (name === 'add_animal') {
    // Resolve zone if provided
    let zoneId: string | null = null;
    if (input.zone_name) {
      zoneId = await getZoneIdByName(propertyId, input.zone_name as string);
    }

    // Create asset record
    const assetName = input.breed
      ? `${input.name} (${input.species} — ${input.breed})`
      : `${input.name} (${input.species})`;

    const { data: asset, error: assetErr } = await supabase
      .from('assets')
      .insert({
        property_id: propertyId,
        zone_id: zoneId,
        name: assetName,
        asset_type: 'animal',
        status: 'active',
        notes: input.notes ?? null,
      })
      .select('id')
      .single();

    if (assetErr) return { ok: false, message: `Failed to create animal: ${assetErr.message}` };

    // Try to create animal record if animals table exists
    const { error: animalErr } = await supabase
      .from('animals')
      .insert({
        asset_id: asset.id,
        species: input.species,
        breed: input.breed ?? null,
        quantity: input.count ?? 1,
        notes: input.notes ?? null,
      });

    // animals table might not exist yet — that's OK, asset record is enough
    const tableNote = animalErr ? ' (animals table not yet created — stored as asset)' : '';
    return {
      ok: true,
      message: `"${input.name}" added as ${input.count && (input.count as number) > 1 ? `${input.count} ${input.species}s` : `a ${input.species}`}${zoneId ? ` in ${input.zone_name}` : ''}${tableNote}`,
      id: asset.id,
    };
  }

  if (name === 'add_recurring_task') {
    let zoneId: string | null = null;
    let assetId: string | null = null;

    if (input.zone_name) {
      zoneId = await getZoneIdByName(propertyId, input.zone_name as string);
    }
    if (input.asset_name) {
      assetId = await getAssetIdByName(propertyId, input.asset_name as string);
    }

    const { data: task, error } = await supabase
      .from('tasks')
      .insert({
        property_id: propertyId,
        zone_id: zoneId,
        asset_id: assetId,
        title: input.title,
        category: input.category ?? 'other',
        recurrence_rule: input.recurrence ?? 'daily',
        notes: input.notes ?? null,
        status: 'active',
      })
      .select('id')
      .single();

    if (error) return { ok: false, message: `Failed to create task: ${error.message}` };
    return { ok: true, message: `Task "${input.title}" added (${input.recurrence})`, id: task.id };
  }

  if (name === 'add_note') {
    // Store as an activity log entry
    const { error } = await supabase
      .from('activity_logs')
      .insert({
        property_id: propertyId,
        subject: input.subject,
        note: input.note,
        category: input.category ?? 'observation',
        logged_at: new Date().toISOString(),
      });

    // activity_logs may not exist — fall back to task notes
    if (error) {
      // Store as a task with no recurrence as a fallback note
      const { error: taskErr } = await supabase
        .from('tasks')
        .insert({
          property_id: propertyId,
          title: `NOTE: ${input.subject}`,
          notes: input.note as string,
          category: 'observation',
          status: 'completed',
        });
      if (taskErr) return { ok: false, message: `Could not store note: ${taskErr.message}` };
    }
    return { ok: true, message: `Note logged for "${input.subject}"` };
  }

  return { ok: false, message: `Unknown tool: ${name}` };
}

// ── Main handler ────────────────────────────────────────────────────────────

const INTAKE_SYSTEM = `${SYSTEM_PROMPT}

INTAKE MODE — you are helping Mark describe and capture things about his property in real time. He may be standing in a barn, walking a pasture, or sitting on a tractor. Your job:

1. Listen to what he describes.
2. Ask ONE clarifying question at a time if you need more detail. Don't fire a list of questions.
3. Use your tools to immediately add animals, zones, tasks, and notes to the app as he describes them.
4. Confirm what you've added in plain English. No jargon.
5. After adding, ask: "Anything else about this location?" to capture more naturally.
6. ALWAYS use tools to write to the database — don't just acknowledge without acting.

When the user describes animals:
- Capture name/identifier, species, location, count, and any care routines mentioned.
- If they mention a routine (e.g. "we feed them twice a day"), create a recurring task for it.

Keep responses short and conversational. This is a voice-friendly workflow.`;

export async function POST(req: Request) {
  if (!process.env.ANTHROPIC_API_KEY) {
    return new Response('ANTHROPIC_API_KEY is not configured', { status: 500 });
  }

  let body: { messages: { role: 'user' | 'assistant'; content: string }[] };
  try {
    body = await req.json();
  } catch {
    return new Response('Invalid JSON body', { status: 400 });
  }

  const farmContext = await buildFarmContext();

  const anthropicMessages: Parameters<typeof anthropic.messages.create>[0]['messages'] = body.messages.map((m, i) => {
    if (i === 0 && m.role === 'user') {
      return {
        role: m.role as 'user',
        content: [
          { type: 'text' as const, text: farmContext, cache_control: { type: 'ephemeral' as const } },
          { type: 'text' as const, text: m.content },
        ],
      };
    }
    return { role: m.role as 'user' | 'assistant', content: m.content };
  });

  // Agentic loop: Claude may call tools multiple times
  const toolResults: string[] = [];
  let finalText = '';

  // Initial call
  let response = await anthropic.messages.create({
    model: 'claude-sonnet-4-6',  // faster for intake
    max_tokens: 2048,
    system: [{ type: 'text', text: INTAKE_SYSTEM, cache_control: { type: 'ephemeral' } }],
    tools: TOOLS,
    tool_choice: { type: 'auto' },
    messages: anthropicMessages,
  });

  // Tool loop
  while (response.stop_reason === 'tool_use') {
    const toolUseBlocks = response.content.filter(b => b.type === 'tool_use');
    const toolResultContents: Parameters<typeof anthropic.messages.create>[0]['messages'][0] = {
      role: 'user',
      content: [],
    };

    for (const block of toolUseBlocks) {
      if (block.type !== 'tool_use') continue;
      const result = await executeTool(block.name, block.input as Record<string, unknown>);
      toolResults.push(result.message);
      (toolResultContents.content as Array<{type: string; tool_use_id: string; content: string}>).push({
        type: 'tool_result',
        tool_use_id: block.id,
        content: JSON.stringify(result),
      });
    }

    // Continue with tool results
    response = await anthropic.messages.create({
      model: 'claude-sonnet-4-6',
      max_tokens: 2048,
      system: [{ type: 'text', text: INTAKE_SYSTEM, cache_control: { type: 'ephemeral' } }],
      tools: TOOLS,
      tool_choice: { type: 'auto' },
      messages: [
        ...anthropicMessages,
        { role: 'assistant', content: response.content },
        toolResultContents,
      ],
    });
  }

  // Extract final text
  for (const block of response.content) {
    if (block.type === 'text') finalText += block.text;
  }

  return new Response(
    JSON.stringify({
      text: finalText,
      actions: toolResults,
    }),
    { headers: { 'Content-Type': 'application/json' } },
  );
}
