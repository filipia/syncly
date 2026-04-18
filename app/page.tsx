'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useStore } from '@/store';
import { Briefcase, GraduationCap, Sparkles } from 'lucide-react';

export default function PersonaPicker() {
  const router = useRouter();
  const setPersona = useStore((s) => s.setPersona);
  const setUserName = useStore((s) => s.setUserName);
  const storedName = useStore((s) => s.userName);
  const [name, setName] = useState(storedName);

  function pick(persona: 'manager' | 'learner') {
    const finalName = name.trim() || (persona === 'manager' ? 'Manager' : 'Alex');
    setUserName(finalName);
    setPersona(persona);
    router.push(persona === 'manager' ? '/manager' : '/learner');
  }

  return (
    <main className="min-h-screen flex items-center justify-center p-6">
      <div className="w-full max-w-3xl">
        <div className="flex items-center gap-2 justify-center mb-3 text-indigo-600">
          <Sparkles className="w-5 h-5" />
          <span className="text-sm font-semibold tracking-wide uppercase">Syncly</span>
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-center text-slate-900 text-balance">
          Onboard in 5 days, not 5 weeks.
        </h1>
        <p className="text-center text-slate-600 mt-3 text-lg">
          AI-powered onboarding that syncs new hires with your company knowledge base.
        </p>

        <div className="mt-10 bg-white rounded-2xl shadow-sm border border-slate-200 p-6 md:p-8">
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Your name
          </label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Alex"
            className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none transition"
          />

          <p className="text-sm font-medium text-slate-700 mt-6 mb-3">
            Who are you?
          </p>
          <div className="grid md:grid-cols-2 gap-4">
            <button
              onClick={() => pick('manager')}
              className="group flex flex-col items-start gap-3 p-6 rounded-xl border-2 border-slate-200 hover:border-indigo-500 hover:bg-indigo-50 transition text-left"
            >
              <div className="w-11 h-11 rounded-lg bg-indigo-100 text-indigo-600 flex items-center justify-center group-hover:bg-indigo-500 group-hover:text-white transition">
                <Briefcase className="w-5 h-5" />
              </div>
              <div>
                <div className="font-semibold text-slate-900">I&apos;m a Manager</div>
                <div className="text-sm text-slate-600 mt-0.5">
                  Upload company docs and generate a 5-day curriculum.
                </div>
              </div>
            </button>

            <button
              onClick={() => pick('learner')}
              className="group flex flex-col items-start gap-3 p-6 rounded-xl border-2 border-slate-200 hover:border-emerald-500 hover:bg-emerald-50 transition text-left"
            >
              <div className="w-11 h-11 rounded-lg bg-emerald-100 text-emerald-600 flex items-center justify-center group-hover:bg-emerald-500 group-hover:text-white transition">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div>
                <div className="font-semibold text-slate-900">I&apos;m a New Hire</div>
                <div className="text-sm text-slate-600 mt-0.5">
                  Learn your new role with AI-guided modules and practice.
                </div>
              </div>
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
