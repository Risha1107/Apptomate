import { useEffect, useState } from 'react';

/**
 * Site opening animation, once per browser session. The loop of the logo draws itself, the red node
 * drops in, "appt" and "mate" slide out from the loop to complete the wordmark, a thin red line runs
 * along the bottom, then the white sheet lifts away to reveal the page.
 * Skipped for visitors who prefer reduced motion.
 */
export function Intro() {
  const [stage, setStage] = useState(() => {
    if (typeof window === 'undefined') return 'done';
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return 'done';
    if (new URLSearchParams(window.location.search).has('intro')) return 'play'; // ?intro replays it
    try { if (sessionStorage.getItem('apptomate-intro')) return 'done'; } catch { /* private mode */ }
    return 'play';
  });

  useEffect(() => {
    if (stage === 'done') return undefined;
    try { sessionStorage.setItem('apptomate-intro', '1'); } catch { /* private mode */ }
    document.documentElement.classList.add('is-intro');
    const lift = window.setTimeout(() => setStage('lift'), 1750);
    const end = window.setTimeout(() => {
      setStage('done');
      document.documentElement.classList.remove('is-intro');
    }, 2650);
    return () => {
      window.clearTimeout(lift);
      window.clearTimeout(end);
      document.documentElement.classList.remove('is-intro');
    };
  }, [stage === 'done']); // eslint-disable-line react-hooks/exhaustive-deps

  if (stage === 'done') return null;
  return (
    <div className={`intro ${stage === 'lift' ? 'is-lift' : ''}`} aria-hidden="true">
      <div className="intro-mark">
        <span className="intro-word intro-word--l"><span>appt</span></span>
        <svg className="intro-loop" viewBox="0 0 32 32" fill="none">
          <path d="M16 5.5A10.5 10.5 0 1 0 26.5 16" pathLength="1" stroke="currentColor" strokeWidth="5.2" strokeLinecap="round" />
          <circle cx="24.6" cy="7.4" r="4.2" />
        </svg>
        <span className="intro-word intro-word--r"><span>mate</span></span>
      </div>
      <span className="intro-bar" />
    </div>
  );
}
