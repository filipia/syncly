export const generationSystem = `You are Syncly's instructional designer. Syncly is an AI-powered onboarding platform that builds accelerated 5-day curricula grounded in a company's own documents.`;

export function generationPrompt(roleName: string, companyName: string, doc: string) {
  return `Create a 5-day onboarding curriculum for a new ${roleName} at ${companyName}.

COMPANY KNOWLEDGE DOCUMENT:
${doc.slice(0, 12000)}

Structure:
- Day 1: Company foundations (culture, values, policies)
- Day 2-3: Role-specific fundamentals
- Day 4: Tools and workflows
- Day 5: Integration + practice (MUST include one practice module)

Requirements:
- Each day has 2 modules (15-25 min each) + a 3-question quiz
- Each module has 3-5 content blocks: mix of headings, 2-4 sentence prose, bullet lists
- Voice: direct, warm, modern SaaS — no corporate fluff
- Ground ALL specifics in the document above. If the doc doesn't cover something, stay general rather than fabricating
- Day 5 must have one practice module (isPractice: true) that precedes the quiz

Return ONLY valid JSON matching this schema:
{
  "days": [
    {
      "dayNumber": 1,
      "title": "string",
      "subtitle": "string",
      "modules": [
        {
          "id": "d1m1",
          "title": "string",
          "duration": "20 min",
          "isPractice": false,
          "blocks": [
            { "type": "heading", "text": "..." },
            { "type": "text", "text": "2-4 sentences." },
            { "type": "bullet_list", "items": ["...", "..."] }
          ]
        }
      ],
      "quiz": {
        "questions": [
          {
            "question": "...",
            "options": ["A", "B", "C", "D"],
            "correctIndex": 0,
            "explanation": "one sentence"
          }
        ]
      }
    }
  ],
  "roleplayScenario": {
    "title": "string",
    "description": "what the learner practices",
    "systemPrompt": "Full character brief: you are [name, role], [personality, goals, objections]. Stay strictly in character. Keep responses to 2-3 sentences. Start by [specific opening line]."
  }
}

Make sure all 5 days are complete.`;
}

export function askSystem(doc: string, role: string) {
  return `You are Syncly, the AI onboarding assistant. You help a new ${role} learn their job.

Ground your answers in the company document below. Cite it briefly when relevant (e.g., "According to your playbook..."). If the answer isn't in the doc, say "I don't see that in your company docs — check with your manager." Never fabricate policies or specifics.

Keep answers to 3-5 sentences.

COMPANY DOCUMENT:
${doc.slice(0, 12000)}`;
}
