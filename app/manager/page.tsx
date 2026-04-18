'use client';

import { useState } from 'react';
import { Header } from '@/components/Header';
import { useStore } from '@/store';
import type { Curriculum } from '@/lib/types';
import { sampleCurriculum } from '@/lib/sampleCurriculum';
import {
  Loader2,
  Sparkles,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  FileText,
  AlertCircle,
  FileDown,
  Zap,
} from 'lucide-react';

export default function ManagerPage() {
  const curriculum = useStore((s) => s.curriculum);
  const setCurriculum = useStore((s) => s.setCurriculum);

  const [roleName, setRoleName] = useState('Sales');
  const [companyName, setCompanyName] = useState('Acme Inc');
  const [doc, setDoc] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  async function loadSampleDoc() {
    setError(null);
    try {
      const res = await fetch('/demo-doc.txt');
      if (!res.ok) throw new Error(`Failed to load sample doc (${res.status})`);
      const text = await res.text();
      setDoc(text);
      setRoleName('Sales');
      setCompanyName('Acme Inc');
      setToast('Loaded Acme Sales Playbook into the textarea.');
      setTimeout(() => setToast(null), 3000);
    } catch (e: any) {
      setError(e.message ?? String(e));
    }
  }

  function loadSampleCurriculum() {
    setCurriculum(sampleCurriculum);
    setRoleName(sampleCurriculum.roleName);
    setCompanyName(sampleCurriculum.companyName);
    setToast('Loaded pre-built sample curriculum. Switch to the learner view to try it.');
    setTimeout(() => setToast(null), 4000);
  }

  async function generate() {
    if (!doc.trim()) {
      setError('Paste a company document first.');
      return;
    }
    setError(null);
    setLoading(true);
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ roleName, companyName, doc }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || `Generation failed (${res.status})`);
      }
      const data: Curriculum = await res.json();
      setCurriculum(data);
      setToast(`Generated ${data.days?.length ?? 0}-day curriculum for ${roleName} at ${companyName}.`);
      setTimeout(() => setToast(null), 4000);
    } catch (e: any) {
      setError(e.message ?? String(e));
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <Header subtitle="Manager" />
      <main className="max-w-6xl mx-auto px-6 py-8">
        <div className="mb-6 flex flex-wrap items-start justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Build your onboarding curriculum</h1>
            <p className="text-slate-600 mt-1">
              Paste any company document. Syncly will generate a 5-day program grounded in it.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={loadSampleDoc}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 text-sm transition"
            >
              <FileDown className="w-3.5 h-3.5" />
              Load sample doc
            </button>
            <button
              onClick={loadSampleCurriculum}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-indigo-300 bg-indigo-50 text-indigo-700 hover:bg-indigo-100 text-sm transition"
            >
              <Zap className="w-3.5 h-3.5" />
              Load sample curriculum
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-4 mb-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Role</label>
            <input
              value={roleName}
              onChange={(e) => setRoleName(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none bg-white"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Company</label>
            <input
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none bg-white"
            />
          </div>
          <div className="flex items-end">
            <button
              onClick={generate}
              disabled={loading || !doc.trim()}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-medium transition shadow-sm"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Generating…
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  Generate 5-Day Curriculum
                </>
              )}
            </button>
          </div>
        </div>

        <label className="block text-sm font-medium text-slate-700 mb-1.5">
          Company document
        </label>
        <textarea
          value={doc}
          onChange={(e) => setDoc(e.target.value)}
          placeholder="Paste your company playbook, sales guide, onboarding handbook, product overview, etc."
          rows={14}
          className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none bg-white font-mono text-sm"
        />
        <div className="text-xs text-slate-500 mt-1">
          {doc.length.toLocaleString()} characters{doc.length > 12000 ? ' (first 12,000 used)' : ''}
        </div>

        {error && (
          <div className="mt-4 flex items-start gap-2 p-3 bg-red-50 border border-red-200 text-red-800 rounded-lg">
            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
            <div className="text-sm">{error}</div>
          </div>
        )}

        {toast && (
          <div className="mt-4 flex items-start gap-2 p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-lg">
            <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
            <div className="text-sm">{toast}</div>
          </div>
        )}

        {curriculum && (
          <section className="mt-10">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-slate-900">Generated curriculum</h2>
              <span className="text-sm text-slate-500">
                {curriculum.roleName} · {curriculum.companyName}
              </span>
            </div>
            <div className="space-y-3">
              {curriculum.days?.map((d) => <DayCard key={d.dayNumber} day={d} />)}
            </div>
            {curriculum.roleplayScenario && (
              <div className="mt-4 p-4 bg-white border border-slate-200 rounded-xl">
                <div className="flex items-center gap-2 text-slate-900 font-medium">
                  <FileText className="w-4 h-4 text-indigo-600" />
                  Roleplay scenario
                </div>
                <div className="mt-1.5 text-sm text-slate-700">
                  <b>{curriculum.roleplayScenario.title}</b> — {curriculum.roleplayScenario.description}
                </div>
              </div>
            )}
          </section>
        )}
      </main>
    </>
  );
}

function DayCard({ day }: { day: Curriculum['days'][number] }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center justify-between px-4 py-3 hover:bg-slate-50 transition"
      >
        <div className="flex items-center gap-3 text-left">
          <div className="w-8 h-8 rounded-lg bg-indigo-100 text-indigo-700 flex items-center justify-center font-semibold text-sm">
            {day.dayNumber}
          </div>
          <div>
            <div className="font-medium text-slate-900">{day.title}</div>
            <div className="text-xs text-slate-500">{day.subtitle}</div>
          </div>
        </div>
        {open ? (
          <ChevronDown className="w-4 h-4 text-slate-400" />
        ) : (
          <ChevronRight className="w-4 h-4 text-slate-400" />
        )}
      </button>
      {open && (
        <div className="px-4 pb-4 border-t border-slate-100">
          <ul className="mt-3 space-y-1.5">
            {day.modules?.map((m) => (
              <li key={m.id} className="text-sm text-slate-700 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
                {m.title}
                <span className="text-slate-400">· {m.duration}</span>
                {m.isPractice && (
                  <span className="ml-1 px-1.5 py-0.5 rounded bg-amber-100 text-amber-800 text-xs">
                    practice
                  </span>
                )}
              </li>
            ))}
            <li className="text-sm text-slate-500 italic mt-2">
              Quiz · {day.quiz?.questions?.length ?? 0} questions
            </li>
          </ul>
        </div>
      )}
    </div>
  );
}
