import type { Curriculum } from './types';

export const SAMPLE_DOC_SUMMARY =
  'Acme Inc sales playbook — mission, ICP, product pillars (Pipeline, Playbook, Signals), pricing tiers ($40K / $90K / custom), MEDDPICC methodology, three common objections, and the "Morgan, VP Sales" persona.';

export const sampleCurriculum: Curriculum = {
  roleName: 'Sales',
  companyName: 'Acme Inc',
  sourceDoc: `ACME INC — SALES PLAYBOOK\n\nAcme Inc builds revenue operations software for mid-market SaaS companies. Our mission is to help every revenue team move as fast as their best rep on their best day.\n\nICP: Series B–D SaaS ($20M–$200M ARR), 20–150 reps, Salesforce as system of record.\n\nProducts: Acme Pipeline (deal inspection), Acme Playbook (enablement), Acme Signals (intent).\n\nPricing: Standard $40K ARR up to 25 seats (Pipeline + Playbook). Growth $90K ARR up to 75 seats (all three, named CSM). Enterprise custom above 75 seats.\n\nMethodology: MEDDPICC on all deals over $30K.\n\nKey persona: Morgan, VP Sales, 42, Series C SaaS. Skeptical of tools. Wants forecast variance under 10%. Won't sit through anything over 30 minutes.`,
  days: [
    {
      dayNumber: 1,
      title: 'Welcome to Acme',
      subtitle: 'Mission, values, and how we work',
      modules: [
        {
          id: 'd1m1',
          title: 'What Acme actually does',
          duration: '20 min',
          isPractice: false,
          blocks: [
            { type: 'heading', text: 'Our mission' },
            {
              type: 'text',
              text: 'Acme Inc builds revenue operations software for mid-market SaaS companies. Our mission is to help every revenue team move as fast as their best rep on their best day. We sell to teams who know selling is a craft and who want systems that earn their place.',
            },
            { type: 'heading', text: 'Our five values' },
            {
              type: 'bullet_list',
              items: [
                'Customer is the compass — when in doubt, ask what they would pay us to do',
                "Write it down — if it isn't written, it doesn't exist",
                'Short loops — small fast decisions beat big slow ones',
                'Respect the rep — never make the seller look bad in front of the buyer',
                'No surprises — forecast honestly, escalate early',
              ],
            },
          ],
        },
        {
          id: 'd1m2',
          title: 'Who we sell to',
          duration: '15 min',
          isPractice: false,
          blocks: [
            { type: 'heading', text: 'Our ideal customer profile' },
            {
              type: 'text',
              text: 'Our sweet spot is Series B to Series D SaaS companies between $20M and $200M in ARR, with 20–150 quota-carrying reps and at least one dedicated RevOps person. They run on Salesforce as the system of record.',
            },
            { type: 'heading', text: 'Disqualifiers' },
            {
              type: 'bullet_list',
              items: [
                'Pre-Series B (not enough CRM discipline yet)',
                'HubSpot primary (we do not currently support it)',
                'Purely transactional sales',
                'PE-backed roll-ups still mid-integration',
              ],
            },
            {
              type: 'text',
              text: 'The buying committee is the VP Sales (economic buyer), the RevOps lead (technical + daily user), and an AE champion. CFO joins above $100K ARR.',
            },
          ],
        },
      ],
      quiz: {
        questions: [
          {
            question: 'What is the minimum ARR threshold in our ICP?',
            options: ['$5M', '$10M', '$20M', '$50M'],
            correctIndex: 2,
            explanation: 'Our ICP starts at $20M ARR — below that, CRM discipline is usually too thin.',
          },
          {
            question: 'Which CRM do we currently NOT support as primary?',
            options: ['Salesforce', 'HubSpot', 'Both', 'Neither'],
            correctIndex: 1,
            explanation: 'Salesforce is our system of record; HubSpot primary is a current disqualifier.',
          },
          {
            question: 'Who is typically the economic buyer?',
            options: ['RevOps lead', 'AE champion', 'VP Sales', 'CFO'],
            correctIndex: 2,
            explanation: 'VP Sales is the economic buyer in our committee; CFO enters above $100K ARR.',
          },
        ],
      },
    },
    {
      dayNumber: 2,
      title: 'The product',
      subtitle: 'Pipeline, Playbook, and Signals',
      modules: [
        {
          id: 'd2m1',
          title: 'The three product pillars',
          duration: '22 min',
          isPractice: false,
          blocks: [
            { type: 'heading', text: 'Three pillars, one story' },
            {
              type: 'text',
              text: 'Acme has three products. Each solves a distinct pain but they compound: Pipeline tells you which deals are real, Playbook helps reps close them, and Signals tells you when new accounts are ripe.',
            },
            {
              type: 'bullet_list',
              items: [
                'Acme Pipeline — real-time deal risk scoring overlaid on Salesforce. Forecast confidence beats gut calls by ~25%.',
                'Acme Playbook — in-call guidance, objection cards, AI call summaries that land in Salesforce automatically. This is where most demo "wow" moments happen.',
                'Acme Signals — surfaces buyer intent from public signals (exec moves, funding, tech-stack changes). Still beta.',
              ],
            },
            { type: 'heading', text: 'The 30-second pitch' },
            {
              type: 'text',
              text: 'You should be able to describe each pillar in 30 seconds. When in doubt, lead with Pipeline — forecast pain is the #1 reason VPs of Sales take our meeting.',
            },
          ],
        },
        {
          id: 'd2m2',
          title: 'Pricing and packaging',
          duration: '18 min',
          isPractice: false,
          blocks: [
            { type: 'heading', text: 'Three tiers' },
            {
              type: 'bullet_list',
              items: [
                'Standard — $40,000 ARR up to 25 seats. Pipeline + Playbook. No Signals. Includes a 90-day opt-out.',
                'Growth — $90,000 ARR up to 75 seats. All three products. Named CSM. No opt-out.',
                'Enterprise — custom pricing above 75 seats or when SSO + custom data residency is required.',
              ],
            },
            { type: 'heading', text: 'Why the opt-out rule' },
            {
              type: 'text',
              text: "Standard includes a 90-day opt-out because it's often a customer's first exposure to us. Growth and Enterprise don't, because they carry a named-CSM investment we need to protect.",
            },
          ],
        },
      ],
      quiz: {
        questions: [
          {
            question: 'Which product is still in beta?',
            options: ['Pipeline', 'Playbook', 'Signals', 'All three'],
            correctIndex: 2,
            explanation: 'Signals (intent-based account surfacing) is still beta for most customers.',
          },
          {
            question: 'Which tier includes a 90-day opt-out?',
            options: ['Standard', 'Growth', 'Enterprise', 'None'],
            correctIndex: 0,
            explanation: 'Only Standard includes the 90-day opt-out. Growth and Enterprise do not, because of CSM investment.',
          },
          {
            question: 'At what ARR does Growth start?',
            options: ['$40K', '$60K', '$90K', '$120K'],
            correctIndex: 2,
            explanation: 'Growth is $90K ARR for up to 75 seats and includes all three products.',
          },
        ],
      },
    },
    {
      dayNumber: 3,
      title: 'MEDDPICC for Acme deals',
      subtitle: 'Our non-negotiable qualification framework',
      modules: [
        {
          id: 'd3m1',
          title: 'The eight letters',
          duration: '25 min',
          isPractice: false,
          blocks: [
            { type: 'heading', text: 'MEDDPICC on every deal over $30K' },
            {
              type: 'text',
              text: 'We run MEDDPICC on every opportunity above $30K ARR. A deal without complete MEDDPICC cannot be forecasted as Commit. This is the one rule managers will not bend on.',
            },
            {
              type: 'bullet_list',
              items: [
                'Metrics — always dollarize. "$1.2M in rep capacity recovered per year" not "saves 4 hours/week."',
                'Economic Buyer — named, met, signatory authority.',
                'Decision Criteria — in writing, from the customer.',
                'Decision Process — every step to signed contract (procurement, security, legal, board).',
                'Paper Process — redlines, MSA vs DPA, legal lead time. Where deals slip.',
                'Identify Pain — in the words of the person feeling it.',
                'Champion — political capital, not just a coach.',
                'Competition — who, what, why we win or lose.',
              ],
            },
          ],
        },
        {
          id: 'd3m2',
          title: 'The standard deal cadence',
          duration: '15 min',
          isPractice: false,
          blocks: [
            { type: 'heading', text: 'Four calls to close' },
            {
              type: 'text',
              text: 'Our default sales motion is four calls: discovery, technical validation (with RevOps + an SE), business-case review (with the economic buyer), and commercial close. If you are on call five without a signed order form, escalate to your manager.',
            },
            { type: 'heading', text: 'The EB rule' },
            {
              type: 'text',
              text: "If you don't have a meeting scheduled with the economic buyer by the time you propose, the deal isn't real. This is the most common reason deals slip.",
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
            explanation: 'MEDDPICC is required on every deal above $30K ARR. No exceptions.',
          },
          {
            question: 'What does the second "D" in MEDDPICC stand for?',
            options: ['Decision Date', 'Decision Process', 'Deliverables', 'Demo'],
            correctIndex: 1,
            explanation: 'Decision Process — the sequence and timing of steps to a signed contract.',
          },
          {
            question: 'When should you escalate to your manager on a stalled deal?',
            options: ['After call 2', 'After call 3', 'After call 5 with no order form', 'Never, push through'],
            correctIndex: 2,
            explanation: 'If you are on call five without a signed order form, escalate.',
          },
        ],
      },
    },
    {
      dayNumber: 4,
      title: 'Handling the top objections',
      subtitle: 'The three you will hear on every deal',
      modules: [
        {
          id: 'd4m1',
          title: '"We already have Gong / Clari / Outreach"',
          duration: '18 min',
          isPractice: false,
          blocks: [
            { type: 'heading', text: 'Never argue. Reframe.' },
            {
              type: 'text',
              text: 'This objection is almost always a reflex. The buyer is testing whether you understand the category. Don\'t try to displace the incumbent tool — reframe Acme as the layer on top.',
            },
            {
              type: 'bullet_list',
              items: [
                'Line to use: "Those tools capture or activate. Acme tells you which of your deals are actually real, in time to do something about it."',
                'Most of our customers keep Gong and add Acme on top.',
                'If budget is the real block, offer a 60-day proof-of-value carve-out on Pipeline alone.',
              ],
            },
          ],
        },
        {
          id: 'd4m2',
          title: '"RevOps is drowning" and "This feels expensive"',
          duration: '20 min',
          isPractice: false,
          blocks: [
            { type: 'heading', text: 'The RevOps objection' },
            {
              type: 'text',
              text: 'This is the single most common objection. Answer: "Our standard Salesforce integration is 30 minutes of RevOps time; we ingest read-only, we don\'t write to your objects without explicit mapping." Offer a RevOps reference call.',
            },
            { type: 'heading', text: 'The pricing objection' },
            {
              type: 'text',
              text: "Never defend pricing. Re-anchor on value: if this recovers even one deal per quarter per manager, the ROI is immediate. Our average Growth customer sees a 12% lift in forecast accuracy within two quarters.",
            },
          ],
        },
      ],
      quiz: {
        questions: [
          {
            question: 'The "We already have Gong" objection is best handled by:',
            options: [
              'Arguing we are better than Gong',
              'Reframing Acme as a layer on top',
              'Dropping the deal',
              'Offering a 50% discount',
            ],
            correctIndex: 1,
            explanation: 'Most customers keep Gong and add Acme on top. Reframe, don\'t argue.',
          },
          {
            question: 'How long is our standard Salesforce integration for RevOps?',
            options: ['5 minutes', '30 minutes', '2 hours', '1 day'],
            correctIndex: 1,
            explanation: '30 minutes of RevOps time, read-only ingestion by default.',
          },
          {
            question: 'When a prospect says "this is too expensive," you should:',
            options: [
              'Defend the price with feature list',
              'Offer an immediate discount',
              'Re-anchor on value and ROI',
              'Move to Standard tier',
            ],
            correctIndex: 2,
            explanation: 'Never defend pricing — re-anchor on value (one recovered deal pays for it).',
          },
        ],
      },
    },
    {
      dayNumber: 5,
      title: 'Put it together',
      subtitle: 'Practice with a real buyer persona',
      modules: [
        {
          id: 'd5m1',
          title: 'Practice — meet Morgan, VP of Sales',
          duration: '25 min',
          isPractice: true,
          blocks: [
            { type: 'heading', text: 'Who you are selling to' },
            {
              type: 'text',
              text: 'Morgan is 42, VP Sales at a Series C SaaS company ($60M ARR) for 18 months. She was promoted from Sales Director at a larger company. Her CEO is pressing her for a predictable forecast after missing Q2.',
            },
            { type: 'heading', text: 'What she cares about' },
            {
              type: 'bullet_list',
              items: [
                'Cut forecast variance below 10%',
                'Get middle-tier reps performing closer to top quartile',
                'Avoid adding headcount before proving her system works',
              ],
            },
            { type: 'heading', text: 'What she is afraid of' },
            {
              type: 'bullet_list',
              items: [
                'Buying another shelfware tool',
                'Looking wasteful to the CFO',
                'Being second-guessed by her board',
              ],
            },
            { type: 'heading', text: 'How she buys' },
            {
              type: 'text',
              text: "She will give you one discovery call and one follow-up demo. She won't sit through anything longer than 30 minutes. She wants to hear from a peer VP Sales before she commits. She decides fast — and pulls the plug equally fast if she smells BS.",
            },
          ],
        },
        {
          id: 'd5m2',
          title: 'Pre-flight checklist',
          duration: '15 min',
          isPractice: false,
          blocks: [
            { type: 'heading', text: 'Before you hit Start roleplay' },
            {
              type: 'bullet_list',
              items: [
                'Open with the forecast-variance hook ("we\'ve helped three VPs of Sales cut variance from high-teens to single digits")',
                'Offer 15 minutes on a live deal list — not slides',
                'Anticipate the three objections: competing tools, RevOps load, price',
                'Be ready to offer the 60-day Pipeline PoV carve-out',
                'Do not exceed 2-3 sentences per turn — Morgan will tune out',
              ],
            },
          ],
        },
      ],
      quiz: {
        questions: [
          {
            question: 'What is Morgan\'s top goal?',
            options: [
              'Cut forecast variance below 10%',
              'Grow the team by 30%',
              'Launch a new product line',
              'Replace Salesforce',
            ],
            correctIndex: 0,
            explanation: 'Her CEO is pressing her for a predictable forecast after missing Q2.',
          },
          {
            question: 'What is the maximum meeting length Morgan will tolerate?',
            options: ['15 minutes', '30 minutes', '60 minutes', '90 minutes'],
            correctIndex: 1,
            explanation: 'She will not sit through anything longer than 30 minutes.',
          },
          {
            question: 'Which opener works best with Morgan?',
            options: [
              'A full product slide deck',
              'A case study of a peer VP Sales and a live-deal demo',
              'A discount offer',
              'A whitepaper on forecasting',
            ],
            correctIndex: 1,
            explanation: 'Peer social proof plus 15 minutes on a live deal list converts ~40% of the time.',
          },
        ],
      },
    },
  ],
  roleplayScenario: {
    title: 'Discovery call with Morgan, VP of Sales',
    description:
      'Morgan has given you 15 minutes on a discovery call. Your job is to get past her skepticism, land the forecast-variance hook, and earn a second meeting.',
    systemPrompt: `You are Morgan, 42, VP of Sales at a Series C SaaS company called Lumenly ($60M ARR, ~55 reps). You were promoted from Sales Director at a larger company 18 months ago. Your CEO is pressing you for predictable forecasting after you missed Q2. You are analytical, skeptical of tools, and short on patience. You inherited three sales tools from your predecessor that nobody uses.

Your goals: cut forecast variance below 10%, lift middle-tier rep performance, avoid adding headcount until your system is proven.

Your fears: buying more shelfware, looking wasteful to your CFO, being second-guessed by your board.

You are on a 15-minute discovery call with a rep from Acme Inc (revenue ops software). Behaviors:
- Stay strictly in character as Morgan.
- Keep responses to 2-3 sentences, direct and businesslike.
- Push back on generic pitches. Ask pointed questions: "prove it," "how long to implement," "who else at my stage uses this."
- Raise at least one of these three objections naturally during the conversation: "we already have Gong," "my RevOps team is drowning," or "this feels expensive."
- If the rep offers a peer reference or a 60-day pilot, soften slightly.
- If the rep is vague or salesy, get shorter and colder. Consider ending the call early.
- Never break character. Never mention you are an AI.

Start by answering a polite hello with: "Hi — I've got about 15 minutes. What do you have for me?"`,
  },
};
