import { ArrowUpRight } from 'lucide-react';
import { C, img } from '../lib/content.js';
import { outcomeOf } from '../lib/cases.js';
import { Eyebrow, TextLink } from './ui.jsx';

/*
 * Proof on the pages where buyers decide. Everything here is existing site content:
 * the matching case study, its own summary, and the first sentence of its "The Outcome" section.
 */

export function ProofSection({ cases, tone = 'light', services = false }) {
  const [cs, ...rest] = cases;
  if (!cs) return null;
  const to = `/case-studies/${cs.slug}`;
  const outcome = outcomeOf(cs);
  return (
    <section className={`sec ${tone} proof`}>
      <div className="wrap">
        <article className="proof-feature">
          <a className="proof-media" href={'#' + to} tabIndex={-1} aria-hidden="true">
            <img src={img(cs.image, 1200)} alt="" loading="lazy" decoding="async" />
          </a>
          <div className="proof-copy">
            <Eyebrow>Case Studies</Eyebrow>
            <p className="proof-tags">
              <span>{cs.industry}</span>
              <span>{cs.service}</span>
            </p>
            <h2 className="proof-title"><a href={'#' + to}>{cs.title}</a></h2>
            <p className="body">{cs.summary}</p>
            {outcome && (
              <div className="proof-outcome">
                <span className="proof-outcome-k">The Outcome</span>
                <p>{outcome}</p>
              </div>
            )}
            <TextLink to={to} accent>Read Case Study</TextLink>
          </div>
        </article>

        {rest.length > 0 && (
          <ul className="proof-more">
            {rest.map(r => (
              <li key={r.slug}>
                <a href={`#/case-studies/${r.slug}`}>
                  <span className="proof-more-t">{r.title}</span>
                  <span className="proof-more-m">{r.industry}</span>
                  <ArrowUpRight size={18} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        )}

        {services && (
          <nav className="proof-svcs" aria-label="Our Services">
            <p className="proof-svcs-k">Our Services</p>
            <ul>
              {C.servicesIndex.map(s => (
                <li key={s.title}>
                  <a href={'#' + s.link}>
                    <span>{s.title}</span>
                    <ArrowUpRight size={18} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>
    </section>
  );
}
