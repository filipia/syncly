// Learner Dashboard
const { useState: useStateD } = React;

function Dashboard({ state, onOpenDay, onOpenRoleplay, onOpenCurriculum }) {
  const D = window.SYNCLY_DATA;
  const currentDay = state.currentDay; // 1..5
  const done = state.completedDays; // Set<number>
  const quizScores = state.quizScores; // { day -> score }
  return (
    <div className="page">
      <div className="dash-hero">
        <div>
          <span className="eyebrow">DASHBOARD · {D.companyName.toUpperCase()} · {D.roleName.toUpperCase()}</span>
          <h1>Good morning, Alex.<br/>You're on Day <em>{currentDay}</em> of five.</h1>
          <p className="sub">Two modules and a quiz wait for you today — about 45 minutes. Day 5's roleplay unlocks Friday, but Ask Syncly is always on if you hit something you don't know.</p>
        </div>
        <div className="progress-card">
          <div className="pc-head">
            <div className="pc-num">{done.size}<span className="of"> / 5</span></div>
            <span className="eyebrow">PROGRESS</span>
          </div>
          <div className="progress-track">
            {[1,2,3,4,5].map(n => (
              <div key={n} className={'seg ' + (done.has(n) ? 'on' : (n === currentDay ? 'partial' : ''))}/>
            ))}
          </div>
          <div className="pc-meta">
            <span>{done.size} days synced</span>
            <span>{Object.keys(quizScores).length} quizzes · {state.badges.length} badges</span>
          </div>
        </div>
      </div>

      <div className="timeline">
        <div className="timeline-head">
          <div>
            <span className="eyebrow">YOUR FIVE DAYS</span>
            <h2>The Acme curriculum, built from your playbook</h2>
          </div>
        </div>
        <div className="days">
          {D.days.map(day => {
            const isDone = done.has(day.dayNumber);
            const isCurrent = day.dayNumber === currentDay;
            const isLocked = day.dayNumber > currentDay;
            return (
              <div
                key={day.dayNumber}
                className={'day-card ' + (isLocked ? 'locked ' : '') + (isCurrent ? 'current' : '')}
                onClick={() => !isLocked && onOpenDay(day.dayNumber)}
              >
                <div className="dc-top">
                  <div className="day-num">
                    <span className="lbl">Day</span>
                    0{day.dayNumber}
                  </div>
                  {isDone ? <span className="badge-chip"><Icon.Check size={10}/> Synced</span> :
                   isCurrent ? <span className="badge-chip current">Today</span> :
                   isLocked ? <span className="badge-chip pending"><Icon.Lock size={10}/> Locked</span> :
                   <span className="badge-chip pending">Next</span>}
                </div>
                <h3>{day.title}</h3>
                <p className="dc-sub">{day.subtitle}</p>
                <div className="dc-foot">
                  <div className="dots">
                    <span className={isDone ? 'done' : isCurrent ? 'active' : ''}/>
                    <span className={isDone ? 'done' : ''}/>
                    <span className={isDone ? 'done' : ''}/>
                  </div>
                  <span>{isDone ? `${quizScores[day.dayNumber] || 100}%` : '2 modules · quiz'}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="continue-row">
        <div className="continue-card" onClick={() => onOpenDay(currentDay)}>
          <span className="cc-eyebrow">PICK UP WHERE YOU LEFT OFF</span>
          <div>
            <h3>The Acme Way — how we sell, who we turn away.</h3>
            <p>You stopped reading 3 paragraphs in. 14 minutes left on this module.</p>
          </div>
          <span className="cc-cta">Continue reading <Icon.ArrowRight size={14}/></span>
        </div>
        <div className="side-card">
          <div className="sc-head">
            <h4>Your badges</h4>
            <span className="eyebrow">{state.badges.length}/5</span>
          </div>
          <div className="badge-grid">
            {[1,2,3,4,5].map(n => (
              <span key={n} className={'mini-badge ' + (state.badges.includes(n) ? '' : 'off')}>
                <span className="dot">{state.badges.includes(n) ? <Icon.Check size={9}/> : ''}</span>
                Day {n}
              </span>
            ))}
          </div>
          <div className="sc-body" style={{fontSize: 12.5}}>Earn a badge by passing each day's quiz with 70% or better.</div>
        </div>
        <div className="side-card" style={{cursor: currentDay >= 5 ? 'pointer' : 'default', opacity: currentDay >= 5 ? 1 : 0.75}} onClick={() => currentDay >= 5 && onOpenRoleplay()}>
          <div className="sc-head">
            <h4>Friday's roleplay</h4>
            <span className="eyebrow">DAY 05</span>
          </div>
          <div className="sc-body">
            <strong style={{color: 'var(--ink)', fontWeight: 500, display:'block'}}>Jordan Rivera · VP RevOps</strong>
            Run a 15-minute discovery with an AI prospect trained on your ICP.
          </div>
          <div className="hstack" style={{fontSize: 12, color: 'var(--ink-3)', gap: 6}}>
            {currentDay >= 5 ? <><Icon.Play size={10}/> Start practice</> : <><Icon.Lock size={10}/> Unlocks Day 5</>}
          </div>
        </div>
      </div>
    </div>
  );
}
window.Dashboard = Dashboard;
