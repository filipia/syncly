// Roleplay — split chat + coaching
const { useState: useStateR, useEffect: useEffectR, useRef: useRefR } = React;

function Roleplay({ onBack }) {
  const D = window.SYNCLY_DATA;
  const sc = D.roleplayScenario;
  const [messages, setMessages] = useStateR([D.roleplayDemo[0]]);
  const [input, setInput] = useStateR('');
  const [typing, setTyping] = useStateR(false);
  const [step, setStep] = useStateR(1); // how many demo turns consumed
  const scrollRef = useRefR();

  useEffectR(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages, typing]);

  function send() {
    const text = input.trim() || D.roleplayDemo[step]?.content;
    if (!text) return;
    setMessages(m => [...m, { role: 'me', content: text }]);
    setInput('');
    const nextAi = D.roleplayDemo[step + 1];
    if (nextAi) {
      setTyping(true);
      // streaming-style append
      setTimeout(() => {
        setTyping(false);
        streamIn(nextAi.content);
      }, 900);
    }
    setStep(s => s + 2);
  }

  function streamIn(fullText) {
    setMessages(m => [...m, { role: 'ai', content: '' }]);
    let i = 0;
    const tick = () => {
      i += Math.max(1, Math.round(fullText.length / 60));
      const t = fullText.slice(0, Math.min(fullText.length, i));
      setMessages(m => {
        const copy = [...m];
        copy[copy.length - 1] = { role: 'ai', content: t };
        return copy;
      });
      if (i < fullText.length) setTimeout(tick, 35);
    };
    tick();
  }

  return (
    <div className="app">
      <TopBar persona="learner" onSwitch={onBack} right={
        <button className="btn ghost" onClick={onBack}><Icon.ArrowLeft size={13}/> Dashboard</button>
      } />
      <div className="rp-shell">
        <div className="rp-chat">
          <div className="rp-chat-head">
            <div className="rp-avatar">{sc.persona.initials}</div>
            <div className="rp-who">
              <strong>{sc.persona.name}</strong>
              <span>{sc.persona.role} · <span style={{color: 'var(--good)'}}>● Live</span></span>
            </div>
            <div className="rp-head-actions">
              <span className="pill" style={{background:'var(--accent-soft)', color:'var(--accent-ink)', borderColor:'transparent'}}><Icon.Clock size={11}/> 04:12</span>
              <button className="btn secondary">End call</button>
            </div>
          </div>

          <div className="rp-messages" ref={scrollRef}>
            {messages.map((m, i) => (
              <div key={i} className={'msg ' + (m.role === 'me' ? 'me' : '')}>
                <div>
                  <div className="who">{m.role === 'me' ? 'You' : 'Jordan · Prospect'}</div>
                  <div className="bubble">{m.content}</div>
                </div>
              </div>
            ))}
            {typing && (
              <div className="msg">
                <div>
                  <div className="who">Jordan · Prospect</div>
                  <div className="typing"><span/><span/><span/></div>
                </div>
              </div>
            )}
          </div>

          <div className="rp-composer">
            <div className="box">
              <button className="btn ghost" style={{padding: '8px'}}><Icon.Mic size={16}/></button>
              <input
                placeholder={step >= D.roleplayDemo.length ? 'The call has wrapped — end and review' : 'Your response...'}
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && send()}
              />
              <button className="send" onClick={send} disabled={typing}>
                <Icon.Send size={15}/>
              </button>
            </div>
            <div className="hint">
              <span>TIP: OPEN WITH A QUESTION, NOT A PITCH</span>
              <span>↵ SEND · ⌘K ASK SYNCLY</span>
            </div>
          </div>
        </div>

        <div className="rp-coach">
          <span className="eyebrow">SCENARIO · DAY 05 PRACTICE</span>
          <h3>{sc.title}</h3>
          <div className="scenario-card">
            <h4>Your prospect</h4>
            <p><strong>{sc.persona.name}</strong> — {sc.persona.tone}</p>
            <p style={{fontSize: 13, color: 'var(--ink-3)'}}>{sc.description}</p>
            <div className="tags">
              {sc.tags.map(t => <span key={t} className="tag">{t}</span>)}
            </div>
          </div>

          <div className="coach-live">
            <h4><span>LIVE COACHING</span><span style={{color: 'var(--good)', display:'inline-flex', alignItems:'center', gap:4}}><span style={{width:5,height:5,borderRadius:'50%',background:'var(--good)'}}/>SYNCLY</span></h4>
            <div className="score-ring">
              <div className="ring" style={{'--pct': '72%'}}><span>72</span></div>
              <div className="txt">
                <strong>Call quality</strong>
                <span>MEDDPICC coverage: Metrics, Pain</span>
              </div>
            </div>

            <div className="coach-item good">
              <div className="ci-dot"><Icon.Check size={10}/></div>
              <div>
                <strong>Great open</strong>
                <span>You asked what made them take the meeting before pitching. Classic discovery discipline.</span>
              </div>
            </div>
            <div className="coach-item idea">
              <div className="ci-dot"><Icon.Sparkle size={10}/></div>
              <div>
                <strong>Try next</strong>
                <span>Jordan just hinted at "reps don't do discovery." That's a Pain signal — dig into it before asking about Metrics.</span>
              </div>
            </div>
            <div className="coach-item watch">
              <div className="ci-dot">!</div>
              <div>
                <strong>Watch the clock</strong>
                <span>Jordan said 12:15. You have 8 minutes left and haven't surfaced the Economic Buyer.</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
window.Roleplay = Roleplay;
