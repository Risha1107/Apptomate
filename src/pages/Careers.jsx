import { ShieldCheck } from 'lucide-react';
import { C } from '../lib/content.js';
import { Icon, SectionHead } from '../components/ui.jsx';
import { CareersForm } from './Forms.jsx';

// Same steps as before, written as a short title and one line each.
const STEPS = [
  { title: 'Apply in one step', description: 'Send your profile and resume together in a single form.' },
  { title: 'Stored securely', description: 'Your resume is stored safely and securely with us.' },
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

/** Original illustration: a person climbing rising steps toward a flag at the top, with a briefcase badge
 *  and the Apptomate loop, on a soft rose blob. Gentle looping motion; still with reduced motion. */
function CareersArt() {
  return (
    <svg className="ct-art" viewBox="0 0 420 300" role="img" aria-label="A person climbing steps toward a flag, a career growing step by step">
      <defs>
        <linearGradient id="crStep" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFFFFF" /><stop offset="1" stopColor="#FBE3E5" /></linearGradient>
        <linearGradient id="crTop" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FF4D6A" /><stop offset="1" stopColor="#E0102F" /></linearGradient>
        <filter id="crSh" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="0" dy="10" stdDeviation="10" floodColor="#C8102E" floodOpacity=".16" /></filter>
      </defs>
      <path d="M50 200c-20-52 16-110 76-120 44-8 66 16 108 8 54-10 104 8 118 58 14 54-22 96-78 104-48 7-74-14-118-8-48 6-88-2-106-42z" fill="#F9DEDF" opacity=".7" />
      <circle cx="78" cy="74" r="7" fill="#F9DEDF" /><circle cx="370" cy="226" r="5" fill="#F9DEDF" /><circle cx="214" cy="44" r="4" fill="#FFB3C0" />
      <g filter="url(#crSh)">
        <rect x="96" y="214" width="64" height="44" rx="8" fill="url(#crStep)" />
        <rect x="160" y="178" width="64" height="80" rx="8" fill="url(#crStep)" />
        <rect x="224" y="142" width="64" height="116" rx="8" fill="url(#crStep)" />
        <rect x="288" y="106" width="64" height="152" rx="8" fill="url(#crTop)" />
      </g>
      <path d="M96 258h256" stroke="#F3C9CD" strokeWidth="2" strokeLinecap="round" />
      <path className="ct-trail" d="M118 200c30-20 50-30 74-50s50-34 76-50 44-26 60-30" fill="none" stroke="#FF8FA1" strokeWidth="2" strokeDasharray="5 7" strokeLinecap="round" />
      <g className="ct-plane">
        <path d="M322 106V52" stroke="#0b0b0c" strokeWidth="4" strokeLinecap="round" />
        <path d="M324 54h30l-8 10 8 10h-30z" fill="#FF173D" />
      </g>
      <g className="ct-b2">
        <circle cx="250" cy="104" r="10" fill="#0b0b0c" />
        <path d="M250 116c-8 0-12 6-12 12v10h24v-10c0-6-4-12-12-12z" fill="#FF173D" />
        <path d="M244 138l-6 4M256 138l8-6" stroke="#0b0b0c" strokeWidth="5" strokeLinecap="round" />
        <path d="M262 124l12-10" stroke="#0b0b0c" strokeWidth="4" strokeLinecap="round" />
      </g>
      <g className="ct-b1" filter="url(#crSh)">
        <circle cx="122" cy="150" r="26" fill="#fff" />
        <rect x="108" y="142" width="28" height="20" rx="4" fill="#FF173D" />
        <path d="M116 142v-4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v4" fill="none" stroke="#0b0b0c" strokeWidth="3" />
        <path d="M108 151h28" stroke="#fff" strokeWidth="2" opacity=".7" />
      </g>
      <g className="ct-badge" filter="url(#crSh)">
        <circle cx="392" cy="196" r="22" fill="#fff" />
        <g transform="translate(380 184)" color="#0b0b0c"><svg width="24" height="24" viewBox="0 0 32 32" fill="none"><path d="M16 5.5A10.5 10.5 0 1 0 26.5 16" stroke="currentColor" strokeWidth="5.2" strokeLinecap="round" /><circle cx="24.6" cy="7.4" r="4.2" fill="#FF173D" /></svg></g>
      </g>
    </svg>
  );
}

/** Hiring process as a horizontal stepper: a rail that fills left to right when it scrolls into view,
 *  numbered nodes that light up in turn, and a short title and line under each. */
function HiringSteps({ list }) {
  return (
    <ol className="hp" data-reveal>
      <li className="hp-rail" aria-hidden="true"><span /></li>
      {list.map((s, i) => (
        <li key={s.title} className="hp-step" style={{ '--i': i }}>
          <span className="hp-node">{String(i + 1).padStart(2, '0')}</span>
          <h3 className="hp-title">{s.title}</h3>
          <p className="hp-text">{s.description}</p>
        </li>
      ))}
    </ol>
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
          <HiringSteps list={STEPS} />
        </div>
      </section>
    </>
  );
}
