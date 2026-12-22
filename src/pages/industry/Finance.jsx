import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { useState } from 'react';
import { Btn, Icon } from '../../components/ui.jsx';
import { TechLoop } from '../../components/RbSections.jsx';
import { ProofSection } from '../../components/Proof.jsx';
import { casesFor } from '../../lib/cases.js';
import { CtaBlock } from '../Home.jsx';
import { BRAND } from '../../lib/brands.js';
import { FIN } from './financeCopy.js';

const pad = n => String(n).padStart(2, '0');

function Head({ eyebrow, title, intro, dark }) {
  return (
    <header className={`fs-head ${dark ? 'fs-head--dark' : ''}`} data-reveal>
      <div>
        <p className="fs-eyebrow">{eyebrow}</p>
        <h2 className="fs-title">{title}</h2>
      </div>
      {intro && <p className="fs-intro">{intro}</p>}
    </header>
  );
}

/** One capability in full: icon, position, title, text and its key points. */
function Detail({ c, i, total }) {
  return (
    <div className="fc-detail" key={c.title}>
      <div className="fc-detail-top">
        <span className="fc-detail-ico"><Icon name={c.icon} /></span>
        <span className="fc-detail-num">{pad(i + 1)} / {pad(total)}</span>
      </div>
      <h3 className="fc-detail-title">{c.title}</h3>
      <p className="fc-detail-text">{c.text}</p>
      <ul className="fc-tags">{c.tags.map(t => <li key={t}><Check size={14} aria-hidden="true" />{t}</li>)}</ul>
      <svg className="fc-detail-art" viewBox="0 0 320 120" aria-hidden="true">
        <path d="M0 96 C40 90 60 60 100 66 S160 30 200 40 260 12 320 8" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M0 96 C40 90 60 60 100 66 S160 30 200 40 260 12 320 8 V120 H0z" fill="currentColor" opacity=".08" />
      </svg>
    </div>
  );
}

/** Capabilities: a list to pick from on the left and a detail panel on the right (inline on phones). */
function Capabilities() {
  const S = FIN.capabilities;
  const [at, setAt] = useState(0);
  const cur = S.items[at];
  return (
    <section className="sec light fs-sec">
      <div className="wrap">
        <Head {...S} />
        <div className="fc">
          <ol className="fc-list" data-reveal>
            {S.items.map((c, i) => (
              <li key={c.title} className={i === at ? 'is-on' : ''}>
                <button type="button" className="fc-item" aria-expanded={i === at} onClick={() => setAt(i)} onPointerEnter={e => e.pointerType === 'mouse' && setAt(i)}>
                  <span className="fc-num">{pad(i + 1)}</span>
                  <span className="fc-name">{c.title}</span>
                  <ArrowRight className="fc-go" size={18} aria-hidden="true" />
                </button>
                {i === at && <div className="fc-inline"><Detail c={c} i={i} total={S.items.length} /></div>}
              </li>
            ))}
          </ol>
          <div className="fc-panel" aria-live="polite"><Detail c={cur} i={at} total={S.items.length} /></div>
        </div>
      </div>
    </section>
  );
}

/** Solutions: a bento grid, the first and last tiles wide and dark. */
function Solutions() {
  const S = FIN.solutions;
  return (
    <section className="sec light-3 fs-sec">
      <div className="wrap">
        <Head {...S} />
        <ul className="fb">
          {S.items.map((s, i) => (
            <li key={s.title} className={`fb-card fb-card--${i}`} data-reveal style={{ '--d': `${(i % 3) * 80}ms` }}>
              <div className="fb-top">
                <span className="fb-ico"><Icon name={s.icon} /></span>
                <span className="fb-num">{pad(i + 1)}</span>
              </div>
              <h3 className="fb-title">{s.title}</h3>
              <p className="fb-text">{s.text}</p>
              <ArrowUpRight className="fb-go" size={20} aria-hidden="true" />
              {(i === 0 || i === 5) && (
                <svg className="fb-art" viewBox="0 0 200 80" aria-hidden="true">
                  {[14, 26, 20, 38, 30, 50, 44, 62, 56, 72].map((h, k) => <rect key={k} x={k * 20 + 4} y={80 - h} width="12" height={h} rx="3" />)}
                </svg>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Technology: dark section, a 3 x 2 grid with hairline rules and the platform logos running underneath. */
function Technology() {
  const S = FIN.tech;
  return (
    <section className="fs-sec ft">
      <div className="wrap">
        <Head {...S} dark />
        <ul className="ft-grid">
          {S.items.map((t, i) => (
            <li key={t.title} className="ft-cell" data-reveal style={{ '--d': `${(i % 3) * 80}ms` }}>
              <span className="ft-ico"><Icon name={t.icon} /></span>
              <h3 className="ft-title">{t.title}</h3>
              <p className="ft-text">{t.text}</p>
            </li>
          ))}
        </ul>
        <div className="ft-loop"><TechLoop items={S.chips} brands={BRAND} /></div>
      </div>
    </section>
  );
}

/** Benefits: the heading and call to action stay pinned on the left while the outcomes scroll past. */
function Benefits() {
  const S = FIN.benefits;
  return (
    <section className="sec light fs-sec">
      <div className="wrap fg">
        <div className="fg-side">
          <p className="fs-eyebrow">{S.eyebrow}</p>
          <h2 className="fs-title">{S.title}</h2>
          <p className="fs-intro">{S.intro}</p>
          <Btn to={S.cta.to}>{S.cta.label}</Btn>
        </div>
        <ol className="fg-list">
          {S.items.map((b, i) => (
            <li key={b.title} className="fg-row" data-reveal style={{ '--d': `${i * 60}ms` }}>
              <span className="fg-num">{pad(i + 1)}</span>
              <span className="fg-ico"><Icon name={b.icon} /></span>
              <div>
                <h3 className="fg-title">{b.title}</h3>
                <p className="fg-text">{b.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default function FinanceSections() {
  return (
    <>
      <Capabilities />
      <Solutions />
      <Technology />
      <Benefits />
      <ProofSection cases={casesFor({ industry: 'Financial Services' })} tone="light-3" services />
      <CtaBlock title={FIN.close.title} text={FIN.close.text} cta={FIN.close.cta.label} to={FIN.close.cta.to} />
    </>
  );
}
