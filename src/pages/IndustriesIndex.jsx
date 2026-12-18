import { C, img } from '../lib/content.js';
import { FX } from '../components/fx.jsx';
import { Hero } from '../components/Hero.jsx';
import ChromaGrid from '../rb/ChromaGrid/ChromaGrid.jsx';
import ScrollVelocity from '../rb/ScrollVelocity/ScrollVelocity.jsx';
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
      <div className="velocity-band" aria-hidden="true">
        <ScrollVelocity texts={[C.industriesIndex.map(i => i.title).join(' — ') + ' — ']} velocity={36} numCopies={3} />
      </div>
      <section className="sec light">
        <div className="wrap">
          <ChromaGrid
            className="ind-chroma"
            items={C.industriesIndex.map(it => {
              const slug = it.link.split('/').pop();
              const photo = C.industries[slug]?.hero.images[0]?.src;
              return { title: it.title, subtitle: it.description, url: '#' + it.link, image: photo ? img(photo, 900) : undefined, alt: '', accent: '#FF5B1F' };
            })}
            columns={3}
            minCardWidth={260}
            gap={14}
            radius={340}
            damping={0.4}
            fadeOut={0.55}
            aspectRatio="16 / 10"
            cardRadius={24}
            theme="light"
          />
        </div>
      </section>
      <CtaBlock title="Don't See Your Industry?" text="We bring technology expertise to every domain. Let's discuss your unique requirements." cta="Contact Us" />
    </>
  );
}
