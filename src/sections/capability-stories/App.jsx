import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Icon } from '../../components/ui.jsx';

/* Expanding capability cards, adapted from the 21st.dev "Customer stories" section (fireworks.ai capture):
   same flex-grow expansion, glass panel and timed content reveal, filled with Apptomate's capabilities.
   items: [{ title, sub, text, icon, services: [], href, background }] */

function CapCard({ item, index, active, onActivate, tabRef, panelWidth, mobile }) {
  const [revealed, setRevealed] = useState(false);
  const [keepContent, setKeepContent] = useState(active);
  const [minimumHeight, setMinimumHeight] = useState(null);
  const inner = useRef(null), card = useRef(null), previousHeight = useRef(null), wasActive = useRef(active);
  useLayoutEffect(() => {
    const el = card.current; if (!el) return undefined;
    const current = el.getBoundingClientRect().height, previous = previousHeight.current, changed = wasActive.current !== active;
    wasActive.current = active; previousHeight.current = current;
    if (!mobile || !changed || previous === null || matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const animation = el.animate([{ height: `${previous}px`, minHeight: '0px' }, { height: `${current}px`, minHeight: '0px' }], { duration: 400, easing: 'cubic-bezier(.45,0,.3,1)' });
    return () => animation.cancel();
  }, [active, mobile]);
  useEffect(() => {
    const el = card.current;
    const observer = new ResizeObserver(() => { if (!el.getAnimations().some(a => a.playState === 'running')) previousHeight.current = el.getBoundingClientRect().height; });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  const present = active || (mobile && keepContent);
  if (active && !keepContent) setKeepContent(true);
  useEffect(() => {
    if (active) return undefined;
    const timer = setTimeout(() => setKeepContent(false), mobile ? 400 : 0);
    return () => clearTimeout(timer);
  }, [active, mobile]);
  useLayoutEffect(() => {
    if (!active) return undefined;
    const el = inner.current;
    const measure = () => {
      const css = getComputedStyle(el);
      const children = [...el.children].filter(x => !x.hidden);
      setMinimumHeight(Math.ceil(parseFloat(css.paddingTop) + parseFloat(css.paddingBottom) + (parseFloat(css.rowGap) || 0) * (children.length - 1) + children.reduce((t, x) => t + x.getBoundingClientRect().height, 0)));
    };
    measure();
    const ro = new ResizeObserver(measure);
    for (const child of el.children) ro.observe(child);
    return () => ro.disconnect();
  }, [active, panelWidth, mobile]);
  useEffect(() => {
    if (!active) return undefined;
    const id = setTimeout(() => setRevealed(true), matchMedia('(prefers-reduced-motion: reduce)').matches || innerWidth < 768 ? 0 : 400);
    return () => { clearTimeout(id); setRevealed(false); };
  }, [active]);
  return (
    <article ref={card} className={`cs-card ${active ? 'is-active' : ''} ${present ? 'has-content' : ''}`} style={active && minimumHeight ? { minHeight: `max(${minimumHeight}px, var(--open-min))` } : undefined} onMouseEnter={onActivate}>
      <img className="cs-bg" src={item.background} alt="" loading="lazy" />
      <div className="cs-tint" aria-hidden="true" />
      <div className="cs-shade" aria-hidden="true" />
      <div className="cs-glass" aria-hidden="true" />
      <div ref={inner} className="cs-inner">
        <button ref={tabRef} type="button" role="tab" id={`cap-tab-${index}`} aria-selected={active} aria-controls={`cap-panel-${index}`} tabIndex={active ? 0 : -1} onClick={onActivate} onFocus={onActivate} className="cs-tab">
          <span className="cs-head">
            <span className="cs-ico"><Icon name={item.icon} /></span>
            <span className="cs-name">{item.title}</span>
            {item.sub && <span className="cs-sub">{item.sub}</span>}
          </span>
        </button>
        <div role="tabpanel" id={`cap-panel-${index}`} aria-labelledby={`cap-tab-${index}`} className="cs-panel" hidden={!present} inert={!active || !revealed ? true : undefined} style={{ width: panelWidth || undefined }}>
          {present && (
            <div className={`cs-content ${revealed ? 'revealed' : ''}`}>
              <p className="cs-text">{item.text}</p>
              <div className="cs-foot">
                <ul className="cs-services">
                  {item.services.map(s => <li key={s}>{s}</li>)}
                </ul>
                <a className="cs-link" href={item.href}>Explore {item.title}<svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true"><path d="M5.75 14.27L13.2 6.80001M5.99 5.95001H12.03C13.2 5.95001 14.03 6.78001 14.03 7.95001V14" vectorEffect="non-scaling-stroke" /></svg></a>
              </div>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

export default function CapabilityStories({ items }) {
  const [active, setActive] = useState(0);
  const [panelWidth, setPanelWidth] = useState(null);
  const [mobile, setMobile] = useState(() => innerWidth < 768);
  const row = useRef(null), tabs = useRef([]);
  const n = items.length;
  useLayoutEffect(() => {
    const measure = () => {
      const w = innerWidth;
      setMobile(w < 768);
      const el = row.current;
      const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
      const a = w >= 1920 ? 884 : w >= 1024 ? 644 : 492;
      const b = w >= 1920 ? 268 : w >= 1024 ? 188 : 180;
      setPanelWidth(w >= 768 ? (el.clientWidth - gap * (n - 1)) * a / (a + b * (n - 1)) - (w >= 1280 ? 80 : 64) : null);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(row.current);
    return () => observer.disconnect();
  }, [n]);
  function onKeyDown(e) {
    if (e.target.getAttribute('role') !== 'tab') return;
    const keys = { ArrowRight: (active + 1) % n, ArrowDown: (active + 1) % n, ArrowLeft: (active + n - 1) % n, ArrowUp: (active + n - 1) % n, Home: 0, End: n - 1 };
    if (!(e.key in keys)) return;
    e.preventDefault();
    setActive(keys[e.key]);
    tabs.current[keys[e.key]]?.focus();
  }
  return (
    <div ref={row} className="cs-row" role="tablist" aria-label="Our capabilities" aria-orientation={mobile ? 'vertical' : 'horizontal'} onKeyDown={onKeyDown}>
      {items.map((it, i) => (
        <CapCard key={it.title} item={it} index={i} active={active === i} onActivate={() => setActive(i)} tabRef={e => { tabs.current[i] = e; }} panelWidth={panelWidth} mobile={mobile} />
      ))}
    </div>
  );
}
