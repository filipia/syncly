export type Block =
  | { type: 'heading'; text: string }
  | { type: 'text'; text: string }
  | { type: 'bullet_list'; items: string[] };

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
  systemPrompt: string;
};

export type Curriculum = {
  roleName: string;
  companyName: string;
  days: Day[];
  roleplayScenario: Scenario;
  sourceDoc: string;
};

export type ChatMsg = { role: 'user' | 'assistant'; content: string };
