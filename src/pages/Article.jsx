import { useEffect, useRef, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { C, img } from '../lib/content.js';
import { Hero } from '../components/Hero.jsx';
import { Eyebrow, Icon, SectionHead } from '../components/ui.jsx';
import GradualBlur from '../rb/GradualBlur/GradualBlur.jsx';
import { PostCard } from './Listings.jsx';
import { CtaBlock } from './Home.jsx';

const KIND = {
  'case-studies': { list: () => C.caseStudies, back: 'Case Studies', related: 'Related Case Studies' },
  blog: { list: () => C.blog, back: 'Blog', related: 'Related Blogs' },
  solutions: { list: () => C.solutions, back: 'Solutions', related: 'Related Solutions' },
};
const anchor = h => 'sec-' + h.toLowerCase().replace(/[^a-z0-9]+/g, '-');

export default function Article({ kind, slug }) {
  const K = KIND[kind];
  const list = K.list();
  const p = list.find(x => x.slug === slug);
  const bar = useRef(null);
  const [on, setOn] = useState('');

  useEffect(() => {
    if (!p) return undefined;
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${Math.min(1, window.scrollY / Math.max(1, max))})`;
      let cur = '';
      for (const s of p.content.sections) {
        const el = document.getElementById(anchor(s.heading));
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.35) cur = anchor(s.heading);
      }
      setOn(cur);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [p]);

  if (!p) {
    return (
      <section className="sec dark" style={{ minHeight: '80svh', paddingTop: 200 }}>
        <div className="wrap">
          <h1 className="h1">Content Not Found</h1>
          <p className="lead mt-m">The {K.back.toLowerCase()} you&apos;re looking for doesn&apos;t exist.</p>
          <a className="link mt-m" href={`#/${kind}`}>Back to {K.back}</a>
        </div>
      </section>
    );
  }

  const related = list.filter(x => x.slug !== slug).slice(0, 3);
  const jump = e => {
    e.preventDefault();
    const el = document.getElementById(e.currentTarget.dataset.target);
    if (!el) return;
    window.__lenis ? window.__lenis.scrollTo(el, { offset: -100 }) : el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <div className="progress" ref={bar} aria-hidden="true" />
      <Hero
        photo={{ src: img(p.image, 2200), alt: p.title }}
        sideScrim
        title={p.title}
        intro={p.summary}
        foot={false}
        overlay={<GradualBlur target="parent" position="bottom" height="9rem" strength={2} layers={7} curve="bezier" exponential zIndex={0} />}
        before={
          <>
            <a className="link back-link" href={`#/${kind}`} style={{ gridColumn: '1 / -1', justifySelf: 'start' }}>
              <ArrowLeft size={16} aria-hidden="true" /> Back to {K.back}
            </a>
            <div className="crumbs">
              <span className="chip chip--accent">{p.category}</span>
              {p.industry && <span className="chip">{p.industry}</span>}
              {p.service && <span className="chip">{p.service}</span>}
            </div>
          </>
        }
        after={
          <p className="article-meta">
            <span><Icon name="ph-calendar" />{p.date}</span>
            <span><Icon name="ph-clock" />{p.readTime}</span>
          </p>
        }
      />

      <section className="sec light">
        <div className="wrap article-layout">
          <aside className="article-aside">
            <nav className="toc" aria-label="On this page">
              {p.content.sections.map(s => (
                <a key={s.heading} href={'#' + anchor(s.heading)} data-target={anchor(s.heading)} onClick={jump} className={on === anchor(s.heading) ? 'is-on' : ''}>
                  {s.heading}
                </a>
              ))}
            </nav>
            <div>
              <p className="eyebrow">Tags</p>
              <div className="chips mt-s">{p.tags.map(t => <span key={t} className="chip">{t}</span>)}</div>
            </div>
          </aside>
          <article className="article-body prose">
            <p className="intro">{p.content.intro}</p>
            {p.content.sections.map(s => (
              <div key={s.heading}>
                <h2 id={anchor(s.heading)}>{s.heading}</h2>
                <p>{s.body}</p>
              </div>
            ))}
            <div className="takeaway">
              <Eyebrow>Key Takeaway</Eyebrow>
              <p>{p.content.conclusion}</p>
            </div>
          </article>
        </div>
      </section>

      <section className="sec light-2">
        <div className="wrap">
          <SectionHead title={K.related} />
          <div className="listing">
            {related.map(r => <PostCard key={r.slug} p={r} base={kind} tags={0} />)}
          </div>
        </div>
      </section>

      <CtaBlock title="Ready to Get Started?" text="Let's discuss how Apptomate can help your organization with similar challenges." cta="Contact Us" />
    </>
  );
}
