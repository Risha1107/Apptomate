import { C, img } from '../lib/content.js';
import { Hero } from '../components/Hero.jsx';
import { ArrowUpRight } from 'lucide-react';
import { CtaBlock } from './Home.jsx';

export default function IndustriesIndex() {
  return (
    <>
      <Hero
        eyebrow="Industries"
        title="Industry Expertise That Matters"
        intro="Deep domain knowledge across industries enables us to deliver solutions that address real business challenges."
      />
      <section className="sec light">
        <div className="wrap">
          <ul className="ind-cards">
            {C.industriesIndex.map((it, i) => {
              const slug = it.link.split('/').pop();
              const photo = C.industries[slug]?.hero.images[0]?.src;
              return (
                <li key={it.title} className="ind-card" data-reveal style={{ '--d': `${(i % 3) * 70}ms` }}>
                  <a href={'#' + it.link}>
                    <div className="photo ind-photo">{photo && <img src={img(photo, 900)} alt="" loading="lazy" decoding="async" />}</div>
                    <div className="ind-body">
                      <h2 className="ind-title">{it.title}<ArrowUpRight size={20} aria-hidden="true" /></h2>
                      <p className="ind-text">{it.description}</p>
                    </div>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
      <CtaBlock title="Don't See Your Industry?" text="We bring technology expertise to every domain. Let's discuss your unique requirements." cta="Contact Us" />
    </>
  );
}
