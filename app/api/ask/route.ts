import { claudeStream } from '@/lib/claude';
import { askSystem } from '@/lib/prompts';

export const maxDuration = 60;

export async function POST(req: Request) {
  const { question, doc, role, company, history } = await req.json();
  const stream = await claudeStream(
    [
      {
        type: 'text',
        text: askSystem(doc, role, company),
        cache_control: { type: 'ephemeral' },
      },
    ],
    [...(history ?? []), { role: 'user', content: question }]
  );
  return new Response(stream, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
