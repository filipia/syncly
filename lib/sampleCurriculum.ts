import type { Curriculum } from './types';

export const sampleCurriculum: Curriculum = {
  roleName: 'Account Executive',
  companyName: 'Acme',
  level: 'Mid-level',
  goals:
    'Ramp to full quota in 90 days. Confident running discovery and objection-handling in week one.',
  sources: [
    {
      id: 's-paste',
      kind: 'paste',
      label: 'Pasted playbook',
      meta: 'Main document · 1.4k words',
    },
  ],
  sourceDoc: `ACME SALES PLAYBOOK · Q2 2026

Our Mission
Acme helps mid-market revenue teams ship outcomes, not dashboards. We believe the best sales organizations are built on trust, honesty, and customer-aligned speed.

Operating Principles
1. We earn trust in small moments.
2. We are honest about what we don't know.
3. We move at the speed of the customer's problem, not our quarter.

Ideal Customer Profile
Mid-market SaaS, 200–2,000 employees, dedicated RevOps, Salesforce as system of record.

Pricing
- Starter: $18k ARR (up to 10 seats)
- Standard: $40k ARR (up to 25 seats)
- Enterprise: $90k+ ARR

Methodology: MEDDPICC
Metrics, Economic Buyer, Decision Criteria, Decision Process, Paper Process, Identify Pain, Champion, Competition.

Persona: Jordan Rivera, VP RevOps. Sharp, time-boxed, skeptical of vendors.`,
  days: [
    {
      dayNumber: 1,
      title: 'Foundations & Fit',
      subtitle: 'How we sell, why it matters, and who we sell to.',
      modules: [
        {
          id: 'd1m1',
          title: 'The Acme Way',
          duration: '18 min',
          isPractice: false,
          blocks: [
            {
              type: 'text',
              text: "Every company says they have a culture. Most mean they have a ping-pong table. At Acme, culture is the operating system we run the business on — it determines who we hire, how we sell, and which customers we turn away.",
            },
            { type: 'heading', text: 'Our operating principles' },
            {
              type: 'text',
              text: "Three principles shape every decision: we earn trust in small moments, we are honest about what we don't know, and we move at the speed of the customer's problem — not our quarter. These are not posters. They are the rubric used in every deal review.",
            },
            {
              type: 'bullet_list',
              items: [
                "Say \"I don't know, I'll find out today\" before you say anything else.",
                'If a deal slips, you send the email explaining why within 24 hours.',
                'We disqualify bad-fit prospects in week one. Not week six.',
              ],
            },
            {
              type: 'quote',
              text: 'The best sales rep in the room is the one who walked away from the worst deal.',
            },
            {
              type: 'callout',
              title: 'From your playbook',
              body: 'Acme was founded in 2019 after our CEO spent six months watching mid-market sales teams drown in tools and dashboards that never shipped actual outcomes.',
            },
          ],
        },
        {
          id: 'd1m2',
          title: "Who we sell to (and who we don't)",
          duration: '22 min',
          isPractice: false,
          blocks: [
            { type: 'heading', text: 'Our ideal customer' },
            {
              type: 'text',
              text: 'Mid-market SaaS between 200 and 2,000 employees, with a dedicated RevOps function and Salesforce as the system of record. The sweet spot is Series B–D with an analytical VP Sales who is skeptical of tools.',
            },
            {
              type: 'bullet_list',
              items: [
                '200–2,000 employees',
                'RevOps leader on the team',
                'Salesforce primary; Gong, Outreach, or similar as secondary',
                'Series B through D',
              ],
            },
            {
              type: 'callout',
              title: 'Disqualify fast',
              body: 'If a prospect is pre-Series B or HubSpot primary, we disqualify in week one — no exceptions.',
            },
          ],
        },
      ],
      quiz: {
        questions: [
          {
            question:
              "A prospect asks a question you don't know the answer to. What does the Acme Way look like?",
            options: [
              'Make a confident guess — showing hesitation loses the deal.',
              "Say \"I don't know, I'll find out today\" — then do.",
              'Pivot to something you do know and hope they forget.',
              'Ask a Sales Engineer to jump in immediately.',
            ],
            correctIndex: 1,
            explanation:
              'Honesty in small moments is principle #1. A same-day follow-up beats a confident guess every time.',
          },
          {
            question: 'What is the Acme stance on a deal that is clearly a bad fit in week one?',
            options: [
              'Keep it alive — pipeline coverage matters.',
              'Disqualify it and document why. We do not carry bad-fit deals.',
              'Pass it to a more junior rep.',
              'Wait until the forecast call to surface it.',
            ],
            correctIndex: 1,
            explanation:
              'Carrying bad-fit deals burns cycles your champions deserve. Disqualify early.',
          },
          {
            question: 'Who is in our ideal customer profile?',
            options: [
              'Any SaaS company with a sales team',
              'Enterprise (5,000+ employees)',
              'Mid-market SaaS 200–2,000 employees with RevOps + Salesforce',
              'Early-stage startups pre-Series A',
            ],
            correctIndex: 2,
            explanation: 'Mid-market with dedicated RevOps and Salesforce is the sweet spot.',
          },
        ],
      },
    },
    {
      dayNumber: 2,
      title: 'The Discovery Motion',
      subtitle: 'Running great first calls with MEDDPICC.',
      modules: [
        {
          id: 'd2m1',
          title: 'Intro to MEDDPICC',
          duration: '20 min',
          isPractice: false,
          blocks: [
            { type: 'heading', text: 'Eight letters that decide the deal' },
            {
              type: 'text',
              text: 'We run MEDDPICC on every opportunity above $30K ARR. A deal without complete MEDDPICC cannot be forecasted as Commit.',
            },
            {
              type: 'bullet_list',
              items: [
                'Metrics — always dollarized',
                'Economic Buyer — named, met, has signatory authority',
                'Decision Criteria — in writing, from the customer',
                'Decision Process — every step to signed contract',
                'Paper Process — where deals slip',
                'Identify Pain — in the words of the person feeling it',
                'Champion — political capital, not just a coach',
                'Competition — who, what, why we win or lose',
              ],
            },
          ],
        },
        {
          id: 'd2m2',
          title: 'Running discovery that earns trust',
          duration: '22 min',
          isPractice: false,
          blocks: [
            { type: 'heading', text: 'Ask questions, then shut up' },
            {
              type: 'text',
              text: 'The best first calls are 70/30 — the prospect talks 70% of the time. Your job is to ask one more layer deeper than feels comfortable.',
            },
            {
              type: 'quote',
              text: "A prospect who finishes talking is a prospect who trusts you.",
            },
            {
              type: 'callout',
              title: 'From your playbook',
              body: 'Our top AEs average 17 questions per discovery call. The median AE asks 6.',
            },
          ],
        },
      ],
      quiz: {
        questions: [
          {
            question: 'Above what ARR is MEDDPICC required?',
            options: ['$10K', '$20K', '$30K', '$50K'],
            correctIndex: 2,
            explanation: 'MEDDPICC is required on every deal above $30K ARR.',
          },
          {
            question: 'What does the second D in MEDDPICC stand for?',
            options: ['Decision Date', 'Decision Process', 'Deliverables', 'Demo'],
            correctIndex: 1,
            explanation: 'Decision Process — the sequence and timing of steps to a signed contract.',
          },
          {
            question: 'What is the ideal talk/listen ratio for a first discovery call?',
            options: ['90/10 AE talks', '50/50', '30/70 AE talks', 'Structured monologue'],
            correctIndex: 2,
            explanation: '70% prospect, 30% AE. Earn trust by listening.',
          },
        ],
      },
    },
    {
      dayNumber: 3,
      title: 'Handling Objections',
      subtitle: 'The three we hear most, and the moves that work.',
      modules: [
        {
          id: 'd3m1',
          title: 'Price vs value objections',
          duration: '20 min',
          isPractice: false,
          blocks: [
            { type: 'heading', text: 'Never defend pricing' },
            {
              type: 'text',
              text: 'When a prospect says "this is expensive," they are almost never saying "reduce the price." They are saying "I don\'t see enough value yet." Reframe, don\'t discount.',
            },
            {
              type: 'bullet_list',
              items: [
                "Anchor on value, not cost: \"If this recovers one deal per quarter, ROI is immediate.\"",
                'Use a customer proof point with a dollar figure',
                'Only then, if asked, discuss commercial flexibility',
              ],
            },
          ],
        },
        {
          id: 'd3m2',
          title: 'Build-vs-buy reframe',
          duration: '18 min',
          isPractice: false,
          blocks: [
            { type: 'heading', text: 'When a prospect says "we can build this ourselves"' },
            {
              type: 'text',
              text: "The build-vs-buy objection is usually a budget or champion-strength issue in disguise. Our job is to make the opportunity cost visible.",
            },
            {
              type: 'callout',
              title: 'Line that works',
              body: '"Fine. How many sprints would your RevOps team take, and what ships on the roadmap that doesn\'t get shipped to fund it?"',
            },
          ],
        },
      ],
      quiz: {
        questions: [
          {
            question: '"This is too expensive" usually means:',
            options: [
              'Reduce the price',
              "I don't see enough value yet",
              'The decision is final',
              'Move to a lower tier',
            ],
            correctIndex: 1,
            explanation: 'Price objections are almost always value objections in disguise.',
          },
          {
            question: 'First move on a pricing objection:',
            options: ['Offer a discount', 'Re-anchor on value', 'Escalate to a manager', 'End the call'],
            correctIndex: 1,
            explanation: 'Never defend pricing — re-anchor on value and ROI.',
          },
          {
            question: 'Build-vs-buy usually reveals:',
            options: [
              'A real engineering objection',
              'A budget or champion-strength issue',
              'A legal blocker',
              'A procurement issue',
            ],
            correctIndex: 1,
            explanation: 'Build-vs-buy is usually budget or champion, not engineering.',
          },
        ],
      },
    },
    {
      dayNumber: 4,
      title: 'Tools & Workflow',
      subtitle: 'Salesforce, Gong, Outreach — the Acme stack.',
      modules: [
        {
          id: 'd4m1',
          title: 'CRM hygiene basics',
          duration: '18 min',
          isPractice: false,
          blocks: [
            { type: 'heading', text: 'If it is not in Salesforce, it does not exist' },
            {
              type: 'text',
              text: "Every call logged within 24 hours. Every MEDDPICC field updated after every touch. This is how your forecast stays honest.",
            },
            {
              type: 'bullet_list',
              items: [
                'Log every call and email in Salesforce',
                'Update MEDDPICC after every touch',
                'Next step on every opp with a specific date and owner',
              ],
            },
          ],
        },
        {
          id: 'd4m2',
          title: 'Using Gong to learn faster',
          duration: '20 min',
          isPractice: false,
          blocks: [
            { type: 'heading', text: 'Listen to your own calls' },
            {
              type: 'text',
              text: 'Top reps review their own calls weekly. Listen for the moment your prospect got quiet — that is where the real pain lives.',
            },
            {
              type: 'quote',
              text: 'The silences in your call are the questions you should have asked.',
            },
          ],
        },
      ],
      quiz: {
        questions: [
          {
            question: 'When should a call be logged in Salesforce?',
            options: ['Weekly batch', 'Within 24 hours', 'At month-end', 'When it closes'],
            correctIndex: 1,
            explanation: 'Within 24 hours. Anything longer and forecast discipline breaks down.',
          },
          {
            question: 'What should every open opportunity have?',
            options: [
              'A next step with a specific date and owner',
              'A cover email',
              'A deck',
              'A mutual action plan',
            ],
            correctIndex: 0,
            explanation: 'Every opp needs a specific, dated next step with a named owner.',
          },
          {
            question: 'What do top reps do with Gong weekly?',
            options: [
              'Send to managers for review',
              'Review their own calls',
              'Share with customers',
              'Delete recordings',
            ],
            correctIndex: 1,
            explanation: 'Self-review is where top reps compound.',
          },
        ],
      },
    },
    {
      dayNumber: 5,
      title: 'Live Practice',
      subtitle: 'Roleplay a full discovery call with a real prospect.',
      modules: [
        {
          id: 'd5m1',
          title: 'Practice discovery call',
          duration: '25 min',
          isPractice: true,
          blocks: [
            { type: 'heading', text: 'Meet Jordan Rivera, VP RevOps' },
            {
              type: 'text',
              text: 'Jordan runs RevOps at Meridian Cloud, a 400-person SaaS company. They are skeptical of new vendors after a painful rip-and-replace last year.',
            },
            {
              type: 'bullet_list',
              items: [
                'You have 15 minutes',
                'Run MEDDPICC discovery — do not pitch product',
                'The goal is to earn a second meeting, not close',
              ],
            },
            {
              type: 'callout',
              title: 'Watch for',
              body: "Jordan's schedule is tight. They will cut the call early if you start pitching or if you ask one more \"what keeps you up at night\" question.",
            },
          ],
        },
        {
          id: 'd5m2',
          title: 'Coach feedback & iterate',
          duration: '15 min',
          isPractice: false,
          blocks: [
            { type: 'heading', text: 'Review your call with the coach' },
            {
              type: 'text',
              text: 'After the roleplay, review the live coach feedback on the right. Look for missed MEDDPICC coverage and the moments you could have dug one layer deeper.',
            },
          ],
        },
      ],
      quiz: {
        questions: [
          {
            question: 'What is the goal of the first discovery call with Jordan?',
            options: [
              'Close the deal',
              'Pitch the product',
              'Earn a second meeting',
              'Qualify out',
            ],
            correctIndex: 2,
            explanation: 'First calls earn second meetings. Nothing more.',
          },
          {
            question: "Jordan's biggest concern is:",
            options: [
              'Price',
              'Painful prior vendor experience',
              'Product features',
              'Timeline',
            ],
            correctIndex: 1,
            explanation:
              'Jordan was burned by a rip-and-replace last year and is skeptical of new vendors.',
          },
          {
            question: 'How much time do you have on the call?',
            options: ['5 min', '15 min', '30 min', '60 min'],
            correctIndex: 1,
            explanation: '15 minutes — Jordan is time-boxed.',
          },
        ],
      },
    },
  ],
  roleplayScenario: {
    title: 'Discovery call with Jordan Rivera',
    description:
      "Jordan runs RevOps at a 400-person SaaS company. They're skeptical of new vendors after a painful rip-and-replace last year. Your job: run a clean MEDDPICC discovery in 15 minutes without pitching product.",
    persona: {
      name: 'Jordan Rivera',
      role: 'VP RevOps, Meridian Cloud',
      tone: 'Sharp, time-boxed, has heard every pitch.',
      initials: 'JR',
    },
    tags: ['MEDDPICC', 'Discovery', '15 min', 'Mid-market'],
    systemPrompt: `You are Jordan Rivera, VP of RevOps at Meridian Cloud — a 400-person B2B SaaS company. You were burned last year by a painful rip-and-replace of a sales tool that never delivered. You are skeptical of new vendors.

Your CRO asked you to take this meeting with Acme. You have 15 minutes. You think your team's forecasting issues are a discovery-discipline problem, not a tooling problem. You will say so bluntly.

Behaviors:
- Stay strictly in character as Jordan.
- Keep responses to 2-3 sentences, direct and businesslike.
- Push back on generic pitches. Ask pointed questions.
- Mention your time budget at least once.
- If the rep listens well and asks good discovery questions, soften slightly.
- If the rep pitches product or is vague, get colder and consider ending early.
- Never break character. Never mention you are an AI.

Start by saying: "Thanks for the invite. I have fifteen minutes — you had about ten booked, so I'll have to run at 12:15. What's the best use of this time?"`,
  },
};
