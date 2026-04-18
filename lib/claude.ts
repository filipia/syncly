import Anthropic from '@anthropic-ai/sdk';

export const claude = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY! });

export const MODEL = 'claude-sonnet-4-6';

type SystemParam = string | Anthropic.TextBlockParam[];

export async function claudeJSON<T>(system: string, user: string): Promise<T> {
  const res = await claude.messages.create({
    model: MODEL,
    max_tokens: 16000,
    system: system + '\n\nRespond ONLY with valid JSON. No markdown fences, no preamble.',
    messages: [{ role: 'user', content: user }],
  });
  const text = res.content
    .filter((b): b is Anthropic.TextBlock => b.type === 'text')
    .map((b) => b.text)
    .join('');
  const cleaned = text.replace(/^```json\s*|\s*```$/g, '').trim();
  if (res.stop_reason === 'max_tokens') {
    throw new Error(
      `Curriculum generation hit max_tokens (${res.usage?.output_tokens ?? '?'}). Try a shorter doc or raise max_tokens.`
    );
  }
  try {
    return JSON.parse(cleaned) as T;
  } catch (e: any) {
    throw new Error(
      `Claude returned non-JSON (stop_reason=${res.stop_reason}). First parse error: ${e.message}. Preview: ${cleaned.slice(0, 200)}…`
    );
  }
}

export async function claudeStream(
  system: SystemParam,
  messages: Anthropic.MessageParam[]
) {
  const stream = claude.messages.stream({
    model: MODEL,
    max_tokens: 2000,
    system,
    messages,
  });
  const encoder = new TextEncoder();
  return new ReadableStream({
    async start(controller) {
      try {
        for await (const event of stream) {
          if (
            event.type === 'content_block_delta' &&
            event.delta.type === 'text_delta'
          ) {
            controller.enqueue(encoder.encode(event.delta.text));
          }
        }
        controller.close();
      } catch (err) {
        controller.error(err);
      }
    },
  });
}
