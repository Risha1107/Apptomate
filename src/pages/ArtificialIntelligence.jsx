import { C } from '../lib/content.js';
import { Hero } from '../components/Hero.jsx';
import { Btn, SectionHead } from '../components/ui.jsx';
import { Capabilities, Head, IconGrid } from './industry/IndustryRich.jsx';
import { BRAND } from '../lib/brands.js';
import { CtaBlock } from './Home.jsx';
import { FuturePractices, LifeChain, PlatformList } from './DigitalEngineering.jsx';
import { list, pad, sec } from '../lib/serviceSections.js';

/* Artificial Intelligence, built the same way as Digital Engineering from the site's own section patterns. */

/** Named technologies from the AI ecosystem section, shown as chips under the dark grid. */
const STACK = ['TensorFlow', 'PyTorch', 'scikit-learn', 'GPT', 'LLaMA', 'AWS SageMaker', 'Azure AI', 'Google Vertex AI', 'Apache Spark', 'Airflow', 'LangChain', 'AutoGen'];

/** Business impact: the outcomes as large statements on a light ground. */
function Statements({ S }) {
  return (
    <section className="sec light-3 fs-sec">
      <div className="wrap">
        <Head title={S.title} intro={S.intro} />
        <ol className="svm-st">
          {S.items.map((it, i) => (
            <li key={it.title} data-reveal style={{ '--d': `${i * 60}ms` }}>
              <span className="svm-st-n">{pad(i + 1)}</span>
              <h3 className="svm-st-title">{it.title}</h3>
              <p className="svm-text">{it.text}</p>
            </li>
          ))}
        </ol>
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
      {impact && <Statements S={impact} />}
      {tech && <IconGrid S={{ ...tech, chips: STACK }} />}
      {innov && <FuturePractices S={innov} />}
      {work}
      <CtaBlock title={P.close.title} text={P.close.text} cta={P.close.cta.label} to={P.close.cta.to} />
    </div>
  );
}
