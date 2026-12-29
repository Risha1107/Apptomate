import { C } from '../lib/content.js';
import { Hero } from '../components/Hero.jsx';
import { Btn, SectionHead } from '../components/ui.jsx';
import { Capabilities, Head, IconGrid } from './industry/IndustryRich.jsx';
import { BRAND } from '../lib/brands.js';
import { CtaBlock } from './Home.jsx';
import { FuturePractices, LifeChain, PlatformList } from './DigitalEngineering.jsx';
import { list, sec } from '../lib/serviceSections.js';

/* Artificial Intelligence, built the same way as Digital Engineering from the site's own section patterns. */

/** Named technologies from the AI ecosystem section, shown as chips under the dark grid. */
const STACK = ['TensorFlow', 'PyTorch', 'scikit-learn', 'GPT', 'LLaMA', 'AWS SageMaker', 'Azure AI', 'Google Vertex AI', 'Apache Spark', 'Airflow', 'LangChain', 'AutoGen'];

/** Business impact: an open three-column layout. Each outcome sits under a thin line that fills red
 *  when you point at it; no cards, boxes or icons. */
export function ImpactLines({ S, intro }) {
  return (
    <section className="sec light fs-sec ai-lines">
      <div className="wrap">
        <header className="ai-lines-head" data-reveal>
          <h2 className="fs-title">{S.title}</h2>
          <p className="fs-intro">{S.intro || intro}</p>
        </header>
        <ul className="ai-lines-grid">
          {S.items.map((it, i) => (
            <li key={it.title} data-reveal style={{ '--d': `${(i % 3) * 80}ms` }}>
              <span className="ai-lines-bar" aria-hidden="true" />
              <h3 className="ai-lines-title"><span className="ai-lines-dot" aria-hidden="true" />{it.title}</h3>
              <p className="ai-lines-text">{it.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default function ArtificialIntelligence({ work }) {
  const P = C.services['artificial-intelligence'];
  const h = P.hero;
  const S = re => {
    const s = sec(P, re);
    if (!s) return null;
    const cta = s.blocks.find(b => b.type === 'cta');
    return { title: s.title, intro: s.intro, items: list(s), cta: cta && { to: cta.to, label: cta.label } };
  };
  const journey = S(/Transformation Journey/), caps = S(/Capabilities/), sol = S(/Solutions We Deliver/);
  const impact = S(/Business Impact/), tech = S(/Technology Ecosystem/), innov = S(/Innovation/);
  return (
    <div className="svm-page svm-page--artificial-intelligence de-page">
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

      {journey && (
        <section className="sec light sec--flow">
          <div className="flow-bg" aria-hidden="true">
            <span className="flow-dots" />
            <span className="flow-orb flow-orb--a" />
            <span className="flow-orb flow-orb--b" />
            <span className="flow-orb flow-orb--c" />
          </div>
          <div className="wrap">
            <SectionHead variant="center" title={journey.title} intro="Four steps take AI from a value strategy to systems that keep improving." />
            <LifeChain list={journey.items} label="Step" />
          </div>
        </section>
      )}

      {caps && <Capabilities S={caps} />}
      {sol && <PlatformList S={sol} intro="The AI systems our teams design, build and run for enterprises." cta="Discuss your AI project" />}
      {impact && <ImpactLines S={impact} intro="What AI changes across the business, from decisions to delivery." />}
      {tech && <IconGrid S={{ ...tech, chips: STACK }} />}
      {innov && <FuturePractices S={innov} />}
      {work}
      <CtaBlock title={P.close.title} text={P.close.text} cta={P.close.cta.label} to={P.close.cta.to} />
    </div>
  );
}
