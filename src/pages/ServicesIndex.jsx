import { C } from '../lib/content.js';
import { FX } from '../components/fx.jsx';
import { Hero } from '../components/Hero.jsx';
import { IconTile, TextLink } from '../components/ui.jsx';
import { pad2 } from '../lib/format.js';
import { CtaBlock } from './Home.jsx';

export default function ServicesIndex() {
  return (
    <>
      <Hero
        fx={FX.services()}
        eyebrow="Our Services"
        title="Technology Solutions That Drive Growth"
        intro="Comprehensive digital engineering, AI, cloud, and engineering services to transform your business."
      />
      <section className="sec light">
        <div className="wrap">
          <div className="svc-rows">
            {C.servicesIndex.map((s, i) => (
              <article key={s.title} className="svc-row">
                <span className="card-num">{pad2(i + 1)}</span>
                <div>
                  <h2 className="h2">{s.title}</h2>
                  <p className="body">{s.description}</p>
                  <TextLink to={s.link} accent>Learn More</TextLink>
                </div>
                <div className="svc-keys">
                  <div className="card-row" style={{ marginBottom: 6 }}>
                    <h4>Key Services</h4>
                    <IconTile name={s.icon} />
                  </div>
                  <ul className="cap-list">
                    {s.subServices.map(x => <li key={x}>{x}</li>)}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <CtaBlock title="Ready to Transform Your Business?" text="Let's discuss how our services can help you achieve your digital goals." cta="Talk to Our Experts" />
    </>
  );
}
