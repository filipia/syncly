export type Block =
  | { type: 'heading'; text: string }
  | { type: 'text'; text: string }
  | { type: 'bullet_list'; items: string[] }
  | { type: 'quote'; text: string }
  | { type: 'callout'; title: string; body: string };

export type Module = {
  id: string;
  title: string;
  duration: string;
  isPractice?: boolean;
  blocks: Block[];
};

export type Quiz = {
  questions: {
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  }[];
};

export type Day = {
  dayNumber: number;
  title: string;
  subtitle: string;
  modules: Module[];
  quiz: Quiz;
};

export type Scenario = {
  title: string;
  description: string;
  persona: {
    name: string;
    role: string;
    tone: string;
    initials: string;
  };
  tags: string[];
  systemPrompt: string;
};

export type SourceKind = 'paste' | 'url' | 'gdoc' | 'pdf' | 'notion';

export type Source = {
  id: string;
  kind: SourceKind;
  label: string;
  meta: string;
  text?: string;
};

export type Brief = {
  roleName: string;
  companyName: string;
  level: 'Entry' | 'Mid-level' | 'Senior' | 'Lead';
  goals: string;
};

export type Curriculum = {
  roleName: string;
  companyName: string;
  level: string;
  goals: string;
  days: Day[];
  roleplayScenario: Scenario;
  sourceDoc: string;
  sources: Source[];
};

export type ChatMsg = { role: 'user' | 'assistant'; content: string };

export type GenEvent =
  | { kind: 'log'; text: string; status?: 'ok' | 'live' | 'done' }
  | { kind: 'day'; num: number; title: string; modules: number; practice?: boolean }
  | { kind: 'final'; curriculum: Curriculum }
  | { kind: 'error'; message: string };
