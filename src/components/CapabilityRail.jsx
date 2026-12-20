import { Fragment, useEffect, useRef, useState } from 'react';
import { FX } from './fx.jsx';
import { Btn, Icon, AutoToggle } from './ui.jsx';
import { pad2 } from '../lib/format.js';

const SLUG = {
  'Digital Engineering': 'digital-engineering',
  'Artificial Intelligence': 'artificial-intelligence',
  Cloud: 'cloud',
  Engineering: 'engineering',
};

/**
 * Home "Our Capabilities": four panels, each running its service page's live React Bits shader.
 * One panel is open at a time. Hover (desktop), click, or keyboard focus opens one.
 * While the rail is in view and idle, a progress line advances to the next panel.
 * All four shaders mount once at a fixed width and panels only clip them, so no canvas resizes or remounts mid-animation.
 */
export default function CapabilityRail({ items }) {
  const [on, setOn] = useState(0);
  const [live, setLive] = useState(false);
  const [seen, setSeen] = useState(false);
  const [auto, setAuto] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const rail = useRef(null);
  const hover = useRef(0);
  const n = items.length;

  useEffect(() => {
    const el = rail.current;
    if (!el) return undefined;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.intersectionRatio > 0.08) setSeen(true);
        setLive(e.intersectionRatio > 0.4);
      },
      { threshold: [0, 0.08, 0.4, 0.7] }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      window.clearTimeout(hover.current);
    };
  }, []);

  const enter = i => {
    if (!window.matchMedia('(hover: hover) and (min-width: 1024px)').matches) return;
    window.clearTimeout(hover.current);
    hover.current = window.setTimeout(() => setOn(i), 120);
  };
  const leave = () => window.clearTimeout(hover.current);

  return (
    <>
    <div className="auto-bar cap-auto">
      <AutoToggle on={auto} onChange={setAuto} what="capability tour" />
    </div>
    <div ref={rail} className={`cap-rail ${live ? 'is-live' : ''} ${auto ? 'is-auto' : ''} ${seen ? 'is-in' : ''}`} style={{ '--n': n }}>
      {items.map((c, i) => {
        const open = i === on;
        const slug = SLUG[c.title];
        const words = c.title.split(' ');
        return (
          <article key={c.title} className={`cap-panel ${open ? 'is-open' : ''}`} style={{ '--k': i }} onMouseEnter={() => enter(i)} onMouseLeave={leave}>
            <div className="cap-fx" aria-hidden="true">{FX[slug]?.()}</div>
            <div className="cap-shade" aria-hidden="true" />

            <button type="button" className="cap-tab" aria-expanded={open} aria-controls={`cap-${i}`} onClick={() => { setOn(i); setAuto(false); }} onFocus={() => setOn(i)}>
              <span className="cap-num mono">{pad2(i + 1)}</span>
              <span className="cap-plus" aria-hidden="true" />
              <span className="cap-tab-icon" aria-hidden="true"><Icon name={c.icon} /></span>
              <span className="cap-vtitle">{c.title}</span>
            </button>

            <div className="cap-body" id={`cap-${i}`} inert={!open} aria-hidden={!open}>
              <div className="cap-top st" style={{ '--i': 0 }}>
                <span className="cap-glass-icon"><Icon name={c.icon} /></span>
                <span className="mono">{pad2(i + 1)} / {pad2(n)}</span>
              </div>
              <h3 className="cap-title">
                {words.map((w, j) => (
                  <Fragment key={w + j}>
                    {j > 0 && ' '}
                    <span className="cap-w" style={{ '--j': j }}>
                      <span>{w}</span>
                    </span>
                  </Fragment>
                ))}
              </h3>
              <p className="cap-desc st" style={{ '--i': 2 }}>{c.description}</p>
              <ul className="cap-chips">
                {c.items.map((it, j) => (
                  <li key={it} className="st" style={{ '--i': 3 + j * 0.6 }}>{it}</li>
                ))}
              </ul>
              <div className="st" style={{ '--i': 4 + c.items.length * 0.6 }}>
                <Btn to={`/services/${slug}`} magnet={false}>Learn More</Btn>
              </div>
            </div>

            {open && <span key={on} className="cap-progress" aria-hidden="true" onAnimationEnd={() => setOn(x => (x + 1) % n)} />}
          </article>
        );
      })}
    </div>
    </>
  );
}
