import { useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import MagicBento from '../rb/MagicBento/MagicBento.jsx';
import CardSwap, { Card as SwapCard } from '../rb/CardSwap/CardSwap.jsx';
import { AutoToggle, Icon, IconTile } from './ui.jsx';

/*
 * Section layouts that replace the one-card-fits-all grid on service pages.
 * Each one is driven by a free React Bits component and picked by what the content is:
 *   BentoSection   – React Bits Magic Bento: varied tile sizes, edge glow, spotlight
 *   SwapSection    – React Bits Card Swap: 3D deck that deals itself, list kept in sync
 *   (list, layer, platform and short-set layouts live in RbSections.jsx)
 */
const pad = n => String(n).padStart(2, '0');

/* ---------- bento ---------- */
const SPANS_6 = [[1, 1], [1, 1], [2, 2], [2, 2], [1, 1], [1, 1]];

function BentoArt({ name }) {
  return (
    <div className="bento-art">
      <span className="bento-art-ring" />
      <span className="bento-art-ring" />
      <span className="bento-art-ring" />
      <span className="bento-art-core"><Icon name={name} /></span>
    </div>
  );
}

export function BentoSection({ list, theme }) {
  const items = list.map((it, i) => {
    const [colSpan, rowSpan] = list.length === 6 ? SPANS_6[i] : [1, 1];
    return {
      title: it.title,
      description: it.description,
      icon: <Icon name={it.icon} />,
      colSpan,
      rowSpan,
      visual: colSpan > 1 ? <BentoArt name={it.icon} /> : null,
    };
  });
  return (
    <div className="bento-wrap">
      <MagicBento
        items={items}
        theme={theme === 'light' ? 'light' : 'dark'}
        columns={4}
        rowHeight={220}
        gap={14}
        radius={24}
        glowColor="#F2C230"
        textAutoHide={false}
        enableStars
        particleCount={10}
        clickEffect
      />
    </div>
  );
}

/* ---------- card swap + synced list ---------- */
export function SwapSection({ list, theme }) {
  const [front, setFront] = useState(0);
  const [auto, setAuto] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const deck = useRef(null);
  const busy = useRef(false);
  const n = list.length;
  const goTo = i => {
    setAuto(false);
    if (busy.current) return;
    let steps = (i - front + n) % n;
    if (!steps) return;
    busy.current = true;
    const step = () => {
      deck.current?.next();
      if (--steps > 0) setTimeout(step, 240);
      else setTimeout(() => { busy.current = false; }, 300);
    };
    step();
  };
  return (
    <div className={`swap ${auto ? 'is-auto' : ''}`}>
      <div className="swap-side">
      <div className="auto-bar swap-auto"><AutoToggle on={auto} onChange={setAuto} what="benefit cards" /></div>
      <ol className="swap-list">
        {list.map((it, i) => (
          <li key={it.title} className={i === front ? 'is-on' : ''}>
            <button type="button" onClick={() => goTo(i)} aria-current={i === front}>
              <span className="swap-num">{pad(i + 1)}</span>
              <span className="swap-title">{it.title}</span>
              <span className="swap-bar" aria-hidden="true" />
            </button>
            {/* phones get the full text here; the 3D deck is desktop-only */}
            <p className="swap-mdesc">{it.description}</p>
          </li>
        ))}
      </ol>
      </div>
      <div className="swap-stage" aria-hidden="true">
        <CardSwap
          ref={deck}
          theme={theme === 'light' ? 'light' : 'dark'}
          width={470}
          height={340}
          cardDistance={46}
          verticalDistance={54}
          delay={4200}
          autoplay={auto}
          visibleCards={4}
          cardRadius={26}
          onChange={setFront}
        >
          {list.map((it, i) => (
            <SwapCard key={it.title}>
              <div className="swap-card">
                <div className="swap-card-top">
                  <IconTile name={it.icon} />
                  <span className="swap-card-count">{pad(i + 1)} / {pad(n)}</span>
                </div>
                <div>
                  <h3 className="swap-card-title">{it.title}</h3>
                  <p className="swap-card-text">{it.description}</p>
                </div>
              </div>
            </SwapCard>
          ))}
        </CardSwap>
      </div>
    </div>
  );
}

/* ---------- timeline: line fills with scroll, each stage lights as it is reached ---------- */
const SPARKS = [0, 45, 90, 135, 180, 225, 270, 315];

export function TimelineSection({ list }) {
  const root = useRef(null);
  useGSAP(() => {
    const el = root.current;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.style.setProperty('--p', 1);
      el.querySelectorAll('.tl-step').forEach(node => node.classList.add('is-lit'));
      return;
    }
    const n = list.length;
    const timers = [];
    // A sparkle orbits the node and bursts when a stage completes; restart it on every new completion.
    const spark = node => {
      node.classList.remove('is-spark');
      void node.offsetWidth;
      node.classList.add('is-spark');
      timers.push(setTimeout(() => node.classList.remove('is-spark'), 2200));
    };
    ScrollTrigger.create({
      trigger: el, start: 'top 78%', end: 'bottom 52%', scrub: 0.4,
      onUpdate: self => {
        el.style.setProperty('--p', self.progress.toFixed(3));
        let fresh = 0;
        el.querySelectorAll('.tl-step').forEach((node, k) => {
          const was = node.classList.contains('is-lit');
          const lit = self.progress >= (n === 1 ? 0 : k / (n - 1)) - 0.001;
          node.classList.toggle('is-lit', lit);
          if (lit && !was) timers.push(setTimeout(() => spark(node), fresh++ * 180));
        });
      },
    });
    return () => timers.forEach(clearTimeout);
  }, { scope: root });
  return (
    <div className="tl" ref={root} style={{ '--n': list.length }}>
      <div className="tl-track" aria-hidden="true"><span className="tl-fill" /></div>
      {list.map((st, i) => (
        <div key={st.title} className={`tl-step ${st.icon ? '' : 'tl-step--plain'}`}>
          <span className="tl-node">
            {st.icon ? <Icon name={st.icon} /> : <span className="tl-node-num">{pad(i + 1)}</span>}
            <span className="tl-spark" aria-hidden="true">
              <span className="tl-orbit"><span className="tl-trail" /><i /></span>
              <span className="tl-pulse" />
              {SPARKS.map(a => <b key={a} style={{ '--a': `${a}deg` }} />)}
            </span>
          </span>
          {st.icon && <span className="tl-num">{st.stage || st.step || pad(i + 1)}</span>}
          <h3 className="tl-title">{st.title}</h3>
          {st.description && <p className="tl-text">{st.description}</p>}
        </div>
      ))}
    </div>
  );
}
