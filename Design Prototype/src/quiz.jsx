// Quiz view
const { useState: useStateQ } = React;

function Quiz({ day, onDone, onBack }) {
  const D = window.SYNCLY_DATA;
  const quiz = day.quiz || D.days[0].quiz;
  const [idx, setIdx] = useStateQ(0);
  const [selected, setSelected] = useStateQ(null);
  const [answers, setAnswers] = useStateQ([]); // array of {correct}
  const [showResult, setShowResult] = useStateQ(false);

  if (showResult) {
    const correct = answers.filter(a => a.correct).length;
    const pct = Math.round((correct / quiz.questions.length) * 100);
    const passed = pct >= 70;
    return (
      <div className="app">
        <TopBar persona="learner" onSwitch={onBack} />
        <div className="quiz-result">
          <div className="medal"><span>{pct}</span></div>
          <span className="eyebrow" style={{color: passed ? 'var(--good)' : 'var(--warn)'}}>{passed ? 'BADGE EARNED' : 'NOT QUITE · TRY AGAIN'}</span>
          <h1>{passed ? <>Day {day.dayNumber}, <em>synced.</em></> : <>Close — <em>let's retry.</em></>}</h1>
          <p>{passed ? `You're grounded in the Acme Way. Day ${day.dayNumber + 1} is now unlocked and waiting for you.` : 'Review the module and take another run at the quiz — 70% to unlock the next day.'}</p>
          <div className="score-stats">
            <div className="stat"><div className="n">{correct}</div><div className="l">Correct</div></div>
            <div className="stat"><div className="n">{pct}%</div><div className="l">Score</div></div>
            <div className="stat"><div className="n">{passed ? '+1' : '0'}</div><div className="l">Badge</div></div>
          </div>
          <div className="hstack" style={{justifyContent: 'center', gap: 10}}>
            <button className="btn secondary" onClick={onBack}>Back to dashboard</button>
            {passed && <button className="btn primary" onClick={() => onDone(pct, true)}>Continue to Day {day.dayNumber + 1} <Icon.ArrowRight size={13}/></button>}
            {!passed && <button className="btn accent" onClick={() => { setIdx(0); setAnswers([]); setSelected(null); setShowResult(false); }}>Retry quiz</button>}
          </div>
        </div>
      </div>
    );
  }

  const q = quiz.questions[idx];
  const chose = selected;
  const revealed = chose !== null;
  const isCorrect = revealed && chose === q.correctIndex;

  return (
    <div className="app">
      <TopBar persona="learner" onSwitch={onBack} />
      <div className="quiz-page">
        <div className="quiz-head">
          <span className="eyebrow">DAY 0{day.dayNumber} · QUICK CHECK</span>
          <h1>Let's see what landed.</h1>
          <p>Three questions, grounded in what you just read. 70% to earn your Day {day.dayNumber} badge and unlock Day {day.dayNumber + 1}.</p>
          <div className="quiz-progress">
            {quiz.questions.map((_, i) => (
              <div key={i} className={'seg ' + (i < idx ? 'on' : i === idx ? 'cur' : '')}/>
            ))}
          </div>
        </div>
        <div className="quiz-card">
          <div className="qnum">Question {idx+1} / {quiz.questions.length}</div>
          <div className="qtext">{q.question}</div>
          <div className="options">
            {q.options.map((opt, i) => {
              let cls = 'option';
              if (revealed) {
                if (i === q.correctIndex) cls += ' correct locked';
                else if (i === chose) cls += ' wrong locked';
                else cls += ' locked';
              } else if (chose === i) cls += ' selected';
              return (
                <button key={i} className={cls} disabled={revealed} onClick={() => setSelected(i)}>
                  <span className="kbd">{['A','B','C','D'][i]}</span>
                  <span className="otext">{opt}</span>
                  <span className="oafter">{revealed && i === q.correctIndex ? 'CORRECT' : revealed && i === chose ? 'YOUR PICK' : ''}</span>
                </button>
              );
            })}
          </div>
          {revealed && (
            <div className="explainer">
              <strong>{isCorrect ? 'Exactly right.' : 'Not quite.'}</strong> {q.explanation}
            </div>
          )}
          <div className="quiz-actions">
            <button className="btn ghost" onClick={onBack}><Icon.ArrowLeft size={13}/> Back</button>
            <button className="btn primary" disabled={!revealed} onClick={() => {
              const next = [...answers, { correct: isCorrect }];
              setAnswers(next);
              if (idx + 1 < quiz.questions.length) {
                setIdx(idx + 1); setSelected(null);
              } else {
                setShowResult(true);
                const correct = next.filter(a => a.correct).length;
                const pct = Math.round((correct / quiz.questions.length) * 100);
                onDone(pct, false);
              }
            }}>
              {idx + 1 < quiz.questions.length ? <>Next question <Icon.ArrowRight size={13}/></> : <>See results <Icon.ArrowRight size={13}/></>}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
window.Quiz = Quiz;
