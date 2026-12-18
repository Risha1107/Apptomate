import { C } from '../lib/content.js';
import { FX } from '../components/fx.jsx';
import { Hero } from '../components/Hero.jsx';
import { Card, Eyebrow, Heading, IconTile, SectionHead } from '../components/ui.jsx';
import { TimelineSection } from '../components/SectionLayouts.jsx';
import { CareersForm } from './Forms.jsx';

const STEPS = [
  'Submit your profile and resume in one step',
  'Your resume is securely stored',
  'Our team reviews your application',
  'We reach out when opportunities match',
  'Interview and technical discussion',
  'Welcome to Apptomate!',
];

export default function Careers() {
  return (
    <>
      <Hero
        fx={FX.careers()}
        eyebrow="Careers"
        title="Join Our Team"
        intro="We are always looking for passionate engineers, designers, and innovators. Share your profile with us and our team will reach out when opportunities match your expertise."
      />
      <section className="sec light">
        <div className="wrap form-wrap">
          <Card className="form-card">
            <h2 className="h2">Share Your Profile</h2>
            <p className="body">Fill out the form and attach your resume — everything is submitted together in one step.</p>
            <CareersForm />
          </Card>
          <div className="form-side">
            <Eyebrow>Why Join Us</Eyebrow>
            <Heading text="Build the Future With Us" />
            <p className="body">Be part of a dynamic team that&apos;s shaping the future of technology. We offer a culture of innovation, learning, and growth where your ideas make an impact.</p>
            <p className="body">At Apptomate, you&apos;ll work on challenging projects across diverse industries, collaborate with talented professionals from around the world, and have the opportunity to grow your career in a supportive environment.</p>
            <h3 className="h3 mt-s">What We Offer</h3>
            <ul className="offer">
              {C.careers.offer.map(o => (
                <li key={o.text}><IconTile name={o.icon} />{o.text}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <section className="sec dark">
        <div className="wrap">
          <SectionHead title="Our Hiring Process" />
          <TimelineSection list={STEPS.map(s => ({ title: s }))} />
        </div>
      </section>
    </>
  );
}
