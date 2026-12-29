import { C } from '../lib/content.js';
import { Hero } from '../components/Hero.jsx';
import { Btn, SectionHead } from '../components/ui.jsx';
import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Head, IconGrid } from './industry/IndustryRich.jsx';
import { BRAND } from '../lib/brands.js';
import { CtaBlock } from './Home.jsx';
import { list, pad, sec } from '../lib/serviceSections.js';

/* Digital Engineering, built from the site's own section patterns: the Home delivery timeline,
   the industry number grid, sticky list, dark technology grid and hover accordion. */


/** Named technologies from the stack section, shown as chips under the dark grid. */
const STACK = ['React', 'Next.js', 'Angular', 'Vue.js', 'Node.js', '.NET', 'Java', 'Python', 'GraphQL', 'AWS', 'Azure', 'GCP'];

/** Lifecycle: the stages as cards in one row, joined by lines that draw in one after another
 *  when the row scrolls into view. */
export function LifeChain({ list, label = 'Stage' }) {
  const ref = useRef(null);
  const [on, setOn] = useState(() => typeof window !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches);
  useEffect(() => {
    const el = ref.current;
    if (!el || on) return undefined;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect(); } }, { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, [on]);
  return (
    <ol ref={ref} className={`de-chain ${on ? 'is-on' : ''}`} style={{ '--n': list.length }}>
      {list.map((st, i) => (
        <li key={st.title} className="de-chain-step" style={{ '--i': i }}>
          <article className="de-chain-card">
            <span className="de-chain-n">{pad(i + 1)}</span>
            <p className="de-chain-k">{label} {pad(i + 1)}</p>
            <h3 className="fn-title">{st.title}</h3>
            <p className="fn-text">{st.text}</p>
          </article>
          {i < list.length - 1 && <span className="de-chain-link" aria-hidden="true"><span /></span>}
        </li>
      ))}
    </ol>
  );
}

/** Capabilities: four numbered columns with their services listed underneath. */
export function CapabilityGrid({ S, four = true }) {
  return (
    <section className="sec light-3 fs-sec">
      <div className="wrap">
        <Head title={S.title} intro={S.intro} />
        <ol className={`fn ${four ? 'fn--four' : ''}`}>
          {S.items.map((s, i) => (
            <li key={s.title} className="fn-item" data-reveal style={{ '--d': `${i * 90}ms` }}>
              <span className="fn-num" aria-hidden="true">{pad(i + 1)}</span>
              <h3 className="fn-title">{s.title}</h3>
              <p className="fn-text">{s.text}</p>
              {s.tags?.length > 0 && (
                <ul className="de-tags">{s.tags.map(t => <li key={t}>{t}</li>)}</ul>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** Platforms: the heading stays pinned on the left while the platform types scroll past. */
export function PlatformList({ S, intro = 'The kinds of platforms our teams design, build and run for enterprises.', cta = 'Discuss your platform' }) {
  return (
    <section className="sec light fs-sec">
      <div className="wrap fg">
        <div className="fg-side">
          <h2 className="fs-title">{S.title}</h2>
          <p className="fs-intro">{S.intro || intro}</p>
          <Btn to="/contact">{cta}</Btn>
        </div>
        <ol className="fg-list">
          {S.items.map((b, i) => (
            <li key={b.title} className="fg-row de-row" data-reveal style={{ '--d': `${i * 60}ms` }}>
              <span className="de-row-n">{pad(i + 1)}</span>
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

const SHAPES = ['circle', 'square', 'triangle', 'hexagon', 'diamond', 'plus'];

/** Engineering for the Future: glass tiles over soft rose shapes, each marked with its own shape. */
export function FuturePractices({ S }) {
  return (
    <section className="sec light fs-sec de-fut">
      <div className="de-fut-bg" aria-hidden="true"><span /><span /><span /></div>
      <div className="wrap">
        <Head title={S.title} intro={S.intro} />
        <ul className="de-fut-grid">
          {S.items.map((it, i) => (
            <li key={it.title} className="de-fut-tile" data-reveal style={{ '--d': `${(i % 3) * 80}ms` }}>
              <span className={`fh-shape fh-shape--${SHAPES[i % SHAPES.length]} de-fut-shape`} aria-hidden="true" />
              <h3 className="fn-title">{it.title}</h3>
              <p className="fn-text">{it.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Business impact on black: the heading pinned left, the outcomes as an open list split by hairlines. */
export function Impact({ S, intro = 'What modern digital engineering changes for the business.', cta = 'Start a project' }) {
  return (
    <section className="fs-sec de-imp">
      <div className="wrap de-imp-in">
        <div className="de-imp-side">
          <h2 className="fs-title">{S.title}</h2>
          <p className="fs-intro">{S.intro || intro}</p>
          <Btn to="/contact">{cta}</Btn>
        </div>
        <ul className="de-imp-list">
          {S.items.map((it, i) => (
            <li key={it.title} data-reveal style={{ '--d': `${(i % 2) * 80}ms` }}>
              <ArrowUpRight className="de-imp-arrow" size={22} aria-hidden="true" />
              <h3 className="de-imp-title">{it.title}</h3>
              <p className="de-imp-text">{it.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default function DigitalEngineering({ work }) {
  const P = C.services['digital-engineering'];
  const h = P.hero;
  const S = re => { const s = sec(P, re); return s && { title: s.title, intro: s.intro, items: list(s) }; };
  const life = S(/Lifecycle/), caps = S(/Capabilities/), plat = S(/Platforms We Build/);
  const tech = S(/Technology Driving/), future = S(/Engineering for the Future/), impact = S(/Business Impact/);
  return (
    <div className="svm-page svm-page--digital-engineering de-page">
      <Hero
        bg="lines"
        mark={false}
        eyebrow={h.eyebrow}
        title={h.titleParts[0]}
        accent={h.titleParts.slice(1).join(' ')}
        tagline={h.tagline}
        intro={h.intro}
        actions={h.ctas.map(c => <Btn key={c.label} to={c.to}>{c.label}</Btn>)}
      />

      {life && (
        <section className="sec light sec--flow">
          <div className="flow-bg" aria-hidden="true">
            <span className="flow-dots" />
            <span className="flow-orb flow-orb--a" />
            <span className="flow-orb flow-orb--b" />
            <span className="flow-orb flow-orb--c" />
          </div>
          <div className="wrap">
            <SectionHead variant="center" title={life.title} intro="Four stages take a platform from strategy to continuous delivery." />
            <LifeChain list={life.items} />
          </div>
        </section>
      )}

      {caps && <CapabilityGrid S={caps} />}
      {plat && <PlatformList S={plat} />}
      {tech && <IconGrid S={{ ...tech, chips: STACK }} />}
      {future && <FuturePractices S={future} />}
      {impact && <Impact S={impact} />}
      {work}
      <CtaBlock title={P.close.title} text={P.close.text} cta={P.close.cta.label} to={P.close.cta.to} />
    </div>
  );
}
