// One React Bits background per page, all tuned to the rebrand palette:
// Blue minimal: shaders draw light on black and are inverted to blue ink on white
// in CSS (.hero-fx), so intensities run higher than on the dark original.
import GradientWaves from '../rb/GradientWaves/GradientWaves.jsx';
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

const EMBER = '#3D7BFF';
const AMBER = '#6CC4FF';
const CREAM = '#DCEBFF';

export const FX = {
  home: () => (
    <GradientWaves
      horizonColor="#040F2E"
      waveColor={EMBER}
      crestColor={CREAM}
      backgroundColor="#0B0B0C"
      speed={0.32}
      amplitude={2.4}
      swell={34}
      lightAngle={115}
      sheen={0.25}
      brightness={0.9}
      grain={0.22}
      parallaxStrength={0.4}
    />
  ),
  about: () => (
    <ParticleRays color={EMBER} particleColor="#9CC3FF" intensity={1.6} spread={1.1} length={1.15} rayCount={12} particleCount={14000} speed={0.8} sparkle={1} hoverRadius={0.18} />
  ),
  services: () => (
    <Threads color={[0.239, 0.482, 1]} accentColor={[0.424, 0.769, 1]} amplitude={1.4} distance={0.25} lineCount={70} thickness={0.55} speed={0.45} angle={18} brightness={1.15} enableMouseInteraction />
  ),
  'digital-engineering': () => (
    <GradientBlinds gradientColors={['#040F2E', EMBER, AMBER]} angle={20} noise={0.25} blindCount={14} spotlightRadius={0.55} shine={0.35} glow={0.35} mixBlendMode="normal" />
  ),
  'artificial-intelligence': () => (
    <Prism colors={['#061840', EMBER, AMBER, CREAM]} glow={1.8} scale={3.4} timeScale={0.4} saturation={1.4} hoverStrength={1.6} />
  ),
  cloud: () => <SoftAurora color1={CREAM} color2={EMBER} spectrum={0} speed={0.45} brightness={1.6} bandHeight={0.55} scale={1.4} />,
  engineering: () => (
    <LineWaves color1={EMBER} color2={AMBER} color3={CREAM} speed={0.25} lineCount={60} lineWidth={1.2} glow={0.8} brightness={1.5} rotation={-28} />
  ),
  industries: () => (
    <DotField gradientFrom={EMBER} gradientTo={AMBER} glowColor={CREAM} dotRadius={1.5} dotSpacing={16} baseOpacity={0.9} cursorRadius={260} />
  ),
  industry: () => (
    <SideRays rayColor1={AMBER} rayColor2={EMBER} origin="top-right" speed={1.6} intensity={2} spread={2.2} density={4} opacity={1} />
  ),
  solutions: () => (
    <Grainient colors={['#0B0B0C', '#040F2E', '#1E3FA3', EMBER, CREAM]} angle={50} speed={0.6} flow={0.7} grainAmount={0.09} />
  ),
  'case-studies': () => <FluxLines colors={[EMBER, AMBER, CREAM]} speed={0.35} scale={1.7} glow={2.6} lineWidth={1.1} />,
  blog: () => <Silk color="#0A1A45" sheenColor={AMBER} speed={3.2} scale={1.1} sheen={0.45} glow={0.25} rotation={0.3} />,
  insights: () => <DotGrid baseColor="#2A2A2E" activeColor={EMBER} dotSize={4} gap={22} proximity={150} glow={0.5} />,
  careers: () => <LightPillar topColor={EMBER} bottomColor={AMBER} intensity={1.8} pillarWidth={3.2} pillarHeight={0.42} pillarRotation={22} rotationSpeed={0.25} />,
  contact: () => (
    <FloatingLines linesGradient={[EMBER, AMBER, CREAM]} lineCount={9} lineDistance={6} animationSpeed={0.7} glow={1.5} brightness={1.6} mixBlendMode="normal" backgroundColor="#0B0B0C" />
  ),
  cta: () => <DotGrid baseColor="#26262A" activeColor={EMBER} dotSize={5} gap={20} proximity={160} glow={0.6} />,
};
