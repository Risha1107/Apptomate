import { useState } from 'react';
import { Icon } from './ui.jsx';

/*
 * Section layouts for service and industry pages, all static in this theme:
 *   BentoSection   – feature grid
 *   SwapSection    – numbered list in two columns
 *   TimelineSection – numbered steps in a row
 */
const pad = n => String(n).padStart(2, '0');

/** Grid of hairline cards: icon, title, text. Shared by most section layouts. */
export function FeatureGrid({ list, cols = 3 }) {
  return (
    <div className={`grid grid--${cols}`}>
      {list.map(it => (
        <div key={it.title} className="card feature-card">
          {it.icon && <Icon name={it.icon} />}
          <h3 className="h3">{it.title}</h3>
          {it.description && <p className="small">{it.description}</p>}
          {it.tags && <div className="chips">{it.tags.map(t => <span key={t} className="chip">{t}</span>)}</div>}
        </div>
      ))}
    </div>
  );
}

// eslint-disable-next-line no-unused-vars
export function BentoSection({ list, theme }) {
  return <FeatureGrid list={list} cols={list.length % 3 === 0 ? 3 : 2} />;
}

// eslint-disable-next-line no-unused-vars
export function SwapSection({ list, theme }) {
  return (
    <ol className="numbered">
      {list.map((it, i) => (
        <li key={it.title}>
          <span className="numbered-n">{pad(i + 1)}</span>
          <div>
            <h3 className="h3">{it.title}</h3>
            {it.description && <p className="small">{it.description}</p>}
          </div>
        </li>
      ))}
    </ol>
  );
}

/**
 * A sequence (delivery approach, lifecycles, hiring process). Every step stays readable;
 * hover, click or Tab moves the focus, the line fills with the accent up to it and the
 * rest soften. Long sequences (more than four) run vertically.
 */
export function Progression({ list }) {
  const [on, setOn] = useState(0);
  const vertical = list.length > 4;
  return (
    <ol className={`approach ${vertical ? 'approach--vertical' : ''}`} style={{ '--n': list.length }}>
      {list.map((st, i) => (
        <li
          key={st.title}
          className={`approach-step ${i === on ? 'is-on' : ''} ${i < on ? 'is-done' : ''}`}
          tabIndex={0}
          aria-current={i === on ? 'step' : undefined}
          onMouseEnter={() => setOn(i)}
          onFocus={() => setOn(i)}
          onClick={() => setOn(i)}
        >
          <span className="approach-dot">{st.stage || st.step || pad(i + 1)}</span>
          {st.icon && <span className="approach-icon"><Icon name={st.icon} /></span>}
          <h3 className="h3">{st.title}</h3>
          {st.description && <p className="small">{st.description}</p>}
        </li>
      ))}
    </ol>
  );
}

export const TimelineSection = Progression;
