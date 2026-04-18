'use client';

import { useRouter } from 'next/navigation';
import { useStore } from '@/store';
import { Sparkles, RotateCcw, RefreshCw } from 'lucide-react';

export function Header({ subtitle }: { subtitle?: string }) {
  const router = useRouter();
  const userName = useStore((s) => s.userName);
  const persona = useStore((s) => s.persona);
  const reset = useStore((s) => s.reset);

  function switchPersona() {
    const next = persona === 'manager' ? 'learner' : 'manager';
    useStore.getState().setPersona(next);
    router.push(next === 'manager' ? '/manager' : '/learner');
  }

  function resetDemo() {
    if (!confirm('Reset the demo? This clears the curriculum and all progress.')) return;
    reset();
    router.push('/');
  }

  return (
    <header className="bg-white border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <button
          onClick={() => router.push('/')}
          className="flex items-center gap-2 text-indigo-600 hover:text-indigo-700 transition"
        >
          <Sparkles className="w-5 h-5" />
          <span className="font-bold text-slate-900 text-lg">Syncly</span>
          {subtitle && (
            <span className="text-slate-400 text-sm hidden md:inline">· {subtitle}</span>
          )}
        </button>
        <div className="flex items-center gap-2">
          {userName && (
            <span className="text-sm text-slate-600 mr-2 hidden sm:inline">
              {userName} · <span className="capitalize">{persona}</span>
            </span>
          )}
          <button
            onClick={switchPersona}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm border border-slate-300 text-slate-700 hover:bg-slate-50 transition"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Switch persona
          </button>
          <button
            onClick={resetDemo}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm border border-slate-300 text-slate-700 hover:bg-slate-50 transition"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>
      </div>
    </header>
  );
}
