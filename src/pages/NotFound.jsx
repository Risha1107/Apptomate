import { Btn, Eyebrow } from '../components/ui.jsx';

/** Unknown routes: a plain 404 with the two most useful ways out. */
export default function NotFound() {
  return (
    <section className="hero nf">
      <div className="wrap">
        <div className="hero-body">
          <Eyebrow className="hero-label">Error 404</Eyebrow>
          <h1 className="h1 hero-title">Page not found.</h1>
          <div className="hero-side">
            <p className="lead">The page you were looking for has moved or never existed. Here are the best ways back in.</p>
            <div className="btn-row">
              <Btn to="/services">Explore Services</Btn>
              <Btn to="/contact" variant="ghost">Contact Us</Btn>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
