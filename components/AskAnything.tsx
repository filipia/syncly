'use client';

import { useState, useRef, useEffect } from 'react';
import { useStore } from '@/store';
import { streamMessage } from '@/lib/stream';
import type { ChatMsg } from '@/lib/types';
import { MessageCircleQuestion, X, Send, Loader2, Sparkles } from 'lucide-react';

export function AskAnything() {
  const curriculum = useStore((s) => s.curriculum);
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMsg[]>([]);
  const [streaming, setStreaming] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight });
  }, [messages, streaming]);

  async function send() {
    const q = input.trim();
    if (!q || streaming || !curriculum) return;
    setError(null);
    setInput('');
    const next: ChatMsg[] = [...messages, { role: 'user', content: q }];
    setMessages([...next, { role: 'assistant', content: '' }]);
    setStreaming(true);
    try {
      await streamMessage(
        '/api/ask',
        {
          question: q,
          doc: curriculum.sourceDoc,
          role: curriculum.roleName,
          history: messages,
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
      setMessages((msgs) => msgs.slice(0, -1));
    } finally {
      setStreaming(false);
    }
  }

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-6 right-6 z-40 inline-flex items-center gap-2 px-4 py-3 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg transition"
      >
        <MessageCircleQuestion className="w-5 h-5" />
        <span className="font-medium">Ask Syncly</span>
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            className="absolute inset-0 bg-slate-900/30"
            onClick={() => setOpen(false)}
          />
          <aside className="relative w-full max-w-md bg-white shadow-xl flex flex-col">
            <div className="flex items-center justify-between px-4 py-3 border-b border-slate-200">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-indigo-600" />
                <div>
                  <div className="font-semibold text-slate-900">Ask Syncly</div>
                  <div className="text-xs text-slate-500">
                    Grounded in your {curriculum?.companyName ?? 'company'} docs
                  </div>
                </div>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="p-1.5 rounded hover:bg-slate-100"
              >
                <X className="w-4 h-4 text-slate-500" />
              </button>
            </div>

            <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-3">
              {messages.length === 0 && (
                <div className="text-sm text-slate-500">
                  Ask anything about your company, policies, products, or playbook.
                  <div className="mt-2 text-xs text-slate-400">
                    Try: "What's our pricing for the standard tier?"
                  </div>
                </div>
              )}
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={m.role === 'user' ? 'flex justify-end' : 'flex justify-start'}
                >
                  <div
                    className={`max-w-[85%] px-3 py-2 rounded-2xl text-sm whitespace-pre-wrap ${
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
                <div className="text-xs text-red-700 bg-red-50 border border-red-200 rounded p-2">
                  {error}
                </div>
              )}
            </div>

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
                  placeholder={curriculum ? 'Ask Syncly anything…' : 'Generate a curriculum first.'}
                  disabled={!curriculum}
                  className="flex-1 px-3 py-2 rounded-lg border border-slate-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none text-sm resize-none disabled:bg-slate-50 disabled:text-slate-400"
                />
                <button
                  onClick={send}
                  disabled={!input.trim() || streaming || !curriculum}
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
          </aside>
        </div>
      )}
    </>
  );
}
