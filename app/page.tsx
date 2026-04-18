'use client';

import Link from 'next/link';
import { useStore } from '@/store';
import { Icon } from '@/components/Icon';

export default function PersonaPicker() {
  const setPersona = useStore((s) => s.setPersona);

  return (
    <div className="persona-stage">
      <div className="persona-hero">
        <div className="hero-lockup">
          <div className="hero-mark" aria-hidden="true">
            <span className="hm-ring" />
            <span className="hm-ring alt" />
          </div>
          <h1 className="wordmark">Syncly</h1>
          <div className="eyebrow hero-eyebrow">AI ONBOARDING PLATFORM</div>
        </div>
        <p className="tagline">
          Onboarding, <em>in sync</em> with your company.
        </p>
        <p className="lede">
          Turn what your team already knows into a guided curriculum new hires actually
          finish — grounded in your docs, with practice and answers when they need them.
        </p>
        <div className="persona-cards">
          <Link
            href="/manager"
            prefetch
            className="persona-card"
            onClick={() => setPersona('manager')}
          >
            <span className="pc-badge">01</span>
            <div>
              <div className="pc-icon">
                <Icon.Manager size={22} />
              </div>
              <h3>I&apos;m a Manager</h3>
              <p>
                Upload your docs. Syncly builds a five-day onboarding curriculum grounded
                in exactly what your team actually knows.
              </p>
            </div>
            <span className="pc-cta">
              Build a curriculum <Icon.ArrowRight size={14} />
            </span>
          </Link>
          <Link
            href="/learner"
            prefetch
            className="persona-card"
            onClick={() => setPersona('learner')}
          >
            <span className="pc-badge">02</span>
            <div>
              <div className="pc-icon">
                <Icon.Learner size={22} />
              </div>
              <h3>I&apos;m a New Hire</h3>
              <p>
                Five days, five quizzes, a live practice call, and an assistant that
                knows your company. Let&apos;s get you synced.
              </p>
            </div>
            <span className="pc-cta">
              Start Day 1 <Icon.ArrowRight size={14} />
            </span>
          </Link>
        </div>
        <div className="persona-footnote">
          <span>
            <span style={{ color: 'var(--good)' }}>●</span> Sonnet 4.6 · live
          </span>
          <span>Grounded in your company documents</span>
          <span>94% completion · 3.2x retention</span>
        </div>
      </div>
    </div>
  );
}
