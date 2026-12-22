import { C, img } from '../lib/content.js';
import { Hero } from '../components/Hero.jsx';
import { CardCta, Icon } from '../components/ui.jsx';
import { pad2 } from '../lib/format.js';
import { CtaBlock } from './Home.jsx';

export default function ServicesIndex() {
  return (
    <>
      <Hero
        bg="photo"
        bgPhoto={img(C.services['digital-engineering'].hero.images[0].src, 2000)}
        mark={false}
        eyebrow="Our Services"
        title="Technology Solutions That Drive Growth"
        intro="Comprehensive digital engineering, AI, cloud, and engineering services to transform your business."
      />
      <section className="sec light">
        <div className="wrap">
          <ul className="svc-cards">
            {C.servicesIndex.map((s, i) => (
              <li key={s.title} className="svc-card" data-reveal style={{ '--d': `${(i % 2) * 80}ms` }}>
                <a href={'#' + s.link}>
                  <div className="svc-card-top">
                    <span className="chip-ico chip-ico--lg"><Icon name={s.icon} /></span>
                    <span className="svc-card-num">{pad2(i + 1)}</span>
                  </div>
                  <h2 className="svc-card-title">{s.title}</h2>
                  <p className="svc-card-text">{s.description}</p>
                  <ul className="svc-card-keys" aria-label="Key Services">
                    {s.subServices.map(x => <li key={x}>{x}</li>)}
                  </ul>
                  <CardCta>Learn More</CardCta>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBlock title="Ready to Transform Your Business?" text="Let's discuss how our services can help you achieve your digital goals." cta="Talk to Our Experts" />
    </>
  );
}
