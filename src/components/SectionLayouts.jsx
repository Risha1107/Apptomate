import { useEffect, useRef } from 'react';
import { Icon } from './ui.jsx';
import { Accordion, Spotlight } from './RbSections.jsx';

/*
 * apptomate01 layouts kept under their old names:
 *   BentoSection    → Spotlight (featured card + list)
 *   SwapSection     → Accordion (one row open at a time)
 *   TimelineSection → Steps: a horizontal track whose line fills as the section scrolls through view
 */
const pad = n => String(n).padStart(2, '0');

export const BentoSection = ({ list }) => <Spotlight list={list} />;
export const SwapSection = ({ list }) => <Accordion list={list} />;

export function TimelineSection({ list, vertical = false }) {
  const root = useRef(null);
  useEffect(() => {
    const el = root.current;
    if (!el) return undefined;
    const steps = [...el.querySelectorAll('.step')];
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.style.setProperty('--p', 1);
      steps.forEach(s => s.classList.add('is-lit'));
      return undefined;
    }
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      if (vertical) {
        // the line fills down to the 60% mark of the viewport; each card lights as its node passes that mark
        const mark = vh * 0.6;
        el.style.setProperty('--p', Math.min(1, Math.max(0, (mark - r.top) / r.height)).toFixed(3));
        steps.forEach(s => {
          const n = s.querySelector('.step-node').getBoundingClientRect();
          s.classList.toggle('is-lit', n.top + n.height / 2 <= mark);
        });
        return;
      }
      // 0 when the track's top reaches 80% of the viewport, 1 when its bottom reaches 45%
      const p = Math.min(1, Math.max(0, (vh * 0.8 - r.top) / (r.height + vh * 0.35)));
      el.style.setProperty('--p', p.toFixed(3));
      steps.forEach((s, k) => s.classList.toggle('is-lit', p >= (steps.length === 1 ? 0 : k / (steps.length - 1)) - 0.001));
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    return () => {
      window.removeEventListener('scroll', on);
      window.removeEventListener('resize', on);
      cancelAnimationFrame(raf);
    };
  }, [list.length, vertical]);
  if (vertical) {
    return (
      <ol className="steps steps--v" ref={root}>
        <li className="steps-track" aria-hidden="true"><span /></li>
        {list.map((st, i) => (
          <li key={st.title} className={`step ${i % 2 ? 'step--right' : 'step--left'}`}>
            <span className="step-node">{pad(i + 1)}</span>
            <div className="step-card">
              <span className="step-big" aria-hidden="true">{pad(i + 1)}</span>
              <span className="step-num">{st.stage || st.step || `Step ${pad(i + 1)}`}</span>
              <h3 className="step-title">{st.title}</h3>
              {st.description && <p className="step-text">{st.description}</p>}
            </div>
          </li>
        ))}
      </ol>
    );
  }
  return (
    <ol className={`steps ${list.length > 4 ? 'steps--many' : ''}`} ref={root} style={{ '--n': list.length }}>
      <li className="steps-track" aria-hidden="true"><span /></li>
      {list.map((st, i) => (
        <li key={st.title} className="step">
          <span className="step-node">{st.icon ? <Icon name={st.icon} /> : pad(i + 1)}</span>
          <span className="step-num">{st.stage || st.step || `Step ${pad(i + 1)}`}</span>
          <h3 className="step-title">{st.title}</h3>
          {st.description && <p className="step-text">{st.description}</p>}
        </li>
      ))}
    </ol>
  );
}
