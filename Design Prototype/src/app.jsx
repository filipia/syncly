// Syncly — app shell
const { useState: useStateApp, useEffect: useEffectApp, useMemo: useMemoApp } = React;

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "accent": "#4f46e5",
  "accentSoft": "#eceafd",
  "accentInk": "#2e2890",
  "display": "Fraunces",
  "density": "Comfortable",
  "dash": "Timeline"
}/*EDITMODE-END*/;

function loadState() {
  try {
    const raw = localStorage.getItem('syncly-state');
    if (raw) {
      const s = JSON.parse(raw);
      s.completedDays = new Set(s.completedDays || []);
      s.completedModules = new Set(s.completedModules || []);
      s.badges = s.badges || [];
      return s;
    }
  } catch (e) {}
  return {
    persona: null,
    currentDay: 1,
    completedDays: new Set(),
    completedModules: new Set(),
    quizScores: {},
    badges: [],
  };
}

function saveState(s) {
  const toSave = {
    ...s,
    completedDays: Array.from(s.completedDays),
    completedModules: Array.from(s.completedModules),
  };
  try { localStorage.setItem('syncly-state', JSON.stringify(toSave)); } catch (e) {}
}

function App() {
  const [state, setStateRaw] = useStateApp(loadState);
  const setState = (updater) => setStateRaw(prev => {
    const next = typeof updater === 'function' ? updater(prev) : updater;
    saveState(next);
    return next;
  });

  const [view, setView] = useStateApp(state.persona ? (state.persona === 'manager' ? 'manager' : 'dashboard') : 'picker');
  const [dayNum, setDayNum] = useStateApp(1);
  const [moduleIdx, setModuleIdx] = useStateApp(0);
  const [askOpen, setAskOpen] = useStateApp(false);
  const [tweaks, setTweaks] = useStateApp(TWEAK_DEFAULTS);
  const [tweaksOpen, setTweaksOpen] = useStateApp(false);

  // Edit-mode wiring
  useEffectApp(() => {
    function onMsg(e) {
      if (!e.data || typeof e.data !== 'object') return;
      if (e.data.type === '__activate_edit_mode') setTweaksOpen(true);
      if (e.data.type === '__deactivate_edit_mode') setTweaksOpen(false);
    }
    window.addEventListener('message', onMsg);
    window.parent.postMessage({ type: '__edit_mode_available' }, '*');
    return () => window.removeEventListener('message', onMsg);
  }, []);

  useEffectApp(() => {
    window.parent.postMessage({ type: '__edit_mode_set_keys', edits: tweaks }, '*');
    const r = document.documentElement.style;
    r.setProperty('--accent', tweaks.accent);
    r.setProperty('--accent-soft', tweaks.accentSoft);
    r.setProperty('--accent-ink', tweaks.accentInk);
    r.setProperty('--font-display', tweaks.display === 'Fraunces' ? "'Fraunces', Georgia, serif" : "'Work Sans', sans-serif");
  }, [tweaks]);

  function pickPersona(p) {
    setState(s => ({ ...s, persona: p }));
    setView(p === 'manager' ? 'manager' : 'dashboard');
  }

  function switchPersona() {
    setView('picker');
    setState(s => ({ ...s, persona: null }));
  }

  const day = window.SYNCLY_DATA.days.find(d => d.dayNumber === dayNum);

  // main content
  let body;
  if (view === 'picker') {
    body = <PersonaPicker onPick={pickPersona}/>;
  } else if (view === 'manager') {
    body = <ManagerView onDone={(dest) => {
      if (dest === 'picker') switchPersona();
      else { setState(s => ({ ...s, persona: 'learner' })); setView('dashboard'); }
    }} />;
  } else if (view === 'dashboard') {
    body = (
      <div className="app">
        <TopBar persona="learner" onSwitch={switchPersona}
          right={state.persona === 'learner' && <button className="btn ghost sm" onClick={() => { setState(s => ({...s, persona: 'manager'})); setView('manager'); }}>← Back to curriculum</button>}/>
        <div className="main">
          <Dashboard
            state={state}
            onOpenDay={(n) => { setDayNum(n); setModuleIdx(0); setView('module'); }}
            onOpenRoleplay={() => setView('roleplay')}
          />
        </div>
      </div>
    );
  } else if (view === 'module') {
    body = (
      <ModuleReader
        day={day}
        moduleIndex={moduleIdx}
        state={state}
        onBack={() => setView('dashboard')}
        onComplete={(id) => setState(s => { const cm = new Set(s.completedModules); cm.add(id); return { ...s, completedModules: cm }; })}
        onNext={() => setModuleIdx(moduleIdx + 1)}
        onStartQuiz={() => setView('quiz')}
      />
    );
  } else if (view === 'quiz') {
    body = (
      <Quiz
        day={day}
        onBack={() => setView('dashboard')}
        onDone={(pct, continueToNext) => {
          setState(s => {
            const qs = { ...s.quizScores, [dayNum]: pct };
            const badges = [...s.badges];
            const cd = new Set(s.completedDays);
            if (pct >= 70) {
              if (!badges.includes(dayNum)) badges.push(dayNum);
              cd.add(dayNum);
            }
            const nextDay = pct >= 70 ? Math.max(s.currentDay, Math.min(5, dayNum + 1)) : s.currentDay;
            return { ...s, quizScores: qs, badges, completedDays: cd, currentDay: nextDay };
          });
          if (continueToNext) {
            if (dayNum + 1 <= 5) { setDayNum(dayNum + 1); setModuleIdx(0); setView('module'); }
            else setView('dashboard');
          }
        }}
      />
    );
  } else if (view === 'roleplay') {
    body = <Roleplay onBack={() => setView('dashboard')}/>;
  }

  return (
    <>
      {body}
      {view !== 'picker' && view !== 'manager' && <AskFab onClick={() => setAskOpen(true)}/>}
      <AskSyncly open={askOpen} onClose={setAskOpen}/>
      <Tweaks open={tweaksOpen} onClose={setTweaksOpen} tweaks={tweaks} setTweaks={setTweaks}/>
    </>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App/>);
