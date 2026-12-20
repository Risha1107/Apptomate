import { useRef } from 'react';
import ParticleText from '../components/ParticleText.jsx';
import { Btn, Eyebrow, Heading } from '../components/ui.jsx';

/** Unknown routes: a "404" that assembles from scattered pieces, plus the two most useful ways out. */
export default function NotFound() {
  const host = useRef(null);
  const stage = useRef(null);
  return (
    <section className="nf dark" ref={host}>
      <ParticleText text="404" host={host} stage={stage} />
      <div className="wrap nf-wrap">
        <div className="nf-stage" ref={stage} />
        <div className="nf-copy">
          <div className="nf-head">
            <Eyebrow>Error 404</Eyebrow>
            <Heading text="Page not found." tag="h1" className="h1 nf-title" trigger="load" delay={55} />
          </div>
          <div className="nf-side">
            <p className="lead">The page you were looking for has moved or never existed. Here are the best ways back in.</p>
            <div className="nf-actions">
              <Btn to="/services">Explore Services</Btn>
              <Btn to="/contact" variant="ghost">Contact Us</Btn>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
