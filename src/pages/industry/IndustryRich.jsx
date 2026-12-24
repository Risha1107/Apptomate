import { ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import { Btn, Icon, Photo } from '../../components/ui.jsx';
import { TechLoop } from '../../components/RbSections.jsx';
import { C, img } from '../../lib/content.js';
import { casesFor, outcomeOf } from '../../lib/cases.js';
import { CtaBlock } from '../Home.jsx';
import { BRAND } from '../../lib/brands.js';

/* The industry page sections, first built for Financial Services and shared by every industry.
   Each takes a plain section object: { title, intro, items: [{ icon, title, text, tags? }], chips?, cta? }. */

const pad = n => String(n).padStart(2, '0');
const SHAPES = ['circle', 'square', 'triangle', 'hexagon', 'diamond', 'plus', 'ring'];

export function Head({ title, intro, dark }) {
  return (
    <header className={`fs-head ${dark ? 'fs-head--dark' : ''}`} data-reveal>
      <div>
        <h2 className="fs-title">{title}</h2>
      </div>
      {intro && <p className="fs-intro">{intro}</p>}
    </header>
  );
}

/** Mission: the industry's opening statement beside its photo. */
export function Mission({ S }) {
  return (
    <section className="sec light-3 fs-sec">
      <div className="wrap fm">
        <div className="fm-text" data-reveal>
          <h2 className="fs-title">{S.title}</h2>
          {S.intro && <p className="fs-intro">{S.intro}</p>}
          {S.cta && <Btn to={S.cta.to}>{S.cta.label}</Btn>}
        </div>
        {S.image && <div className="fm-photo" data-reveal><Photo src={img(S.image.src, 1200)} alt={S.image.alt} /></div>}
      </div>
    </section>
  );
}

/** Capabilities: a hover accordion. Pointing at a row opens it (tap or focus on touch and keyboard);
 *  the last row opened stays open. */
export function Capabilities({ S }) {
  const [open, setOpen] = useState(0);
  return (
    <section className="sec light fs-sec">
      <div className="wrap">
        <Head {...S} />
        <ol className="fh" data-reveal>
          {S.items.map((c, i) => {
            const on = i === open;
            return (
              <li key={c.title} className={`fh-row ${on ? 'is-open' : ''}`} onPointerEnter={e => e.pointerType === 'mouse' && setOpen(i)}>
                <h3 className="fh-h">
                  <button type="button" className="fh-btn" id={`fh-b-${i}`} aria-expanded={on} aria-controls={`fh-p-${i}`} onClick={() => setOpen(i)} onFocus={() => setOpen(i)}>
                    <span className={`fh-shape fh-shape--${SHAPES[i % SHAPES.length]}`} aria-hidden="true" />
                    <span className="fh-title">{c.title}</span>
                    <ArrowUpRight className="fh-arrow" size={22} aria-hidden="true" />
                  </button>
                </h3>
                <div className="fh-panel" id={`fh-p-${i}`} role="region" aria-labelledby={`fh-b-${i}`}>
                  <div className={`fh-inner ${c.tags?.length ? '' : 'fh-inner--plain'}`}>
                    <p className="fh-text">{c.text}</p>
                    {c.tags?.length > 0 && <p className="fh-tags">{c.tags.join('  ·  ')}</p>}
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

/** A numbered grid: each item leads with a large number; hovering fills it red and draws a line under it. */
export function NumberGrid({ S, tone = 'light-3', four }) {
  return (
    <section className={`sec ${tone} fs-sec`}>
      <div className="wrap">
        <Head {...S} />
        <ol className={`fn ${four ? 'fn--four' : ''}`}>
          {S.items.map((s, i) => (
            <li key={s.title} className="fn-item" data-reveal style={{ '--d': `${(i % (four ? 4 : 3)) * 90}ms` }}>
              <span className="fn-num" aria-hidden="true">{pad(i + 1)}</span>
              <h3 className="fn-title">{s.title}</h3>
              <p className="fn-text">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** An icon grid with hairline rules: dark for the technology stack (with the platform logos running
 *  underneath), light for innovation. */
export function IconGrid({ S, light }) {
  return (
    <section className={`fs-sec ft ${light ? 'ft--light' : ''}`}>
      <div className="wrap">
        <Head {...S} dark={!light} />
        <ul className="ft-grid">
          {S.items.map((t, i) => (
            <li key={t.title} className="ft-cell" data-reveal style={{ '--d': `${(i % 3) * 80}ms` }}>
              <span className="ft-ico"><Icon name={t.icon} /></span>
              <h3 className="ft-title">{t.title}</h3>
              <p className="ft-text">{t.text}</p>
            </li>
          ))}
        </ul>
        {S.chips?.length > 0 && <div className="ft-loop"><TechLoop items={S.chips} brands={BRAND} /></div>}
      </div>
    </section>
  );
}

/** Benefits: the heading and call to action stay pinned on the left while the outcomes scroll past. */
export function Benefits({ S }) {
  const cta = S.cta || { to: '/contact', label: 'Discuss your project' };
  return (
    <section className="sec light fs-sec">
      <div className="wrap fg">
        <div className="fg-side">
          <h2 className="fs-title">{S.title}</h2>
          {S.intro && <p className="fs-intro">{S.intro}</p>}
          <Btn to={cta.to}>{cta.label}</Btn>
        </div>
        <ol className="fg-list">
          {S.items.map((b, i) => (
            <li key={b.title} className="fg-row" data-reveal style={{ '--d': `${i * 60}ms` }}>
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

/** Case studies without photos: a dark featured story with its outcome, the other stories as cards,
 *  and the services as a row of pills. Falls back to related work when the industry has no direct match. */
export function Proof({ industry }) {
  const direct = C.caseStudies.some(c => c.industry === industry);
  const [cs, ...rest] = casesFor({ industry });
  if (!cs) return null;
  const outcome = outcomeOf(cs);
  const title = direct ? `Proof From ${industry}` : 'Related Work';
  const intro = direct
    ? `Real projects we've delivered for ${industry.toLowerCase()} organizations, and what changed for them.`
    : "A recent project of ours, and what changed for the client.";
  return (
    <section className="sec light-3 fs-sec fp">
      <div className="wrap">
        <Head title={title} intro={intro} />
        <div className={`fp-grid ${rest.length ? '' : 'fp-grid--solo'}`}>
          <a className="fp-feature" href={`#/case-studies/${cs.slug}`} data-reveal>
            <span className="fp-ring" aria-hidden="true" />
            <p className="fp-pills"><span>{cs.industry}</span><span>{cs.service}</span></p>
            <h3 className="fp-title">{cs.title}</h3>
            <p className="fp-sum">{cs.summary}</p>
            {outcome && (
              <div className="fp-outcome">
                <span className="fp-outcome-k">The outcome</span>
                <p>{outcome}</p>
              </div>
            )}
            <ul className="fp-tags">{cs.tags.map(x => <li key={x}>{x}</li>)}</ul>
            <span className="fp-more">Read case study<span className="fp-more-ico" aria-hidden="true"><ArrowUpRight size={14} strokeWidth={2.2} /></span></span>
          </a>
          {rest.length > 0 && (
            <ul className="fp-side">
              {rest.map((r, i) => (
                <li key={r.slug} data-reveal style={{ '--d': `${(i + 1) * 80}ms` }}>
                  <a className="fp-card" href={`#/case-studies/${r.slug}`}>
                    <span className="fp-card-pill">{r.service}</span>
                    <h3 className="fp-card-title">{r.title}</h3>
                    <p className="fp-card-sum">{r.summary}</p>
                    {outcomeOf(r) && <p className="fp-card-out"><b>The outcome</b>{outcomeOf(r)}</p>}
                    <span className="fp-more fp-more--ink">Read case study<span className="fp-more-ico" aria-hidden="true"><ArrowUpRight size={14} strokeWidth={2.2} /></span></span>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
        <nav className="fp-svcs" aria-label="Our services">
          <span className="fp-svcs-k">Our services</span>
          <ul>
            {C.servicesIndex.map(s => (
              <li key={s.title}><a href={'#' + s.link}>{s.title}<ArrowUpRight size={15} aria-hidden="true" /></a></li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}

/** Everything below the hero for one industry, in the Financial Services layout. */
export function IndustryRich({ D }) {
  return (
    <>
      {D.mission && <Mission S={D.mission} />}
      {D.capabilities && <Capabilities S={D.capabilities} />}
      {D.solutions && <NumberGrid S={D.solutions} />}
      {D.tech && <IconGrid S={D.tech} />}
      {D.innovation && <IconGrid S={D.innovation} light />}
      {D.compliance && <NumberGrid S={D.compliance} tone="light-3" four />}
      {D.benefits && <Benefits S={D.benefits} />}
      <Proof industry={D.industry} />
      <CtaBlock title={D.close.title} text={D.close.text} cta={D.close.cta.label} to={D.close.cta.to} />
    </>
  );
}
