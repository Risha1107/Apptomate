import { useState } from 'react';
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

/** Business impact as a hub: AI at the centre with the six outcomes around it. Pointing at an
 *  outcome in the list lights its spoke and node on the diagram. */
function ImpactHub({ S }) {
  const [on, setOn] = useState(0);
  const n = S.items.length;
  const pts = S.items.map((_, i) => {
    const a = (i / n) * Math.PI * 2 - Math.PI / 2;
    return [200 + Math.cos(a) * 150, 200 + Math.sin(a) * 150];
  });
  return (
    <section className="sec light-3 fs-sec ai-hub">
      <div className="wrap">
        <Head title={S.title} intro={S.intro || 'What AI changes across the business, from decisions to delivery.'} />
        <div className="ai-hub-in">
          <svg className="ai-hub-svg" viewBox="0 0 400 400" aria-hidden="true">
            <circle cx="200" cy="200" r="190" className="ai-hub-ring" />
            <circle cx="200" cy="200" r="150" className="ai-hub-ring ai-hub-ring--dash" />
            <circle cx="200" cy="200" r="96" className="ai-hub-ring" />
            {pts.map(([x, y], i) => (
              <line key={`l${i}`} x1="200" y1="200" x2={x} y2={y} className={`ai-hub-spoke ${on === i ? 'is-on' : ''}`} />
            ))}
            <circle cx="200" cy="200" r="52" className="ai-hub-core" />
            <text x="200" y="208" textAnchor="middle" className="ai-hub-core-t">AI</text>
            {pts.map(([x, y], i) => (
              <g key={`n${i}`} className={`ai-hub-node ${on === i ? 'is-on' : ''}`} onMouseEnter={() => setOn(i)}>
                <circle cx={x} cy={y} r="22" />
                <text x={x} y={y + 5} textAnchor="middle">{pad(i + 1)}</text>
              </g>
            ))}
          </svg>
          <ol className="ai-hub-list">
            {S.items.map((it, i) => (
              <li key={it.title}>
                <button type="button" className={on === i ? 'is-on' : ''} aria-pressed={on === i} onMouseEnter={() => setOn(i)} onFocus={() => setOn(i)} onClick={() => setOn(i)}>
                  <span className="ai-hub-n">{pad(i + 1)}</span>
                  <span>
                    <span className="ai-hub-title">{it.title}</span>
                    <span className="ai-hub-text">{it.text}</span>
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </div>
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
      {impact && <ImpactHub S={impact} />}
      {tech && <IconGrid S={{ ...tech, chips: STACK }} />}
      {innov && <FuturePractices S={innov} />}
      {work}
      <CtaBlock title={P.close.title} text={P.close.text} cta={P.close.cta.label} to={P.close.cta.to} />
    </div>
  );
}
