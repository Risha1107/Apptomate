import { Icon } from '../../components/ui.jsx';

/* Intro + four feature cards over a line globe, adapted from the 21st.dev "Host with the best"
   section (wordpress.com capture): same layout, spacing and card rhythm, filled with Apptomate's services.
   props: title, intro, cta { to, label }, items [{ icon, title, text, keys?, link }] */
export default function HostWithTheBest({ title, intro, cta, items }) {
  return (
    <section className="hw-hosting" aria-labelledby="hosting-title">
      <div className="hw-globe" aria-hidden="true" />
      <div className="hw-content">
        <h2 id="hosting-title" className="hw-hosting-title">{title}</h2>
        <div className="hw-intro">
          <p>{intro}</p>
          {cta && <div className="hw-cta"><a href={'#' + cta.to}>{cta.label}</a></div>}
        </div>
        <div className="hw-features">
          {items.map(it => (
            <a className="hw-card" key={it.title} href={'#' + it.link} data-reveal>
              <div className="hw-icon" aria-hidden="true"><Icon name={it.icon} /></div>
              <h3>{it.title}</h3>
              <p>{it.text}</p>
              {it.keys?.length > 0 && <ul className="hw-keys">{it.keys.map(k => <li key={k}>{k}</li>)}</ul>}
              <span className="hw-more">Learn more<svg width="14" height="14" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M5.75 14.27L13.2 6.8M6 5.95h6.03c1.17 0 2 .83 2 2V14" /></svg></span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
