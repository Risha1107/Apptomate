import { FaFacebookF, FaLinkedinIn, FaXTwitter } from 'react-icons/fa6';
import { C } from '../lib/content.js';
import { useRoute } from '../lib/route.js';
import { Brand } from './Brand.jsx';
import { Btn } from './ui.jsx';

const SOCIAL_ICON = { LinkedIn: FaLinkedinIn, 'X (Twitter)': FaXTwitter, Facebook: FaFacebookF };

/* Pages that already close on their own call to action (or are the contact page) skip the footer button. */
const ownsCta = path => {
  const [, a, b] = path.split('/');
  if (path === '/' || a === 'contact' || a === 'about' || a === 'services' || a === 'industries') return true;
  if ((a === 'case-studies' || a === 'solutions') && !b) return true;
  return ['solutions', 'case-studies', 'blog'].includes(a) && !!b;
};

const HEAD = 'Let’s build something great together.';

/* Footer layout after HeartStamp: one large headline that lights up word by word as you scroll,
   a hairline, a wide "About" column and four link columns with bold headings, then a quiet bottom bar. */
export function Footer() {
  const { path } = useRoute();
  const f = C.footer;
  const words = HEAD.split(' ');
  return (
    <footer className="site-footer">
      <div className="foot-head">
        <div className="wrap">
          <p className="foot-headline" aria-label={HEAD}>
            {words.map((w, i) => <span key={i} className="fw" aria-hidden="true">{w}{i < words.length - 1 ? ' ' : ''}</span>)}
          </p>
          {!ownsCta(path) && <div className="foot-head-cta"><Btn to="/contact">Get in Touch</Btn></div>}
        </div>
      </div>

      <div className="wrap">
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
