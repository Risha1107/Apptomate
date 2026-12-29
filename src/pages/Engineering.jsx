import { C } from '../lib/content.js';
import { Hero } from '../components/Hero.jsx';
import { Btn, SectionHead } from '../components/ui.jsx';
import { Capabilities, IconGrid } from './industry/IndustryRich.jsx';
import { CtaBlock } from './Home.jsx';
import { CapabilityGrid, FuturePractices, Impact, LifeChain } from './DigitalEngineering.jsx';
import { list, sec } from '../lib/serviceSections.js';

/* Engineering, built the same way as the other service pages from the site's own section patterns. */

/** Technologies named in the ecosystem section, shown as chips under the dark grid. */
const STACK = ['React', 'Angular', 'Vue.js', 'Next.js', 'Node.js', '.NET', 'Java', 'Python', 'GraphQL', 'gRPC', 'AWS', 'Azure', 'GCP', 'Docker', 'Kubernetes', 'Terraform', 'Ansible', 'Pulumi', 'Selenium', 'Cypress', 'Jest', 'Playwright', 'Datadog', 'Grafana', 'Prometheus'];

export default function Engineering({ work }) {
  const P = C.services.engineering;
  const h = P.hero;
  const S = re => { const s = sec(P, re); return s && { title: s.title, intro: s.intro, items: list(s) }; };
  const found = S(/Foundations/), pipe = S(/Delivery Pipeline/), caps = S(/^Engineering Capabilities/);
  const tech = S(/Technology Ecosystem/), princ = S(/Excellence Principles/), enables = S(/What Our Engineering Enables/);
  return (
    <div className="svm-page svm-page--engineering de-page">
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

      {found && <CapabilityGrid S={found} four={false} />}

      {pipe && (
        <section className="sec light sec--flow">
          <div className="flow-bg" aria-hidden="true">
            <span className="flow-dots" />
            <span className="flow-orb flow-orb--a" />
            <span className="flow-orb flow-orb--b" />
            <span className="flow-orb flow-orb--c" />
          </div>
          <div className="wrap">
            <SectionHead variant="center" title={pipe.title} intro="Four stages take software from architecture design to continuous deployment." />
            <LifeChain list={pipe.items} />
          </div>
        </section>
      )}

      {caps && <Capabilities S={caps} />}
      {tech && <IconGrid S={{ ...tech, intro: tech.intro || 'The frameworks, platforms and tools our engineering teams work with.', chips: STACK }} />}
      {princ && <FuturePractices S={princ} />}
      {enables && <Impact S={enables} intro="What strong engineering makes possible for the business." cta="Start a project" />}
      {work}
      <CtaBlock title={P.close.title} text={P.close.text} cta={P.close.cta.label} to={P.close.cta.to} />
    </div>
  );
}
