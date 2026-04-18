'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useStore } from '@/store';
import { TopBar } from '@/components/TopBar';
import { CourseEditor } from '@/components/CourseEditor';
import { Icon } from '@/components/Icon';
import { streamNDJSON } from '@/lib/stream';
import type { Source, SourceKind, Curriculum } from '@/lib/types';

const DEMO_DOC = `ACME SALES PLAYBOOK · Q2 2026

Our Mission
Acme helps mid-market revenue teams ship outcomes, not dashboards. We believe the best sales organizations are built on trust, honesty, and customer-aligned speed.

Operating Principles
1. We earn trust in small moments.
2. We are honest about what we don't know.
3. We move at the speed of the customer's problem, not our quarter.

Ideal Customer Profile
We sell to mid-market SaaS companies between 200 and 2,000 employees with a dedicated RevOps function.

Pricing
- Starter: $18k ARR (up to 10 seats)
- Standard: $40k ARR (up to 25 seats)
- Enterprise: $90k+ ARR

Methodology: MEDDPICC
Metrics, Economic Buyer, Decision Criteria, Decision Process, Paper Process, Identify Pain, Champion, Competition.`;

type Phase = 'idle' | 'generating' | 'done';
type LogLine = { kind: 'ok' | 'live' | 'done' | 'error'; text: string; ts: string };
type DayStream = { num: number; title: string; modules: number; practice?: boolean };

export default function ManagerPage() {
  const router = useRouter();
  const { brief, setBrief, sources, setSources, curriculum, setCurriculum } = useStore();
  const [doc, setDoc] = useState(DEMO_DOC);
  const [phase, setPhase] = useState<Phase>(curriculum ? 'done' : 'idle');
  const [log, setLog] = useState<LogLine[]>([]);
  const [days, setDays] = useState<DayStream[]>([]);
  const [addingSource, setAddingSource] = useState(false);
  const [newKind, setNewKind] = useState<SourceKind>('url');
  const [newVal, setNewVal] = useState('');
  const [ingesting, setIngesting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const logRef = useRef<HTMLDivElement>(null);
  const outputRef = useRef<HTMLDivElement>(null);

  // Seed the paste source if empty
  useEffect(() => {
    if (sources.length === 0 && doc.trim()) {
      setSources([
        {
          id: 's-paste',
          kind: 'paste',
          label: 'Pasted playbook',
          meta: `Main document · ${wordCount(doc)} words`,
          text: doc,
        },
      ]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight });
  }, [log]);

  useEffect(() => {
    // Keep paste source synced with doc textarea
    setSources((prev) => {
      const idx = prev.findIndex((s) => s.id === 's-paste');
      const updated: Source = {
        id: 's-paste',
        kind: 'paste',
        label: 'Pasted playbook',
        meta: `Main document · ${wordCount(doc)} words`,
        text: doc,
      };
      if (idx === -1) return [updated, ...prev];
      const copy = prev.slice();
      copy[idx] = updated;
      return copy;
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [doc]);

  async function loadSamplePlaybook() {
    try {
      const res = await fetch('/demo-doc.txt');
      if (!res.ok) throw new Error(`Failed to load sample (${res.status})`);
      setDoc(await res.text());
    } catch (e: any) {
      setError(e.message);
    }
  }

  async function generate() {
    const combined = combinedText(sources, doc);
    if (!combined.trim()) {
      setError('Paste a document or add a source first.');
      return;
    }
    setError(null);
    setPhase('generating');
    setLog([]);
    setDays([]);
    setTimeout(
      () => outputRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }),
      50
    );
    try {
      await streamNDJSON(
        '/api/generate',
        { brief, doc: combined },
        (event) => {
          if (event.kind === 'log') {
            setLog((l) => [
              ...l,
              { kind: event.status ?? 'ok', text: event.text, ts: ts() },
            ]);
          } else if (event.kind === 'day') {
            setDays((d) => {
              if (d.some((x) => x.num === event.num)) return d;
              return [...d, { num: event.num, title: event.title, modules: event.modules, practice: event.practice }];
            });
          } else if (event.kind === 'final') {
            const c = { ...event.curriculum, sources } as Curriculum;
            setCurriculum(c);
            setPhase('done');
          } else if (event.kind === 'error') {
            setLog((l) => [...l, { kind: 'error', text: event.message, ts: ts() }]);
            setError(event.message);
            setPhase('idle');
          }
        }
      );
    } catch (e: any) {
      setError(e.message);
      setPhase('idle');
    }
  }

  async function addSource() {
    if (!newVal.trim() && newKind !== 'pdf') return;
    setError(null);
    if (newKind === 'url') {
      setIngesting(true);
      try {
        const res = await fetch('/api/ingest-url', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ url: newVal.trim() }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || `Fetch failed (${res.status})`);
        setSources((prev) => [
          ...prev,
          {
            id: `s-${Date.now()}`,
            kind: 'url',
            label: newVal.trim(),
            meta: data.meta,
            text: data.text,
          },
        ]);
        setNewVal('');
        setAddingSource(false);
      } catch (e: any) {
        setError(`URL fetch: ${e.message}`);
      } finally {
        setIngesting(false);
      }
    } else if (newKind === 'pdf') {
      const input = document.getElementById('pdf-file-input') as HTMLInputElement | null;
      const file = input?.files?.[0];
      if (!file) {
        setError('Choose a PDF first.');
        return;
      }
      setIngesting(true);
      try {
        const form = new FormData();
        form.append('file', file);
        const res = await fetch('/api/ingest-pdf', { method: 'POST', body: form });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || `PDF parse failed (${res.status})`);
        setSources((prev) => [
          ...prev,
          {
            id: `s-${Date.now()}`,
            kind: 'pdf',
            label: file.name,
            meta: data.meta,
            text: data.text,
          },
        ]);
        setNewVal('');
        setAddingSource(false);
      } catch (e: any) {
        setError(`PDF: ${e.message}`);
      } finally {
        setIngesting(false);
      }
    } else {
      // gdoc / notion: visual chip only
      const meta =
        newKind === 'gdoc'
          ? 'Google Doc · shared with Syncly'
          : 'Notion · 12 pages indexed';
      setSources((prev) => [
        ...prev,
        {
          id: `s-${Date.now()}`,
          kind: newKind,
          label: newVal.trim() || (newKind === 'gdoc' ? 'Untitled Google Doc' : 'Notion workspace'),
          meta,
        },
      ]);
      setNewVal('');
      setAddingSource(false);
    }
  }

  function removeSource(id: string) {
    setSources((prev) => prev.filter((s) => s.id !== id));
  }

  function openAsLearner() {
    useStore.getState().setPersona('learner');
    router.push('/learner');
  }

  return (
    <div className="app">
      <TopBar persona="manager" />
      <div className="manager-page manager-v2">
        <div className="mgr-strip">
          <span className="mgr-strip-dot" />
          <strong>Design a curriculum</strong>
          <span className="mgr-strip-sep">·</span>
          <span className="mgr-strip-meta">
            Tell Syncly about the hire and paste what they need to know. We&apos;ll build 5 days
            grounded in your docs.
          </span>
          <span className="chip chip-mint mgr-strip-chip">SONNET 4.6</span>
        </div>

        <div className="panel mgr-form">
          <div className="panel-head">
            <h3>Curriculum brief</h3>
            <span className="eyebrow">STEP 1 · ABOUT THE HIRE</span>
          </div>
          <div className="panel-body">
            <div className="form-grid">
              <div className="field">
                <label>Role name</label>
                <input
                  value={brief.roleName}
                  onChange={(e) => setBrief({ roleName: e.target.value })}
                  placeholder="e.g. Account Executive"
                />
              </div>
              <div className="field">
                <label>Company</label>
                <input
                  value={brief.companyName}
                  onChange={(e) => setBrief({ companyName: e.target.value })}
                />
              </div>
              <div className="field full">
                <label>Experience level</label>
                <div className="seg-ctrl wide">
                  {(['Entry', 'Mid-level', 'Senior', 'Lead'] as const).map((lv) => (
                    <button
                      key={lv}
                      type="button"
                      className={brief.level === lv ? 'on' : ''}
                      onClick={() => setBrief({ level: lv })}
                    >
                      {lv}
                    </button>
                  ))}
                </div>
              </div>
              <div className="field full">
                <label>Goals & expectations for day 30</label>
                <textarea
                  rows={3}
                  value={brief.goals}
                  onChange={(e) => setBrief({ goals: e.target.value })}
                  placeholder="What does success look like by the end of month one?"
                />
              </div>
            </div>

            <div className="rule" />
            <div className="panel-subhead">
              <span className="eyebrow">STEP 2 · COMPANY KNOWLEDGE</span>
              <span className="muted" style={{ fontSize: 12.5 }}>
                Paste text, add links, or upload files — Syncly reads all of them.
              </span>
            </div>

            <div className="field">
              <label>
                Paste your main playbook, wiki, or SOP
                <button
                  type="button"
                  className="btn ghost sm"
                  onClick={loadSamplePlaybook}
                  style={{ marginLeft: 10, fontSize: 11.5 }}
                >
                  Load sample playbook
                </button>
              </label>
              <textarea
                rows={8}
                value={doc}
                onChange={(e) => setDoc(e.target.value)}
                placeholder="Paste anything — Syncly will structure it."
              />
            </div>

            <div className="sources-block">
              <div className="sources-head">
                <span className="eyebrow">ADDITIONAL SOURCES</span>
                <span className="muted" style={{ fontSize: 12 }}>
                  {sources.length} attached
                </span>
              </div>
              <div className="sources-list">
                {sources.map((s) => (
                  <div key={s.id} className="src-chip" data-kind={s.kind}>
                    <span className="src-icon">
                      <Icon.Doc size={13} />
                    </span>
                    <div className="src-body">
                      <strong>{s.label}</strong>
                      <span>{s.meta}</span>
                    </div>
                    {s.kind !== 'paste' && (
                      <button
                        className="src-remove"
                        onClick={() => removeSource(s.id)}
                        aria-label="Remove"
                      >
                        <Icon.Close size={12} />
                      </button>
                    )}
                  </div>
                ))}

                {addingSource ? (
                  <div className="src-add-row">
                    <div className="seg-ctrl">
                      {(
                        [
                          ['url', 'URL'],
                          ['gdoc', 'Google Doc'],
                          ['pdf', 'Upload PDF'],
                          ['notion', 'Notion'],
                        ] as const
                      ).map(([k, lbl]) => (
                        <button
                          key={k}
                          type="button"
                          className={newKind === k ? 'on' : ''}
                          onClick={() => setNewKind(k)}
                        >
                          {lbl}
                        </button>
                      ))}
                    </div>
                    {newKind === 'pdf' ? (
                      <label className="pdf-drop">
                        <input
                          id="pdf-file-input"
                          type="file"
                          accept=".pdf"
                          style={{ display: 'none' }}
                          onChange={(e) => setNewVal(e.target.files?.[0]?.name || '')}
                        />
                        <Icon.Doc size={14} />
                        <span>{newVal || 'Choose PDF or drop here'}</span>
                      </label>
                    ) : (
                      <input
                        className="src-input"
                        placeholder={
                          newKind === 'url'
                            ? 'https://acme.com/handbook'
                            : newKind === 'gdoc'
                            ? 'docs.google.com/document/d/...'
                            : 'notion.so/acme/...'
                        }
                        value={newVal}
                        onChange={(e) => setNewVal(e.target.value)}
                        autoFocus
                      />
                    )}
                    <div className="hstack" style={{ gap: 6 }}>
                      <button
                        className="btn ghost"
                        onClick={() => {
                          setAddingSource(false);
                          setNewVal('');
                        }}
                      >
                        Cancel
                      </button>
                      <button className="btn secondary" onClick={addSource} disabled={ingesting}>
                        {ingesting ? 'Adding…' : 'Add source'}
                      </button>
                    </div>
                  </div>
                ) : (
                  <button className="src-add-btn" onClick={() => setAddingSource(true)}>
                    <span className="plus">+</span>
                    <span>Add a source</span>
                    <span className="opts">URL · Google Doc · PDF · Notion</span>
                  </button>
                )}
              </div>
            </div>

            {error && (
              <div
                className="callout"
                style={{
                  marginTop: 16,
                  borderColor: 'var(--bad)',
                  background: 'var(--bad-soft)',
                }}
              >
                <div className="cicon">
                  <Icon.Close size={13} />
                </div>
                <div className="cbody">
                  <strong>Something went wrong</strong>
                  {error}
                </div>
              </div>
            )}

            <div className="mgr-cta">
              <span className="muted" style={{ fontSize: 12.5 }}>
                {wordCount(doc)} words · {sources.length} source
                {sources.length !== 1 ? 's' : ''} · tailored for {brief.level.toLowerCase()}{' '}
                {brief.roleName}
              </span>
              <button
                className="btn accent big"
                onClick={generate}
                disabled={phase === 'generating'}
              >
                <Icon.Sparkle size={14} />
                {phase === 'generating' ? 'Generating curriculum…' : 'Generate 5-day curriculum'}
              </button>
            </div>
          </div>
        </div>

        {phase === 'generating' && (
          <div className="panel mgr-output" ref={outputRef}>
            <div className="panel-head">
              <h3>Generating…</h3>
              <span className="eyebrow">STEP 3 · LIVE</span>
            </div>
            <div className="panel-body" style={{ padding: '20px 24px' }}>
              <div className="output-grid">
                <div>
                  <div className="gen-log sm" ref={logRef} style={{ height: 220 }}>
                    {log.map((l, i) => (
                      <div key={i} className={'log-line ' + l.kind}>
                        <span className="ts">{l.ts}</span>
                        <span className="mark">{l.kind === 'done' ? '✓' : l.kind === 'error' ? '✗' : '›'}</span>
                        <span>{l.text}</span>
                      </div>
                    ))}
                    <span className="cursor" />
                  </div>
                </div>
                <div>
                  <div className="out-days">
                    {days.map((d) => (
                      <div key={d.num} className="day-stream sm">
                        <strong>
                          Day {d.num} · {d.title}
                        </strong>
                        <span className="muted">
                          {d.modules} modules · 3-question quiz
                          {d.practice ? ' · practice' : ''}
                        </span>
                      </div>
                    ))}
                    {days.length === 0 && (
                      <div className="muted" style={{ fontSize: 12, padding: '6px 2px' }}>
                        Days appear here as Claude streams…
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {phase === 'done' && curriculum && (
          <CourseEditor
            curriculum={curriculum}
            onBack={() => {
              setPhase('idle');
              setLog([]);
              setDays([]);
              setTimeout(() => window.scrollTo({ top: 0, behavior: 'smooth' }), 50);
            }}
            onPreviewAsLearner={openAsLearner}
          />
        )}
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
function wordCount(s: string) {
  return s.trim() ? s.trim().split(/\s+/).length : 0;
}
function combinedText(sources: Source[], pastedDoc: string) {
  const parts: string[] = [];
  if (pastedDoc.trim()) parts.push(pastedDoc.trim());
  for (const s of sources) {
    if (s.kind === 'paste') continue; // already in pastedDoc
    if (s.text) parts.push(`--- Source: ${s.label} (${s.meta}) ---\n${s.text}`);
  }
  return parts.join('\n\n');
}
