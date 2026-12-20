import { useMemo, useState } from 'react';
import { C } from '../lib/content.js';
import { FrameHero } from '../components/FrameHero.jsx';
import { Icon } from '../components/ui.jsx';
import { PostCard } from './Listings.jsx';

const BASE = { 'Case Studies': 'case-studies', Blogs: 'blog', Solutions: 'solutions' };

export default function Insights() {
  const [filter, setFilter] = useState('All');
  const all = useMemo(() => [...C.caseStudies, ...C.blog, ...C.solutions], []);
  const shown = filter === 'All' ? all : all.filter(p => p.category === filter);
  return (
    <>
      <FrameHero
        eyebrow="Insights"
        title="Thought Leadership & Resources"
        intro="Stay ahead with our latest insights on technology trends, case studies, and digital solutions."
        links={[
          { to: '/case-studies', label: 'Case Studies' },
          { to: '/blog', label: 'Blog' },
          { to: '/solutions', label: 'Solutions' },
        ]}
      />
      <section className="sec light">
        <div className="wrap">
            <div className="filters" role="tablist" aria-label="Filter insights">
              {C.insightsFilters.map(f => (
                <button key={f.key} role="tab" aria-selected={filter === f.key} className={`filter ${filter === f.key ? 'is-on' : ''}`} onClick={() => setFilter(f.key)}>
                  {f.icon && <Icon name={f.icon} />}
                  {f.label}
                </button>
              ))}
            </div>
            <div className="listing listing--fade" key={filter}>
              {shown.map(p => (
                <PostCard key={p.category + p.slug} p={p} base={BASE[p.category]} tags={0} showCategory />
              ))}
            </div>
        </div>
      </section>
    </>
  );
}
