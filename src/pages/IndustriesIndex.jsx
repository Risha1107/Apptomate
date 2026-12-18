import { C, img } from '../lib/content.js';
import { FX } from '../components/fx.jsx';
import { Hero } from '../components/Hero.jsx';
import { CardCta } from '../components/ui.jsx';
import { CtaBlock } from './Home.jsx';

export default function IndustriesIndex() {
  return (
    <>
      <Hero
        fx={FX.industries()}
        eyebrow="Industries"
        title="Industry Expertise That Matters"
        intro="Deep domain knowledge across industries enables us to deliver solutions that address real business challenges."
      />
      <section className="sec light">
        <div className="wrap">
          <div className="grid grid--3">
            {C.industriesIndex.map(it => {
              const slug = it.link.split('/').pop();
              const photo = C.industries[slug]?.hero.images[0]?.src;
              return (
                <a key={it.title} href={'#' + it.link} className="card card--media">
                  {photo && <div className="card-media"><img src={img(photo, 900)} alt="" loading="lazy" /></div>}
                  <div className="card-body">
                    <h2 className="h3">{it.title}</h2>
                    <p className="small">{it.description}</p>
                    <CardCta>Learn More</CardCta>
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </section>
      <CtaBlock title="Don't See Your Industry?" text="We bring technology expertise to every domain. Let's discuss your unique requirements." cta="Contact Us" />
    </>
  );
}
