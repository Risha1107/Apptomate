import { C, img } from '../lib/content.js';
import { Hero } from '../components/Hero.jsx';
import { Btn, Card, CardCta, Eyebrow, Heading, Icon, Photo, SectionHead, TextLink } from '../components/ui.jsx';
import StarBorder from '../rb/StarBorder/StarBorder.jsx';
import { CtaBlock } from './Home.jsx';

export function PostCard({ p, base, cta = 'Read More', tags = 3, showCategory }) {
  return (
    <Card to={`/${base}/${p.slug}`} className="card--media post">
      <div className="card-media">
        <img src={img(p.image, 900)} alt={p.title} loading="lazy" />
        {showCategory && <span className="post-tag"><span className="chip">{p.category}</span></span>}
      </div>
      <div className="card-body">
        <p className="post-meta">
          <span>{p.date}</span>
          {p.readTime && <><span className="sep">|</span><span>{p.readTime}</span></>}
        </p>
        <h3 className="h3">{p.title}</h3>
        <p className="small">{p.summary}</p>
        {tags > 0 && p.tags && <div className="chips">{p.tags.slice(0, tags).map(t => <span key={t} className="chip">{t}</span>)}</div>}
        <CardCta>{cta}</CardCta>
      </div>
    </Card>
  );
}

function Featured({ p, base, badge, cta, tags }) {
  return (
    <div className="featured">
      <a href={`#/${base}/${p.slug}`} className="photo" style={{ gridColumn: '1 / span 7' }} aria-label={p.title}>
        <img src={img(p.image, 1600)} alt={p.title} loading="lazy" />
      </a>
      <div className="featured-text">
        <StarBorder as="span" className="featured-badge" color="#FF173D" trailColor="#FF8A9C" radius={999} thickness={1} duration={5} glow={0.7} hover="none" clickPulse={false} backgroundColor="transparent" textColor="var(--fg)" borderColor="var(--line)">
          {badge}
        </StarBorder>
        <p className="post-meta">
          <span>{p.date}</span>
          <span className="sep">|</span>
          <span>{p.readTime}</span>
        </p>
        <Heading text={p.title} />
        <p className="lead">{p.summary}</p>
        {tags && <div className="chips">{p.tags.map(t => <span key={t} className="chip">{t}</span>)}</div>}
        <div><Btn to={`/${base}/${p.slug}`}>{cta}</Btn></div>
      </div>
    </div>
  );
}

export function CaseStudiesIndex() {
  const [first] = C.caseStudies;
  return (
    <>
      <Hero bg="photo" bgPhoto={img(C.caseStudies[1].image, 2000)} mark={false} eyebrow="Case Studies" title="Real Results." accent="Real Impact." intro="Explore how Apptomate has helped organizations across industries solve complex technology challenges and drive meaningful business outcomes." />
      <section className="sec light">
        <div className="wrap">
          <Featured p={first} base="case-studies" badge="Featured" cta="Read Case Study" tags />
        </div>
      </section>
      <section className="sec light-2">
        <div className="wrap">
          <SectionHead eyebrow="All Case Studies" title="Explore Our Work" />
          <div className="listing">
            {C.caseStudies.map(p => <PostCard key={p.slug} p={p} base="case-studies" />)}
          </div>
        </div>
      </section>
      <CtaBlock title="Have a Similar Challenge?" text="Let's discuss how Apptomate can help solve your technology challenges and drive measurable business outcomes." cta="Contact Us" />
    </>
  );
}

export function BlogIndex() {
  const [first] = C.blog;
  return (
    <>
      <Hero bg="photo" bgPhoto={img(C.blog[1].image, 2000)} mark={false} eyebrow="Blog" title="Insights &" accent="Perspectives" intro="Thought leadership on engineering, AI, cloud, and modern software delivery from the Apptomate team." />
      <section className="sec light">
        <div className="wrap">
          <Featured p={first} base="blog" badge="Latest" cta="Read Article" />
        </div>
      </section>
      <section className="sec light-2">
        <div className="wrap">
          <SectionHead eyebrow="All Articles" title="From Our Blog" />
          <div className="listing">
            {C.blog.map(p => <PostCard key={p.slug} p={p} base="blog" cta="Read Article" />)}
          </div>
        </div>
      </section>
    </>
  );
}

export function SolutionsIndex() {
  return (
    <>
      <Hero bg="photo" bgPhoto={img(C.solutions[2].image, 2000)} mark={false} eyebrow="Solutions" title="Accelerate with" accent="Proven Solutions" intro="Pre-built frameworks, platforms, and accelerators designed to fast-track your technology initiatives with production-ready best practices." />
      <section className="sec light">
        <div className="wrap sol-rows">
          {C.solutions.map(p => (
            <a key={p.slug} href={`#/solutions/${p.slug}`} className="sol-row">
              <Photo src={img(p.image, 1400)} alt={p.title} />
              <div className="sol-text">
                <Eyebrow>{p.service}</Eyebrow>
                <h2 className="h2">{p.title}</h2>
                <p className="body">{p.summary}</p>
                <ul className="sol-points">
                  {p.content.sections.slice(0, 3).map(s => (
                    <li key={s.heading}><Icon name="ph-check-circle" />{s.heading}</li>
                  ))}
                </ul>
                <span className="link link--accent">Learn More</span>
              </div>
            </a>
          ))}
        </div>
      </section>
      <CtaBlock title="Need a Custom Solution?" text="Our solutions are designed to be adapted to your specific business context. Let's discuss how we can tailor our frameworks to your needs." cta="Get in Touch" />
    </>
  );
}

export { TextLink };
