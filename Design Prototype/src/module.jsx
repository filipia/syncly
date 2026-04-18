// Module reader — the hero screen. Editorial typography.
const { useState: useStateMod, useEffect: useEffectMod, useRef: useRefMod } = React;

function ModuleReader({ day, moduleIndex, state, onBack, onComplete, onNext, onStartQuiz }) {
  const D = window.SYNCLY_DATA;
  const mod = day.modules && day.modules[moduleIndex] ? day.modules[moduleIndex] : getFallbackModule(day, moduleIndex);
  const [progress, setProgress] = useStateMod(18);
  const scrollRef = useRefMod();

  useEffectMod(() => {
    const el = scrollRef.current;
    if (!el) return;
    const onScroll = () => {
      const pct = Math.min(100, (el.scrollTop / (el.scrollHeight - el.clientHeight)) * 100);
      setProgress(Math.max(10, pct));
    };
    el.addEventListener('scroll', onScroll);
    return () => el.removeEventListener('scroll', onScroll);
  }, []);

  const allModules = day.modules || [{id:'m1', title: mod.title}, {id: 'm2', title: 'Part two'}];

  return (
    <div className="app">
      <TopBar persona="learner" onSwitch={onBack} right={
        <button className="btn ghost" onClick={onBack}><Icon.ArrowLeft size={13}/> Dashboard</button>
      } />
      <div className="read-progress"><div className="fill" style={{width: progress + '%'}}/></div>

      <div className="reader-shell">
        <aside className="reader-left">
          <button className="reader-back" onClick={onBack}><Icon.ArrowLeft size={12}/> Day {day.dayNumber} · {day.title}</button>
          <h4>In this day</h4>
          <div className="toc-list">
            {allModules.map((m, i) => (
              <div key={m.id} className={'toc-item ' + (i < moduleIndex ? 'done ' : '') + (i === moduleIndex ? 'current' : '')}>
                <span className="toc-num">0{i+1}</span>
                <div style={{flex:1}}>
                  <div>{m.title}</div>
                  <div style={{fontSize: 11.5, color: 'var(--ink-4)', marginTop: 2}}>{m.duration || '20 min'} · {i < moduleIndex ? 'complete' : 'reading'}</div>
                </div>
                {i < moduleIndex && <Icon.Check size={12} style={{color: 'var(--good)'}}/>}
              </div>
            ))}
            <div className="toc-item">
              <span className="toc-num"><Icon.Brain size={11}/></span>
              <div style={{flex:1}}>
                <div>Day {day.dayNumber} quiz</div>
                <div style={{fontSize: 11.5, color: 'var(--ink-4)', marginTop: 2}}>3 questions · 70% to pass</div>
              </div>
            </div>
          </div>

          <h4 style={{marginTop: 28}}>Reading</h4>
          <div style={{fontSize: 12.5, color: 'var(--ink-3)', lineHeight: 1.6}}>
            <div style={{display:'flex', justifyContent:'space-between', marginBottom: 6}}>
              <span>Progress</span><span style={{color: 'var(--ink)'}}>{Math.round(progress)}%</span>
            </div>
            <div style={{height: 3, background: 'var(--bg-deep)', borderRadius: 99, overflow: 'hidden'}}>
              <div style={{height: '100%', width: progress + '%', background: 'var(--accent)', transition: 'width .2s'}}/>
            </div>
          </div>
        </aside>

        <main className="main" ref={scrollRef}>
          <article className="reader-center">
            <section className="module-hero">
              <div className="crumb">
                <span>DAY 0{day.dayNumber}</span>
                <span className="divider">·</span>
                <span>MODULE 0{moduleIndex + 1} OF 2</span>
                <span className="divider">·</span>
                <span>{mod.duration || '18 MIN'}</span>
              </div>
              <h1>{renderTitle(mod.title)}</h1>
              <div className="meta">
                <span><Icon.Clock size={13}/> <strong>{mod.duration || '18 min'}</strong> read</span>
                <span><Icon.Doc size={13}/> Grounded in <strong>Acme Sales Playbook</strong></span>
                <span><Icon.Bookmark size={13}/> Auto-saved</span>
              </div>
            </section>

            <div className="prose">
              {mod.reading ? renderReading(mod.reading) : renderPlaceholder(mod)}
            </div>

            <div className="reader-footer">
              {moduleIndex > 0 ? (
                <div className="prev">
                  <span className="eyebrow">PREVIOUS</span>
                  <strong>{allModules[moduleIndex-1].title}</strong>
                </div>
              ) : <div/>}
              <button className="btn primary big" onClick={() => {
                onComplete(mod.id);
                if (moduleIndex + 1 < allModules.length) onNext();
                else onStartQuiz();
              }}>
                <Icon.Check size={13}/>
                Mark complete {moduleIndex + 1 < allModules.length ? '& continue' : '& take quiz'}
              </button>
              <div className="next" style={{visibility: moduleIndex + 1 < allModules.length ? 'visible' : 'hidden'}}>
                <span className="eyebrow">NEXT</span>
                <strong>{allModules[moduleIndex + 1]?.title || ''}</strong>
              </div>
            </div>
          </article>
        </main>

        <aside className="reader-right">
          <div className="rail-head">KEY TAKEAWAYS</div>
          <div className="rail-card">
            <div className="rh"><strong>Principle #1</strong><span className="rh-tag">01 / 03</span></div>
            <p>Trust is earned in small moments — say what you don't know before anything else.</p>
          </div>
          <div className="rail-card">
            <div className="rh"><strong>Principle #2</strong><span className="rh-tag">02 / 03</span></div>
            <p>Disqualify bad-fit deals in week one, not week six. Bad pipeline hurts real champions.</p>
          </div>
          <div className="rail-card">
            <div className="rh"><strong>Principle #3</strong><span className="rh-tag">03 / 03</span></div>
            <p>Move at the speed of the customer's problem, not your quarter's close date.</p>
          </div>

          <div className="rail-head" style={{marginTop: 28}}>SOURCE</div>
          <div className="rail-card source">
            <div className="src-title"><Icon.Doc size={11}/> Acme Sales Playbook · §1.2</div>
            <div className="src-excerpt">"Three principles shape every decision we make at Acme: trust in small moments, radical honesty, customer-aligned speed..."</div>
          </div>

          <div className="rail-head" style={{marginTop: 28}}>STUCK?</div>
          <div className="rail-card" style={{background: 'var(--ink)', borderColor: 'var(--ink)', color: 'var(--bg)'}}>
            <div className="rh"><strong style={{color: 'var(--bg)'}}>Ask Syncly</strong><span style={{color: 'color-mix(in oklab, white 60%, transparent)', fontFamily: 'var(--font-mono)', fontSize: 10.5, letterSpacing: '.06em', textTransform: 'uppercase'}}>⌘K</span></div>
            <p style={{color: 'color-mix(in oklab, white 75%, transparent)'}}>Anything you hit in this module, ask. Every answer is grounded in your playbook.</p>
          </div>
        </aside>
      </div>
    </div>
  );
}

function renderTitle(title) {
  // italicize the last word or phrase for editorial flair
  const parts = title.split(' ');
  if (parts.length < 2) return <>{title}</>;
  const last = parts.pop();
  return <>{parts.join(' ')} <em>{last}</em></>;
}

function renderReading(r) {
  return (
    <>
      <p>{r.intro}</p>
      {r.sections.map((s, i) => {
        if (s.kind === 'h2') return <h2 key={i}>{s.text}</h2>;
        if (s.kind === 'h3') return <h3 key={i}>{s.text}</h3>;
        if (s.kind === 'p') return <p key={i}>{s.text}</p>;
        if (s.kind === 'quote') return <blockquote key={i}>"{s.text}"</blockquote>;
        if (s.kind === 'list') return <ul key={i}>{s.items.map((it,j) => <li key={j}>{it}</li>)}</ul>;
        if (s.kind === 'callout') return (
          <div key={i} className="callout">
            <div className="cicon"><Icon.Doc size={13}/></div>
            <div className="cbody"><strong>{s.title}</strong>{s.body}</div>
          </div>
        );
        return null;
      })}
    </>
  );
}

function getFallbackModule(day, i) {
  return {
    id: `d${day.dayNumber}m${i+1}`,
    title: i === 0 ? day.title : 'Applying it to real deals',
    duration: '20 min',
    reading: window.SYNCLY_DATA.days[0].modules[0].reading
  };
}

function renderPlaceholder(mod) {
  return (
    <>
      <p>Syncly generated this module from your company's playbook. The full lesson covers the theory, three real-world examples pulled from your doc, and a worked-through scenario you can refer back to.</p>
      <h2>What you'll learn</h2>
      <ul>
        <li>The reasoning behind this part of the Acme motion.</li>
        <li>Three specific moves, with the exact phrasing we teach.</li>
        <li>The two failure modes new reps hit in weeks 2–4.</li>
      </ul>
    </>
  );
}

window.ModuleReader = ModuleReader;
