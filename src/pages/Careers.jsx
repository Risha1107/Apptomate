import { ShieldCheck } from 'lucide-react';
import { C } from '../lib/content.js';
import { Icon, SectionHead } from '../components/ui.jsx';
import { TimelineSection } from '../components/SectionLayouts.jsx';
import { CareersForm } from './Forms.jsx';

// Same steps as before, written as a short title and one line each.
const STEPS = [
  { title: 'Apply in one step', description: 'Send your profile and resume together in a single form.' },
  { title: 'Stored securely', description: 'Your resume is kept safe and only seen by our hiring team.' },
  { title: 'We review it', description: 'Our team reads your application and looks at your experience.' },
  { title: 'We reach out', description: 'When a role matches your skills, we get in touch with you.' },
  { title: 'Interview', description: 'Talk with us about your background, then a technical discussion.' },
  { title: 'Welcome aboard', description: 'You join the Apptomate team and start building with us.' },
];

// One supporting line per benefit in content.json, same meaning as the label.
const OFFER_NOTE = {
  'Competitive compensation': 'Pay that reflects your skills and the impact you make.',
  'Health & wellness benefits': 'Benefits that support your health and wellbeing.',
  'Flexible work arrangements': 'Work in the way and the hours that suit you best.',
  'Professional development': 'Time and support to keep learning and growing.',
  'Work with cutting-edge tech': 'Build with modern tools, platforms, and practices.',
  'Global project exposure': 'Projects for clients across industries and regions.',
  'Collaborative team culture': 'Teammates who share what they know and help each other.',
};

/** Original illustration: a resume card being approved, a rising growth path, and the Apptomate loop
 *  in a badge, on a soft rose blob. Gentle looping motion; still with reduced motion. */
function CareersArt() {
  return (
    <svg className="ct-art" viewBox="0 0 420 300" role="img" aria-label="A resume card with a check mark and a rising path, a career taking off">
      <defs>
        <linearGradient id="crCard" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFFFFF" /><stop offset="1" stopColor="#FCE9EA" /></linearGradient>
        <linearGradient id="crRed" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FF4D6A" /><stop offset="1" stopColor="#E0102F" /></linearGradient>
        <filter id="crSh" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="0" dy="10" stdDeviation="10" floodColor="#C8102E" floodOpacity=".16" /></filter>
      </defs>
      <path d="M62 196c-24-50 12-108 70-120 42-9 64 14 106 6 54-10 102 8 116 56 16 54-18 98-74 108-48 9-74-12-118-6-48 6-82-4-100-44z" fill="#F9DEDF" opacity=".7" />
      <circle cx="92" cy="84" r="7" fill="#F9DEDF" /><circle cx="342" cy="240" r="5" fill="#F9DEDF" /><circle cx="226" cy="52" r="4" fill="#FFB3C0" />
      <path className="ct-trail" d="M96 238c46-8 70-40 110-60s70-12 104-62 52-64 52-64" fill="none" stroke="#FF8FA1" strokeWidth="2" strokeDasharray="5 7" strokeLinecap="round" />
      <g className="ct-plane"><path d="M352 40l18 4-6 17-4-8-8-13z" fill="url(#crRed)" /></g>
      <g className="ct-b2" filter="url(#crSh)">
        <rect x="126" y="92" width="150" height="176" rx="18" fill="url(#crCard)" />
        <circle cx="164" cy="132" r="18" fill="#F9DEDF" /><circle cx="164" cy="126" r="7" fill="#FF8FA1" /><path d="M151 144a13 10 0 0 1 26 0z" fill="#FF8FA1" />
        <rect x="192" y="120" width="62" height="8" rx="4" fill="#0b0b0c" opacity=".8" /><rect x="192" y="136" width="44" height="6" rx="3" fill="#0b0b0c" opacity=".3" />
        <rect x="146" y="172" width="108" height="6" rx="3" fill="#0b0b0c" opacity=".18" /><rect x="146" y="188" width="92" height="6" rx="3" fill="#0b0b0c" opacity=".18" />
        <rect x="146" y="204" width="100" height="6" rx="3" fill="#0b0b0c" opacity=".18" />
        <g className="ct-dots" fill="#FF173D"><circle cx="150" cy="240" r="4" /><circle cx="164" cy="240" r="4" /><circle cx="178" cy="240" r="4" /></g>
      </g>
      <g className="ct-b1" filter="url(#crSh)">
        <circle cx="270" cy="236" r="28" fill="url(#crRed)" />
        <path d="M258 236l9 9 16-18" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <g className="ct-badge" filter="url(#crSh)">
        <circle cx="86" cy="164" r="28" fill="#fff" />
        <g transform="translate(71 149)" color="#0b0b0c"><svg width="30" height="30" viewBox="0 0 32 32" fill="none"><path d="M16 5.5A10.5 10.5 0 1 0 26.5 16" stroke="currentColor" strokeWidth="5.2" strokeLinecap="round" /><circle cx="24.6" cy="7.4" r="4.2" fill="#FF173D" /></svg></g>
      </g>
    </svg>
  );
}

export default function Careers() {
  return (
    <>
      <section className="sec light ct">
        <div className="wrap ct-grid">
          <div className="ct-copy">
            <p className="vh-eyebrow"><span>Careers</span></p>
            <h1 className="ct-title">Do the best work of your career.<br /><span>Build it with us</span>.</h1>
            <p className="ct-intro">We&apos;re always looking for curious engineers, designers, and problem solvers. Share your profile, and we&apos;ll reach out when a role fits your skills.</p>
            <CareersArt />
          </div>
          <div className="ct-card">
            <CareersForm />
            <p className="ct-note"><ShieldCheck size={15} aria-hidden="true" /><span>Your profile and resume are sent together and <b>stored securely</b>.</span></p>
          </div>
        </div>
      </section>

      <section className="sec light ct-ways-sec">
        <div className="wrap">
          <h2 className="ct-ways-title">Why join Apptomate? <span>Here&apos;s what you get.</span></h2>
          <p className="ct-ways-intro">Help shape what technology does next, in a team that values new ideas, constant learning, and room to grow. You&apos;ll take on challenging projects across many industries, work with talented people around the world, and grow your career with a team that backs you.</p>
          <ul className="ct-ways ct-ways--offer">
            {C.careers.offer.map((o, i) => (
              <li key={o.text} className="ct-way" data-reveal style={{ '--d': `${(i % 4) * 70}ms` }}>
                <span className="ct-way-ico"><Icon name={o.icon} /></span>
                <h3 className="ct-way-title">{o.text}</h3>
                <p className="ct-way-note">{OFFER_NOTE[o.text]}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sec light sec--flow">
        <div className="flow-bg" aria-hidden="true">
          <span className="flow-dots" />
          <span className="flow-orb flow-orb--a" />
          <span className="flow-orb flow-orb--b" />
        </div>
        <div className="wrap">
          <SectionHead variant="center" eyebrow="Hiring Process" title="From Application to Welcome Aboard" intro="Six clear steps, so you always know where you stand." />
          <TimelineSection list={STEPS} vertical />
        </div>
      </section>
    </>
  );
}
