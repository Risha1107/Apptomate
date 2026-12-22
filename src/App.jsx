import { ScrollFx } from './components/ScrollFx.jsx';
import { Component, Suspense, lazy, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { RouterProvider } from './lib/router.jsx';
import { useRoute } from './lib/route.js';
import { C, titleFor } from './lib/content.js';
import { Header } from './components/Header.jsx';
import { Footer } from './components/Footer.jsx';
import { BrandMark } from './components/Brand.jsx';
import ClickSpark from './rb/ClickSpark/ClickSpark.jsx';
// Pages load as separate chunks; all of them are fetched in the background once the first page is up.
function lazyPage(load, name = 'default') {
  let promise;
  const get = () => (promise ||= load().then(m => ({ default: m[name] })));
  const Page = lazy(get);
  Page.preload = get;
  return Page;
}
const Home = lazyPage(() => import('./pages/Home.jsx'));
const About = lazyPage(() => import('./pages/About.jsx'));
const ServicesIndex = lazyPage(() => import('./pages/ServicesIndex.jsx'));
const ServiceDetail = lazyPage(() => import('./pages/ServiceDetail.jsx'));
const IndustriesIndex = lazyPage(() => import('./pages/IndustriesIndex.jsx'));
const IndustryDetail = lazyPage(() => import('./pages/IndustryDetail.jsx'));
const SolutionsIndex = lazyPage(() => import('./pages/Listings.jsx'), 'SolutionsIndex');
const CaseStudiesIndex = lazyPage(() => import('./pages/Listings.jsx'), 'CaseStudiesIndex');
const BlogIndex = lazyPage(() => import('./pages/Listings.jsx'), 'BlogIndex');
const Article = lazyPage(() => import('./pages/Article.jsx'));
const Insights = lazyPage(() => import('./pages/Insights.jsx'));
const Careers = lazyPage(() => import('./pages/Careers.jsx'));
const Contact = lazyPage(() => import('./pages/Contact.jsx'));
const Legal = lazyPage(() => import('./pages/Legal.jsx'));
const NotFound = lazyPage(() => import('./pages/NotFound.jsx'));
const PAGES = [Home, About, ServicesIndex, ServiceDetail, IndustriesIndex, IndustryDetail, SolutionsIndex, CaseStudiesIndex, BlogIndex, Article, Insights, Careers, Contact, Legal, NotFound];

// Keeps one broken section from blanking the whole site; resets on navigation because <main> is keyed by path.
class PageErrorBoundary extends Component {
  state = { error: null };
  static getDerivedStateFromError(error) { return { error }; }
  componentDidCatch(error, info) { console.error(error, info.componentStack); }
  render() {
    if (!this.state.error) return this.props.children;
    return (
      <section className="sec dark page-error">
        <div className="wrap">
          <h1 className="h2">This page could not be displayed.</h1>
          <p className="lead">Please reload and try again.</p>
          <button type="button" className="btn" onClick={() => window.location.reload()}>Reload</button>
        </div>
      </section>
    );
  }
}

// Mounted after the page's content, so ScrollTrigger measures the real layout.
function PageReady() {
  useEffect(() => {
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 120);
    return () => window.clearTimeout(id);
  }, []);
  return null;
}

gsap.registerPlugin(ScrollTrigger);

function Page() {
  const { path } = useRoute();
  const first = useRef(true);
  const [, a, b] = path.split('/');
  let page;
  if (path === '/') page = <Home />;
  else if (a === 'about' && !b) page = <About />;
  else if (a === 'services' && !b) page = <ServicesIndex />;
  else if (a === 'services' && C.services[b]) page = <ServiceDetail slug={b} />;
  else if (a === 'industries' && !b) page = <IndustriesIndex />;
  else if (a === 'industries' && C.industries[b]) page = <IndustryDetail slug={b} />;
  else if (a === 'solutions' && !b) page = <SolutionsIndex />;
  else if (a === 'case-studies' && !b) page = <CaseStudiesIndex />;
  else if (a === 'blog' && !b) page = <BlogIndex />;
  else if (['solutions', 'case-studies', 'blog'].includes(a) && b) page = <Article kind={a} slug={b} />;
  else if (a === 'insights' && !b) page = <Insights />;
  else if (a === 'careers' && !b) page = <Careers />;
  else if (a === 'contact' && !b) page = <Contact />;
  else if (['privacy', 'terms', 'cookies'].includes(a) && !b) page = <Legal doc={a} />;
  else page = <NotFound />;

  useEffect(() => {
    const t = titleFor(path);
    document.title = path === '/' ? 'Apptomate — Digital Engineering, AI & Cloud' : `${t} — Apptomate`;
    if (first.current) first.current = false;
    else document.getElementById('main')?.focus({ preventScroll: true });
  }, [path]);

  return (
    <main id="main" key={path} tabIndex={-1}>
      <PageErrorBoundary>
        <Suspense fallback={<div className="page-loading" aria-busy="true" />}>
          {page}
          <PageReady />
        </Suspense>
      </PageErrorBoundary>
    </main>
  );
}

function Preloader() {
  const [done, setDone] = useState(false);
  useEffect(() => {
    const id = window.setTimeout(() => setDone(true), 750);
    return () => window.clearTimeout(id);
  }, []);
  return (
    <div className={`preloader ${done ? 'is-done' : ''}`} aria-hidden="true">
      <div className="preloader-inner">
        <BrandMark />
        <div className="preloader-bar"><i /></div>
      </div>
    </div>
  );
}

export default function App() {
  useEffect(() => {
    const idle = window.requestIdleCallback || (fn => window.setTimeout(fn, 1500));
    const cancel = window.cancelIdleCallback || window.clearTimeout;
    const id = idle(() => PAGES.forEach(p => p.preload().catch(() => {})));
    return () => cancel(id);
  }, []);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const lenis = new Lenis({ lerp: 0.11, smoothWheel: true });
    window.__lenis = lenis;
    lenis.on('scroll', ScrollTrigger.update);
    const tick = t => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      window.__lenis = undefined;
    };
  }, []);

  return (
    <RouterProvider titleFor={titleFor}>
      <a className="skip-link" href="#main" onClick={e => { e.preventDefault(); document.getElementById('main')?.focus(); }}>Skip to content</a>
      <ClickSpark sparkColor="#FF173D" sparkSize={11} sparkRadius={22} sparkCount={9} duration={480} style={{ minHeight: '100vh' }}>
        <Header />
        <ScrollFx />
        <Page />
        <Footer />
      </ClickSpark>
      <Preloader />
    </RouterProvider>
  );
}
