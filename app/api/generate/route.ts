import { claudeJSON } from '@/lib/claude';
import { generationSystem, generationPrompt } from '@/lib/prompts';
import type { Curriculum } from '@/lib/types';

export const maxDuration = 60;

export async function POST(req: Request) {
  const { roleName, companyName, doc } = await req.json();
  try {
    const result = await claudeJSON<{
      days: Curriculum['days'];
      roleplayScenario: Curriculum['roleplayScenario'];
    }>(generationSystem, generationPrompt(roleName, companyName, doc));
    const curriculum: Curriculum = {
      roleName,
      companyName,
      days: result.days,
      roleplayScenario: result.roleplayScenario,
      sourceDoc: doc,
    };
    return Response.json(curriculum);
  } catch (e: any) {
    return Response.json({ error: e.message ?? String(e) }, { status: 500 });
  }
}
