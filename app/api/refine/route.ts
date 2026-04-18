import { claudeJSON } from '@/lib/claude';
import { refineSystem, refinePrompt } from '@/lib/prompts';
import type { Curriculum } from '@/lib/types';

export const maxDuration = 120;

export async function POST(req: Request) {
  const { curriculum, feedback } = (await req.json()) as {
    curriculum: Curriculum;
    feedback: string;
  };
  try {
    const result = await claudeJSON<{
      days: Curriculum['days'];
      roleplayScenario: Curriculum['roleplayScenario'];
    }>(refineSystem, refinePrompt(curriculum, feedback));
    const updated: Curriculum = {
      ...curriculum,
      days: result.days ?? curriculum.days,
      roleplayScenario: result.roleplayScenario ?? curriculum.roleplayScenario,
    };
    return Response.json(updated);
  } catch (e: any) {
    return Response.json({ error: e.message ?? String(e) }, { status: 500 });
  }
}
