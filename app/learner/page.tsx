'use client';

import { useState } from 'react';
import { useStore } from '@/store';
import { TopBar } from '@/components/TopBar';
import { Dashboard } from '@/components/Dashboard';
import { ModuleReader } from '@/components/ModuleReader';
import { QuizView } from '@/components/QuizView';
import { RoleplayView } from '@/components/RoleplayView';
import { AskSyncly, AskFab } from '@/components/AskSyncly';
import { Icon } from '@/components/Icon';
import { sampleCurriculum } from '@/lib/sampleCurriculum';

type View =
  | { kind: 'dashboard' }
  | { kind: 'module'; dayNumber: number; moduleIndex: number }
  | { kind: 'quiz'; dayNumber: number }
  | { kind: 'roleplay' };

export default function LearnerPage() {
  const curriculum = useStore((s) => s.curriculum);
  const setCurriculum = useStore((s) => s.setCurriculum);
  const [view, setView] = useState<View>({ kind: 'dashboard' });
  const [askOpen, setAskOpen] = useState(false);

  if (!curriculum) {
    return (
      <div className="app">
        <TopBar persona="learner" />
        <div className="page" style={{ textAlign: 'center', padding: '80px 24px' }}>
          <div
            className="hero-mark"
            style={{ width: 72, height: 72, margin: '0 auto 24px' }}
            aria-hidden="true"
          >
            <span className="hm-ring" />
            <span className="hm-ring alt" />
          </div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 42, margin: 0 }}>
            No curriculum yet.
          </h1>
          <p style={{ color: 'var(--ink-3)', marginTop: 12, maxWidth: 520, marginLeft: 'auto', marginRight: 'auto' }}>
            Switch to Manager to build your 5-day onboarding, or load the sample to jump
            straight into the learner experience.
          </p>
          <button
            className="btn accent big"
            style={{ marginTop: 24 }}
            onClick={() => setCurriculum(sampleCurriculum)}
          >
            <Icon.Sparkle size={14} /> Load sample curriculum
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      {view.kind === 'dashboard' && (
        <div className="app">
          <TopBar persona="learner" />
          <div className="main">
            <Dashboard
              curriculum={curriculum}
              onOpenDay={(n) => setView({ kind: 'module', dayNumber: n, moduleIndex: 0 })}
              onOpenRoleplay={() => setView({ kind: 'roleplay' })}
            />
          </div>
        </div>
      )}

      {view.kind === 'module' && (
        <ModuleReader
          curriculum={curriculum}
          dayNumber={view.dayNumber}
          moduleIndex={view.moduleIndex}
          onBack={() => setView({ kind: 'dashboard' })}
          onNextModule={() =>
            setView({
              kind: 'module',
              dayNumber: view.dayNumber,
              moduleIndex: view.moduleIndex + 1,
            })
          }
          onStartQuiz={() => setView({ kind: 'quiz', dayNumber: view.dayNumber })}
        />
      )}

      {view.kind === 'quiz' && (
        <QuizView
          curriculum={curriculum}
          dayNumber={view.dayNumber}
          onBack={() => setView({ kind: 'dashboard' })}
          onContinueToNextDay={() => {
            const next = view.dayNumber + 1;
            if (next <= 5) {
              setView({ kind: 'module', dayNumber: next, moduleIndex: 0 });
            } else {
              setView({ kind: 'dashboard' });
            }
          }}
        />
      )}

      {view.kind === 'roleplay' && (
        <RoleplayView
          curriculum={curriculum}
          onBack={() => setView({ kind: 'dashboard' })}
        />
      )}

      <AskFab onClick={() => setAskOpen(true)} />
      <AskSyncly open={askOpen} onOpen={setAskOpen} />
    </>
  );
}
