import { C } from '../lib/content.js';
import { Hero } from '../components/Hero.jsx';
import HostWithTheBest from '../sections/host-with-the-best/App.jsx';
import '../sections/host-with-the-best/style.css';
import { CtaBlock } from './Home.jsx';

export default function ServicesIndex() {
  return (
    <>
      <Hero
        bg="lines"
        mark={false}
        eyebrow="Our Services"
        title="Technology Solutions That Drive Growth"
        intro="Comprehensive digital engineering, AI, cloud, and engineering services to transform your business."
      />
      <div className="host-with-the-best-root">
        <HostWithTheBest
          title="Our Services"
          intro="End-to-end technology services that transform your business and keep it growing."
          cta={{ to: '/contact', label: 'Talk to Our Experts' }}
          items={C.servicesIndex.map(s => ({ icon: s.icon, title: s.title, text: s.description, keys: s.subServices, link: s.link }))}
        />
      </div>
      <CtaBlock title="Ready to Transform Your Business?" text="Let's discuss how our services can help you achieve your digital goals." cta="Talk to Our Experts" />
    </>
  );
}
