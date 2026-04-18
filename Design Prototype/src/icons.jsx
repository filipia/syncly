// SVG icons — deliberate, simple stroke icons (no emoji)
const Icon = {
  Check: (p) => (
    <svg viewBox="0 0 16 16" width={p.size||14} height={p.size||14} fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M3 8.5l3 3 7-7"/>
    </svg>
  ),
  Lock: (p) => (
    <svg viewBox="0 0 16 16" width={p.size||14} height={p.size||14} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <rect x="3" y="7" width="10" height="7" rx="1.5"/>
      <path d="M5 7V4.5a3 3 0 016 0V7"/>
    </svg>
  ),
  Play: (p) => (
    <svg viewBox="0 0 16 16" width={p.size||14} height={p.size||14} fill="currentColor" {...p}>
      <path d="M5 3.5v9l7-4.5-7-4.5z"/>
    </svg>
  ),
  ArrowRight: (p) => (
    <svg viewBox="0 0 16 16" width={p.size||14} height={p.size||14} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M3 8h10M9 4l4 4-4 4"/>
    </svg>
  ),
  ArrowLeft: (p) => (
    <svg viewBox="0 0 16 16" width={p.size||14} height={p.size||14} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M13 8H3M7 4L3 8l4 4"/>
    </svg>
  ),
  Send: (p) => (
    <svg viewBox="0 0 16 16" width={p.size||16} height={p.size||16} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M14 2L7 9M14 2l-4 12-3-5-5-3 12-4z"/>
    </svg>
  ),
  Sparkle: (p) => (
    <svg viewBox="0 0 16 16" width={p.size||14} height={p.size||14} fill="currentColor" {...p}>
      <path d="M8 1l1.3 3.9L13 6.2 9.3 7.5 8 11.4 6.7 7.5 3 6.2l3.7-1.3L8 1zm5 7l.6 1.8L15 10.5l-1.4.6L13 13l-.6-1.8L11 10.5l1.4-.7L13 8zM3 11l.5 1.3L5 12.8l-1.5.5L3 15l-.5-1.7L1 12.8l1.5-.5L3 11z"/>
    </svg>
  ),
  Manager: (p) => (
    <svg viewBox="0 0 24 24" width={p.size||24} height={p.size||24} fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <rect x="4" y="4" width="16" height="16" rx="2"/>
      <path d="M8 9h8M8 13h8M8 17h5"/>
    </svg>
  ),
  Learner: (p) => (
    <svg viewBox="0 0 24 24" width={p.size||24} height={p.size||24} fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M12 4l9 4.5-9 4.5-9-4.5L12 4z"/>
      <path d="M6 10.5V15c0 1.5 3 3 6 3s6-1.5 6-3v-4.5"/>
    </svg>
  ),
  Close: (p) => (
    <svg viewBox="0 0 16 16" width={p.size||14} height={p.size||14} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M4 4l8 8M12 4l-8 8"/>
    </svg>
  ),
  Clock: (p) => (
    <svg viewBox="0 0 16 16" width={p.size||14} height={p.size||14} fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <circle cx="8" cy="8" r="6"/>
      <path d="M8 5v3.5l2 1.5"/>
    </svg>
  ),
  Bookmark: (p) => (
    <svg viewBox="0 0 16 16" width={p.size||14} height={p.size||14} fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M4 2h8v12l-4-3-4 3V2z"/>
    </svg>
  ),
  Brain: (p) => (
    <svg viewBox="0 0 16 16" width={p.size||14} height={p.size||14} fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M6 2a2 2 0 00-2 2v1a2 2 0 00-1 3.5A2 2 0 004 12a2 2 0 002 2v-1M10 2a2 2 0 012 2v1a2 2 0 011 3.5A2 2 0 0112 12a2 2 0 01-2 2v-1"/>
      <path d="M8 3v11"/>
    </svg>
  ),
  Mic: (p) => (
    <svg viewBox="0 0 16 16" width={p.size||16} height={p.size||16} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <rect x="6" y="2" width="4" height="8" rx="2"/>
      <path d="M3 8a5 5 0 0010 0M8 13v2"/>
    </svg>
  ),
  Doc: (p) => (
    <svg viewBox="0 0 16 16" width={p.size||14} height={p.size||14} fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M4 2h6l2 2v10H4V2z"/>
      <path d="M6 7h4M6 10h4"/>
    </svg>
  ),
  Stars: (p) => (
    <svg viewBox="0 0 16 16" width={p.size||14} height={p.size||14} fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M8 2v3M8 11v3M2 8h3M11 8h3M4 4l2 2M10 10l2 2M12 4l-2 2M6 10l-2 2"/>
    </svg>
  ),
  Command: (p) => (
    <svg viewBox="0 0 16 16" width={p.size||12} height={p.size||12} fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M4.5 4.5h7v7h-7z"/>
      <circle cx="3" cy="3" r="1.5"/>
      <circle cx="13" cy="3" r="1.5"/>
      <circle cx="3" cy="13" r="1.5"/>
      <circle cx="13" cy="13" r="1.5"/>
    </svg>
  ),
};
window.Icon = Icon;
