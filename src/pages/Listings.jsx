import { useState } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { C, img } from '../lib/content.js';
import { outcomeOf } from '../lib/cases.js';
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

/* Case Studies without photos: topic filters, a dark featured story with its outcome on a rose
   panel, then the rest as cards that each show the industry, service and outcome. */
export function CaseStudiesIndex() {
  const ALL = 'All work';
  const topics = [ALL, ...new Set(C.caseStudies.map(p => p.service))];
  const [topic, setTopic] = useState(ALL);
  const list = topic === ALL ? C.caseStudies : C.caseStudies.filter(p => p.service === topic);
  const [lead, ...rest] = list;
  const leadOut = lead && outcomeOf(lead);
  return (
    <>
      <CenterHero page="Case Studies" title="Real Results." accent="Real Impact." tile="hex" intro="Explore how Apptomate has helped organizations across industries solve complex technology challenges and drive meaningful business outcomes." />
      <section className="sec light bl-body cs-index">
        <div className="wrap">
          <div className="bl-filters" role="group" aria-label="Filter case studies by service">
            {topics.map(t => (
              <button key={t} type="button" className={`bl-filter ${t === topic ? 'is-on' : ''}`} aria-pressed={t === topic} onClick={() => setTopic(t)}>{t}</button>
            ))}
          </div>
          {lead && (
            <a className="cs-feature" href={`#/case-studies/${lead.slug}`} key={lead.slug}>
              <div className="cs-feature-main">
                <span className="cs-ring" aria-hidden="true" />
                <p className="cs-pills"><span>Featured</span><span>{lead.industry}</span><span>{lead.service}</span></p>
                <h2 className="cs-feature-title">{lead.title}</h2>
                <p className="cs-feature-sum">{lead.summary}</p>
                <p className="bl-meta cs-meta">{lead.readTime}<span aria-hidden="true">·</span>{lead.date}</p>
              </div>
              <div className="cs-feature-side">
                {leadOut && (<div className="cs-outbox"><span className="cs-out-k"><span className="cs-out-ico" aria-hidden="true"><Check size={12} strokeWidth={3} /></span>The outcome</span><p className="cs-out">{leadOut}</p></div>)}
                <ul className="bl-feature-tags">{lead.tags.map(x => <li key={x}>{x}</li>)}</ul>
                <BlogMore label="Read case study" />
              </div>
            </a>
          )}
          {rest.length > 0 && (
            <ul className={`bl-grid ${rest.length % 3 !== 0 && rest.length % 2 === 0 ? 'bl-grid--2' : ''}`}>
              {rest.map((p, i) => (
                <li key={p.slug} data-reveal style={{ '--d': `${(i % 3) * 70}ms` }}>
                  <a className="bl-card cs-card" href={`#/case-studies/${p.slug}`}>
                    <span className="bl-card-topic cs-chip">{p.industry}</span>
                    <p className="bl-meta">{p.service}<span aria-hidden="true">·</span>{p.readTime}</p>
                    <h3 className="bl-card-title">{p.title}</h3>
                    <p className="bl-sum">{p.summary}</p>
                    {outcomeOf(p) && <div className="cs-card-out"><b><span className="cs-out-ico" aria-hidden="true"><Check size={12} strokeWidth={3} /></span>The outcome</b><p>{outcomeOf(p)}</p></div>}
                    <BlogMore label="Read case study" />
                  </a>
                </li>
              ))}
            </ul>
          )}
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

function BlogMore({ label = 'Read more' }) {
  return (
    <span className="bl-more">
      {label}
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
        <h1 className="bl-title">{title} {accent}</h1>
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
      <section className="sec light bl-body bl-index">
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

const SOL_SHAPES = ['hexagon', 'circle', 'diamond', 'plus'];

/* Solutions without photos: a 2 x 2 grid of cards. Each shows its service, summary, the first
   three things it covers and its tags, with a large faint shape as its mark. */
export function SolutionsIndex() {
  return (
    <>
      <CenterHero page="Solutions" title="Accelerate with" accent="Proven Solutions" tile="cubes" intro="Pre-built frameworks, platforms, and accelerators designed to fast-track your technology initiatives with production-ready best practices." />
      <section className="sec light bl-body sl-index">
        <div className="wrap">
          <ul className="sl-grid">
            {C.solutions.map((p, i) => (
              <li key={p.slug} data-reveal style={{ '--d': `${(i % 2) * 80}ms` }}>
                <a className={`sl-card ${i === 0 ? 'sl-card--ink' : ''}`} href={`#/solutions/${p.slug}`}>
                  <span className={`sl-mark fh-shape--${SOL_SHAPES[i % SOL_SHAPES.length]}`} aria-hidden="true" />
                  <span className="bl-card-topic sl-pill">{p.service}</span>
                  <h2 className="sl-title">{p.title}</h2>
                  <p className="sl-sum">{p.summary}</p>
                  <ul className="sl-points">
                    {p.content.sections.slice(0, 3).map(s => (
                      <li key={s.heading}><Check size={16} strokeWidth={2.4} aria-hidden="true" />{s.heading}</li>
                    ))}
                  </ul>
                  <ul className="sl-tags">{p.tags.map(x => <li key={x}>{x}</li>)}</ul>
                  <BlogMore label="Explore solution" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBlock title="Need a Custom Solution?" text="Our solutions are designed to be adapted to your specific business context. Let's discuss how we can tailor our frameworks to your needs." cta="Get in Touch" />
    </>
  );
}

export { TextLink };
