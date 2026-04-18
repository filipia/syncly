// Syncly demo data — an Acme Sales Playbook fictional company with a full curriculum
window.SYNCLY_DATA = {
  userName: 'Alex Chen',
  companyName: 'Acme',
  roleName: 'Account Executive',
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
          reading: {
            intro: "Every company says they have a culture. Most mean they have a ping-pong table. At Acme, culture is the operating system we run the business on — it determines who we hire, how we sell, and which customers we turn away.",
            sections: [
              {
                kind: 'h2',
                text: 'Our operating principles'
              },
              {
                kind: 'p',
                text: "Three principles shape every decision: we earn trust in small moments, we are honest about what we don't know, and we move at the speed of the customer's problem — not our quarter. These are not posters. They are the rubric used in every deal review."
              },
              {
                kind: 'h3',
                text: 'What this looks like in practice'
              },
              {
                kind: 'list',
                items: [
                  "Say \"I don't know, I'll find out today\" before you say anything else.",
                  "If a deal slips, you send the email explaining why within 24 hours.",
                  "We disqualify bad-fit prospects in week one. Not week six."
                ]
              },
              {
                kind: 'quote',
                text: "The best sales rep in the room is the one who walked away from the worst deal."
              },
              {
                kind: 'callout',
                title: 'From your playbook',
                body: 'Acme was founded in 2019 after our CEO spent six months watching mid-market sales teams drown in tools and dashboards that never shipped actual outcomes. That experience shaped our entire approach.'
              },
              {
                kind: 'h2',
                text: 'Why our customers stay'
              },
              {
                kind: 'p',
                text: 'Acme customers renew at 94% and expand at 38% of book annually. They do not stay because of features. They stay because our CSM team reviews their outcomes quarterly and kills underperforming use cases before the customer has to ask.'
              },
              {
                kind: 'list',
                items: [
                  'Quarterly value reviews tied to customer-defined KPIs',
                  'A named champion program — we train your champion to pitch us internally',
                  'A 30-day response SLA on any feature request, even if the answer is no'
                ]
              }
            ]
          },
        },
        {
          id: 'd1m2',
          title: 'Who we sell to (and who we don\'t)',
          duration: '22 min',
          isPractice: false,
        }
      ],
      quiz: {
        questions: [
          {
            question: 'A prospect asks a question you don\'t know the answer to. What does the Acme Way look like?',
            options: [
              'Make a confident guess — showing hesitation loses the deal.',
              "Say \"I don't know, I'll find out today\" — then do.",
              'Pivot to something you do know and hope they forget.',
              'Ask a Sales Engineer to jump in immediately.'
            ],
            correctIndex: 1,
            explanation: 'Honesty in small moments is principle #1. Acme reps earn trust by admitting gaps and closing them fast — a same-day follow-up beats a confident guess every time.'
          },
          {
            question: 'What is the Acme stance on a deal that is clearly a bad fit in week one?',
            options: [
              'Keep it alive — pipeline coverage matters.',
              'Disqualify it and document why. We do not carry bad-fit deals.',
              'Pass it to a more junior rep.',
              'Wait until the forecast call to surface it.'
            ],
            correctIndex: 1,
            explanation: 'Disqualifying early is a core Acme behavior. Carrying bad-fit deals burns cycles your champions deserve.'
          },
          {
            question: 'Why do Acme customers renew at 94%?',
            options: [
              'Aggressive contractual lock-in',
              'Feature velocity — we ship more than competitors',
              'Quarterly outcome reviews and an SLA on feature requests',
              'Deep discounting at renewal time'
            ],
            correctIndex: 2,
            explanation: 'The 94% renewal number comes from the CSM motion: outcome reviews, a named champion program, and a 30-day SLA on feature requests.'
          }
        ]
      }
    },
    {
      dayNumber: 2,
      title: 'The Discovery Motion',
      subtitle: 'Running great first calls with MEDDPICC.',
    },
    {
      dayNumber: 3,
      title: 'Handling Objections',
      subtitle: 'The three we hear most, and the moves that work.',
    },
    {
      dayNumber: 4,
      title: 'Tools & Workflow',
      subtitle: 'Salesforce, Gong, Outreach — the Acme stack.',
    },
    {
      dayNumber: 5,
      title: 'Live Practice',
      subtitle: 'Roleplay a full discovery call with a real prospect.',
    },
  ],
  roleplayScenario: {
    title: 'Discovery call with Jordan Rivera',
    description: "Jordan runs RevOps at a 400-person SaaS company. They're skeptical of new vendors after a painful rip-and-replace last year. Your job: run a clean MEDDPICC discovery in 15 minutes without pitching product.",
    persona: {
      name: 'Jordan Rivera',
      role: 'VP RevOps, Meridian Cloud',
      tone: 'Sharp, time-boxed, has heard every pitch.',
      initials: 'JR',
    },
    tags: ['MEDDPICC', 'Discovery', '15 min', 'Mid-market'],
  },
  // pre-written demo turns for the roleplay chat
  roleplayDemo: [
    { role: 'ai', content: "Thanks for the invite. I have fifteen minutes — you had about ten booked, so I'll have to run at 12:15. What's the best use of this time?" },
    { role: 'me', content: "Appreciate the candor, Jordan. Rather than pitch, I'd love to understand what's actually on fire for RevOps at Meridian right now. What made you take the meeting?" },
    { role: 'ai', content: "Honestly? My CRO asked me to. We're forecasting with spreadsheets bolted onto Salesforce, and she thinks we're leaving deals on the floor. I think we're leaving deals on the floor because our reps don't do discovery. So — I'm skeptical a tool fixes that." },
    { role: 'me', content: "That's a fair read. If the root cause is discovery discipline, tooling won't save it. Can I ask — when was the last time you believed a forecast number you handed to the board?" }
  ],
  askSuggestions: [
    "What's our pricing for the standard tier?",
    "Who owns the champion training program?",
    "What's our policy on multi-year discounts?",
    "How do I escalate a security questionnaire?",
  ]
};
