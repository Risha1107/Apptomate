import { useMemo, useState } from 'react';
import { motion, LayoutGroup, AnimatePresence } from 'motion/react';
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
          <LayoutGroup>
            <div className="filters" role="tablist" aria-label="Filter insights">
              {C.insightsFilters.map(f => (
                <button key={f.key} role="tab" aria-selected={filter === f.key} className={`filter ${filter === f.key ? 'is-on' : ''}`} onClick={() => setFilter(f.key)}>
                  {filter === f.key && <motion.span layoutId="filter-bg" className="filter-bg" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />}
                  {f.icon && <Icon name={f.icon} />}
                  {f.label}
                </button>
              ))}
            </div>
            <motion.div layout className="listing listing--feature">
              <AnimatePresence mode="popLayout">
                {shown.map(p => (
                  <motion.div
                    key={p.category + p.slug}
                    layout
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.45, ease: [0.2, 0.7, 0.1, 1] }}
                  >
                    <PostCard p={p} base={BASE[p.category]} tags={0} showCategory />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          </LayoutGroup>
        </div>
      </section>
    </>
  );
}
