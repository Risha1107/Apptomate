import { useEffect, useRef, useState } from 'react';
import { Link } from '../../lib/router.jsx';

// Adapted from the 21st.dev "50 in 50 program" layout: vertical tabs that
// auto-advance every 6s with a progress bar, beside a crossfading image panel.
const STEP_MS = 6000;

export default function CapabilityProgram({ eyebrow, title, intro, items, id = 'cp' }) {
  const [active, setActive] = useState(0);
  const [cycle, setCycle] = useState(0);
  const [started, setStarted] = useState(false);
  const [paused, setPaused] = useState(false);
  const menu = useRef(null);
  const n = items.length;

  useEffect(() => {
    const el = menu.current;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setStarted(true); io.disconnect(); } }, { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!started || paused) return undefined;
    const t = setTimeout(() => { setActive(a => (a + 1) % n); setCycle(c => c + 1); }, STEP_MS);
    return () => clearTimeout(t);
  }, [active, cycle, started, paused, n]);

  function select(i) { setActive(i); setCycle(c => c + 1); setStarted(true); }
  function keyNav(e, i) {
    let next;
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') next = (i + 1) % n;
    if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') next = (i + n - 1) % n;
    if (e.key === 'Home') next = 0;
    if (e.key === 'End') next = n - 1;
    if (next !== undefined) { e.preventDefault(); select(next); menu.current.children[next].focus(); }
  }

  return (
    <section className="cp" aria-labelledby={`${id}-title`}>
      <div className="cp-program">
        <div className="cp-content">
          <div className="cp-heading">
            <div className="cp-eyebrow"><span className="cp-dot" aria-hidden="true" /><span>{eyebrow}</span></div>
            <h2 id={`${id}-title`} className="cp-h">{title}</h2>
            {intro && <p className="cp-intro">{intro}</p>}
          </div>
          <div
            className="cp-tabs" role="tablist" aria-label={title} aria-orientation="vertical" ref={menu}
            onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
          >
            {items.map((it, i) => (
              <button
                key={it.title} type="button" role="tab" id={`${id}-tab-${i}`} aria-controls={`${id}-panel-${i}`}
                aria-selected={active === i} tabIndex={active === i ? 0 : -1}
                className={`cp-tab${active === i ? ' is-active' : ''}`}
                onClick={() => select(i)} onKeyDown={e => keyNav(e, i)}
              >
                <span className="cp-tab-title"><span className="cp-chip">{it.chip || String(i + 1).padStart(2, '0')}</span><span className="cp-name">{it.title}</span></span>
                <span className="cp-desc"><span className="cp-clip">
                  <span className="cp-text">{it.text}</span>
                  {it.to && <Link className="cp-link" to={it.to} tabIndex={active === i ? 0 : -1} onClick={e => e.stopPropagation()}>Explore {it.title} <span aria-hidden="true">→</span></Link>}
                </span></span>
                {active === i && started && <span className={`cp-progress${paused ? ' is-paused' : ''}`} key={cycle} />}
              </button>
            ))}
          </div>
        </div>
        <div className="cp-results">
          {items.map((it, i) => (
            <div key={it.title} role="tabpanel" id={`${id}-panel-${i}`} aria-labelledby={`${id}-tab-${i}`} aria-hidden={active !== i} className={`cp-result${active === i ? ' is-shown' : ''}`}>
              <img src={it.image} alt="" loading={i === 0 ? 'eager' : 'lazy'} />
              {it.services?.length > 0 && (
                <div className="cp-card">
                  {it.sub && <p className="cp-card-sub">{it.sub}</p>}
                  <ul className="cp-pills">{it.services.map(s => <li key={s}>{s}</li>)}</ul>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
