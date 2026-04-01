import { lazy, Suspense, useEffect, useMemo, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { AnimatePresence, motion } from 'framer-motion';
import gsap from 'gsap';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import ParticleField from './three/ParticleField';
import RotatingGrid from './three/RotatingGrid';

const SkillUniverse = lazy(() => import('./components/SkillUniverse'));
const ProjectCards = lazy(() => import('./components/ProjectCards'));

function CursorTrail() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const trail = useMemo(
    () =>
      Array.from({ length: 8 }, (_, index) => ({
        id: index,
        scale: 1 - index * 0.08,
        delay: index * 0.018,
      })),
    [],
  );

  useEffect(() => {
    const update = (event) => setPosition({ x: event.clientX, y: event.clientY });
    window.addEventListener('pointermove', update);
    return () => window.removeEventListener('pointermove', update);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-[60] hidden md:block">
      {trail.map((dot) => (
        <motion.div
          key={dot.id}
          animate={{ x: position.x - 8, y: position.y - 8, scale: dot.scale }}
          transition={{ duration: 0.25, delay: dot.delay, ease: 'easeOut' }}
          className="absolute h-4 w-4 rounded-full bg-cyanGlow/40 blur-[1px]"
        />
      ))}
      <motion.div
        animate={{ x: position.x - 5, y: position.y - 5 }}
        transition={{ type: 'spring', stiffness: 300, damping: 24 }}
        className="absolute h-2.5 w-2.5 rounded-full bg-white shadow-[0_0_16px_rgba(77,246,255,0.95)]"
      />
    </div>
  );
}

function BackgroundScene() {
  return (
    <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 16], fov: 56 }}>
      <ambientLight intensity={0.5} />
      <ParticleField />
      <RotatingGrid />
    </Canvas>
  );
}

export default function App() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(max-width: 900px)');
    const sync = () => setIsMobile(mediaQuery.matches);
    sync();
    mediaQuery.addEventListener('change', sync);
    return () => mediaQuery.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    gsap.fromTo(
      'body',
      { backgroundPosition: '50% 0%' },
      { backgroundPosition: '50% 100%', duration: 22, repeat: -1, ease: 'none' },
    );
  }, []);

  return (
    <div className="relative overflow-hidden bg-night text-white">
      <CursorTrail />
      <div className="pointer-events-none fixed inset-0 -z-10 opacity-95">
        <BackgroundScene />
      </div>
      <div className="pointer-events-none fixed inset-0 -z-[5] bg-[linear-gradient(180deg,rgba(5,8,22,0.66),rgba(5,8,22,0.9))]" />

      <Navbar />
      <AnimatePresence mode="wait">
        <motion.main
          key="mindspace"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7 }}
        >
          <Hero />
          <Suspense fallback={<div className="px-6 py-24 text-white/60">Loading skill universe...</div>}>
            <SkillUniverse isMobile={isMobile} />
          </Suspense>
          <Suspense fallback={<div className="px-6 py-24 text-white/60">Loading project constellations...</div>}>
            <ProjectCards />
          </Suspense>
          <Achievements />
          <Contact />
        </motion.main>
      </AnimatePresence>
    </div>
  );
}
