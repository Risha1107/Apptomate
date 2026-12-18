import { ArrowUpRight } from 'lucide-react';
import { Btn, Card, Icon } from '../components/ui.jsx';
import { FX } from '../components/fx.jsx';
import { Hero } from '../components/Hero.jsx';
import { ContactForm } from './Forms.jsx';

const MAP =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d24076.83!2d-73.2831!3d41.4201!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89e7f4a3d6b0c3b1%3A0x5a7a1c0e8b9d4f2e!2sSandy%20Hook%2C%20CT%2006482!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus';

const LINES = [
  { k: 'Email Us', icon: 'ph-envelope', v: 'hello@apptomate.co', note: <>We&apos;ll respond within 24 hours</>, href: 'mailto:hello@apptomate.co' },
  { k: 'Call Us', icon: 'ph-phone', v: '+1 415-366-2152', note: <><Icon name="ph-clock" width={15} height={15} />Mon - Fri, 9:00 AM - 6:00 PM EST</>, href: 'tel:+14153662152' },
  { k: 'Visit Us', icon: 'ph-pin', v: '15 Toddy Hill Rd, Sandy Hook, CT 06482, USA', note: 'Apptomate Digital Software Services' },
];

export default function Contact() {
  return (
    <>
      <Hero
        fx={FX.contact()}
        eyebrow="Contact Us"
        title="Let's Start a Conversation"
        intro="Ready to transform your business? Get in touch with our experts to discuss your next project."
        actions={
          <>
            <Btn href="mailto:hello@apptomate.co">Email Us</Btn>
            <Btn href="tel:+14153662152" variant="ghost">Call Us</Btn>
          </>
        }
      />
      <section className="sec light sec--contact">
        <div className="wrap form-wrap">
          <Card className="form-card">
            <h2 className="h2">Send Us a Message</h2>
            <p className="body">Fill out the form below and we&apos;ll get back to you as soon as possible.</p>
            <ContactForm />
          </Card>
          <div className="form-side">
            <ul className="clines clines--side">
              {LINES.map((c, i) => {
                const T = c.href ? 'a' : 'div';
                return (
                  <li key={c.k} className="cline" style={{ '--i': i }}>
                    <T className="cline-in" {...(c.href ? { href: c.href } : {})}>
                      <span className="cline-k">
                        <Icon name={c.icon} className="ph cline-icon" />
                        <h2 className="cline-label">{c.k}</h2>
                      </span>
                      <strong className={`cline-v ${c.href ? '' : 'cline-v--addr'}`}><span>{c.v}</span></strong>
                      <span className="cline-note">{c.note}</span>
                      {c.href && <span className="cline-go" aria-hidden="true"><ArrowUpRight size={20} /></span>}
                    </T>
                  </li>
                );
              })}
            </ul>
            <div className="map-frame">
              <iframe title="Apptomate Location" src={MAP} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
