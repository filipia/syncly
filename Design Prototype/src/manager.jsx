// Manager view — hero wordmark, full-width form, generation output below
const { useState: useStateM, useEffect: useEffectM, useRef: useRefM } = React;

const DEMO_DOC = `ACME SALES PLAYBOOK · Q2 2026

Our Mission
Acme helps mid-market revenue teams ship outcomes, not dashboards. We believe the best sales organizations are built on trust, honesty, and customer-aligned speed.

Operating Principles
1. We earn trust in small moments.
2. We are honest about what we don't know.
3. We move at the speed of the customer's problem, not our quarter.

Ideal Customer Profile
We sell to mid-market SaaS companies between 200 and 2,000 employees with a dedicated RevOps function.

Pricing
- Starter: $18k ARR (up to 10 seats)
- Standard: $40k ARR (up to 25 seats)
- Enterprise: $90k+ ARR

Methodology: MEDDPICC
Metrics, Economic Buyer, Decision Criteria, Decision Process, Paper Process, Identify Pain, Champion, Competition.`;

function ManagerView({ onDone }) {
  const [doc, setDoc] = useStateM(DEMO_DOC);
  const [role, setRole] = useStateM('Account Executive');
  const [company, setCompany] = useStateM('Acme');
  const [level, setLevel] = useStateM('Mid-level');
  const [goals, setGoals] = useStateM('Ramp to full quota in 90 days. Confident running discovery and objection-handling in week one.');
  const [phase, setPhase] = useStateM('idle'); // idle | generating | done
  const [log, setLog] = useStateM([]);
  const [days, setDays] = useStateM([]);
  const [sources, setSources] = useStateM([
    { kind: 'paste', label: 'Pasted playbook', meta: 'Main document · 1.4k words' }
  ]);
  const [addingSource, setAddingSource] = useStateM(false);
  const [newSourceKind, setNewSourceKind] = useStateM('url');
  const [newSourceVal, setNewSourceVal] = useStateM('');
  const logEndRef = useRefM();
  const outputRef = useRefM();

  useEffectM(() => { logEndRef.current?.scrollTo(0, logEndRef.current.scrollHeight); }, [log]);

  async function generate() {
    setPhase('generating');
    setLog([]); setDays([]);
    // scroll to output
    setTimeout(() => outputRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50);
    const steps = [
      { delay: 400, line: ['ok', `Parsing ${doc.split(/\s+/).length} words across ${sources.length} source${sources.length>1?'s':''}...`] },
      { delay: 500, line: ['ok', `Tailoring for a ${level.toLowerCase()} ${role}`] },
      { delay: 500, line: ['live', 'claude-sonnet-4-5 · streaming curriculum...'] },
      { delay: 700, day: { num: 1, title: 'Foundations & Fit', modules: 2 } },
      { delay: 700, day: { num: 2, title: 'The Discovery Motion', modules: 2 } },
      { delay: 700, day: { num: 3, title: 'Handling Objections', modules: 2 } },
      { delay: 700, day: { num: 4, title: 'Tools & Workflow', modules: 2 } },
      { delay: 900, day: { num: 5, title: 'Live Practice', modules: 2, practice: true } },
      { delay: 500, line: ['ok', 'Built 15 quiz questions grounded in your docs'] },
      { delay: 500, line: ['ok', 'Generated roleplay scenario: "Discovery with Jordan Rivera"'] },
      { delay: 400, line: ['done', 'Curriculum ready · 5 days · 10 modules · 1 practice · ready to assign'] },
    ];
    for (const s of steps) {
      await new Promise(r => setTimeout(r, s.delay));
      if (s.line) setLog(l => [...l, { kind: s.line[0], text: s.line[1], ts: ts() }]);
      if (s.day) setDays(d => [...d, s.day]);
    }
    setPhase('done');
  }

  function addSource() {
    if (!newSourceVal.trim() && newSourceKind !== 'pdf') return;
    const labelMap = {
      url: { label: newSourceVal, meta: 'Web page · will be fetched on generate' },
      gdoc: { label: newSourceVal || 'Untitled Google Doc', meta: 'Google Doc · shared with Syncly' },
      pdf: { label: newSourceVal || 'Company-handbook.pdf', meta: 'PDF · 24 pages · 3.1 MB' },
      notion: { label: newSourceVal || 'Notion workspace', meta: 'Notion · 12 pages indexed' },
    };
    setSources(s => [...s, { kind: newSourceKind, ...labelMap[newSourceKind] }]);
    setNewSourceVal('');
    setAddingSource(false);
  }

  return (
    <div className="app">
      <TopBar persona="manager" onSwitch={() => onDone('picker')} />
      <div className="manager-page manager-v2">
        <div className="mgr-strip">
          <span className="mgr-strip-dot"/>
          <strong>Design a curriculum</strong>
          <span className="mgr-strip-sep">·</span>
          <span className="mgr-strip-meta">Tell Syncly about the hire and paste what they need to know. We'll build 5 days grounded in your docs.</span>
          <span className="chip chip-mint mgr-strip-chip">SONNET 4.5</span>
        </div>

        <div className="panel mgr-form">
          <div className="panel-head">
            <h3>Curriculum brief</h3>
            <span className="eyebrow">STEP 1 · ABOUT THE HIRE</span>
          </div>
          <div className="panel-body">
            <div className="form-grid">
              <div className="field">
                <label>Role name</label>
                <input value={role} onChange={e => setRole(e.target.value)} placeholder="e.g. Account Executive"/>
              </div>
              <div className="field">
                <label>Experience level</label>
                <div className="seg-ctrl wide">
                  {['Entry', 'Mid-level', 'Senior', 'Lead'].map(lv => (
                    <button key={lv} type="button" className={level === lv ? 'on' : ''} onClick={() => setLevel(lv)}>{lv}</button>
                  ))}
                </div>
              </div>
              <div className="field full">
                <label>Goals & expectations for day 30</label>
                <textarea rows={3} value={goals} onChange={e => setGoals(e.target.value)}
                  placeholder="What does success look like by the end of month one?"/>
              </div>
            </div>

            <div className="rule"/>
            <div className="panel-subhead">
              <span className="eyebrow">STEP 2 · COMPANY KNOWLEDGE</span>
              <span className="muted" style={{fontSize:12.5}}>Paste text, add links, or upload files — Syncly reads all of them.</span>
            </div>

            <div className="field">
              <label>Paste your main playbook, wiki, or SOP</label>
              <textarea rows={8} value={doc} onChange={e => setDoc(e.target.value)} placeholder="Paste anything — Syncly will structure it."/>
            </div>

            <div className="sources-block">
              <div className="sources-head">
                <span className="eyebrow">ADDITIONAL SOURCES</span>
                <span className="muted" style={{fontSize: 12}}>{sources.length} attached</span>
              </div>
              <div className="sources-list">
                {sources.map((s, i) => (
                  <div key={i} className="src-chip" data-kind={s.kind}>
                    <span className="src-icon">{sourceIcon(s.kind)}</span>
                    <div className="src-body">
                      <strong>{s.label}</strong>
                      <span>{s.meta}</span>
                    </div>
                    {s.kind !== 'paste' && (
                      <button className="src-remove" onClick={() => setSources(arr => arr.filter((_,j) => j !== i))} aria-label="Remove">
                        <Icon.Close size={12}/>
                      </button>
                    )}
                  </div>
                ))}

                {addingSource ? (
                  <div className="src-add-row">
                    <div className="seg-ctrl">
                      {[['url','URL'],['gdoc','Google Doc'],['pdf','Upload PDF'],['notion','Notion']].map(([k,lbl]) => (
                        <button key={k} type="button" className={newSourceKind === k ? 'on' : ''} onClick={() => setNewSourceKind(k)}>{lbl}</button>
                      ))}
                    </div>
                    {newSourceKind === 'pdf' ? (
                      <label className="pdf-drop">
                        <input type="file" accept=".pdf" style={{display:'none'}} onChange={e => setNewSourceVal(e.target.files?.[0]?.name || 'Company-handbook.pdf')}/>
                        <Icon.Doc size={14}/>
                        <span>{newSourceVal || 'Choose PDF or drop here'}</span>
                      </label>
                    ) : (
                      <input
                        className="src-input"
                        placeholder={
                          newSourceKind === 'url' ? 'https://acme.com/handbook' :
                          newSourceKind === 'gdoc' ? 'docs.google.com/document/d/...' :
                          'notion.so/acme/...'
                        }
                        value={newSourceVal}
                        onChange={e => setNewSourceVal(e.target.value)}
                        autoFocus
                      />
                    )}
                    <div className="hstack" style={{gap: 6}}>
                      <button className="btn ghost" onClick={() => { setAddingSource(false); setNewSourceVal(''); }}>Cancel</button>
                      <button className="btn secondary" onClick={addSource}>Add source</button>
                    </div>
                  </div>
                ) : (
                  <button className="src-add-btn" onClick={() => setAddingSource(true)}>
                    <span className="plus">+</span>
                    <span>Add a source</span>
                    <span className="opts">URL · Google Doc · PDF · Notion</span>
                  </button>
                )}
              </div>
            </div>

            <div className="mgr-cta">
              <span className="muted" style={{fontSize: 12.5}}>{doc.split(/\s+/).length} words · {sources.length} source{sources.length>1?'s':''} · tailored for {level.toLowerCase()} {role}</span>
              <button className="btn accent big" onClick={generate} disabled={phase === 'generating'}>
                <Icon.Sparkle size={14}/>
                {phase === 'generating' ? 'Generating curriculum...' : 'Generate 5-day curriculum'}
              </button>
            </div>
          </div>
        </div>

        {phase === 'generating' && (
          <div className="panel mgr-output" ref={outputRef}>
            <div className="panel-head">
              <h3>Generating…</h3>
              <span className="eyebrow">STEP 3 · LIVE</span>
            </div>
            <div className="panel-body" style={{padding: '20px 24px'}}>
              <div className="output-grid">
                <div>
                  <div className="gen-log sm" ref={logEndRef} style={{height: 220}}>
                    {log.map((l, i) => (
                      <div key={i} className={'log-line ' + l.kind}>
                        <span className="ts">{l.ts}</span>
                        <span className="mark">{l.kind === 'done' ? '✓' : '›'}</span>
                        <span>{l.text}</span>
                      </div>
                    ))}
                    <span className="cursor"/>
                  </div>
                </div>
                <div>
                  <div className="out-days">
                    {days.map((d, i) => (
                      <div key={i} className="day-stream sm">
                        <strong>Day {d.num} · {d.title}</strong>
                        <span className="muted">{d.modules} modules · 3-question quiz{d.practice ? ' · practice' : ''}</span>
                      </div>
                    ))}
                    {days.length === 0 && <div className="muted" style={{fontSize: 12, padding: '6px 2px'}}>Days appear here as Claude streams…</div>}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {phase === 'done' && (
          <CourseEditor
            role={role} company={company} level={level}
            days={days}
            sources={sources}
            outputRef={outputRef}
            onAddSource={(s) => setSources(arr => [...arr, s])}
            onRemoveSource={(i) => setSources(arr => arr.filter((_,j) => j !== i))}
            onPreview={() => onDone('learner')}
            onBack={() => { setPhase('idle'); setLog([]); setDays([]); setTimeout(() => window.scrollTo({top: 0, behavior: 'smooth'}), 50); }}
          />
        )}
      </div>
    </div>
  );
}

// ---------- CourseEditor ----------
function CourseEditor({ role, company, level, days, sources, outputRef, onAddSource, onRemoveSource, onPreview, onBack }) {
  const [expanded, setExpanded] = useStateM(null);
  const [refineText, setRefineText] = useStateM('');
  const [changes, setChanges] = useStateM([]);
  const [publishing, setPublishing] = useStateM(false);
  const [published, setPublished] = useStateM(false);
  const [adding, setAdding] = useStateM(false);
  const [addKind, setAddKind] = useStateM('url');
  const [addVal, setAddVal] = useStateM('');

  const dayColors = ['#4b5563', '#4b5563', '#4b5563', '#4b5563', '#4f46e5'];
  const dayMeta = {
    1: { desc: 'Culture, mission, ICP, pricing fundamentals', modules: ['Mission & operating principles', 'Pricing & packaging'] },
    2: { desc: 'MEDDPICC intro, running discovery calls', modules: ['Intro to MEDDPICC', 'Running discovery that earns trust'] },
    3: { desc: 'Top 3 objections and how to reframe them', modules: ['Price vs value objections', 'Build-vs-buy reframe'] },
    4: { desc: 'Salesforce, Gong, and the AE workflow', modules: ['CRM hygiene basics', 'Using Gong to learn faster'] },
    5: { desc: 'Live roleplay with AI Jordan Rivera', modules: ['Practice discovery call', 'Coach feedback & iterate'] },
  };

  async function applyRefine() {
    if (!refineText.trim()) return;
    const msg = refineText.trim();
    setRefineText('');
    setChanges(c => [...c, { kind: 'user', text: msg, ts: ts() }]);
    await new Promise(r => setTimeout(r, 400));
    setChanges(c => [...c, { kind: 'thinking', text: 'Re-reading your sources with this feedback…', ts: ts() }]);
    await new Promise(r => setTimeout(r, 900));
    // craft a fake but plausible response
    const reply = suggestChange(msg);
    setChanges(c => [...c.slice(0, -1), { kind: 'claude', text: reply, ts: ts() }]);
  }

  function suggestChange(msg) {
    const m = msg.toLowerCase();
    if (m.includes('shorter') || m.includes('trim')) return `Trimmed Day 2 from 2 modules to 1. Moved the second discovery module into Day 3 as a warmup.`;
    if (m.includes('objection')) return `Added a third objection module to Day 3 covering "procurement stalls" based on your playbook.`;
    if (m.includes('roleplay') || m.includes('practice')) return `Added a second roleplay on Day 5: the "CFO budget push" scenario — Jordan hands off to their CFO mid-call.`;
    if (m.includes('faster') || m.includes('speed')) return `Compressed the curriculum to 4 days by merging Foundations + Discovery.`;
    return `Applied. Adjusted Day 2 and Day 3 modules to emphasize that. Preview to see the diff.`;
  }

  function addSrc() {
    if (!addVal.trim() && addKind !== 'pdf') return;
    const labelMap = {
      url: { label: addVal, meta: 'Web page · queued for re-parse' },
      gdoc: { label: addVal || 'Untitled Google Doc', meta: 'Google Doc · shared with Syncly' },
      pdf: { label: addVal || 'Extra-doc.pdf', meta: 'PDF · will refine curriculum' },
    };
    onAddSource({ kind: addKind, ...labelMap[addKind] });
    setChanges(c => [...c, { kind: 'system', text: `Added source: ${labelMap[addKind].label}. Curriculum will update in the next refinement.`, ts: ts() }]);
    setAddVal('');
    setAdding(false);
  }

  async function publish() {
    setPublishing(true);
    await new Promise(r => setTimeout(r, 900));
    setPublishing(false);
    setPublished(true);
  }

  return (
    <div className="course-editor" ref={outputRef}>
      <div className="ce-head">
        <div>
          <span className="chip chip-mint" style={{marginBottom: 8}}>✓ COURSE CREATED</span>
          <h2 className="ce-title">{role} onboarding · <em>{company}</em></h2>
          <p className="ce-sub">5 days · 10 modules · 1 live practice · tailored for a {level.toLowerCase()} hire · drawn from {sources.length} source{sources.length>1?'s':''}</p>
        </div>
        <div className="hstack" style={{gap: 8, flexShrink: 0}}>
          <button className="btn ghost" onClick={onBack}>← Back to brief</button>
          <button className="btn secondary" onClick={onPreview}>
            <Icon.ArrowRight size={14}/> Preview as learner
          </button>
          {published ? (
            <span className="pill" style={{background: '#dcfce7', color: '#14532d', borderColor: 'transparent'}}>
              <span className="dot" style={{background: '#16a34a'}}/> Published · ready to assign
            </span>
          ) : (
            <button className="btn primary big" onClick={publish} disabled={publishing}>
              {publishing ? 'Publishing…' : 'Save & publish'}
            </button>
          )}
        </div>
      </div>

      <div className="ce-grid">
        <div className="ce-col">
          <div className="ce-label">
            <span className="eyebrow">CURRICULUM</span>
            <span className="muted" style={{fontSize: 12}}>Click a day to edit</span>
          </div>
          <div className="ce-days">
            {days.map((d, i) => {
              const meta = dayMeta[d.num] || { desc: '', modules: [] };
              const color = dayColors[i % dayColors.length];
              const open = expanded === d.num;
              return (
                <div key={d.num} className={'ce-day ' + (open ? 'open' : '')} style={{'--day-color': color}}>
                  <button className="ce-day-head" onClick={() => setExpanded(open ? null : d.num)}>
                    <span className="ce-day-num">D{d.num}</span>
                    <div className="ce-day-body">
                      <strong>{d.title}</strong>
                      <span>{meta.desc}</span>
                    </div>
                    <span className="ce-day-meta">{d.modules} modules{d.practice ? ' · practice' : ''}</span>
                    <span className="ce-day-chev">{open ? '▾' : '▸'}</span>
                  </button>
                  {open && (
                    <div className="ce-day-content">
                      <ul className="ce-modules">
                        {meta.modules.map((m, mi) => (
                          <li key={mi}>
                            <span className="mod-num">{d.num}.{mi+1}</span>
                            <span>{m}</span>
                            <button className="btn ghost sm">Edit</button>
                          </li>
                        ))}
                        <li className="add-mod">
                          <button className="btn ghost sm">+ Add module</button>
                        </li>
                      </ul>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="ce-col ce-sidebar">
          <div className="ce-panel">
            <div className="ce-label">
              <span className="eyebrow">REFINE WITH CLAUDE</span>
              <span className="pill pill-xs"><span className="dot"/>Live</span>
            </div>
            <div className="refine-log">
              {changes.length === 0 && (
                <div className="refine-empty">
                  <strong>Tell Claude what to change.</strong>
                  <span>"Make Day 2 shorter", "Add an objection for procurement", "Focus more on discovery".</span>
                </div>
              )}
              {changes.map((c, i) => (
                <div key={i} className={'refine-msg ' + c.kind}>
                  {c.kind === 'user' ? (
                    <><span className="rm-label">You</span><p>{c.text}</p></>
                  ) : c.kind === 'thinking' ? (
                    <><span className="rm-label">Claude</span><p className="thinking">{c.text}<span className="cursor"/></p></>
                  ) : c.kind === 'system' ? (
                    <p className="rm-system">✓ {c.text}</p>
                  ) : (
                    <><span className="rm-label claude">Claude</span><p>{c.text}</p></>
                  )}
                </div>
              ))}
            </div>
            <div className="refine-compose">
              <textarea rows={2} value={refineText} onChange={e => setRefineText(e.target.value)}
                placeholder="Ask Claude to change something…"
                onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); applyRefine(); } }}/>
              <button className="btn accent sm" onClick={applyRefine} disabled={!refineText.trim()}>
                <Icon.Sparkle size={12}/> Refine
              </button>
            </div>
          </div>

          <div className="ce-panel">
            <div className="ce-label">
              <span className="eyebrow">SOURCES · {sources.length}</span>
              {!adding && <button className="btn ghost sm" onClick={() => setAdding(true)}>+ Add</button>}
            </div>
            <div className="ce-sources">
              {sources.map((s, i) => (
                <div key={i} className="src-chip sm" data-kind={s.kind}>
                  <span className="src-icon"><Icon.Doc size={11}/></span>
                  <div className="src-body">
                    <strong>{s.label}</strong>
                    <span>{s.meta}</span>
                  </div>
                  {s.kind !== 'paste' && (
                    <button className="src-remove" onClick={() => onRemoveSource(i)} aria-label="Remove">
                      <Icon.Close size={10}/>
                    </button>
                  )}
                </div>
              ))}
              {adding && (
                <div className="src-add-row sm">
                  <div className="seg-ctrl">
                    {[['url','URL'],['gdoc','GDoc'],['pdf','PDF']].map(([k,lbl]) => (
                      <button key={k} type="button" className={addKind === k ? 'on' : ''} onClick={() => setAddKind(k)}>{lbl}</button>
                    ))}
                  </div>
                  {addKind === 'pdf' ? (
                    <label className="pdf-drop sm">
                      <input type="file" accept=".pdf" style={{display:'none'}} onChange={e => setAddVal(e.target.files?.[0]?.name || 'New-doc.pdf')}/>
                      <Icon.Doc size={12}/>
                      <span>{addVal || 'Choose PDF'}</span>
                    </label>
                  ) : (
                    <input className="src-input sm" value={addVal} onChange={e => setAddVal(e.target.value)}
                      placeholder={addKind === 'url' ? 'https://…' : 'docs.google.com/…'} autoFocus/>
                  )}
                  <div className="hstack" style={{gap: 6, justifyContent: 'flex-end'}}>
                    <button className="btn ghost sm" onClick={() => { setAdding(false); setAddVal(''); }}>Cancel</button>
                    <button className="btn secondary sm" onClick={addSrc}>Add</button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function sourceIcon(kind) {
  return <Icon.Doc size={13}/>;
}

function ts() {
  const d = new Date();
  return `${String(d.getHours()).padStart(2,'0')}:${String(d.getMinutes()).padStart(2,'0')}:${String(d.getSeconds()).padStart(2,'0')}`;
}

// Top bar reused across pages
function TopBar({ persona, onSwitch, right }) {
  return (
    <div className="topbar">
      <div className="brand">
        <div className="brand-mark"/>
        <span>Syncly</span>
        <em>{persona === 'manager' ? 'Manager workspace' : 'Learner · Acme'}</em>
      </div>
      <div className="topbar-right">
        {right}
        <span className="pill"><span className="dot"/>Synced 2m ago</span>
        <button className="btn ghost" onClick={onSwitch}>Switch persona</button>
      </div>
    </div>
  );
}
window.ManagerView = ManagerView;
window.TopBar = TopBar;
