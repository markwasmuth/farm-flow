import { anthropic, CLAUDE_MODEL, SYSTEM_PROMPT, buildFarmContext } from '@/lib/anthropic';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

// POST /api/chat
// Body: { messages: [{ role: 'user' | 'assistant', content: string }, ...] }
// Returns: text/plain streaming response (incremental text deltas)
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

  if (!Array.isArray(body.messages) || body.messages.length === 0) {
    return new Response('messages must be a non-empty array', { status: 400 });
  }

  const farmContext = await buildFarmContext();

  // Build Anthropic messages.
  // The first user message gets the farm context prepended AND cache_control
  // on the context block — so repeat turns re-use the cached prefix.
  const anthropicMessages = body.messages.map((m, i) => {
    const isFirstUser = i === 0 && m.role === 'user';
    if (isFirstUser) {
      return {
        role: m.role,
        content: [
          {
            type: 'text' as const,
            text: farmContext,
            cache_control: { type: 'ephemeral' as const },
          },
          { type: 'text' as const, text: m.content },
        ],
      };
    }
    return { role: m.role, content: m.content };
  });

  const encoder = new TextEncoder();
  const stream = new ReadableStream({
    async start(controller) {
      try {
        const claudeStream = anthropic.messages.stream({
          model: CLAUDE_MODEL,
          max_tokens: 4096,
          system: [
            {
              type: 'text',
              text: SYSTEM_PROMPT,
              cache_control: { type: 'ephemeral' },
            },
          ],
          thinking: { type: 'adaptive' },
          messages: anthropicMessages,
        });

        for await (const event of claudeStream) {
          if (
            event.type === 'content_block_delta' &&
            event.delta.type === 'text_delta'
          ) {
            controller.enqueue(encoder.encode(event.delta.text));
          }
        }

        const final = await claudeStream.finalMessage();
        console.log('[chat] usage:', {
          input: final.usage.input_tokens,
          output: final.usage.output_tokens,
          cache_read: final.usage.cache_read_input_tokens,
          cache_write: final.usage.cache_creation_input_tokens,
        });

        controller.close();
      } catch (err) {
        console.error('[chat] error:', err);
        const message = err instanceof Error ? err.message : 'Unknown error';
        controller.enqueue(encoder.encode(`\n\n[Error: ${message}]`));
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'no-cache',
    },
  });
}
