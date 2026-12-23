import { FaFacebookF, FaLinkedinIn, FaXTwitter } from 'react-icons/fa6';
import { C } from '../lib/content.js';
import { useLayoutEffect, useRef, useState } from 'react';
import { Brand } from './Brand.jsx';

const SOCIAL_ICON = { LinkedIn: FaLinkedinIn, 'X (Twitter)': FaXTwitter, Facebook: FaFacebookF };

/** The company name set edge to edge under the link columns, in a tone just above the footer black.
 *  The SVG viewBox is fitted to the text's own box, so it always spans the full width exactly. */
function FootName() {
  const ref = useRef(null);
  const [box, setBox] = useState('0 0 1000 200');
  useLayoutEffect(() => {
    const fit = () => {
      const b = ref.current?.getBBox();
      if (b && b.width) setBox(`${b.x} ${b.y + b.height * 0.2} ${b.width} ${b.height * 0.8}`);
    };
    fit();
    document.fonts?.ready.then(fit);
  }, []);
  return (
    <svg className="foot-name" viewBox={box} preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">
      <text ref={ref} x="0" y="0">apptomate</text>
    </svg>
  );
}

/* Footer layout after HeartStamp: a wide "About" column and four link columns with bold headings,
   then a quiet bottom bar. */
export function Footer() {
  const f = C.footer;
  const inds = [...f.industries, { label: 'View All Industries', path: '/industries' }];
  const half = Math.ceil(inds.length / 2);
  const links = list => list.map(l => <li key={l.label}><a href={'#' + l.path}>{l.label}</a></li>);
  return (
    <footer className="site-footer of">
      <div id="foot-cta" />
      <div className="wrap foot-main">
        <div className="of-grid">
          <div className="of-brand">
            <Brand />
            <p>Transforming businesses through modern engineering, AI innovation, and cloud scalability.</p>
            <address>
              <a href="mailto:hello@apptomate.co">hello@apptomate.co</a>
              <a href="tel:+14153662152">+1 415-366-2152</a>
              <span>15 Toddy Hill Rd, Sandy Hook, CT 06482</span>
            </address>
            <div className="socials">
              {f.social.map(s => {
                const I = SOCIAL_ICON[s.label];
                return (
                  <a key={s.label} href={s.link} target="_blank" rel="noopener noreferrer" aria-label={s.label}>
                    <I size={15} />
                  </a>
                );
              })}
            </div>
          </div>
          <nav className="of-col" aria-label="Company">
            <h4>Company</h4>
            <ul>{links(f.company)}</ul>
          </nav>
          <nav className="of-col" aria-label="Services">
            <h4>Services</h4>
            <ul>{links([...f.services, { label: 'View All Services', path: '/services' }])}</ul>
          </nav>
          <nav className="of-col of-col--wide" aria-label="Industries">
            <h4>Industries</h4>
            <div className="of-split">
              <ul>{links(inds.slice(0, half))}</ul>
              <ul>{links(inds.slice(half))}</ul>
            </div>
          </nav>
        </div>
        <FootName />
        <div className="of-bottom">
          <span>© 2026 Apptomate Digital Software Services Pvt Ltd. All rights reserved.</span>
          <ul>
            <li><a href="#/privacy">Privacy Policy</a></li>
            <li><a href="#/terms">Terms of Service</a></li>
            <li><a href="#/cookies">Cookies Policy</a></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
