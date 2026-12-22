import { ArrowUpRight, Clock } from 'lucide-react';
import { Crumb, Icon } from '../components/ui.jsx';
import { ContactForm } from './Forms.jsx';
import { HeroShapes } from '../components/HeroShapes.jsx';

const MAP =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d24076.83!2d-73.2831!3d41.4201!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89e7f4a3d6b0c3b1%3A0x5a7a1c0e8b9d4f2e!2sSandy%20Hook%2C%20CT%2006482!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus';
const MAP_LINK = 'https://www.google.com/maps/search/?api=1&query=15+Toddy+Hill+Rd+Sandy+Hook+CT+06482';

const WAYS = [
  { icon: 'ph-envelope', title: 'Email us', note: "We'll respond within 24 hours", link: 'hello@apptomate.co', href: 'mailto:hello@apptomate.co' },
  { icon: 'ph-phone', title: 'Call us', note: 'Mon - Fri, 9:00 AM - 6:00 PM EST', link: '+1 415-366-2152', href: 'tel:+14153662152' },
  { icon: 'ph-pin', title: 'Visit us', note: '15 Toddy Hill Rd, Sandy Hook, CT 06482, USA', link: 'Open in Google Maps', href: MAP_LINK, external: true },
];

/** Original illustration: two chat bubbles in conversation, a paper plane on a dashed path, and the
 *  Apptomate loop in a badge, on a soft rose blob. Gentle loops: the plane floats, the dots type. */
function ContactArt() {
  return (
    <svg className="ct-art" viewBox="0 0 420 300" role="img" aria-label="Two chat bubbles and a paper plane, a message on its way">
      <defs>
        <linearGradient id="ctB1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FF4D6A" /><stop offset="1" stopColor="#E0102F" /></linearGradient>
        <linearGradient id="ctB2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFFFFF" /><stop offset="1" stopColor="#FCE9EA" /></linearGradient>
        <linearGradient id="ctP" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FF6A82" /><stop offset="1" stopColor="#FF173D" /></linearGradient>
        <filter id="ctSh" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="0" dy="10" stdDeviation="10" floodColor="#C8102E" floodOpacity=".16" /></filter>
      </defs>
      <path className="ct-blob" d="M58 190c-22-48 10-104 66-118 40-10 62 12 104 4 52-10 104 6 120 54 18 52-14 100-70 112-46 10-74-10-118-4-50 6-84-6-102-48z" fill="#F9DEDF" opacity=".7" />
      <circle cx="96" cy="88" r="7" fill="#F9DEDF" /><circle cx="330" cy="236" r="5" fill="#F9DEDF" /><circle cx="214" cy="58" r="4" fill="#FFB3C0" />
      <path className="ct-trail" d="M170 118c26-46 84-60 120-40" fill="none" stroke="#FF8FA1" strokeWidth="2" strokeDasharray="5 7" strokeLinecap="round" />
      <g className="ct-plane">
        <path d="M292 68l70-30-26 70-14-24z" fill="url(#ctP)" />
        <path d="M322 84l40-46-50 38z" fill="#C8102E" opacity=".55" />
      </g>
      <g className="ct-b2" filter="url(#ctSh)">
        <path d="M150 128h120a28 28 0 0 1 28 28v30a28 28 0 0 1-28 28h-62l-30 22 6-22h-34a28 28 0 0 1-28-28v-30a28 28 0 0 1 28-28z" fill="url(#ctB2)" />
        <g className="ct-dots" fill="#FF173D">
          <circle cx="186" cy="171" r="6" /><circle cx="210" cy="171" r="6" /><circle cx="234" cy="171" r="6" />
        </g>
      </g>
      <g className="ct-b1" filter="url(#ctSh)">
        <path d="M70 168h66a22 22 0 0 1 22 22v18a22 22 0 0 1-22 22h-36l-18 16 3-16h-15a22 22 0 0 1-22-22v-18a22 22 0 0 1 22-22z" fill="url(#ctB1)" />
        <rect x="80" y="186" width="44" height="6" rx="3" fill="#fff" opacity=".9" /><rect x="80" y="200" width="28" height="6" rx="3" fill="#fff" opacity=".6" />
      </g>
      <g className="ct-badge" filter="url(#ctSh)">
        <circle cx="330" cy="168" r="30" fill="#fff" />
        <g transform="translate(314 152)" color="#0b0b0c"><svg width="32" height="32" viewBox="0 0 32 32" fill="none"><path d="M16 5.5A10.5 10.5 0 1 0 26.5 16" stroke="currentColor" strokeWidth="5.2" strokeLinecap="round" /><circle cx="24.6" cy="7.4" r="4.2" fill="#FF173D" /></svg></g>
      </g>
    </svg>
  );
}

export default function Contact() {
  return (
    <>
      <section className="sec light ct">
        <HeroShapes variant="contact" />
        <div className="wrap ct-grid">
          <div className="ct-copy">
            <Crumb current="Contact Us" />
            <h1 className="ct-title">Have a project in mind?<br /><span>Let&apos;s talk about it</span>.</h1>
            <p className="ct-intro">Our onshore team reads every message. Tell us what you&apos;re building or fixing, and an engineer will get back to you with next steps.</p>
            <ContactArt />
          </div>
          <div className="ct-card">
            <ContactForm />
            <p className="ct-note"><Clock size={15} aria-hidden="true" /><span>We typically respond within <b>24 hours</b>.</span></p>
          </div>
        </div>
      </section>

      <section className="sec light ct-ways-sec">
        <div className="wrap">
          <h2 className="ct-ways-title">Prefer to call or visit? <span>Here&apos;s how.</span></h2>
          <p className="ct-ways-intro">We&apos;re available during business hours. Pick whatever is easiest for you.</p>
          <ul className="ct-ways">
            {WAYS.map((w, i) => (
              <li key={w.title} className="ct-way" data-reveal style={{ '--d': `${i * 80}ms` }}>
                <span className="ct-way-ico"><Icon name={w.icon} className="ph" /></span>
                <h3 className="ct-way-title">{w.title}</h3>
                <p className="ct-way-note">{w.note}</p>
                <a className="ct-way-link" href={w.href} {...(w.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                  {w.link}{w.external && <ArrowUpRight size={14} aria-hidden="true" />}
                </a>
              </li>
            ))}
          </ul>
          <div className="map-frame ct-map">
            <iframe title="Apptomate location" src={MAP} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </div>
        </div>
      </section>
    </>
  );
}

