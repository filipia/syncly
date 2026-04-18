'use client';

import { useState, ReactNode } from 'react';
import { useStore } from '@/store';
import { TopBar } from '@/components/TopBar';
import { Icon } from '@/components/Icon';
import type { Curriculum } from '@/lib/types';

export function QuizView({
  curriculum,
  dayNumber,
  onBack,
  onContinueToNextDay,
}: {
  curriculum: Curriculum;
  dayNumber: number;
  onBack: () => void;
  onContinueToNextDay: () => void;
}) {
  const setQuizScore = useStore((s) => s.setQuizScore);
  const day = curriculum.days.find((d) => d.dayNumber === dayNumber);
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [answers, setAnswers] = useState<{ correct: boolean }[]>([]);
  const [showResult, setShowResult] = useState(false);

  if (!day) return null;
  const quiz = day.quiz;
  const q = quiz.questions[idx];

  if (showResult) {
    const correct = answers.filter((a) => a.correct).length;
    const pct = Math.round((correct / quiz.questions.length) * 100);
    const passed = pct >= 70;
    return (
      <div className="app">
        <TopBar persona="learner" />
        <div className="quiz-result">
          <div className="medal">
            <span>{pct}</span>
          </div>
          <span
            className="eyebrow"
            style={{ color: passed ? 'var(--good)' : 'var(--warn)' }}
          >
            {passed ? 'BADGE EARNED' : 'NOT QUITE · TRY AGAIN'}
          </span>
          <h1>
            {passed ? (
              <>
                Day {dayNumber}, <em>synced.</em>
              </>
            ) : (
              <>
                Close — <em>let&apos;s retry.</em>
              </>
            )}
          </h1>
          <p>
            {passed
              ? `You're grounded in the ${curriculum.companyName} Way. Day ${dayNumber + 1} is now unlocked and waiting for you.`
              : 'Review the module and take another run at the quiz — 70% to unlock the next day.'}
          </p>
          <div className="score-stats">
            <div className="stat">
              <div className="n">{correct}</div>
              <div className="l">Correct</div>
            </div>
            <div className="stat">
              <div className="n">{pct}%</div>
              <div className="l">Score</div>
            </div>
            <div className="stat">
              <div className="n">{passed ? '+1' : '0'}</div>
              <div className="l">Badge</div>
            </div>
          </div>
          <div className="hstack" style={{ justifyContent: 'center', gap: 10 }}>
            <button className="btn secondary" onClick={onBack}>
              Back to dashboard
            </button>
            {passed && dayNumber < 5 && (
              <button className="btn primary" onClick={onContinueToNextDay}>
                Continue to Day {dayNumber + 1} <Icon.ArrowRight size={13} />
              </button>
            )}
            {!passed && (
              <button
                className="btn accent"
                onClick={() => {
                  setIdx(0);
                  setAnswers([]);
                  setSelected(null);
                  setShowResult(false);
                }}
              >
                Retry quiz
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  const chose = selected;
  const revealed = chose !== null;
  const isCorrect = revealed && chose === q.correctIndex;

  return (
    <div className="app">
      <TopBar persona="learner" />
      <div className="quiz-page">
        <div className="quiz-head">
          <span className="eyebrow">DAY 0{dayNumber} · QUICK CHECK</span>
          <h1>Let&apos;s see what <em>landed.</em></h1>
          <p>
            Three questions, grounded in what you just read. 70% to earn your Day{' '}
            {dayNumber} badge and unlock Day {dayNumber + 1}.
          </p>
          <div className="quiz-progress">
            {quiz.questions.map((_, i) => (
              <div
                key={i}
                className={'seg ' + (i < idx ? 'on' : i === idx ? 'cur' : '')}
              />
            ))}
          </div>
        </div>
        <div className="quiz-card">
          <div className="qnum">
            Question {idx + 1} / {quiz.questions.length}
          </div>
          <div className="qtext">{q.question}</div>
          <div className="options">
            {q.options.map((opt, i) => {
              let cls = 'option';
              if (revealed) {
                if (i === q.correctIndex) cls += ' correct locked';
                else if (i === chose) cls += ' wrong locked';
                else cls += ' locked';
              } else if (chose === i) cls += ' selected';
              return (
                <button
                  key={i}
                  className={cls}
                  disabled={revealed}
                  onClick={() => setSelected(i)}
                >
                  <span className="kbd">{['A', 'B', 'C', 'D'][i]}</span>
                  <span className="otext">{opt}</span>
                  <span className="oafter">
                    {revealed && i === q.correctIndex
                      ? 'CORRECT'
                      : revealed && i === chose
                      ? 'YOUR PICK'
                      : ''}
                  </span>
                </button>
              );
            })}
          </div>
          {revealed && (
            <div className="explainer">
              <strong>{isCorrect ? 'Exactly right.' : 'Not quite.'}</strong>{' '}
              {q.explanation}
            </div>
          )}
          <div className="quiz-actions">
            <button className="btn ghost" onClick={onBack}>
              <Icon.ArrowLeft size={13} /> Back
            </button>
            <button
              className="btn primary"
              disabled={!revealed}
              onClick={() => {
                const next = [...answers, { correct: isCorrect }];
                setAnswers(next);
                if (idx + 1 < quiz.questions.length) {
                  setIdx(idx + 1);
                  setSelected(null);
                } else {
                  const correct = next.filter((a) => a.correct).length;
                  const pct = Math.round((correct / quiz.questions.length) * 100);
                  setQuizScore(dayNumber, pct);
                  setShowResult(true);
                }
              }}
            >
              {idx + 1 < quiz.questions.length ? (
                <>
                  Next question <Icon.ArrowRight size={13} />
                </>
              ) : (
                <>
                  See results <Icon.ArrowRight size={13} />
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
