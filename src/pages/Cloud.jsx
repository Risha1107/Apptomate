import { SiGooglecloud } from 'react-icons/si';
import { FaAws } from 'react-icons/fa6';
import { VscAzure } from 'react-icons/vsc';
import { C } from '../lib/content.js';
import { Hero } from '../components/Hero.jsx';
import { Btn, SectionHead } from '../components/ui.jsx';
import { IconGrid } from './industry/IndustryRich.jsx';
import { CtaBlock } from './Home.jsx';
import { CapabilityGrid, FuturePractices, LifeChain } from './DigitalEngineering.jsx';
import { ImpactLines } from './ArtificialIntelligence.jsx';
import { list, sec } from '../lib/serviceSections.js';

/* Cloud, built the same way as Digital Engineering and AI from the site's own section patterns. */

const LOGO = { aws: [FaAws, '#FF9900'], azure: [VscAzure, '#0078D4'], gcp: [SiGooglecloud, '#4285F4'] };

/** Technologies named on the page, shown as chips under the dark architecture grid. */
const STACK = ['Docker', 'Kubernetes', 'AWS', 'Azure', 'GCP'];

/** Cloud platforms: the three providers as large logo tiles on one row. */
function Providers({ S }) {
  return (
    <section className="sec light fs-sec cl-prov">
      <div className="wrap">
        <SectionHead variant="center" title={S.title} intro={S.intro} />
        <ul className="cl-prov-row">
          {S.items.map((p, i) => {
            const [I, col] = LOGO[p.logo] || [];
            return (
              <li key={p.name} data-reveal style={{ '--d': `${i * 90}ms`, '--brand': col }}>
                <span className="cl-prov-logo">{I && <I aria-hidden="true" />}</span>
                <h3 className="cl-prov-name">{p.name}</h3>
                <p className="cl-prov-short">{p.short}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

export default function Cloud({ work }) {
  const P = C.services.cloud;
  const h = P.hero;
  const S = re => { const s = sec(P, re); return s && { title: s.title, intro: s.intro, items: list(s) }; };
  const prov = S(/Platforms We Work With/), frame = S(/Transformation Framework/), sol = S(/Solutions We Deliver/);
  const arch = S(/Modern Cloud Architecture/), innov = S(/Innovation/), why = S(/Why Businesses/);
  return (
    <div className="svm-page svm-page--cloud de-page">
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

      {prov && <Providers S={prov} />}

      {frame && (
        <section className="sec light sec--flow">
          <div className="flow-bg" aria-hidden="true">
            <span className="flow-dots" />
            <span className="flow-orb flow-orb--a" />
            <span className="flow-orb flow-orb--b" />
            <span className="flow-orb flow-orb--c" />
          </div>
          <div className="wrap">
            <SectionHead variant="center" title={frame.title} intro="Four layers take you from a cloud strategy to platforms that are managed and improved over time." />
            <LifeChain list={frame.items} label="Layer" />
          </div>
        </section>
      )}

      {sol && <CapabilityGrid S={sol} />}
      {arch && <IconGrid S={{ ...arch, chips: STACK }} />}
      {innov && <FuturePractices S={innov} />}
      {why && <ImpactLines S={why} intro="The reasons enterprises move their platforms to the cloud." />}
      {work}
      <CtaBlock title={P.close.title} text={P.close.text} cta={P.close.cta.label} to={P.close.cta.to} />
    </div>
  );
}
