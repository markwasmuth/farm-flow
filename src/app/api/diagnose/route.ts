import { anthropic, CLAUDE_MODEL } from '@/lib/anthropic';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const DIAGNOSIS_SYSTEM = `You are a plant-health diagnostic assistant for Rock Bottom Farm in Haw River, NC (USDA Zone 7b, Piedmont, humid summers, clay soil).

You examine photos of plants and diagnose problems. You return a structured JSON response with:
- severity: "healthy" | "minor" | "moderate" | "severe"
- diagnosis: one-sentence summary of what you see
- likely_causes: array of 1-3 most likely causes (prioritized)
- immediate_actions: array of 1-4 concrete steps to take now
- monitoring: what to watch for over the next 1-2 weeks
- when_to_worry: specific signs that mean escalate (call an arborist, pull the plant, etc.)
- confidence: "high" | "medium" | "low" — be honest when the photo is ambiguous

Be practical. Mark has real tools and a real farm — recommend actions he can actually take (prune, water, apply neem oil, test soil pH, call an arborist). If a pest needs ID, say which pests match and how to confirm.`;

const DIAGNOSIS_SCHEMA = {
  type: 'object',
  properties: {
    severity: {
      type: 'string',
      enum: ['healthy', 'minor', 'moderate', 'severe'],
    },
    diagnosis: { type: 'string' },
    likely_causes: {
      type: 'array',
      items: { type: 'string' },
    },
    immediate_actions: {
      type: 'array',
      items: { type: 'string' },
    },
    monitoring: { type: 'string' },
    when_to_worry: { type: 'string' },
    confidence: {
      type: 'string',
      enum: ['high', 'medium', 'low'],
    },
  },
  required: [
    'severity', 'diagnosis', 'likely_causes',
    'immediate_actions', 'monitoring', 'when_to_worry', 'confidence',
  ],
  additionalProperties: false,
} as const;

type MediaType = 'image/jpeg' | 'image/png' | 'image/gif' | 'image/webp';

function detectMediaType(type: string): MediaType | null {
  const lower = type.toLowerCase();
  if (lower === 'image/jpeg' || lower === 'image/jpg') return 'image/jpeg';
  if (lower === 'image/png') return 'image/png';
  if (lower === 'image/gif') return 'image/gif';
  if (lower === 'image/webp') return 'image/webp';
  return null;
}

export async function POST(req: Request) {
  if (!process.env.ANTHROPIC_API_KEY) {
    return Response.json({ error: 'ANTHROPIC_API_KEY is not configured' }, { status: 500 });
  }

  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return Response.json({ error: 'Expected multipart/form-data' }, { status: 400 });
  }

  const file = form.get('photo');
  if (!(file instanceof File)) {
    return Response.json({ error: 'Missing photo field' }, { status: 400 });
  }
  if (file.size > 10 * 1024 * 1024) {
    return Response.json({ error: 'Photo is too large (max 10MB)' }, { status: 400 });
  }

  const mediaType = detectMediaType(file.type);
  if (!mediaType) {
    return Response.json({ error: `Unsupported image type: ${file.type}` }, { status: 400 });
  }

  const plantName = String(form.get('plant_name') ?? '').trim();
  const careNotes = String(form.get('care_notes') ?? '').trim();
  const zoneName = String(form.get('zone_name') ?? '').trim();
  const userNote = String(form.get('note') ?? '').trim();

  const buffer = Buffer.from(await file.arrayBuffer());
  const base64 = buffer.toString('base64');

  const contextLines: string[] = [];
  if (plantName) contextLines.push(`Plant: ${plantName}`);
  if (zoneName) contextLines.push(`Location on farm: ${zoneName}`);
  if (careNotes) contextLines.push(`Existing care notes: ${careNotes}`);
  if (userNote) contextLines.push(`What Mark noticed: ${userNote}`);
  contextLines.push('');
  contextLines.push('Examine the photo and return a JSON diagnosis.');

  try {
    const response = await anthropic.messages.create({
      model: CLAUDE_MODEL,
      max_tokens: 2048,
      system: DIAGNOSIS_SYSTEM,
      thinking: { type: 'adaptive' },
      output_config: {
        format: {
          type: 'json_schema',
          schema: DIAGNOSIS_SCHEMA,
        },
      },
      messages: [
        {
          role: 'user',
          content: [
            {
              type: 'image',
              source: { type: 'base64', media_type: mediaType, data: base64 },
            },
            { type: 'text', text: contextLines.join('\n') },
          ],
        },
      ],
    });

    const textBlock = response.content.find(b => b.type === 'text');
    if (!textBlock || textBlock.type !== 'text') {
      return Response.json({ error: 'No text response from Claude' }, { status: 502 });
    }

    let parsed: unknown;
    try {
      parsed = JSON.parse(textBlock.text);
    } catch {
      return Response.json({
        error: 'Failed to parse diagnosis JSON',
        raw: textBlock.text,
      }, { status: 502 });
    }

    console.log('[diagnose] usage:', {
      input: response.usage.input_tokens,
      output: response.usage.output_tokens,
    });

    return Response.json({ diagnosis: parsed });
  } catch (err) {
    console.error('[diagnose] error:', err);
    const message = err instanceof Error ? err.message : 'Unknown error';
    return Response.json({ error: message }, { status: 500 });
  }
}
