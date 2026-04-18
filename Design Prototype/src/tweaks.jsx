// Tweaks panel
const { useState: useStateT } = React;

function Tweaks({ open, onClose, tweaks, setTweaks }) {
  if (!open) return null;
  const accents = [
    { name: 'Indigo', color: '#4f46e5', soft: '#eceafd', ink: '#2e2890' },
    { name: 'Ember', color: '#d97757', soft: '#fbe9de', ink: '#7a3516' },
    { name: 'Forest', color: '#0f766e', soft: '#ccfbf1', ink: '#0b4741' },
    { name: 'Violet', color: '#7c3aed', soft: '#ede9fe', ink: '#4c1d95' },
  ];
  return (
    <div className="tweaks">
      <h4>Tweaks<span className="close" onClick={() => onClose(false)}>×</span></h4>
      <div className="tweak-row">
        <label>Accent</label>
        <div className="swatches">
          {accents.map(a => (
            <button key={a.name}
              className={'swatch ' + (tweaks.accent === a.color ? 'on' : '')}
              style={{background: a.color}}
              title={a.name}
              onClick={() => setTweaks({ ...tweaks, accent: a.color, accentSoft: a.soft, accentInk: a.ink })}
            />
          ))}
        </div>
      </div>
      <div className="tweak-row">
        <label>Display serif</label>
        <div className="seg-ctrl">
          {['Fraunces', 'Work Sans'].map(f => (
            <button key={f} className={tweaks.display === f ? 'on' : ''} onClick={() => setTweaks({...tweaks, display: f})}>{f.split(' ')[0]}</button>
          ))}
        </div>
      </div>
      <div className="tweak-row">
        <label>Reader density</label>
        <div className="seg-ctrl">
          {['Comfortable', 'Compact'].map(d => (
            <button key={d} className={tweaks.density === d ? 'on' : ''} onClick={() => setTweaks({...tweaks, density: d})}>{d}</button>
          ))}
        </div>
      </div>
      <div className="tweak-row">
        <label>Dashboard</label>
        <div className="seg-ctrl">
          {['Timeline', 'Today'].map(d => (
            <button key={d} className={tweaks.dash === d ? 'on' : ''} onClick={() => setTweaks({...tweaks, dash: d})}>{d}</button>
          ))}
        </div>
      </div>
      <div style={{marginTop: 12, fontSize: 11.5, color: 'var(--ink-4)', fontFamily: 'var(--font-mono)', letterSpacing: '.04em'}}>TOGGLE TWEAKS IN THE TOOLBAR</div>
    </div>
  );
}
window.Tweaks = Tweaks;
