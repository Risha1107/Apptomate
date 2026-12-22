import { useState } from 'react';
import { FileUp, Mail, MessagesSquare, PartyPopper, Search, ShieldCheck } from 'lucide-react';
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

/** One jigsaw piece path. tabs = [top, right, bottom, left]: 1 knob out, -1 knob in, 0 flat. */
function piece(x, y, s, tabs) {
  const pts = [[x, y], [x + s, y], [x + s, y + s], [x, y + s]];
  const normals = [[0, -1], [1, 0], [0, 1], [-1, 0]];
  const r = n => Math.round(n * 10) / 10;
  let d = `M${x} ${y}`;
  for (let i = 0; i < 4; i++) {
    const [ax, ay] = pts[i];
    const [bx, by] = pts[(i + 1) % 4];
    const at = t => [ax + (bx - ax) * t, ay + (by - ay) * t];
    const k = tabs[i] * s * 0.3;
    const [nx, ny] = normals[i];
    if (k) {
      const [p0x, p0y] = at(0.36);
      const [c1x, c1y] = at(0.16);
      const [c2x, c2y] = at(0.84);
      const [p3x, p3y] = at(0.64);
      d += ` L${r(p0x)} ${r(p0y)} C${r(c1x + nx * k)} ${r(c1y + ny * k)} ${r(c2x + nx * k)} ${r(c2y + ny * k)} ${r(p3x)} ${r(p3y)}`;
    }
    d += ` L${bx} ${by}`;
  }
  return `${d} Z`;
}

const S = 64;
const PX = 150;
const PY = 96;

/** Original line-art illustration: two people fitting a jigsaw together, the last red piece sliding
 *  into place at the top. Ink outlines on white, one red accent. Loops gently; still with reduced motion. */
function CareersArt() {
  const ink = '#0b0b0c';
  const line = { stroke: ink, strokeWidth: 2.4, strokeLinejoin: 'round', strokeLinecap: 'round' };
  return (
    <svg className="ct-art cp-art" viewBox="0 0 420 300" role="img" aria-label="Two people fitting a jigsaw puzzle together, placing the last red piece">
      <ellipse cx="214" cy="270" rx="176" ry="10" fill="#F9DEDF" />
      <circle cx="78" cy="70" r="5" fill="#F9DEDF" /><circle cx="368" cy="60" r="4" fill="#FFB3C0" /><circle cx="384" cy="196" r="6" fill="#F9DEDF" />

      {/* Puzzle: 2 x 3 grid of pieces; the top-right red piece slides into place */}
      <path d={piece(PX, PY, S, [0, 1, -1, 0])} fill="#fff" {...line} />
      <path d={piece(PX, PY + S, S, [1, -1, 1, 0])} fill="#fff" {...line} />
      <path d={piece(PX + S, PY + S, S, [-1, 0, -1, 1])} fill="#fff" {...line} />
      <path d={piece(PX, PY + 2 * S, S, [-1, 1, 0, 0])} fill="#fff" {...line} />
      <path d={piece(PX + S, PY + 2 * S, S, [1, 0, 0, -1])} fill={ink} {...line} />
      <g className="cp-fit"><path d={piece(PX + S, PY, S, [0, 0, 1, -1])} fill="#FF173D" {...line} /></g>
      <path className="cp-spark" d="M240 82l-4-9M256 79v-10M272 82l4-9" fill="none" stroke="#FF173D" strokeWidth="2.4" strokeLinecap="round" />

      {/* Left: person kneeling, steadying the puzzle */}
      <g className="cp-left">
        <path d="M120 214l22 14v34" fill="none" stroke={ink} strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M104 214l-4 48H80" fill="none" stroke={ink} strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M134 262h16M66 262h18" fill="none" {...line} strokeWidth="6" />
        <path d="M96 168q14-7 28 0l4 46H94z" fill="#fff" {...line} />
        <path d="M118 176q14 6 32 10M102 180q8 22 48 26" fill="none" {...line} />
        <circle cx="110" cy="150" r="11" fill="#fff" {...line} />
        <path d="M99 148a11 11 0 0 1 22 0q-5-6-11-5-6-1-11 5z" fill={ink} {...line} />
        <circle cx="115" cy="152" r="1.6" fill={ink} />
      </g>

      {/* Right: person standing, pushing the red piece in */}
      <g className="cp-right">
        <path d="M334 182l-6 80M348 182l6 80" fill="none" stroke={ink} strokeWidth="12" strokeLinecap="round" />
        <path d="M318 262h16M350 262h18" fill="none" {...line} strokeWidth="6" />
        <path d="M322 120q18-7 36 0l4 64h-44z" fill="#fff" {...line} />
        <g className="cp-arm"><path d="M328 128q-18 4-44 2M334 140q-20 8-50 6" fill="none" {...line} /></g>
        <circle cx="340" cy="100" r="12" fill="#fff" {...line} />
        <path d="M328 98a12 12 0 0 1 24 0q-4-9-12-9-8 0-12 9z" fill={ink} {...line} />
        <path d="M350 92q8 6 4 16" fill="none" {...line} />
        <circle cx="334" cy="102" r="1.6" fill={ink} />
      </g>
    </svg>
  );
}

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
