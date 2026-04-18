import { claudeStream } from '@/lib/claude';

export const maxDuration = 60;

export async function POST(req: Request) {
  const { systemPrompt, messages } = await req.json();
  const stream = await claudeStream(
    [
      {
        type: 'text',
        text: systemPrompt,
        cache_control: { type: 'ephemeral' },
      },
    ],
    messages ?? []
  );
  return new Response(stream, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
