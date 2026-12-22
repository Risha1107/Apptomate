import { useState } from 'react';
import { FileUp, Mail, MessagesSquare, PartyPopper, Search, ShieldCheck } from 'lucide-react';
import { C } from '../lib/content.js';
import { Crumb, Icon, SectionHead } from '../components/ui.jsx';
import { CareersForm } from './Forms.jsx';
import teamArt from '../assets/careers-team.webp';
import { HeroShapes } from '../components/HeroShapes.jsx';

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

const STEP_ICONS = [FileUp, ShieldCheck, Search, Mail, MessagesSquare, PartyPopper];

/** Hiring process as a horizontal stepper. On scroll in, the rail fills and each node pops in turn;
 *  a pulse then travels the rail on a loop. Hovering or focusing a step lifts it, swaps its number for
 *  an icon, fills the rail up to it and quiets the other steps. */
function HiringSteps({ list }) {
  const [at, setAt] = useState(-1);
  const last = list.length - 1;
  return (
    <ol className={`hp ${at >= 0 ? 'is-pointing' : ''}`} data-reveal style={{ '--upto': at >= 0 ? at / last : 1 }} onPointerLeave={() => setAt(-1)}>
      <li className="hp-rail" aria-hidden="true"><span /><i /></li>
      {list.map((s, i) => {
        const Ico = STEP_ICONS[i] || FileUp;
        return (
          <li key={s.title} className={`hp-step ${at === i ? 'is-at' : ''}`} style={{ '--i': i }} tabIndex={0}
            onPointerEnter={() => setAt(i)} onFocus={() => setAt(i)} onBlur={() => setAt(-1)}>
            <span className="hp-node">
              <span className="hp-num">{String(i + 1).padStart(2, '0')}</span>
              <span className="hp-ico" aria-hidden="true"><Ico size={22} strokeWidth={2} /></span>
            </span>
            <h3 className="hp-title">{s.title}</h3>
            <p className="hp-text">{s.description}</p>
          </li>
        );
      })}
    </ol>
  );
}

export default function Careers() {
  return (
    <>
      <section className="sec light ct">
        <HeroShapes variant="careers" />
        <div className="wrap ct-grid">
          <div className="ct-copy">
            <Crumb current="Careers" />
            <h1 className="ct-title">Do the best work of your career.<br /><span>Build it with us</span>.</h1>
            <p className="ct-intro">We&apos;re always looking for curious engineers, designers, and problem solvers. Share your profile, and we&apos;ll reach out when a role fits your skills.</p>
            <img className="ct-art cr-art" src={teamArt} width="1080" height="811" alt="A team fitting puzzle pieces together, one of them placing the red piece" />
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
