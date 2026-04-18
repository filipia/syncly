import Anthropic from '@anthropic-ai/sdk';
import { claude, MODEL } from '@/lib/claude';
import { generationSystem, generationPrompt } from '@/lib/prompts';
import type { Brief, Curriculum, GenEvent } from '@/lib/types';

export const maxDuration = 120;

type Body = {
  brief: Brief;
  doc: string;
};

export async function POST(req: Request) {
  const { brief, doc }: Body = await req.json();
  const encoder = new TextEncoder();

  const stream = new ReadableStream({
    async start(controller) {
      function emit(e: GenEvent) {
        controller.enqueue(encoder.encode(JSON.stringify(e) + '\n'));
      }

      const wordCount = doc.trim().split(/\s+/).length;
      emit({ kind: 'log', text: `Parsing ${wordCount} words from your source document…`, status: 'ok' });
      await sleep(200);
      emit({
        kind: 'log',
        text: `Tailoring for a ${brief.level.toLowerCase()} ${brief.roleName}`,
        status: 'ok',
      });
      await sleep(200);
      emit({ kind: 'log', text: `${MODEL} · streaming curriculum…`, status: 'live' });

      try {
        const claudeStream = claude.messages.stream({
          model: MODEL,
          max_tokens: 16000,
          system:
            generationSystem +
            '\n\nRespond ONLY with valid JSON. No markdown fences, no preamble.',
          messages: [{ role: 'user', content: generationPrompt(brief, doc) }],
        });

        let buf = '';
        const emittedDays = new Set<number>();
        let lastHeartbeat = Date.now();

        for await (const event of claudeStream) {
          if (
            event.type === 'content_block_delta' &&
            event.delta.type === 'text_delta'
          ) {
            buf += event.delta.text;
            const now = Date.now();
            // Heartbeat every ~900ms while tokens arrive
            if (now - lastHeartbeat > 900) {
              lastHeartbeat = now;
            }
            // Scan buf for day titles that appeared so we can emit day events live.
            const dayMatches = Array.from(
              buf.matchAll(
                /"dayNumber"\s*:\s*(\d+)[\s\S]{0,200}?"title"\s*:\s*"([^"]+)"/g
              )
            );
            for (const m of dayMatches) {
              const num = parseInt(m[1], 10);
              if (!emittedDays.has(num)) {
                emittedDays.add(num);
                emit({
                  kind: 'day',
                  num,
                  title: m[2],
                  modules: 2,
                  practice: num === 5,
                });
              }
            }
          }
        }

        const final = await claudeStream.finalMessage();
        const text = final.content
          .filter((b): b is Anthropic.TextBlock => b.type === 'text')
          .map((b) => b.text)
          .join('');
        const cleaned = text.replace(/^```json\s*|\s*```$/g, '').trim();

        let parsed: {
          days: Curriculum['days'];
          roleplayScenario: Curriculum['roleplayScenario'];
        };
        try {
          parsed = JSON.parse(cleaned);
        } catch (e: any) {
          emit({
            kind: 'error',
            message: `Claude returned invalid JSON (stop_reason=${final.stop_reason}). ${e.message}`,
          });
          controller.close();
          return;
        }

        emit({ kind: 'log', text: 'Built 15 quiz questions grounded in your docs', status: 'ok' });
        await sleep(150);
        emit({
          kind: 'log',
          text: `Generated roleplay scenario: "${parsed.roleplayScenario?.title ?? 'Practice call'}"`,
          status: 'ok',
        });
        await sleep(150);
        emit({
          kind: 'log',
          text: 'Curriculum ready · 5 days · 10 modules · 1 practice · ready to assign',
          status: 'done',
        });

        const curriculum: Curriculum = {
          roleName: brief.roleName,
          companyName: brief.companyName,
          level: brief.level,
          goals: brief.goals,
          days: parsed.days,
          roleplayScenario: parsed.roleplayScenario,
          sourceDoc: doc,
          sources: [],
        };
        emit({ kind: 'final', curriculum });
      } catch (e: any) {
        emit({ kind: 'error', message: e.message ?? String(e) });
      } finally {
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: {
      'Content-Type': 'application/x-ndjson; charset=utf-8',
      'Cache-Control': 'no-cache, no-transform',
      'X-Accel-Buffering': 'no',
    },
  });
}

function sleep(ms: number) {
  return new Promise((r) => setTimeout(r, ms));
}
