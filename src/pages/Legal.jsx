import { LEGAL } from '../lib/content.js';

// Legal text captured from the live pages; only markup was cleaned.
export default function Legal({ doc }) {
  const html = LEGAL[doc];
  const title = (html.match(/<h1>(.*?)<\/h1>/) || [])[1] || '';
  const updated = (html.match(/<h1>.*?<\/h1>\s*<p>(.*?)<\/p>/) || [])[1] || '';
  const body = html.replace(/^.*?<h1>.*?<\/h1>\s*<p>.*?<\/p>/s, '');
  return (
    <>
      <section className="hero hero--short" style={{ minHeight: '62svh' }}>
        <div className="hero-scrim" />
        <div className="wrap">
          <div className="hero-body" data-enter>
            <p className="eyebrow">Legal</p>
            <h1 className="h1 hero-title">{title}</h1>
            <p className="mono" style={{ gridColumn: '1 / -1', color: 'var(--on-dark-3)' }}>{updated}</p>
          </div>
        </div>
      </section>
      <section className="sec light">
        <div className="wrap legal">
          <div className="legal-body" dangerouslySetInnerHTML={{ __html: body }} />
        </div>
      </section>
    </>
  );
}
