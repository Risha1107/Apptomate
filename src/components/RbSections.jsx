import { useEffect, useRef, useState } from 'react';
import BorderGlow from '../rb/BorderGlow/BorderGlow.jsx';
import PixelCard from '../rb/PixelCard/PixelCard.jsx';
import ScrollStack, { ScrollStackItem } from '../rb/ScrollStack/ScrollStack.jsx';
import TiltedCard from '../rb/TiltedCard/TiltedCard.jsx';
import Stepper, { Step } from '../rb/Stepper/Stepper.jsx';
import SpotlightCard from '../rb/SpotlightCard/SpotlightCard.jsx';
import LogoLoop from '../rb/LogoLoop/LogoLoop.jsx';
import { Icon } from './ui.jsx';

/*
 * Section layouts built on free React Bits components, one per kind of content:
 *   GlowGrid       – Border Glow: offset grid, edge light follows the cursor (capability lists)
 *   PixelSet       – Pixel Card: staggered tall cards, ember pixels on hover (short sets of 3–4)
 *   TechStack      – Scroll Stack: numbered cards pin and stack while scrolling (technology stacks)
 *   PlatformCards  – Tilted Card: photo cards in a bento, copy on each photo (platforms)
 *   LayerStepper   – Stepper, one layer per step (layered frameworks)
 *   SolutionGrid   – Spotlight Card tiles, cursor light follows the pointer (solution catalogues)
 *   TechLoop       – Logo Loop of brand marks
 */
const pad = n => String(n).padStart(2, '0');
// Blue minimal: every section renders in its light treatment.
const isLight = () => true;
const EMBER = '#3D7BFF';

function useInView(ref) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.classList.add('is-in'); io.disconnect(); }
    }, { threshold: 0.12 });
    io.observe(el);
    return () => io.disconnect();
  }, [ref]);
}

/* ---------- Border Glow grid: rows alternate wide-left / wide-right, odd counts get one row of three ---------- */
function spanPlan(n) {
  if (n <= 1) return [3];
  if (n === 3) return [1, 1, 1];
  const odd = n % 2 === 1;
  const rows = (odd ? (n - 3) / 2 : n / 2) + (odd ? 1 : 0);
  const out = [];
  let k = 0;
  for (let r = 0; r < rows; r++) {
    if (odd && r === 1) { out.push(1, 1, 1); continue; }
    out.push(...(k++ % 2 ? [1, 2] : [2, 1]));
  }
  return out;
}

export function GlowGrid({ list, theme }) {
  const root = useRef(null);
  useInView(root);
  const light = isLight(theme);
  const spans = spanPlan(list.length);
  return (
    <div ref={root} className="glowgrid">
      {list.map((it, i) => (
        <div key={it.title} className={`glowgrid-cell ${spans[i] === 2 ? 'is-wide' : ''}`} style={{ '--span': spans[i], '--i': i }}>
          <BorderGlow
            className="glowgrid-card"
            backgroundColor={light ? '#F9FBFE' : '#141416'}
            glowColor="18 100 62"
            colors={[EMBER, '#6CC4FF', '#4F9BFF']}
            borderRadius={22}
            glowRadius={30}
            edgeSensitivity={26}
            coneSpread={22}
            fillOpacity={light ? 0.22 : 0.35}
            glowIntensity={light ? 0.8 : 1}
          >
            <div className="glow-body">
              <div className="glow-top">
                <span className="glow-icon"><Icon name={it.icon} /></span>
                <span className="glow-num mono" aria-hidden="true">{pad(i + 1)}</span>
              </div>
              <div className="glow-copy">
                <h3 className="glow-title">{it.title}</h3>
                <p className="glow-text">{it.description}</p>
                {it.tags && <div className="chips glow-tags">{it.tags.map(t => <span key={t} className="chip">{t}</span>)}</div>}
              </div>
            </div>
          </BorderGlow>
        </div>
      ))}
    </div>
  );
}

/* ---------- Pixel Card set: tall cards, staggered, pixels bloom from the pointer ---------- */
export function PixelSet({ list, theme }) {
  const root = useRef(null);
  useInView(root);
  const light = isLight(theme);
  return (
    <div ref={root} className="pixset" style={{ '--n': list.length }}>
      {list.map((it, i) => (
        <PixelCard
          key={it.title}
          className="pixset-card"
          theme={light ? 'light' : 'dark'}
          colors={light ? ['#3D7BFF', '#6CC4FF', '#C3D3EC'] : ['#3D7BFF', '#6CC4FF', '#1F2A3D']}
          glowColor={EMBER}
          gap={6}
          speed={30}
          radius={22}
          noFocus
          introDelay={i * 140}
          style={{ '--i': i }}
        >
          <div className="pixset-body">
            <div className="pixset-top">
              <span className="pixset-num mono" aria-hidden="true">{pad(i + 1)}</span>
              <span className="pixset-icon"><Icon name={it.icon} /></span>
            </div>
            <div>
              <h3 className="pixset-title">{it.title}</h3>
              <p className="pixset-text">{it.description}</p>
              {it.tags && <div className="chips pixset-tags">{it.tags.map(t => <span key={t} className="chip">{t}</span>)}</div>}
            </div>
          </div>
        </PixelCard>
      ))}
    </div>
  );
}

/* ---------- Scroll Stack: technology cards pin and stack as the page scrolls ---------- */
export function TechStack({ list, theme, label }) {
  const light = isLight(theme);
  const n = list.length;
  return (
    <div className={`techstack ${light ? 'is-light' : 'is-dark'}`} role="group" aria-label={label}>
      <ScrollStack
        useWindowScroll
        smoothScroll={false}
        stackPosition={112}
        itemDistance={56}
        itemStackDistance={44}
        itemScale={0.035}
        baseScale={0.86}
        dimAmount={light ? 0.06 : 0.12}
        holdDistance={120}
      >
        {list.map((it, i) => (
          <ScrollStackItem key={it.title} itemClassName="techstack-card">
            <div className="techstack-tab mono" aria-hidden="true">
              <span>{pad(i + 1)}</span>
              <span className="techstack-tab-title">{it.title}</span>
              <span className="techstack-tab-count">{pad(i + 1)} / {pad(n)}</span>
            </div>
            <div className="techstack-main">
              <h3 className="techstack-title">{it.title}</h3>
              <div className="techstack-side">
                <p className="techstack-text">{it.description}</p>
              </div>
            </div>
            <span className="techstack-bar" style={{ '--p': (i + 1) / n }} aria-hidden="true" />
          </ScrollStackItem>
        ))}
      </ScrollStack>
    </div>
  );
}

/* ---------- Tilted Card: photo cards with 3D tilt, every platform's copy on its photo ---------- */
const PLATFORM_PHOTOS = {
  'Enterprise Digital Platforms': 'photo-1634824993305-cf654e017b5c',
  'Customer Experience Platforms': 'photo-1759661966728-4a02e3c6ed91',
  'Internal Business Applications': 'photo-1760611656615-db3fad24a314',
  'Automation & Workflow Systems': 'photo-1768323275769-6615e7cfcbe4',
  'Data-Driven Business Platforms': 'photo-1763038311036-6d18805537e5',
  'Operational Intelligence Platforms': 'photo-1761195696590-3490ea770aa1',
};
const FALLBACK_PHOTOS = Object.values(PLATFORM_PHOTOS);
const photoFor = (title, i, w, h) =>
  `https://images.unsplash.com/${PLATFORM_PHOTOS[title] || FALLBACK_PHOTOS[i % FALLBACK_PHOTOS.length]}?auto=format&fit=crop&w=${w}&h=${h}&q=78`;
const PLATFORM_SPANS = ['7', '5', '4', '4', '4', '12'];

export function PlatformCards({ list, center = [] }) {
  const root = useRef(null);
  useInView(root);
  return (
    <div className="platforms">
      {center.length > 0 && <p className="platforms-kicker mono">{center.join(' ')}</p>}
      <ul ref={root} className="platforms-grid">
        {list.map((it, i) => {
          const span = list.length === 6 ? PLATFORM_SPANS[i] : '4';
          const wide = span === '12';
          return (
            <li key={it.title} className={`platforms-cell${wide ? ' is-wide' : ''}`} style={{ '--span': span, '--i': i }}>
              <TiltedCard
                className="platform-card"
                imageSrc={photoFor(it.title, i, wide ? 1800 : 1100, wide ? 760 : 900)}
                altText=""
                containerWidth="100%"
                containerHeight="100%"
                imageWidth="100%"
                imageHeight="100%"
                rotateAmplitude={wide ? 3 : 7}
                scaleOnHover={1.02}
                showTooltip={false}
                displayOverlayContent
                overlayDepth={34}
                radius={24}
                glare={0.35}
                shadow={0.45}
                parallax={0.7}
                gyroscope={false}
                introDelay={i * 90}
                overlayContent={
                  <div className="platform-copy">
                    <span className="platform-num mono">{pad(i + 1)} / {pad(list.length)}</span>
                    <h3 className="platform-title">{it.title}</h3>
                    <p className="platform-text">{it.description}</p>
                  </div>
                }
              >
                <span className="platform-scrim" aria-hidden="true" />
              </TiltedCard>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/* ---------- Stepper: walk the framework one layer at a time ---------- */
const STEP_LIGHT = {
  '--stepper-frame': 'rgba(255,255,255,.62)', '--stepper-frame-edge': 'rgba(11,11,12,.08)',
  '--stepper-tile': 'linear-gradient(180deg, #FFFFFF 0%, #F8F6F1 100%)', '--stepper-well': 'rgba(11,11,12,.05)',
  '--stepper-track': 'rgba(11,11,12,.09)', '--stepper-ink': '#0B0B0C', '--stepper-muted': 'rgba(11,11,12,.66)',
};
const STEP_DARK = {
  '--stepper-frame': 'rgba(11,11,12,.025)', '--stepper-frame-edge': 'rgba(11,11,12,.08)',
  '--stepper-tile': 'linear-gradient(180deg, #FFFFFF 0%, #F6F8FB 100%)', '--stepper-well': 'rgba(11,11,12,.04)',
  '--stepper-track': 'rgba(11,11,12,.09)', '--stepper-ink': '#0B0B0C', '--stepper-muted': 'rgba(11,11,12,.66)',
};
export function LayerStepper({ list, theme }) {
  const [step, setStep] = useState(1);
  const light = isLight(theme);
  return (
    <div className="layers">
      <Stepper
        className="layers-stepper"
        step={step}
        onStepChange={setStep}
        onFinalStepCompleted={() => setStep(1)}
        theme={light ? 'light' : 'dark'}
        accentColor={EMBER}
        width="100%"
        radius={26}
        style={light ? STEP_LIGHT : STEP_DARK}
        backButtonText="Previous layer"
        nextButtonText="Next layer"
        completeButtonText="Back to Layer 1"
      >
        {list.map(l => (
          <Step key={l.title} title={l.title}>
            <div className="layer-pane">
              <span className="layer-icon"><Icon name={l.icon} /></span>
              <div>
                <p className="layer-tag mono">{l.layer}</p>
                <h3 className="layer-title">{l.title}</h3>
                <p className="layer-text">{l.description}</p>
              </div>
            </div>
          </Step>
        ))}
      </Stepper>
    </div>
  );
}

/* ---------- Spotlight Card tiles: all solutions on show; with seven, the first spans two columns of a four-column grid ---------- */
export function SolutionGrid({ list, theme }) {
  const root = useRef(null);
  useInView(root);
  const light = isLight(theme);
  const lead = list.length === 7;
  return (
    <div ref={root} className={`solgrid ${lead ? 'solgrid--lead' : ''}`}>
      {list.map((it, i) => (
        <SpotlightCard
          key={it.title}
          className={`solgrid-card ${lead && i === 0 ? 'is-lead' : ''}`}
          theme={light ? 'light' : 'dark'}
          spotlightColor={EMBER}
          intensity={light ? 0.5 : 0.22}
          spotlightSize={280}
          borderGlow={0.9}
          style={{
            '--i': i,
            '--spotlight-card-surface': light ? '#F9FBFE' : '#18181B',
            '--spotlight-card-border': light ? 'rgba(11,11,12,.1)' : 'rgba(243,241,236,.09)',
          }}
        >
          <div className="solgrid-top">
            <span className="solgrid-icon"><Icon name={it.icon} /></span>
            <span className="solgrid-num mono" aria-hidden="true">{pad(i + 1)}</span>
          </div>
          <h3 className="solgrid-title">{it.title}</h3>
          <p className="solgrid-text">{it.description}</p>
        </SpotlightCard>
      ))}
    </div>
  );
}

/* ---------- Logo Loop of technology marks ---------- */
export function TechLoop({ items, brands = {} }) {
  const logos = items.map(name => {
    const [I, col] = brands[name] || [];
    return {
      node: (
        <span className="tech-logo">
          {I ? <I style={{ color: col }} aria-hidden="true" /> : <span className="tech-logo-dot" aria-hidden="true" />}
          <span>{name}</span>
        </span>
      ),
      title: name,
      ariaLabel: name,
    };
  });
  return (
    <div className="techloop">
      <LogoLoop logos={logos} speed={44} direction="left" logoHeight={44} gap={16} pauseOnHover fadeOut fadeOutWidth={0.1} ariaLabel="Technologies" />
    </div>
  );
}
