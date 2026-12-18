import { SiGooglecloud, SiKubernetes, SiNodedotjs, SiPython, SiReact, SiTensorflow, SiTerraform } from 'react-icons/si';
import { FaAws } from 'react-icons/fa6';
import { VscAzure } from 'react-icons/vsc';
import { C, img } from '../lib/content.js';
import { FX } from '../components/fx.jsx';
import { Hero } from '../components/Hero.jsx';
import { Btn, Eyebrow, Heading, Photo, SectionHead } from '../components/ui.jsx';
import { BentoSection, SwapSection } from '../components/SectionLayouts.jsx';
import { GlowGrid, PixelSet, SolutionGrid, TechLoop, TechStack } from '../components/RbSections.jsx';
import { CtaBlock } from './Home.jsx';
import { ProofSection } from '../components/Proof.jsx';
import { casesFor } from '../lib/cases.js';

// Real brand marks for the technology loop (in their own colours).
const BRAND = {
  AWS: [FaAws, '#FF9900'], Azure: [VscAzure, '#0078D4'], GCP: [SiGooglecloud, '#4285F4'], Kubernetes: [SiKubernetes, '#326CE5'],
  Terraform: [SiTerraform, '#844FBA'], Python: [SiPython, '#3776AB'], React: [SiReact, '#58C4DC'], 'Node.js': [SiNodedotjs, '#5FA04E'],
  TensorFlow: [SiTensorflow, '#FF6F00'],
};
const blocks = (s, t) => s.blocks.filter(b => b.type === t);

function Body({ s, tone }) {
  const list = blocks(s, 'items')[0]?.items || [];
  const chips = blocks(s, 'chips')[0]?.items;
  const cta = blocks(s, 'cta')[0];
  const theme = tone.startsWith('light') ? 'light' : 'dark';
  switch (s.eyebrow) {
    case 'Solutions':
      return <SolutionGrid list={list} theme={theme} />;
    case 'Technology Stack':
      return (
        <>
          <TechStack list={list} theme={theme} label={s.title} />
          {chips && <TechLoop items={chips} brands={BRAND} />}
        </>
      );
    default:
      return (
        <>
          {s.eyebrow === 'Innovation' ? <BentoSection list={list} theme={theme} />
            : s.eyebrow === 'Why Apptomate' ? <SwapSection list={list} theme={theme} />
            : /Compliance|Security/.test(s.eyebrow) ? <PixelSet list={list} theme={theme} />
            : <GlowGrid list={list} theme={theme} />}
          {cta && <div className="mt-m"><Btn to={cta.to}>{cta.label}</Btn></div>}
        </>
      );
  }
}

export default function IndustryDetail({ slug }) {
  const P = C.industries[slug];
  const h = P.hero;
  const heroImg = h.images[0];
  const sections = P.sections;
  let n = 0;
  return (
    <>
      <Hero
        photo={heroImg && { src: img(heroImg.src, 2000), alt: heroImg.alt }}
        fx={FX.industry()}
        sideScrim
        eyebrow={h.eyebrow}
        title={h.titleParts.join(' ')}
        tagline={h.tagline}
        intro={h.intro}
        actions={h.ctas.map((c, i) => <Btn key={c.label} to={c.to} variant={i ? 'ghost' : 'primary'}>{c.label}</Btn>)}
      />
      {sections.map(s => {
        if (s.eyebrow === 'Our Mission') {
          const im = blocks(s, 'image')[0];
          const cta = blocks(s, 'cta')[0];
          return (
            <section key={s.eyebrow} className="sec light">
              <div className="wrap mission">
                <div className="mission-text">
                  <Eyebrow>{s.eyebrow}</Eyebrow>
                  <Heading text={s.title} />
                  <p className="lead">{s.intro}</p>
                  {cta && <Btn to={cta.to}>{cta.label}</Btn>}
                </div>
                {im && <div className="mission-photo"><Photo src={img(im.src, 1200)} alt={im.alt} /></div>}
              </div>
            </section>
          );
        }
        const tone = ['dark', 'light', 'dark-2', 'light-2'][n++ % 4];
        return (
          <section key={s.eyebrow} className={`sec ${tone}`}>
            <div className="wrap">
              <SectionHead eyebrow={s.eyebrow} title={s.title} intro={s.intro} />
              <Body s={s} tone={tone} />
            </div>
          </section>
        );
      })}
      <ProofSection cases={casesFor({ industry: h.titleParts.join(' ') })} tone={['light', 'dark-2', 'light', 'dark-2'][(n - 1 + 4) % 4]} services />
      <CtaBlock title={P.close.title} text={P.close.text} cta={P.close.cta.label} to={P.close.cta.to} />
    </>
  );
}
