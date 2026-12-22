import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { C, img } from '../lib/content.js';
import { Btn, Card, CardCta, Crumb, Eyebrow, Heading, Icon, Photo, SectionHead, TextLink } from '../components/ui.jsx';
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
      <CenterHero page="Case Studies" title="Real Results." accent="Real Impact." tile="hex" intro="Explore how Apptomate has helped organizations across industries solve complex technology challenges and drive meaningful business outcomes." />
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

const BLOG_ALL = 'All topics';

function BlogMeta({ p }) {
  return <p className="bl-meta">{p.readTime}<span aria-hidden="true">·</span>{p.date}</p>;
}

function BlogMore() {
  return (
    <span className="bl-more">
      Read more
      <span className="bl-more-ico" aria-hidden="true"><ArrowUpRight size={14} strokeWidth={2.2} /></span>
    </span>
  );
}

/* Centred listing hero: page name, title with the accent words on a red highlight, intro,
   and a faint repeating pattern framing it. Used by Blog, Case Studies and Solutions. */
function CenterHero({ page, title, accent, intro, tile }) {
  return (
    <section className="sec light bl-hero">
      <div className={`vh-tile vh-tile--${tile} bl-hero-tile`} aria-hidden="true" />
      <div className="wrap bl-hero-in">
        <Crumb current={page} />
        <h1 className="bl-title">{title} <mark>{accent}</mark></h1>
        <p className="bl-lead">{intro}</p>
      </div>
    </section>
  );
}

/* Blog index in a quiet editorial layout: centred title, topic filters, one wide featured
   post and a bordered grid. No images: type, tags and a rose panel carry each post. */
export function BlogIndex() {
  const topics = [BLOG_ALL, ...new Set(C.blog.map(p => p.service))];
  const [topic, setTopic] = useState(BLOG_ALL);
  const posts = topic === BLOG_ALL ? C.blog : C.blog.filter(p => p.service === topic);
  const [lead, ...rest] = posts;
  return (
    <>
      <CenterHero page="Blog" title="Insights &" accent="Perspectives" tile="chevron" intro="Thought leadership on engineering, AI, cloud, and modern software delivery from the Apptomate team." />
      <section className="sec light bl-body">
        <div className="wrap">
          <div className="bl-filters" role="group" aria-label="Filter articles by topic">
            {topics.map(t => (
              <button key={t} type="button" className={`bl-filter ${t === topic ? 'is-on' : ''}`} aria-pressed={t === topic} onClick={() => setTopic(t)}>{t}</button>
            ))}
          </div>
          {lead && (
            <a className="bl-feature" href={`#/blog/${lead.slug}`} key={lead.slug}>
              <div className="bl-feature-panel" aria-hidden="true">
                <span className="bl-feature-label">Latest article</span>
                <span className="bl-feature-topic">{lead.service}</span>
                <ul className="bl-feature-tags">{lead.tags.map(x => <li key={x}>{x}</li>)}</ul>
              </div>
              <div className="bl-feature-copy">
                <BlogMeta p={lead} />
                <h2 className="bl-feature-title">{lead.title}</h2>
                <p className="bl-sum">{lead.summary}</p>
                <BlogMore />
              </div>
            </a>
          )}
          {rest.length > 0 && (
            <ul className={`bl-grid ${rest.length % 3 !== 0 && rest.length % 2 === 0 ? 'bl-grid--2' : ''}`}>
              {rest.map((p, i) => (
                <li key={p.slug} data-reveal style={{ '--d': `${(i % 3) * 70}ms` }}>
                  <a className="bl-card" href={`#/blog/${p.slug}`}>
                    <span className="bl-card-topic">{p.service}</span>
                    <BlogMeta p={p} />
                    <h3 className="bl-card-title">{p.title}</h3>
                    <p className="bl-sum">{p.summary}</p>
                    <BlogMore />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </>
  );
}

export function SolutionsIndex() {
  return (
    <>
      <CenterHero page="Solutions" title="Accelerate with" accent="Proven Solutions" tile="cubes" intro="Pre-built frameworks, platforms, and accelerators designed to fast-track your technology initiatives with production-ready best practices." />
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
