import { FaFacebookF, FaLinkedinIn, FaXTwitter } from 'react-icons/fa6';
import { C } from '../lib/content.js';
import { Brand } from './Brand.jsx';

const SOCIAL_ICON = { LinkedIn: FaLinkedinIn, 'X (Twitter)': FaXTwitter, Facebook: FaFacebookF };

/* Footer layout after HeartStamp: a wide "About" column and four link columns with bold headings,
   then a quiet bottom bar. */
export function Footer() {
  const f = C.footer;
  return (
    <footer className="site-footer">
      <div className="wrap foot-main">
        <div className="foot-word" aria-hidden="true" data-reveal>
          <span className="foot-word-text">{'APPTOMATE'.split('').map((ch, i) => <b key={i} style={{ '--i': i }}>{ch}</b>)}</span>
        </div>
        <div className="foot-grid">
          <div className="foot-col foot-about">
            <h4>About Apptomate</h4>
            <p>Transforming businesses through modern engineering, AI innovation, and cloud scalability.</p>
            <address>
              <a href="mailto:hello@apptomate.co">hello@apptomate.co</a>
              <a href="tel:+14153662152">+1 415-366-2152</a>
              <span>15 Toddy Hill Rd, Sandy Hook, CT 06482</span>
            </address>
          </div>
          <div className="foot-col">
            <h4>Company</h4>
            <ul>{f.company.map(l => <li key={l.label}><a href={'#' + l.path}>{l.label}</a></li>)}</ul>
          </div>
          <div className="foot-col">
            <h4>Services</h4>
            <ul>
              {f.services.map(l => <li key={l.label}><a href={'#' + l.path}>{l.label}</a></li>)}
              <li><a href="#/services">View All Services</a></li>
            </ul>
          </div>
          <div className="foot-col">
            <h4>Industries</h4>
            <ul>
              {f.industries.map(l => <li key={l.label}><a href={'#' + l.path}>{l.label}</a></li>)}
              <li><a href="#/industries">View All Industries</a></li>
            </ul>
          </div>
          <div className="foot-col">
            <h4>The Small Print</h4>
            <ul>
              <li><a href="#/privacy">Privacy Policy</a></li>
              <li><a href="#/terms">Terms of Service</a></li>
              <li><a href="#/cookies">Cookies Policy</a></li>
            </ul>
          </div>
        </div>
      </div>

      <div className="foot-bottom">
        <div className="wrap">
          <Brand />
          <span>© 2026 Apptomate Digital Software Services Pvt Ltd. All rights reserved.</span>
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
      </div>
    </footer>
  );
}
