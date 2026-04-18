'use client';

import { useRouter } from 'next/navigation';
import { useStore } from '@/store';
import { ReactNode } from 'react';

export function TopBar({
  persona,
  right,
}: {
  persona: 'manager' | 'learner';
  right?: ReactNode;
}) {
  const router = useRouter();
  const reset = useStore((s) => s.reset);

  function switchPersona() {
    useStore.getState().setPersona(null);
    router.push('/');
  }

  function onReset() {
    if (!confirm('Reset the demo? This clears the curriculum and all progress.')) return;
    reset();
    router.push('/');
  }

  return (
    <div className="topbar">
      <button
        className="brand"
        onClick={() => router.push('/')}
        style={{ background: 'none', border: 0, padding: 0, cursor: 'pointer' }}
      >
        <div className="brand-mark" />
        <span>Syncly</span>
        <em>{persona === 'manager' ? 'Manager workspace' : 'Learner · Acme'}</em>
      </button>
      <div className="topbar-right">
        {right}
        <span className="pill">
          <span className="dot" />
          Synced 2m ago
        </span>
        <button className="btn ghost" onClick={switchPersona}>
          Switch persona
        </button>
        <button
          className="btn ghost"
          onClick={onReset}
          title="Reset the demo"
          style={{ padding: '8px 10px' }}
        >
          Reset
        </button>
      </div>
    </div>
  );
}
