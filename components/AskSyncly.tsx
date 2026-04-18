'use client';

import { useEffect, useRef, useState } from 'react';
import { useStore } from '@/store';
import { Icon } from '@/components/Icon';
import { streamMessage } from '@/lib/stream';

type Msg = { role: 'me' | 'ai'; content: string; cite?: string | null };

const SUGGESTIONS = [
  "What's our pricing for the standard tier?",
  'Who owns the champion training program?',
  "What's our policy on multi-year discounts?",
  'How do I escalate a security questionnaire?',
];

export function AskSyncly({
  open,
  onOpen,
}: {
  open: boolean;
  onOpen: (v: boolean) => void;
}) {
  const curriculum = useStore((s) => s.curriculum);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState('');
  const [streaming, setStreaming] = useState(false);
  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        onOpen(!open);
      } else if (e.key === 'Escape' && open) {
        onOpen(false);
      }
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onOpen]);

  useEffect(() => {
    if (bodyRef.current) bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
  }, [messages, streaming]);

  async function ask(question: string) {
    if (!curriculum || !question.trim() || streaming) return;
    const q = question.trim();
    setInput('');
    const history: Msg[] = [...messages, { role: 'me', content: q }];
    setMessages([...history, { role: 'ai', content: '' }]);
    setStreaming(true);
    try {
      await streamMessage(
        '/api/ask',
        {
          question: q,
          doc: curriculum.sourceDoc,
          role: curriculum.roleName,
          company: curriculum.companyName,
          history: messages.map((m) => ({
            role: m.role === 'me' ? 'user' : 'assistant',
            content: m.content,
          })),
        },
        (chunk) => {
          setMessages((ms) => {
            const copy = ms.slice();
            const last = copy[copy.length - 1];
            if (last?.role === 'ai') {
              copy[copy.length - 1] = { role: 'ai', content: last.content + chunk };
            }
            return copy;
          });
        }
      );
      setMessages((ms) => {
        const copy = ms.slice();
        const last = copy[copy.length - 1];
        if (last?.role === 'ai') {
          copy[copy.length - 1] = { ...last, cite: guessCite(q) };
        }
        return copy;
      });
    } catch (e: any) {
      setMessages((ms) => [
        ...ms.slice(0, -1),
        { role: 'ai', content: `[Error: ${e.message}]` },
      ]);
    } finally {
      setStreaming(false);
    }
  }

  const disabled = !curriculum;

  return (
    <>
      <div
        className={'ask-overlay ' + (open ? 'open' : '')}
        onClick={() => onOpen(false)}
      />
      <aside className={'ask-panel ' + (open ? 'open' : '')}>
        <div className="ask-head">
          <div>
            <strong>Ask Syncly</strong>
            <span className="ask-sub">
              Grounded in your {curriculum?.companyName ?? 'company'} playbook · Sonnet 4.6
            </span>
          </div>
          <button className="btn ghost" onClick={() => onOpen(false)}>
            <Icon.Close size={14} />
          </button>
        </div>
        <div className="ask-body" ref={bodyRef}>
          {messages.length === 0 ? (
            <div className="ask-empty">
              <div
                className="brand-mark"
                style={{ width: 36, height: 36, borderRadius: 10, margin: '0 auto' }}
              />
              <h4>
                Ask me <em>anything</em> about {curriculum?.companyName ?? 'your company'}.
              </h4>
              <p>
                Every answer is grounded in your company&apos;s docs. I&apos;ll cite where I
                found it, and tell you when I don&apos;t know.
              </p>
              <div className="suggested">
                {SUGGESTIONS.map((q, i) => (
                  <button key={q} disabled={disabled} onClick={() => ask(q)}>
                    <span className="pre">0{i + 1}</span>
                    <span>{q}</span>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            messages.map((m, i) => (
              <div key={i} className={'ask-msg ' + (m.role === 'me' ? 'me' : '')}>
                <div className="label">{m.role === 'me' ? 'You' : '◐ Syncly'}</div>
                <div className="content">
                  {m.content}
                  {streaming && i === messages.length - 1 && m.role === 'ai' && (
                    <span className="cursor" />
                  )}
                </div>
                {m.cite && m.role === 'ai' && (
                  <div className="ask-citation">
                    <span className="lbl">SOURCE</span>
                    <span>
                      {curriculum?.companyName ?? 'Company'} Playbook · {m.cite}
                    </span>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
        <div className="ask-foot">
          <div className="box">
            <input
              placeholder={
                disabled ? 'Generate a curriculum first' : 'Ask Syncly anything…'
              }
              value={input}
              disabled={disabled}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && input.trim() && ask(input.trim())}
            />
            <button
              className="send"
              disabled={!input.trim() || streaming || disabled}
              onClick={() => ask(input.trim())}
            >
              <Icon.Send size={14} />
            </button>
          </div>
          <div className="grounded">
            <span>↵ SEND · ESC CLOSE</span>
            <span className="tag">GROUNDED</span>
          </div>
        </div>
      </aside>
    </>
  );
}

export function AskFab({ onClick }: { onClick: () => void }) {
  return (
    <button className="ask-fab" onClick={onClick}>
      <span className="spark">
        <Icon.Sparkle size={12} />
      </span>
      <span>Ask Syncly</span>
      <span className="k">⌘K</span>
    </button>
  );
}

function guessCite(question: string): string | null {
  const q = question.toLowerCase();
  if (q.includes('pricing') || q.includes('discount')) return '§3.1 Pricing & packaging';
  if (q.includes('champion')) return '§4.2 Customer programs';
  if (q.includes('meddpicc') || q.includes('discovery')) return '§2.1 Methodology';
  if (q.includes('culture') || q.includes('values') || q.includes('mission'))
    return '§1.2 Principles';
  return null;
}
