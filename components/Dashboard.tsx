'use client';

import { useStore } from '@/store';
import { Icon } from '@/components/Icon';
import type { Curriculum } from '@/lib/types';

export function Dashboard({
  curriculum,
  onOpenDay,
  onOpenRoleplay,
}: {
  curriculum: Curriculum;
  onOpenDay: (n: number) => void;
  onOpenRoleplay: () => void;
}) {
  const userName = useStore((s) => s.userName);
  const currentDay = useStore((s) => s.currentDay);
  const completedDays = useStore((s) => s.completedDays);
  const quizScores = useStore((s) => s.quizScores);
  const badges = useStore((s) => s.badges);

  const isDone = (n: number) => completedDays.includes(n);

  return (
    <div className="page">
      <div className="dash-hero">
        <div>
          <span className="eyebrow">
            DASHBOARD · {curriculum.companyName.toUpperCase()} ·{' '}
            {curriculum.roleName.toUpperCase()}
          </span>
          <h1>
            Good morning, {userName || 'Alex'}.
            <br />
            You&apos;re on Day <em>{currentDay}</em> of five.
          </h1>
          <p className="sub">
            Two modules and a quiz wait for you today — about 45 minutes. Day 5&apos;s
            roleplay unlocks Friday, but Ask Syncly is always on if you hit something you
            don&apos;t know.
          </p>
        </div>
        <div className="progress-card">
          <div className="pc-head">
            <div className="pc-num">
              {completedDays.length}
              <span className="of"> / 5</span>
            </div>
            <span className="eyebrow">PROGRESS</span>
          </div>
          <div className="progress-track">
            {[1, 2, 3, 4, 5].map((n) => (
              <div
                key={n}
                className={'seg ' + (isDone(n) ? 'on' : n === currentDay ? 'partial' : '')}
              />
            ))}
          </div>
          <div className="pc-meta">
            <span>{completedDays.length} days synced</span>
            <span>
              {Object.keys(quizScores).length} quizzes · {badges.length} badges
            </span>
          </div>
        </div>
      </div>

      <div className="timeline">
        <div className="timeline-head">
          <div>
            <span className="eyebrow">YOUR FIVE DAYS</span>
            <h2>The {curriculum.companyName} curriculum, built from your playbook</h2>
          </div>
        </div>
        <div className="days">
          {curriculum.days.map((day) => {
            const done = isDone(day.dayNumber);
            const isCurrent = day.dayNumber === currentDay && !done;
            const isLocked = day.dayNumber > currentDay;
            const score = quizScores[day.dayNumber];
            return (
              <div
                key={day.dayNumber}
                className={
                  'day-card ' + (isLocked ? 'locked ' : '') + (isCurrent ? 'current' : '')
                }
                onClick={() => !isLocked && onOpenDay(day.dayNumber)}
              >
                <div className="dc-top">
                  <div className="day-num">
                    <span className="lbl">Day</span>0{day.dayNumber}
                  </div>
                  {done ? (
                    <span className="badge-chip">
                      <Icon.Check size={10} /> Synced
                    </span>
                  ) : isCurrent ? (
                    <span className="badge-chip current">Today</span>
                  ) : isLocked ? (
                    <span className="badge-chip pending">
                      <Icon.Lock size={10} /> Locked
                    </span>
                  ) : (
                    <span className="badge-chip pending">Next</span>
                  )}
                </div>
                <h3>{day.title}</h3>
                <p className="dc-sub">{day.subtitle}</p>
                <div className="dc-foot">
                  <div className="dots">
                    <span className={done ? 'done' : isCurrent ? 'active' : ''} />
                    <span className={done ? 'done' : ''} />
                    <span className={done ? 'done' : ''} />
                  </div>
                  <span>{done ? `${score ?? 100}%` : `${day.modules.length} modules · quiz`}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="continue-row">
        <div className="continue-card" onClick={() => onOpenDay(currentDay)}>
          <span className="cc-eyebrow">PICK UP WHERE YOU LEFT OFF</span>
          <div>
            <h3>{curriculum.days.find((d) => d.dayNumber === currentDay)?.modules[0]?.title || 'Continue learning'}</h3>
            <p>Day {currentDay} · about 45 minutes left today.</p>
          </div>
          <span className="cc-cta">
            Continue reading <Icon.ArrowRight size={14} />
          </span>
        </div>
        <div className="side-card">
          <div className="sc-head">
            <h4>Your badges</h4>
            <span className="eyebrow">{badges.length}/5</span>
          </div>
          <div className="badge-grid">
            {[1, 2, 3, 4, 5].map((n) => (
              <span key={n} className={'mini-badge ' + (badges.includes(n) ? '' : 'off')}>
                <span className="dot">{badges.includes(n) ? <Icon.Check size={9} /> : ''}</span>
                Day {n}
              </span>
            ))}
          </div>
          <div className="sc-body" style={{ fontSize: 12.5 }}>
            Earn a badge by passing each day&apos;s quiz with 70% or better.
          </div>
        </div>
        <div
          className="side-card"
          style={{
            cursor: currentDay >= 5 ? 'pointer' : 'default',
            opacity: currentDay >= 5 ? 1 : 0.75,
          }}
          onClick={() => currentDay >= 5 && onOpenRoleplay()}
        >
          <div className="sc-head">
            <h4>Friday&apos;s roleplay</h4>
            <span className="eyebrow">DAY 05</span>
          </div>
          <div className="sc-body">
            <strong style={{ color: 'var(--ink)', fontWeight: 500, display: 'block' }}>
              {curriculum.roleplayScenario.persona.name} ·{' '}
              {curriculum.roleplayScenario.persona.role.split(',')[0]}
            </strong>
            {curriculum.roleplayScenario.description}
          </div>
          <div
            className="hstack"
            style={{ fontSize: 12, color: 'var(--ink-3)', gap: 6 }}
          >
            {currentDay >= 5 ? (
              <>
                <Icon.Play size={10} /> Start practice
              </>
            ) : (
              <>
                <Icon.Lock size={10} /> Unlocks Day 5
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
