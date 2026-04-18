'use client';

import { useEffect, useRef, useState, ReactNode } from 'react';
import { useStore } from '@/store';
import { TopBar } from '@/components/TopBar';
import { Icon } from '@/components/Icon';
import type { Curriculum, Day, Block } from '@/lib/types';

export function ModuleReader({
  curriculum,
  dayNumber,
  moduleIndex,
  onBack,
  onNextModule,
  onStartQuiz,
}: {
  curriculum: Curriculum;
  dayNumber: number;
  moduleIndex: number;
  onBack: () => void;
  onNextModule: () => void;
  onStartQuiz: () => void;
}) {
  const completeModule = useStore((s) => s.completeModule);
  const completedModules = useStore((s) => s.completedModules);

  const day = curriculum.days.find((d) => d.dayNumber === dayNumber);
  const mod = day?.modules[moduleIndex];
  const [progress, setProgress] = useState(18);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const onScroll = () => {
      const pct = Math.min(
        100,
        (el.scrollTop / Math.max(1, el.scrollHeight - el.clientHeight)) * 100
      );
      setProgress(Math.max(10, pct));
    };
    el.addEventListener('scroll', onScroll);
    return () => el.removeEventListener('scroll', onScroll);
  }, [mod?.id]);

  if (!day || !mod) return null;

  const allModules = day.modules;
  const keyTakeaways = extractKeyTakeaways(mod.blocks);
  const sourceExcerpt = extractSourceExcerpt(curriculum.sourceDoc);

  return (
    <div className="app">
      <TopBar
        persona="learner"
        right={
          <button className="btn ghost" onClick={onBack}>
            <Icon.ArrowLeft size={13} /> Dashboard
          </button>
        }
      />
      <div className="read-progress">
        <div className="fill" style={{ width: progress + '%' }} />
      </div>
      <div className="reader-shell">
        <aside className="reader-left">
          <button className="reader-back" onClick={onBack}>
            <Icon.ArrowLeft size={12} /> Day {day.dayNumber} · {day.title}
          </button>
          <h4>In this day</h4>
          <div className="toc-list">
            {allModules.map((m, i) => (
              <div
                key={m.id}
                className={
                  'toc-item ' +
                  (i < moduleIndex || completedModules[m.id] ? 'done ' : '') +
                  (i === moduleIndex ? 'current' : '')
                }
              >
                <span className="toc-num">0{i + 1}</span>
                <div style={{ flex: 1 }}>
                  <div>{m.title}</div>
                  <div style={{ fontSize: 11.5, color: 'var(--ink-4)', marginTop: 2 }}>
                    {m.duration} ·{' '}
                    {i < moduleIndex || completedModules[m.id] ? 'complete' : 'reading'}
                  </div>
                </div>
                {(i < moduleIndex || completedModules[m.id]) && (
                  <Icon.Check size={12} style={{ color: 'var(--good)' }} />
                )}
              </div>
            ))}
            <div className="toc-item">
              <span className="toc-num">
                <Icon.Brain size={11} />
              </span>
              <div style={{ flex: 1 }}>
                <div>Day {day.dayNumber} quiz</div>
                <div style={{ fontSize: 11.5, color: 'var(--ink-4)', marginTop: 2 }}>
                  3 questions · 70% to pass
                </div>
              </div>
            </div>
          </div>

          <h4 style={{ marginTop: 28 }}>Reading</h4>
          <div style={{ fontSize: 12.5, color: 'var(--ink-3)', lineHeight: 1.6 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
              <span>Progress</span>
              <span style={{ color: 'var(--ink)' }}>{Math.round(progress)}%</span>
            </div>
            <div
              style={{
                height: 3,
                background: 'var(--bg-deep)',
                borderRadius: 99,
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  height: '100%',
                  width: progress + '%',
                  background: 'var(--accent)',
                  transition: 'width .2s',
                }}
              />
            </div>
          </div>
        </aside>

        <main className="main" ref={scrollRef}>
          <article className="reader-center">
            <section className="module-hero">
              <div className="crumb">
                <span>DAY 0{day.dayNumber}</span>
                <span className="divider">·</span>
                <span>
                  MODULE 0{moduleIndex + 1} OF {allModules.length}
                </span>
                <span className="divider">·</span>
                <span>{mod.duration.toUpperCase()}</span>
              </div>
              <h1>{renderTitle(mod.title)}</h1>
              <div className="meta">
                <span>
                  <Icon.Clock size={13} /> <strong>{mod.duration}</strong> read
                </span>
                <span>
                  <Icon.Doc size={13} /> Grounded in{' '}
                  <strong>{curriculum.companyName} Playbook</strong>
                </span>
                <span>
                  <Icon.Bookmark size={13} /> Auto-saved
                </span>
              </div>
            </section>

            <div className="prose">{renderBlocks(mod.blocks)}</div>

            <div className="reader-footer">
              {moduleIndex > 0 ? (
                <div className="prev">
                  <span className="eyebrow">PREVIOUS</span>
                  <strong>{allModules[moduleIndex - 1].title}</strong>
                </div>
              ) : (
                <div />
              )}
              <button
                className="btn primary big"
                onClick={() => {
                  completeModule(mod.id);
                  if (moduleIndex + 1 < allModules.length) onNextModule();
                  else onStartQuiz();
                }}
              >
                <Icon.Check size={13} />
                Mark complete{' '}
                {moduleIndex + 1 < allModules.length ? '& continue' : '& take quiz'}
              </button>
              <div
                className="next"
                style={{
                  visibility: moduleIndex + 1 < allModules.length ? 'visible' : 'hidden',
                }}
              >
                <span className="eyebrow">NEXT</span>
                <strong>{allModules[moduleIndex + 1]?.title ?? ''}</strong>
              </div>
            </div>
          </article>
        </main>

        <aside className="reader-right">
          <div className="rail-head">KEY TAKEAWAYS</div>
          {keyTakeaways.map((t, i) => (
            <div key={i} className="rail-card">
              <div className="rh">
                <strong>Principle #{i + 1}</strong>
                <span className="rh-tag">
                  0{i + 1} / 0{keyTakeaways.length}
                </span>
              </div>
              <p>{t}</p>
            </div>
          ))}

          <div className="rail-head" style={{ marginTop: 28 }}>
            SOURCE
          </div>
          <div className="rail-card source">
            <div className="src-title">
              <Icon.Doc size={11} /> {curriculum.companyName} Playbook
            </div>
            <div className="src-excerpt">&ldquo;{sourceExcerpt}&rdquo;</div>
          </div>

          <div className="rail-head" style={{ marginTop: 28 }}>
            STUCK?
          </div>
          <div
            className="rail-card"
            style={{
              background: 'var(--ink)',
              borderColor: 'var(--ink)',
              color: 'var(--bg)',
            }}
          >
            <div className="rh">
              <strong style={{ color: 'var(--bg)' }}>Ask Syncly</strong>
              <span
                style={{
                  color: 'color-mix(in oklab, white 60%, transparent)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: 10.5,
                  letterSpacing: '.06em',
                  textTransform: 'uppercase',
                }}
              >
                ⌘K
              </span>
            </div>
            <p style={{ color: 'color-mix(in oklab, white 75%, transparent)' }}>
              Anything you hit in this module, ask. Every answer is grounded in your
              playbook.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}

function renderTitle(title: string): ReactNode {
  const parts = title.split(' ');
  if (parts.length < 2) return title;
  const last = parts.pop();
  return (
    <>
      {parts.join(' ')} <em>{last}</em>
    </>
  );
}

function renderBlocks(blocks: Block[]): ReactNode {
  return blocks.map((b, i) => {
    if (b.type === 'heading') return <h2 key={i}>{b.text}</h2>;
    if (b.type === 'text') return <p key={i}>{b.text}</p>;
    if (b.type === 'bullet_list')
      return (
        <ul key={i}>
          {b.items.map((it, j) => (
            <li key={j}>{it}</li>
          ))}
        </ul>
      );
    if (b.type === 'quote') return <blockquote key={i}>&ldquo;{b.text}&rdquo;</blockquote>;
    if (b.type === 'callout')
      return (
        <div key={i} className="callout">
          <div className="cicon">
            <Icon.Doc size={13} />
          </div>
          <div className="cbody">
            <strong>{b.title}</strong>
            {b.body}
          </div>
        </div>
      );
    return null;
  });
}

function extractKeyTakeaways(blocks: Block[]): string[] {
  const results: string[] = [];
  for (const b of blocks) {
    if (b.type === 'quote') results.push(b.text);
    if (b.type === 'callout') results.push(b.body);
    if (b.type === 'bullet_list' && results.length === 0) results.push(...b.items.slice(0, 3));
    if (results.length >= 3) break;
  }
  if (results.length === 0) {
    for (const b of blocks) {
      if (b.type === 'text') results.push(firstSentence(b.text));
      if (results.length >= 3) break;
    }
  }
  return results.slice(0, 3);
}

function extractSourceExcerpt(doc: string): string {
  const s = doc.trim().replace(/\s+/g, ' ').slice(0, 220);
  return s + (doc.length > 220 ? '…' : '');
}

function firstSentence(t: string) {
  const m = t.match(/^[^.!?]+[.!?]/);
  return m ? m[0] : t;
}
