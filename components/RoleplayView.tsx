'use client';

import { useEffect, useRef, useState } from 'react';
import { TopBar } from '@/components/TopBar';
import { Icon } from '@/components/Icon';
import { streamMessage } from '@/lib/stream';
import type { Curriculum, ChatMsg } from '@/lib/types';

type Msg = { role: 'me' | 'ai'; content: string };

export function RoleplayView({
  curriculum,
  onBack,
}: {
  curriculum: Curriculum;
  onBack: () => void;
}) {
  const sc = curriculum.roleplayScenario;
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState('');
  const [streaming, setStreaming] = useState(false);
  const [started, setStarted] = useState(false);
  const [turns, setTurns] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages, streaming]);

  useEffect(() => {
    if (!started) return;
    const t = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, [started]);

  async function sendInitial() {
    setStarted(true);
    setMessages([{ role: 'ai', content: '' }]);
    setStreaming(true);
    try {
      await streamMessage(
        '/api/roleplay',
        {
          systemPrompt: sc.systemPrompt,
          messages: [{ role: 'user', content: '(Begin the call in character.)' }],
        },
        (chunk) => appendLast(chunk)
      );
    } catch (e: any) {
      setMessages((m) => [...m.slice(0, -1), { role: 'ai', content: `[Error: ${e.message}]` }]);
    } finally {
      setStreaming(false);
    }
  }

  function appendLast(chunk: string) {
    setMessages((m) => {
      const copy = m.slice();
      copy[copy.length - 1] = {
        role: 'ai',
        content: (copy[copy.length - 1]?.content ?? '') + chunk,
      };
      return copy;
    });
  }

  async function send() {
    const text = input.trim();
    if (!text || streaming) return;
    setInput('');
    const next: Msg[] = [...messages, { role: 'me', content: text }, { role: 'ai', content: '' }];
    setMessages(next);
    setTurns((n) => n + 1);
    setStreaming(true);
    const apiMessages: ChatMsg[] = [
      { role: 'user', content: '(Begin the call in character.)' },
      ...messages.map((m) => ({
        role: m.role === 'me' ? ('user' as const) : ('assistant' as const),
        content: m.content,
      })),
      { role: 'user', content: text },
    ];
    try {
      await streamMessage(
        '/api/roleplay',
        { systemPrompt: sc.systemPrompt, messages: apiMessages },
        (chunk) => appendLast(chunk)
      );
    } catch (e: any) {
      setMessages((m) => [...m.slice(0, -1), { role: 'ai', content: `[Error: ${e.message}]` }]);
    } finally {
      setStreaming(false);
    }
  }

  const callQuality = Math.min(92, 55 + turns * 6);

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
      <div className="rp-shell">
        <div className="rp-chat">
          <div className="rp-chat-head">
            <div className="rp-avatar">{sc.persona.initials}</div>
            <div className="rp-who">
              <strong>{sc.persona.name}</strong>
              <span>
                {sc.persona.role} ·{' '}
                <span style={{ color: 'var(--good)' }}>● Live</span>
              </span>
            </div>
            <div className="rp-head-actions">
              <span
                className="pill"
                style={{
                  background: 'var(--accent-soft)',
                  color: 'var(--accent-ink)',
                  borderColor: 'transparent',
                }}
              >
                <Icon.Clock size={11} /> {fmtClock(seconds)}
              </span>
              <button className="btn secondary" onClick={onBack}>
                End call
              </button>
            </div>
          </div>

          <div className="rp-messages" ref={scrollRef}>
            {!started && (
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  height: '100%',
                  textAlign: 'center',
                  padding: 24,
                }}
              >
                <div
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 32,
                    fontWeight: 400,
                    letterSpacing: '-0.02em',
                    marginBottom: 10,
                  }}
                >
                  Ready to <em>practice?</em>
                </div>
                <p style={{ color: 'var(--ink-3)', maxWidth: 400, marginBottom: 24 }}>
                  You have 15 minutes with {sc.persona.name}. Run a clean MEDDPICC
                  discovery — don&apos;t pitch product.
                </p>
                <button className="btn primary big" onClick={sendInitial}>
                  <Icon.Play size={13} /> Start call
                </button>
              </div>
            )}
            {messages.map((m, i) => (
              <div key={i} className={'msg ' + (m.role === 'me' ? 'me' : '')}>
                <div>
                  <div className="who">
                    {m.role === 'me' ? 'You' : `${sc.persona.name.split(' ')[0]} · Prospect`}
                  </div>
                  <div className="bubble">
                    {m.content ||
                      (streaming && i === messages.length - 1 ? (
                        <div className="typing">
                          <span />
                          <span />
                          <span />
                        </div>
                      ) : null)}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {started && (
            <div className="rp-composer">
              <div className="box">
                <button className="btn ghost" style={{ padding: '8px' }}>
                  <Icon.Mic size={16} />
                </button>
                <input
                  placeholder="Your response…"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && send()}
                />
                <button className="send" onClick={send} disabled={streaming || !input.trim()}>
                  <Icon.Send size={15} />
                </button>
              </div>
              <div className="hint">
                <span>TIP: OPEN WITH A QUESTION, NOT A PITCH</span>
                <span>↵ SEND · ⌘K ASK SYNCLY</span>
              </div>
            </div>
          )}
        </div>

        <div className="rp-coach">
          <span className="eyebrow">SCENARIO · DAY 05 PRACTICE</span>
          <h3>{sc.title}</h3>
          <div className="scenario-card">
            <h4>Your prospect</h4>
            <p>
              <strong>{sc.persona.name}</strong> — {sc.persona.tone}
            </p>
            <p style={{ fontSize: 13, color: 'var(--ink-3)' }}>{sc.description}</p>
            <div className="tags">
              {sc.tags.map((t) => (
                <span key={t} className="tag">
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="coach-live">
            <h4>
              <span>LIVE COACHING</span>
              <span
                style={{
                  color: 'var(--good)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 4,
                }}
              >
                <span
                  style={{
                    width: 5,
                    height: 5,
                    borderRadius: '50%',
                    background: 'var(--good)',
                  }}
                />
                SYNCLY
              </span>
            </h4>
            <div className="score-ring">
              <div
                className="ring"
                style={{ ['--pct' as string]: `${callQuality}%` } as React.CSSProperties}
              >
                <span>{callQuality}</span>
              </div>
              <div className="txt">
                <strong>Call quality</strong>
                <span>
                  {turns === 0
                    ? 'Waiting for your first move'
                    : turns < 3
                    ? 'MEDDPICC: Metrics, Pain'
                    : 'MEDDPICC: Metrics, Pain, Champion'}
                </span>
              </div>
            </div>

            <div className="coach-item good">
              <div className="ci-dot">
                <Icon.Check size={10} />
              </div>
              <div>
                <strong>
                  {turns === 0 ? 'Get curious first' : 'Great open'}
                </strong>
                <span>
                  {turns === 0
                    ? 'Ask what made them take the meeting before pitching anything. Classic discovery discipline.'
                    : 'You asked what made them take the meeting before pitching. Classic discovery discipline.'}
                </span>
              </div>
            </div>
            <div className="coach-item idea">
              <div className="ci-dot">
                <Icon.Sparkle size={10} />
              </div>
              <div>
                <strong>Try next</strong>
                <span>
                  {sc.persona.name.split(' ')[0]} just hinted at &quot;reps don&apos;t do
                  discovery.&quot; That&apos;s a Pain signal — dig into it before asking about
                  Metrics.
                </span>
              </div>
            </div>
            <div className="coach-item watch">
              <div className="ci-dot">!</div>
              <div>
                <strong>Watch the clock</strong>
                <span>
                  {fmtClock(Math.max(0, 15 * 60 - seconds))} left. Surface the Economic
                  Buyer before the back third of the call.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function fmtClock(total: number) {
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}
