'use client';

import { useState, useMemo, useEffect, useRef } from 'react';
import { useStore } from '@/store';
import { Header } from '@/components/Header';
import { AskAnything } from '@/components/AskAnything';
import { streamMessage } from '@/lib/stream';
import { sampleCurriculum } from '@/lib/sampleCurriculum';
import type { Day, Module, ChatMsg, Curriculum } from '@/lib/types';
import {
  Lock,
  CheckCircle2,
  BookOpen,
  ListChecks,
  Trophy,
  ArrowLeft,
  ArrowRight,
  Drama,
  Send,
  Loader2,
  Sparkles,
  Clock,
  Award,
} from 'lucide-react';

type View =
  | { kind: 'dashboard' }
  | { kind: 'day'; dayNumber: number }
  | { kind: 'module'; dayNumber: number; moduleId: string }
  | { kind: 'quiz'; dayNumber: number }
  | { kind: 'roleplay' };

export default function LearnerPage() {
  const curriculum = useStore((s) => s.curriculum);
  const setCurriculum = useStore((s) => s.setCurriculum);
  const [view, setView] = useState<View>({ kind: 'dashboard' });

  if (!curriculum) {
    return (
      <>
        <Header subtitle="Learner" />
        <main className="max-w-3xl mx-auto px-6 py-16 text-center">
          <Sparkles className="w-10 h-10 text-indigo-500 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-slate-900">
            No curriculum yet
          </h1>
          <p className="text-slate-600 mt-2">
            Switch to the Manager persona to generate your 5-day onboarding curriculum, or load the sample to jump straight in.
          </p>
          <button
            onClick={() => setCurriculum(sampleCurriculum)}
            className="mt-5 inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-medium transition"
          >
            <Sparkles className="w-4 h-4" />
            Load sample curriculum
          </button>
        </main>
      </>
    );
  }

  return (
    <>
      <Header subtitle="Learner" />
      <main className="max-w-5xl mx-auto px-6 py-8">
        {view.kind === 'dashboard' && (
          <Dashboard
            curriculum={curriculum}
            onOpenDay={(dayNumber) => setView({ kind: 'day', dayNumber })}
            onOpenRoleplay={() => setView({ kind: 'roleplay' })}
          />
        )}
        {view.kind === 'day' && (
          <DayView
            curriculum={curriculum}
            dayNumber={view.dayNumber}
            onBack={() => setView({ kind: 'dashboard' })}
            onOpenModule={(moduleId) =>
              setView({ kind: 'module', dayNumber: view.dayNumber, moduleId })
            }
            onStartQuiz={() => setView({ kind: 'quiz', dayNumber: view.dayNumber })}
          />
        )}
        {view.kind === 'module' && (
          <ModuleView
            curriculum={curriculum}
            dayNumber={view.dayNumber}
            moduleId={view.moduleId}
            onBack={() => setView({ kind: 'day', dayNumber: view.dayNumber })}
          />
        )}
        {view.kind === 'quiz' && (
          <QuizView
            curriculum={curriculum}
            dayNumber={view.dayNumber}
            onBack={() => setView({ kind: 'day', dayNumber: view.dayNumber })}
            onDone={() => setView({ kind: 'dashboard' })}
          />
        )}
        {view.kind === 'roleplay' && (
          <RoleplayView
            curriculum={curriculum}
            onBack={() => setView({ kind: 'dashboard' })}
          />
        )}
      </main>
      <AskAnything />
    </>
  );
}

// -------------------- Dashboard --------------------

function Dashboard({
  curriculum,
  onOpenDay,
  onOpenRoleplay,
}: {
  curriculum: Curriculum;
  onOpenDay: (n: number) => void;
  onOpenRoleplay: () => void;
}) {
  const quizScores = useStore((s) => s.quizScores);
  const badges = useStore((s) => s.badges);
  const userName = useStore((s) => s.userName);

  function isUnlocked(dayNumber: number) {
    if (dayNumber === 1) return true;
    return (quizScores[dayNumber - 1] ?? 0) >= 70;
  }

  const completed = Object.keys(quizScores).filter((d) => quizScores[+d] >= 70).length;

  return (
    <>
      <div className="flex items-end justify-between mb-6">
        <div>
          <div className="text-sm text-indigo-600 font-medium">Welcome, {userName || 'Alex'}</div>
          <h1 className="text-3xl font-bold text-slate-900 mt-1">
            Your 5-day onboarding
          </h1>
          <p className="text-slate-600 mt-1">
            {curriculum.roleName} · {curriculum.companyName}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-sm">
            <Trophy className="w-4 h-4 text-amber-500" />
            <span className="font-medium text-slate-900">{completed}/5</span>
            <span className="text-slate-500">days</span>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-sm">
            <Award className="w-4 h-4 text-emerald-500" />
            <span className="font-medium text-slate-900">{badges.length}</span>
            <span className="text-slate-500">badges</span>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {curriculum.days?.map((d) => {
          const unlocked = isUnlocked(d.dayNumber);
          const score = quizScores[d.dayNumber];
          const passed = (score ?? 0) >= 70;
          return (
            <button
              key={d.dayNumber}
              disabled={!unlocked}
              onClick={() => onOpenDay(d.dayNumber)}
              className={`text-left p-5 rounded-2xl border transition ${
                unlocked
                  ? 'bg-white border-slate-200 hover:border-indigo-500 hover:shadow-sm cursor-pointer'
                  : 'bg-slate-50 border-slate-200 opacity-60 cursor-not-allowed'
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold ${
                      passed
                        ? 'bg-emerald-100 text-emerald-700'
                        : unlocked
                        ? 'bg-indigo-100 text-indigo-700'
                        : 'bg-slate-200 text-slate-500'
                    }`}
                  >
                    {passed ? <CheckCircle2 className="w-5 h-5" /> : d.dayNumber}
                  </div>
                  <div>
                    <div className="text-xs uppercase text-slate-400 font-medium tracking-wide">
                      Day {d.dayNumber}
                    </div>
                    <div className="font-semibold text-slate-900">{d.title}</div>
                  </div>
                </div>
                {!unlocked && <Lock className="w-4 h-4 text-slate-400" />}
              </div>
              <div className="mt-3 text-sm text-slate-600">{d.subtitle}</div>
              <div className="mt-3 flex items-center gap-3 text-xs text-slate-500">
                <span className="inline-flex items-center gap-1">
                  <BookOpen className="w-3.5 h-3.5" />
                  {d.modules?.length ?? 0} modules
                </span>
                <span className="inline-flex items-center gap-1">
                  <ListChecks className="w-3.5 h-3.5" />
                  {d.quiz?.questions?.length ?? 0} questions
                </span>
                {typeof score === 'number' && (
                  <span className={passed ? 'text-emerald-600' : 'text-amber-600'}>
                    {score}%
                  </span>
                )}
              </div>
            </button>
          );
        })}
      </div>

      {curriculum.roleplayScenario && (
        <div className="mt-6 p-5 rounded-2xl border border-indigo-200 bg-gradient-to-br from-indigo-50 to-white">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-indigo-600 text-sm font-medium">
                <Drama className="w-4 h-4" />
                Day 5 Practice
              </div>
              <div className="mt-1 font-semibold text-slate-900">
                {curriculum.roleplayScenario.title}
              </div>
              <div className="mt-1 text-sm text-slate-600">
                {curriculum.roleplayScenario.description}
              </div>
            </div>
            <button
              onClick={onOpenRoleplay}
              className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-medium text-sm transition"
            >
              Start roleplay
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </>
  );
}

// -------------------- Day (list of modules + quiz) --------------------

function DayView({
  curriculum,
  dayNumber,
  onBack,
  onOpenModule,
  onStartQuiz,
}: {
  curriculum: Curriculum;
  dayNumber: number;
  onBack: () => void;
  onOpenModule: (id: string) => void;
  onStartQuiz: () => void;
}) {
  const completedModules = useStore((s) => s.completedModules);
  const quizScores = useStore((s) => s.quizScores);
  const day = curriculum.days.find((d) => d.dayNumber === dayNumber);
  if (!day) return null;

  const allModulesDone = day.modules.every((m) => completedModules[m.id]);
  const score = quizScores[dayNumber];

  return (
    <>
      <BackButton onClick={onBack} label="Back to dashboard" />
      <div className="mt-4">
        <div className="text-xs uppercase text-slate-400 font-medium tracking-wide">
          Day {day.dayNumber}
        </div>
        <h1 className="text-3xl font-bold text-slate-900 mt-1">{day.title}</h1>
        <p className="text-slate-600 mt-1">{day.subtitle}</p>
      </div>

      <div className="mt-6 space-y-3">
        {day.modules.map((m) => {
          const done = !!completedModules[m.id];
          return (
            <button
              key={m.id}
              onClick={() => onOpenModule(m.id)}
              className="w-full flex items-center gap-4 p-4 bg-white rounded-xl border border-slate-200 hover:border-indigo-500 hover:shadow-sm transition text-left"
            >
              <div
                className={`w-9 h-9 rounded-lg flex items-center justify-center ${
                  done ? 'bg-emerald-100 text-emerald-700' : 'bg-indigo-100 text-indigo-700'
                }`}
              >
                {done ? <CheckCircle2 className="w-5 h-5" /> : <BookOpen className="w-5 h-5" />}
              </div>
              <div className="flex-1">
                <div className="font-medium text-slate-900 flex items-center gap-2">
                  {m.title}
                  {m.isPractice && (
                    <span className="px-1.5 py-0.5 rounded bg-amber-100 text-amber-800 text-xs">
                      practice
                    </span>
                  )}
                </div>
                <div className="mt-0.5 flex items-center gap-2 text-xs text-slate-500">
                  <Clock className="w-3 h-3" />
                  {m.duration}
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-400" />
            </button>
          );
        })}

        <button
          onClick={onStartQuiz}
          disabled={!allModulesDone}
          className={`w-full flex items-center gap-4 p-4 rounded-xl border transition text-left ${
            allModulesDone
              ? 'bg-white border-slate-200 hover:border-emerald-500 hover:shadow-sm cursor-pointer'
              : 'bg-slate-50 border-slate-200 opacity-60 cursor-not-allowed'
          }`}
        >
          <div className="w-9 h-9 rounded-lg flex items-center justify-center bg-amber-100 text-amber-700">
            <ListChecks className="w-5 h-5" />
          </div>
          <div className="flex-1">
            <div className="font-medium text-slate-900">Day {day.dayNumber} quiz</div>
            <div className="mt-0.5 text-xs text-slate-500">
              {day.quiz.questions.length} questions · 70% to pass
              {typeof score === 'number' && ` · you scored ${score}%`}
            </div>
          </div>
          <ArrowRight className="w-4 h-4 text-slate-400" />
        </button>
        {!allModulesDone && (
          <p className="text-xs text-slate-500 mt-1">
            Complete all modules to unlock the quiz.
          </p>
        )}
      </div>
    </>
  );
}

// -------------------- Module viewer --------------------

function ModuleView({
  curriculum,
  dayNumber,
  moduleId,
  onBack,
}: {
  curriculum: Curriculum;
  dayNumber: number;
  moduleId: string;
  onBack: () => void;
}) {
  const completedModules = useStore((s) => s.completedModules);
  const completeModule = useStore((s) => s.completeModule);

  const day = curriculum.days.find((d) => d.dayNumber === dayNumber);
  const mod = day?.modules.find((m) => m.id === moduleId);
  if (!mod || !day) return null;

  const done = !!completedModules[mod.id];

  return (
    <>
      <BackButton onClick={onBack} label={`Day ${day.dayNumber}`} />
      <article className="mt-4">
        <div className="text-xs uppercase text-slate-400 font-medium tracking-wide">
          Day {day.dayNumber} · {mod.duration}
        </div>
        <h1 className="text-3xl font-bold text-slate-900 mt-1">{mod.title}</h1>
      </article>

      <div className="mt-6 bg-white border border-slate-200 rounded-xl p-6 md:p-8 space-y-4">
        {mod.blocks?.map((b, i) => {
          if (b.type === 'heading')
            return (
              <h2 key={i} className="text-xl font-semibold text-slate-900 mt-2">
                {b.text}
              </h2>
            );
          if (b.type === 'text')
            return (
              <p key={i} className="text-slate-700 leading-relaxed">
                {b.text}
              </p>
            );
          return (
            <ul key={i} className="space-y-1.5 pl-1">
              {b.items?.map((it, j) => (
                <li key={j} className="flex gap-2 text-slate-700">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-indigo-500 shrink-0" />
                  <span>{it}</span>
                </li>
              ))}
            </ul>
          );
        })}
      </div>

      <div className="mt-6 flex items-center justify-between">
        <BackButton onClick={onBack} label="Back" />
        <button
          onClick={() => {
            completeModule(mod.id);
            onBack();
          }}
          disabled={done}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-300 text-white font-medium transition"
        >
          <CheckCircle2 className="w-4 h-4" />
          {done ? 'Completed' : 'Mark complete'}
        </button>
      </div>
    </>
  );
}

// -------------------- Quiz --------------------

function QuizView({
  curriculum,
  dayNumber,
  onBack,
  onDone,
}: {
  curriculum: Curriculum;
  dayNumber: number;
  onBack: () => void;
  onDone: () => void;
}) {
  const setQuizScore = useStore((s) => s.setQuizScore);
  const day = curriculum.days.find((d) => d.dayNumber === dayNumber)!;
  const questions = day.quiz.questions;

  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const score = useMemo(() => {
    const correct = questions.reduce(
      (n, q, i) => n + (answers[i] === q.correctIndex ? 1 : 0),
      0
    );
    return Math.round((correct / questions.length) * 100);
  }, [answers, questions]);

  const passed = score >= 70;

  function submit() {
    setSubmitted(true);
    setQuizScore(dayNumber, score);
  }

  return (
    <>
      <BackButton onClick={onBack} label={`Day ${dayNumber}`} />
      <h1 className="mt-4 text-3xl font-bold text-slate-900">
        Day {dayNumber} quiz
      </h1>

      <div className="mt-6 space-y-6">
        {questions.map((q, i) => {
          const picked = answers[i];
          return (
            <div key={i} className="bg-white border border-slate-200 rounded-xl p-5">
              <div className="font-medium text-slate-900">
                {i + 1}. {q.question}
              </div>
              <div className="mt-3 space-y-2">
                {q.options.map((opt, j) => {
                  const isPicked = picked === j;
                  const isCorrect = submitted && j === q.correctIndex;
                  const isWrongPick = submitted && isPicked && j !== q.correctIndex;
                  return (
                    <label
                      key={j}
                      className={`flex items-center gap-3 p-2.5 rounded-lg border cursor-pointer transition ${
                        isCorrect
                          ? 'border-emerald-500 bg-emerald-50'
                          : isWrongPick
                          ? 'border-red-500 bg-red-50'
                          : isPicked
                          ? 'border-indigo-500 bg-indigo-50'
                          : 'border-slate-200 hover:border-slate-300'
                      } ${submitted ? 'cursor-default' : ''}`}
                    >
                      <input
                        type="radio"
                        name={`q-${i}`}
                        checked={isPicked}
                        disabled={submitted}
                        onChange={() =>
                          setAnswers((a) => ({ ...a, [i]: j }))
                        }
                        className="accent-indigo-600"
                      />
                      <span className="text-sm text-slate-800">{opt}</span>
                    </label>
                  );
                })}
              </div>
              {submitted && (
                <div className="mt-3 text-sm text-slate-600 italic">
                  {q.explanation}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {!submitted ? (
        <button
          onClick={submit}
          disabled={Object.keys(answers).length < questions.length}
          className="mt-6 w-full md:w-auto inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 text-white font-medium transition"
        >
          Submit answers
        </button>
      ) : (
        <div
          className={`mt-6 p-5 rounded-xl border ${
            passed
              ? 'bg-emerald-50 border-emerald-200'
              : 'bg-amber-50 border-amber-200'
          }`}
        >
          <div className="flex items-center gap-3">
            {passed ? (
              <Trophy className="w-6 h-6 text-amber-500" />
            ) : (
              <ListChecks className="w-6 h-6 text-amber-600" />
            )}
            <div>
              <div className="font-semibold text-slate-900">
                You scored {score}% {passed ? '— passed!' : '— try again to unlock Day ' + (dayNumber + 1)}
              </div>
              <div className="text-sm text-slate-600 mt-0.5">
                {passed
                  ? `Day ${dayNumber} badge earned. Day ${dayNumber + 1 > 5 ? 'roleplay' : dayNumber + 1} is unlocked.`
                  : 'Review the modules and retake the quiz.'}
              </div>
            </div>
          </div>
          <div className="mt-4 flex gap-2">
            <button
              onClick={onDone}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-medium text-sm transition"
            >
              Back to dashboard
              <ArrowRight className="w-4 h-4" />
            </button>
            {!passed && (
              <button
                onClick={() => {
                  setAnswers({});
                  setSubmitted(false);
                }}
                className="px-4 py-2 rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-50 font-medium text-sm transition"
              >
                Retake quiz
              </button>
            )}
          </div>
        </div>
      )}
    </>
  );
}

// -------------------- Roleplay --------------------

function RoleplayView({
  curriculum,
  onBack,
}: {
  curriculum: Curriculum;
  onBack: () => void;
}) {
  const scenario = curriculum.roleplayScenario;
  const [messages, setMessages] = useState<ChatMsg[]>([]);
  const [input, setInput] = useState('');
  const [streaming, setStreaming] = useState(false);
  const [started, setStarted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight });
  }, [messages, streaming]);

  async function kickOff() {
    setStarted(true);
    setError(null);
    setMessages([{ role: 'assistant', content: '' }]);
    setStreaming(true);
    try {
      await streamMessage(
        '/api/roleplay',
        {
          systemPrompt: scenario.systemPrompt,
          messages: [
            { role: 'user', content: '(Start the conversation in character.)' },
          ],
        },
        (chunk) => {
          setMessages((msgs) => {
            const copy = msgs.slice();
            copy[copy.length - 1] = {
              role: 'assistant',
              content: (copy[copy.length - 1]?.content ?? '') + chunk,
            };
            return copy;
          });
        }
      );
    } catch (e: any) {
      setError(e.message ?? String(e));
    } finally {
      setStreaming(false);
    }
  }

  async function send() {
    const q = input.trim();
    if (!q || streaming) return;
    setError(null);
    setInput('');
    const next: ChatMsg[] = [...messages, { role: 'user', content: q }];
    const apiMessages = [
      { role: 'user' as const, content: '(Start the conversation in character.)' },
      ...next,
    ];
    setMessages([...next, { role: 'assistant', content: '' }]);
    setStreaming(true);
    try {
      await streamMessage(
        '/api/roleplay',
        { systemPrompt: scenario.systemPrompt, messages: apiMessages },
        (chunk) => {
          setMessages((msgs) => {
            const copy = msgs.slice();
            copy[copy.length - 1] = {
              role: 'assistant',
              content: (copy[copy.length - 1]?.content ?? '') + chunk,
            };
            return copy;
          });
        }
      );
    } catch (e: any) {
      setError(e.message ?? String(e));
      setMessages((msgs) => msgs.slice(0, -1));
    } finally {
      setStreaming(false);
    }
  }

  return (
    <>
      <BackButton onClick={onBack} label="Back to dashboard" />
      <div className="mt-4">
        <div className="flex items-center gap-2 text-indigo-600 text-sm font-medium">
          <Drama className="w-4 h-4" />
          Day 5 Practice · Roleplay
        </div>
        <h1 className="text-3xl font-bold text-slate-900 mt-1">{scenario.title}</h1>
        <p className="text-slate-600 mt-1">{scenario.description}</p>
      </div>

      <div className="mt-6 bg-white border border-slate-200 rounded-xl flex flex-col h-[60vh]">
        <div ref={scrollRef} className="flex-1 overflow-y-auto p-5 space-y-3">
          {!started && (
            <div className="h-full flex flex-col items-center justify-center text-center">
              <Drama className="w-10 h-10 text-indigo-500 mb-3" />
              <div className="font-semibold text-slate-900">
                Ready to practice?
              </div>
              <div className="text-sm text-slate-600 mt-1 max-w-md">
                You'll roleplay with an AI playing your prospect. Stay focused and apply what you learned.
              </div>
              <button
                onClick={kickOff}
                className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-medium transition"
              >
                Start roleplay
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
          {messages.map((m, i) => (
            <div
              key={i}
              className={m.role === 'user' ? 'flex justify-end' : 'flex justify-start'}
            >
              <div
                className={`max-w-[80%] px-3.5 py-2.5 rounded-2xl text-sm whitespace-pre-wrap ${
                  m.role === 'user'
                    ? 'bg-indigo-600 text-white rounded-br-sm'
                    : 'bg-slate-100 text-slate-800 rounded-bl-sm'
                }`}
              >
                {m.content || (streaming && i === messages.length - 1 ? '…' : '')}
              </div>
            </div>
          ))}
          {error && (
            <div className="text-sm text-red-700 bg-red-50 border border-red-200 rounded p-2">
              {error}
            </div>
          )}
        </div>
        {started && (
          <div className="p-3 border-t border-slate-200">
            <div className="flex items-end gap-2">
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    send();
                  }
                }}
                rows={2}
                placeholder="Your turn…"
                className="flex-1 px-3 py-2 rounded-lg border border-slate-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none text-sm resize-none"
              />
              <button
                onClick={send}
                disabled={!input.trim() || streaming}
                className="p-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 text-white transition"
              >
                {streaming ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Send className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

// -------------------- Shared --------------------

function BackButton({ onClick, label }: { onClick: () => void; label: string }) {
  return (
    <button
      onClick={onClick}
      className="inline-flex items-center gap-1.5 text-sm text-slate-600 hover:text-slate-900 transition"
    >
      <ArrowLeft className="w-4 h-4" />
      {label}
    </button>
  );
}
