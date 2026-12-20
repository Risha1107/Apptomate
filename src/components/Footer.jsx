import { useRef } from 'react';
import { FaFacebookF, FaLinkedinIn, FaXTwitter } from 'react-icons/fa6';
import { C } from '../lib/content.js';
import { useRoute } from '../lib/route.js';
import { Brand } from './Brand.jsx';
import { Btn, Icon } from './ui.jsx';
import VariableProximity from '../rb/VariableProximity/VariableProximity.jsx';

const SOCIAL_ICON = { LinkedIn: FaLinkedinIn, 'X (Twitter)': FaXTwitter, Facebook: FaFacebookF };

/* Pages that already close on their own call to action (or are the contact page) skip the footer's repeat of it. */
const ownsCta = path => {
  const [, a, b] = path.split('/');
  if (path === '/' || a === 'contact' || a === 'about' || a === 'services' || a === 'industries') return true;
  if ((a === 'case-studies' || a === 'solutions') && !b) return true;
  return ['solutions', 'case-studies', 'blog'].includes(a) && !!b;
};

export function Footer() {
  const wordRef = useRef(null);
  const { path } = useRoute();
  const f = C.footer;
  return (
    <footer className="site-footer">
      <div className="wrap">
        {!ownsCta(path) && (
          <div className="foot-top">
            <div>
              <p className="h3">Ready to transform your business?</p>
              <p className="small mt-s">Let&apos;s build something great together.</p>
            </div>
            <Btn to="/contact">Get in Touch</Btn>
          </div>
        )}

        <div className="foot-grid">
          <div className="foot-col foot-brand">
            <Brand />
            <p>Transforming businesses through modern engineering, AI innovation, and cloud scalability.</p>
            <div className="foot-contact">
              <a href="mailto:hello@apptomate.co"><Icon name="ph-envelope" />hello@apptomate.co</a>
              <a href="tel:+14153662152"><Icon name="ph-phone" />+1 415-366-2152</a>
              <span><Icon name="ph-pin" />15 Toddy Hill Rd, Sandy Hook, CT 06482</span>
            </div>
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
          <div className="foot-col">
            <h4>Company</h4>
            <ul>{f.company.map(l => <li key={l.label}><a href={'#' + l.path}>{l.label}</a></li>)}</ul>
          </div>
          <div className="foot-col">
            <h4>Services</h4>
            <ul>
              {f.services.map(l => <li key={l.label}><a href={'#' + l.path}>{l.label}</a></li>)}
              <li><a href="#/services">View All Services →</a></li>
            </ul>
          </div>
          <div className="foot-col">
            <h4>Industries</h4>
            <ul className="cols-2">
              {f.industries.map(l => <li key={l.label}><a href={'#' + l.path}>{l.label}</a></li>)}
              <li><a href="#/industries">View All Industries →</a></li>
            </ul>
          </div>
        </div>

        <div className="foot-word" ref={wordRef} aria-hidden="true">
          <VariableProximity
            label="apptomate"
            className="variable-proximity"
            fromFontVariationSettings="'wght' 380, 'wdth' 80"
            toFontVariationSettings="'wght' 900, 'wdth' 125"
            containerRef={wordRef}
            radius={220}
            falloff="gaussian"
          />
        </div>

        <div className="foot-bottom">
          <span>© 2026 Apptomate Digital Software Services Pvt Ltd. All rights reserved.</span>
          <nav aria-label="Legal">
            <a href="#/privacy">Privacy Policy</a>
            <a href="#/terms">Terms of Service</a>
            <a href="#/cookies">Cookies Policy</a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
