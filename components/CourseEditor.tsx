'use client';

import { useState } from 'react';
import { useStore } from '@/store';
import { Icon } from '@/components/Icon';
import type { Curriculum } from '@/lib/types';

type ChangeLine =
  | { kind: 'user'; text: string; ts: string }
  | { kind: 'claude'; text: string; ts: string }
  | { kind: 'thinking'; text: string; ts: string }
  | { kind: 'system'; text: string; ts: string }
  | { kind: 'error'; text: string; ts: string };

export function CourseEditor({
  curriculum,
  onBack,
  onPreviewAsLearner,
}: {
  curriculum: Curriculum;
  onBack: () => void;
  onPreviewAsLearner: () => void;
}) {
  const setCurriculum = useStore((s) => s.setCurriculum);
  const published = useStore((s) => s.published);
  const setPublished = useStore((s) => s.setPublished);

  const [expanded, setExpanded] = useState<number | null>(null);
  const [refineText, setRefineText] = useState('');
  const [changes, setChanges] = useState<ChangeLine[]>([]);
  const [refining, setRefining] = useState(false);
  const [publishing, setPublishing] = useState(false);

  async function applyRefine() {
    const msg = refineText.trim();
    if (!msg || refining) return;
    setRefineText('');
    setChanges((c) => [...c, { kind: 'user', text: msg, ts: ts() }]);
    setChanges((c) => [
      ...c,
      { kind: 'thinking', text: 'Re-reading your sources with this feedback…', ts: ts() },
    ]);
    setRefining(true);
    try {
      const res = await fetch('/api/refine', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ curriculum, feedback: msg }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || `Refine failed (${res.status})`);
      const updated = data as Curriculum;
      setCurriculum(updated);
      const summary = summarizeDiff(curriculum, updated);
      setChanges((c) => [
        ...c.slice(0, -1),
        { kind: 'claude', text: summary, ts: ts() },
      ]);
    } catch (e: any) {
      setChanges((c) => [
        ...c.slice(0, -1),
        { kind: 'error', text: `Refine failed: ${e.message}`, ts: ts() },
      ]);
    } finally {
      setRefining(false);
    }
  }

  async function publish() {
    setPublishing(true);
    await new Promise((r) => setTimeout(r, 600));
    setPublished(true);
    setPublishing(false);
  }

  return (
    <div className="course-editor">
      <div className="ce-head">
        <div>
          <span className="chip chip-mint" style={{ marginBottom: 8 }}>
            ✓ COURSE CREATED
          </span>
          <h2 className="ce-title">
            {curriculum.roleName} onboarding · <em>{curriculum.companyName}</em>
          </h2>
          <p className="ce-sub">
            5 days · {curriculum.days.reduce((n, d) => n + d.modules.length, 0)} modules ·{' '}
            {curriculum.days.flatMap((d) => d.modules).filter((m) => m.isPractice).length} live
            practice · tailored for a {(curriculum.level || 'new').toLowerCase()} hire · drawn from{' '}
            {curriculum.sources?.length || 1} source
            {(curriculum.sources?.length || 1) !== 1 ? 's' : ''}
          </p>
        </div>
        <div className="hstack" style={{ gap: 8, flexShrink: 0 }}>
          <button className="btn ghost" onClick={onBack}>
            ← Back to brief
          </button>
          <button className="btn secondary" onClick={onPreviewAsLearner}>
            <Icon.ArrowRight size={14} /> Preview as learner
          </button>
          {published ? (
            <span
              className="pill"
              style={{
                background: '#dcfce7',
                color: '#14532d',
                borderColor: 'transparent',
              }}
            >
              <span className="dot" style={{ background: '#16a34a' }} />
              Published · ready to assign
            </span>
          ) : (
            <button className="btn primary big" onClick={publish} disabled={publishing}>
              {publishing ? 'Publishing…' : 'Save & publish'}
            </button>
          )}
        </div>
      </div>

      <div className="ce-grid">
        <div className="ce-col">
          <div className="ce-label">
            <span className="eyebrow">CURRICULUM</span>
            <span className="muted" style={{ fontSize: 12 }}>
              Click a day to inspect
            </span>
          </div>
          <div className="ce-days">
            {curriculum.days.map((d) => {
              const open = expanded === d.dayNumber;
              const color = d.dayNumber === 5 ? 'var(--accent)' : '#4b5563';
              return (
                <div
                  key={d.dayNumber}
                  className={'ce-day ' + (open ? 'open' : '')}
                  style={{ ['--day-color' as string]: color } as React.CSSProperties}
                >
                  <button
                    className="ce-day-head"
                    onClick={() => setExpanded(open ? null : d.dayNumber)}
                  >
                    <span className="ce-day-num">D{d.dayNumber}</span>
                    <div className="ce-day-body">
                      <strong>{d.title}</strong>
                      <span>{d.subtitle}</span>
                    </div>
                    <span className="ce-day-meta">
                      {d.modules.length} modules
                      {d.modules.some((m) => m.isPractice) ? ' · practice' : ''}
                    </span>
                    <span className="ce-day-chev">{open ? '▾' : '▸'}</span>
                  </button>
                  {open && (
                    <div className="ce-day-content">
                      <ul className="ce-modules">
                        {d.modules.map((m, mi) => (
                          <li key={m.id}>
                            <span className="mod-num">
                              {d.dayNumber}.{mi + 1}
                            </span>
                            <span>
                              {m.title}
                              {m.isPractice && (
                                <span
                                  style={{
                                    marginLeft: 8,
                                    fontSize: 11,
                                    color: 'var(--accent-ink)',
                                    background: 'var(--accent-soft)',
                                    padding: '2px 6px',
                                    borderRadius: 4,
                                  }}
                                >
                                  PRACTICE
                                </span>
                              )}
                            </span>
                            <span
                              className="muted"
                              style={{ marginLeft: 'auto', fontSize: 11.5 }}
                            >
                              {m.duration}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="ce-col ce-sidebar">
          <div className="ce-panel">
            <div className="ce-label">
              <span className="eyebrow">REFINE WITH CLAUDE</span>
              <span className="pill pill-xs">
                <span className="dot" />
                Live
              </span>
            </div>
            <div className="refine-log">
              {changes.length === 0 && (
                <div className="refine-empty">
                  <strong>Tell Claude what to change.</strong>
                  <span>
                    &quot;Make Day 2 shorter&quot;, &quot;Add an objection for procurement&quot;,
                    &quot;Focus more on discovery&quot;.
                  </span>
                </div>
              )}
              {changes.map((c, i) => (
                <div key={i} className={'refine-msg ' + c.kind}>
                  {c.kind === 'user' && (
                    <>
                      <span className="rm-label">You</span>
                      <p>{c.text}</p>
                    </>
                  )}
                  {c.kind === 'thinking' && (
                    <>
                      <span className="rm-label">Claude</span>
                      <p className="thinking">
                        {c.text}
                        <span className="cursor" />
                      </p>
                    </>
                  )}
                  {c.kind === 'claude' && (
                    <>
                      <span className="rm-label claude">Claude</span>
                      <p>{c.text}</p>
                    </>
                  )}
                  {c.kind === 'system' && <p className="rm-system">✓ {c.text}</p>}
                  {c.kind === 'error' && (
                    <p className="rm-system" style={{ color: 'var(--bad)' }}>
                      {c.text}
                    </p>
                  )}
                </div>
              ))}
            </div>
            <div className="refine-compose">
              <textarea
                rows={2}
                value={refineText}
                onChange={(e) => setRefineText(e.target.value)}
                placeholder="Ask Claude to change something…"
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    applyRefine();
                  }
                }}
              />
              <button
                className="btn accent sm"
                onClick={applyRefine}
                disabled={!refineText.trim() || refining}
              >
                <Icon.Sparkle size={12} /> {refining ? 'Refining…' : 'Refine'}
              </button>
            </div>
          </div>

          <div className="ce-panel">
            <div className="ce-label">
              <span className="eyebrow">SOURCES · {curriculum.sources?.length ?? 0}</span>
            </div>
            <div className="ce-sources">
              {(curriculum.sources ?? []).map((s) => (
                <div key={s.id} className="src-chip sm" data-kind={s.kind}>
                  <span className="src-icon">
                    <Icon.Doc size={11} />
                  </span>
                  <div className="src-body">
                    <strong>{s.label}</strong>
                    <span>{s.meta}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ts() {
  const d = new Date();
  return `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
}
function pad(n: number) {
  return String(n).padStart(2, '0');
}

function summarizeDiff(before: Curriculum, after: Curriculum): string {
  const changedDays: string[] = [];
  for (const d of after.days) {
    const prev = before.days.find((x) => x.dayNumber === d.dayNumber);
    if (!prev) {
      changedDays.push(`New Day ${d.dayNumber} — "${d.title}"`);
      continue;
    }
    if (prev.title !== d.title || prev.subtitle !== d.subtitle) {
      changedDays.push(`Day ${d.dayNumber} — retitled "${d.title}"`);
    } else if (prev.modules.length !== d.modules.length) {
      changedDays.push(
        `Day ${d.dayNumber} — modules: ${prev.modules.length} → ${d.modules.length}`
      );
    } else {
      for (let i = 0; i < d.modules.length; i++) {
        if (prev.modules[i]?.title !== d.modules[i]?.title) {
          changedDays.push(
            `Day ${d.dayNumber}.${i + 1} — "${prev.modules[i]?.title}" → "${d.modules[i]?.title}"`
          );
        }
      }
    }
  }
  if (changedDays.length === 0) return 'Applied. No structural changes — refined wording only.';
  return 'Applied:\n' + changedDays.map((s) => '• ' + s).join('\n');
}
