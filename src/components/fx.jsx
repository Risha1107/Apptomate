// One React Bits background per page, all tuned to the rebrand palette (glows kept low on purpose):
// ink #0B0B0C · ember #F2C230 · amber #E9D9A6 · cream #F7EFD6.
import MagicRings from '../rb/MagicRings/MagicRings.jsx';
import ParticleRays from '../rb/ParticleRays/ParticleRays.jsx';
import Threads from '../rb/Threads/Threads.jsx';
import GradientBlinds from '../rb/GradientBlinds/GradientBlinds.jsx';
import Prism from '../rb/Prism/Prism.jsx';
import SoftAurora from '../rb/SoftAurora/SoftAurora.jsx';
import LineWaves from '../rb/LineWaves/LineWaves.jsx';
import DotField from '../rb/DotField/DotField.jsx';
import SideRays from '../rb/SideRays/SideRays.jsx';
import Grainient from '../rb/Grainient/Grainient.jsx';
import FluxLines from '../rb/FluxLines/FluxLines.jsx';
import Silk from '../rb/Silk/Silk.jsx';
import DotGrid from '../rb/DotGrid/DotGrid.jsx';
import LightPillar from '../rb/LightPillar/LightPillar.jsx';
import FloatingLines from '../rb/FloatingLines/FloatingLines.jsx';

const EMBER = '#F2C230';
const AMBER = '#E9D9A6';
const CREAM = '#F7EFD6';

export const FX = {
  home: () => (
    <MagicRings
      color={EMBER}
      colorTwo={AMBER}
      motion="pulse"
      ringCount={6}
      speed={1}
      lineThickness={2}
      glow={0.35}
      hoverScale={1.2}
      clickBurst
    />
  ),
  about: () => (
    <ParticleRays color={EMBER} particleColor="#F3DE95" intensity={0.7} spread={1.1} length={1.15} rayCount={12} particleCount={14000} speed={0.8} sparkle={0.3} hoverRadius={0.18} />
  ),
  services: () => (
    <Threads color={[0.949, 0.761, 0.188]} accentColor={[0.914, 0.851, 0.651]} amplitude={1.4} distance={0.25} lineCount={70} thickness={0.55} speed={0.45} angle={18} brightness={0.85} enableMouseInteraction />
  ),
  'digital-engineering': () => (
    <GradientBlinds gradientColors={['#1C1704', EMBER, AMBER]} angle={20} noise={0.25} blindCount={14} spotlightRadius={0.55} shine={0.2} glow={0.15} mixBlendMode="normal" />
  ),
  'artificial-intelligence': () => (
    <Prism colors={['#2a2205', EMBER, AMBER, CREAM]} glow={0.4} scale={3.4} timeScale={0.4} saturation={0.9} hoverStrength={1.6} />
  ),
  cloud: () => <SoftAurora color1={CREAM} color2={EMBER} spectrum={0} speed={0.45} brightness={0.7} bandHeight={0.55} scale={1.4} />,
  engineering: () => (
    <LineWaves color1={EMBER} color2={AMBER} color3={CREAM} speed={0.25} lineCount={60} lineWidth={1.1} glow={0.25} brightness={0.75} rotation={-28} />
  ),
  industries: () => (
    <DotField gradientFrom={EMBER} gradientTo={AMBER} glowColor={CREAM} dotRadius={1.4} dotSpacing={16} baseOpacity={0.5} cursorRadius={260} />
  ),
  industry: () => (
    <SideRays rayColor1={AMBER} rayColor2={EMBER} origin="top-right" speed={1.6} intensity={0.8} spread={2.2} density={4} opacity={0.6} />
  ),
  solutions: () => (
    <Grainient colors={['#0B0B0C', '#1C1704', '#6B5306', EMBER, CREAM]} angle={50} speed={0.6} flow={0.7} grainAmount={0.09} />
  ),
  'case-studies': () => <FluxLines colors={[EMBER, AMBER, CREAM]} speed={0.35} scale={1.7} glow={0.6} lineWidth={0.9} />,
  blog: () => <Silk color="#2E2506" sheenColor={AMBER} speed={3.2} scale={1.1} sheen={0.3} glow={0.1} rotation={0.3} />,
  insights: () => <DotGrid baseColor="#2A2A2E" activeColor={EMBER} dotSize={4} gap={22} proximity={150} glow={0.2} />,
  careers: () => <LightPillar topColor={EMBER} bottomColor={CREAM} intensity={0.6} pillarWidth={3.2} pillarHeight={0.42} pillarRotation={22} rotationSpeed={0.25} />,
  contact: () => (
    <FloatingLines linesGradient={[EMBER, AMBER, CREAM]} lineCount={9} lineDistance={6} animationSpeed={0.7} glow={0.4} brightness={0.8} mixBlendMode="normal" backgroundColor="#0B0B0C" />
  ),
  cta: () => <DotGrid baseColor="#26262A" activeColor={EMBER} dotSize={5} gap={20} proximity={160} glow={0.25} />,
};
