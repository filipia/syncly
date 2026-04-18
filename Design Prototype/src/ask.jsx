// Ask Syncly — slide-in panel
const { useState: useStateA, useEffect: useEffectA, useRef: useRefA } = React;

const ASK_ANSWERS = {
  "What's our pricing for the standard tier?":
    "Our Standard tier is $40k ARR and includes up to 25 seats plus our standard SLA. If the prospect needs more seats or a dedicated CSM, that's Enterprise at $90k+. Multi-year discounts are 10% for 2y and 18% for 3y — anything beyond 20% requires CRO approval.",
  "Who owns the champion training program?":
    "The champion training program is owned jointly by the CSM who's assigned to the account and the AE on the deal. The CSM runs the training sessions; the AE makes sure the right stakeholders attend. It's documented in §4.2 of your playbook.",
  "What's our policy on multi-year discounts?":
    "Two-year deals get 10% off, three-year deals get 18% off. Anything past 20% — including stacked incentives — has to be approved by the CRO. Don't offer discounts before you've established the Economic Buyer and the Decision Process.",
  "How do I escalate a security questionnaire?":
    "I don't see an escalation path for security questionnaires in your company docs — check with your manager or Acme's RevOps team. What I can tell you: Acme's standard SOC2 Type II and SIG Lite are prefilled and live in the Sales Enablement Drive.",
};

function AskSyncly({ open, onClose }) {
  const D = window.SYNCLY_DATA;
  const [messages, setMessages] = useStateA([]);
  const [input, setInput] = useStateA('');
  const [streaming, setStreaming] = useStateA(false);
  const bodyRef = useRefA();

  useEffectA(() => {
    function onKey(e) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        onClose(!open);
      } else if (e.key === 'Escape' && open) {
        onClose(false);
      }
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  useEffectA(() => {
    if (bodyRef.current) bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
  }, [messages, streaming]);

  function ask(question) {
    setMessages(m => [...m, { role: 'me', content: question }]);
    setInput('');
    setStreaming(true);
    const answer = ASK_ANSWERS[question] || `According to your Acme playbook, ${question.toLowerCase().replace(/[?.]/g,'')} is covered in the onboarding content — let me pull the relevant section... I don't see specifics in your doc, so check with your manager to be sure.`;
    const cite = question.toLowerCase().includes('pricing') ? '§3.1 Pricing & packaging'
      : question.toLowerCase().includes('champion') ? '§4.2 Customer programs'
      : question.toLowerCase().includes('discount') ? '§3.1 Pricing & packaging'
      : null;
    setTimeout(() => {
      setStreaming(false);
      setMessages(m => [...m, { role: 'ai', content: '', cite }]);
      let i = 0;
      const tick = () => {
        i += Math.max(2, Math.round(answer.length / 50));
        const t = answer.slice(0, Math.min(answer.length, i));
        setMessages(m => {
          const copy = [...m];
          copy[copy.length - 1] = { ...copy[copy.length-1], content: t };
          return copy;
        });
        if (i < answer.length) setTimeout(tick, 32);
      };
      tick();
    }, 600);
  }

  return (
    <>
      <div className={'ask-overlay ' + (open ? 'open' : '')} onClick={() => onClose(false)}/>
      <aside className={'ask-panel ' + (open ? 'open' : '')}>
        <div className="ask-head">
          <div>
            <strong>Ask Syncly</strong>
            <span className="ask-sub">Grounded in your Acme playbook · Sonnet 4.5</span>
          </div>
          <button className="btn ghost" onClick={() => onClose(false)}><Icon.Close size={14}/></button>
        </div>
        <div className="ask-body" ref={bodyRef}>
          {messages.length === 0 ? (
            <div className="ask-empty">
              <div className="brand-mark" style={{width: 36, height: 36, borderRadius: 10, margin: '0 auto'}}/>
              <h4>Ask me <em>anything</em> about Acme.</h4>
              <p>Every answer is grounded in your company's docs. I'll cite where I found it, and tell you when I don't know.</p>
              <div className="suggested">
                {D.askSuggestions.map((q, i) => (
                  <button key={q} onClick={() => ask(q)}>
                    <span className="pre">0{i+1}</span>
                    <span>{q}</span>
                  </button>
                ))}
              </div>
            </div>
          ) : messages.map((m, i) => (
            <div key={i} className={'ask-msg ' + (m.role === 'me' ? 'me' : '')}>
              <div className="label">{m.role === 'me' ? 'You' : '◐ Syncly'}</div>
              <div className="content">
                {m.content}
                {i === messages.length - 1 && m.role === 'ai' && m.content.length < (ASK_ANSWERS[messages[i-1]?.content]?.length || 999) && <span className="cursor"/>}
              </div>
              {m.cite && m.role === 'ai' && (
                <div className="ask-citation">
                  <span className="lbl">SOURCE</span>
                  <span>Acme Sales Playbook · {m.cite}</span>
                </div>
              )}
            </div>
          ))}
          {streaming && messages[messages.length-1]?.role === 'me' && (
            <div className="ask-msg">
              <div className="label">◐ Syncly</div>
              <div className="content"><span className="cursor"/></div>
            </div>
          )}
        </div>
        <div className="ask-foot">
          <div className="box">
            <input
              placeholder="Ask Syncly anything..."
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && input.trim() && ask(input.trim())}
            />
            <button className="send" disabled={!input.trim()} onClick={() => ask(input.trim())}><Icon.Send size={14}/></button>
          </div>
          <div className="grounded">
            <span>↵ SEND · ESC CLOSE</span>
            <span className="tag">GROUNDED</span>
          </div>
        </div>
      </aside>
    </>
  );
}

function AskFab({ onClick }) {
  return (
    <button className="ask-fab" onClick={onClick}>
      <span className="spark"><Icon.Sparkle size={12}/></span>
      <span>Ask Syncly</span>
      <span className="k">⌘K</span>
    </button>
  );
}

window.AskSyncly = AskSyncly;
window.AskFab = AskFab;
