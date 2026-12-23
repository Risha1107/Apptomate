import { LEGAL } from '../lib/content.js';

// Banner photos (Unsplash): documents being signed; scales of justice for the terms.
const PHOTO = id => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=2000&q=75`;
const BANNER = {
  privacy: PHOTO('1450101499163-c8848c66ca85'),
  terms: PHOTO('1589829545856-d10d557cf95f'),
  cookies: PHOTO('1450101499163-c8848c66ca85'),
};

// Legal text captured from the live pages; only markup was cleaned.
export default function Legal({ doc }) {
  const html = LEGAL[doc];
  const title = (html.match(/<h1>(.*?)<\/h1>/) || [])[1] || '';
  const updated = (html.match(/<h1>.*?<\/h1>\s*<p>(.*?)<\/p>/) || [])[1] || '';
  const body = html.replace(/^.*?<h1>.*?<\/h1>\s*<p>.*?<\/p>/s, '');
  return (
    <>
      <section className="lg-hero" style={{ '--lg-bg': `url("${BANNER[doc] || BANNER.privacy}")` }}>
        <div className="wrap lg-hero-in" data-enter>
          <p className="lg-eyebrow">Legal</p>
          <h1 className="lg-title">{title}</h1>
          {updated && <p className="lg-updated">{updated}</p>}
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
