import { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera } from '@react-three/drei';
import { motion } from 'framer-motion';
import * as THREE from 'three';

const subtitleWords = [
  'Software Engineer',
  'Full-Stack Developer',
  'AI Enthusiast',
];

const heroStats = [
  { label: 'Education', value: 'MCA, NIT Warangal' },
  { label: 'Focus', value: 'Frontend, Backend, AI Workflows' },
  { label: 'Strength', value: 'Clean execution and fast learning' },
];

const heroSignals = [
  'React + Next.js',
  'Prisma + SQL',
  'APIs + Automation',
  'AI-driven products',
];

const workflowSteps = [
  'Understand the problem',
  'Design the system',
  'Build with clarity',
  'Refine the experience',
];

function useTextTargets(text) {
  return useMemo(() => {
    if (typeof document === 'undefined') return [];

    const canvas = document.createElement('canvas');
    canvas.width = 1200;
    canvas.height = 320;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.font = '900 180px Orbitron, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#fff';
    ctx.fillText(text, canvas.width / 2, canvas.height / 2);

    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    const points = [];

    for (let y = 0; y < canvas.height; y += 8) {
      for (let x = 0; x < canvas.width; x += 8) {
        const index = (y * canvas.width + x) * 4 + 3;
        if (imageData[index] > 128) {
          points.push(new THREE.Vector3((x - 600) / 54, (160 - y) / 54, (Math.random() - 0.5) * 0.5));
        }
      }
    }

    return points;
  }, [text]);
}

function NameParticles({ text }) {
  const pointsRef = useRef(null);
  const materialRef = useRef(null);
  const targets = useTextTargets(text);

  const positions = useMemo(() => {
    const data = new Float32Array(targets.length * 3);
    targets.forEach((target, index) => {
      const spread = 12 + Math.random() * 8;
      data[index * 3] = (Math.random() - 0.5) * spread;
      data[index * 3 + 1] = (Math.random() - 0.5) * spread;
      data[index * 3 + 2] = (Math.random() - 0.5) * spread;
    });
    return data;
  }, [targets]);

  const colors = useMemo(() => {
    const palette = ['#4df6ff', '#76ff7a', '#8b5cf6'];
    const data = new Float32Array(targets.length * 3);
    targets.forEach((_, index) => {
      const color = new THREE.Color(palette[index % palette.length]);
      data[index * 3] = color.r;
      data[index * 3 + 1] = color.g;
      data[index * 3 + 2] = color.b;
    });
    return data;
  }, [targets]);

  useFrame((state) => {
    if (!pointsRef.current) return;
    const positionArray = pointsRef.current.geometry.attributes.position.array;
    for (let i = 0; i < targets.length; i += 1) {
      const current = new THREE.Vector3(
        positionArray[i * 3],
        positionArray[i * 3 + 1],
        positionArray[i * 3 + 2],
      );
      current.lerp(targets[i], 0.04);
      positionArray[i * 3] = current.x;
      positionArray[i * 3 + 1] = current.y;
      positionArray[i * 3 + 2] = current.z + Math.sin(state.clock.elapsedTime * 1.4 + i * 0.07) * 0.008;
    }
    pointsRef.current.geometry.attributes.position.needsUpdate = true;
    pointsRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.25) * 0.14;

    if (materialRef.current) {
      materialRef.current.size = 0.14 + Math.sin(state.clock.elapsedTime * 1.2) * 0.01;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={colors.length / 3}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        ref={materialRef}
        size={0.14}
        transparent
        opacity={0.95}
        depthWrite={false}
        vertexColors
      />
    </points>
  );
}

function CodeGlobe() {
  const groupRef = useRef(null);
  const ringRef = useRef(null);
  const beamRef = useRef(null);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y += delta * 0.22;
    groupRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.2) * 0.1;
    if (ringRef.current) {
      ringRef.current.rotation.z -= delta * 0.18;
      ringRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.35) * 0.28;
    }
    if (beamRef.current) {
      beamRef.current.scale.x = 1 + Math.sin(state.clock.elapsedTime * 1.1) * 0.08;
      beamRef.current.scale.y = 1 + Math.cos(state.clock.elapsedTime * 1.1) * 0.08;
    }
  });

  return (
    <group ref={groupRef} position={[0, 0.4, -3.8]}>
      <mesh ref={beamRef} position={[0, 0, -0.2]}>
        <planeGeometry args={[8.2, 8.2]} />
        <meshBasicMaterial color="#4df6ff" transparent opacity={0.04} />
      </mesh>
      <group ref={ringRef}>
        <mesh rotation={[Math.PI / 2.15, 0, 0]}>
          <torusGeometry args={[2.9, 0.025, 24, 180]} />
          <meshBasicMaterial color="#4df6ff" transparent opacity={0.28} />
        </mesh>
        <mesh rotation={[Math.PI / 1.75, 0.6, 0.2]}>
          <torusGeometry args={[2.15, 0.015, 18, 160]} />
          <meshBasicMaterial color="#8b5cf6" transparent opacity={0.22} />
        </mesh>
      </group>
      <mesh>
        <icosahedronGeometry args={[2.05, 1]} />
        <meshBasicMaterial color="#4df6ff" wireframe transparent opacity={0.26} />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.22, 32, 32]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>
    </group>
  );
}

function HeroScene() {
  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 0, 11]} />
      <ambientLight intensity={0.8} />
      <pointLight position={[0, 2, 4]} color="#4df6ff" intensity={26} />
      <pointLight position={[4, 0, -2]} color="#8b5cf6" intensity={18} />
      <pointLight position={[-3, 1, 3]} color="#76ff7a" intensity={10} />
      <Suspense fallback={null}>
        <NameParticles text="SAMEEKSHA" />
        <CodeGlobe />
      </Suspense>
      <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.18} />
    </>
  );
}

function useTypewriter(words) {
  const [display, setDisplay] = useState('');

  useEffect(() => {
    const phrase = words.join(' | ');
    let index = 0;
    const timer = setInterval(() => {
      setDisplay(phrase.slice(0, index));
      index += 1;
      if (index > phrase.length) clearInterval(timer);
    }, 45);
    return () => clearInterval(timer);
  }, [words]);

  return display;
}

export default function Hero() {
  const typedText = useTypewriter(subtitleWords);

  return (
    <section
      id="hero"
      className="relative overflow-hidden px-6 pb-16 pt-24 md:px-10 lg:px-16 lg:pt-28"
    >
      <div className="absolute inset-0 bg-radial-tech opacity-90" />
      <div className="mx-auto grid max-w-7xl items-start gap-10 lg:min-h-[calc(100vh-8rem)] lg:grid-cols-[1fr_1.02fr] lg:gap-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: 'easeOut', delay: 0.2 }}
          className="relative z-10 pt-4 lg:pt-10"
        >
          <p className="mb-4 font-orbitron text-xs uppercase tracking-[0.45em] text-neonGreen">
            Software engineer with a strong eye for product and execution.
          </p>
          <h1 className="max-w-2xl font-orbitron text-[2.8rem] leading-[0.98] text-white sm:text-5xl lg:text-[4.4rem]">
            Building software that feels polished, reliable, and ready for real users.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-white/70 md:text-lg">
            Sameeksha Rai is an MCA graduate from NIT Warangal focused on modern web development, thoughtful user experience, and dependable engineering across the stack.
          </p>
          <div className="mt-8 h-8 font-orbitron text-sm uppercase tracking-[0.28em] text-cyanGlow md:text-base">
            {typedText}
            <span className="ml-1 inline-block h-4 w-[2px] animate-pulse bg-cyanGlow align-middle" />
          </div>
          <div className="mt-8 flex max-w-2xl flex-wrap gap-3">
            {heroSignals.map((item) => (
              <div
                key={item}
                className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/72 backdrop-blur-md"
              >
                {item}
              </div>
            ))}
          </div>
          <div className="mt-10 grid max-w-2xl gap-4 md:grid-cols-3">
            {heroStats.map((item) => (
              <div
                key={item.label}
                className="rounded-[1.6rem] border border-white/10 bg-slate-950/55 p-5 backdrop-blur-xl"
              >
                <p className="font-orbitron text-[10px] uppercase tracking-[0.34em] text-cyanGlow">{item.label}</p>
                <p className="mt-3 text-sm leading-6 text-white/72">{item.value}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 max-w-2xl rounded-[1.8rem] border border-white/10 bg-slate-950/50 p-5 backdrop-blur-xl">
            <p className="font-orbitron text-[10px] uppercase tracking-[0.34em] text-cyanGlow">How I Work</p>
            <div className="mt-4 grid gap-3 md:grid-cols-2">
              {workflowSteps.map((step, index) => (
                <div
                  key={step}
                  className="flex items-center gap-3 rounded-2xl border border-white/8 bg-white/5 px-4 py-3 text-sm text-white/74"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-full border border-cyanGlow/30 font-orbitron text-[11px] text-cyanGlow">
                    0{index + 1}
                  </span>
                  <span>{step}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a
              href="#skills"
              className="inline-flex items-center justify-center rounded-full bg-cyanGlow px-7 py-3 font-orbitron text-sm uppercase tracking-[0.22em] text-slate-950 transition hover:-translate-y-0.5 hover:shadow-glow"
            >
              View Skills
            </a>
            <a
              href="/resume.pdf"
              download="Sameeksha_Rai_Resume.pdf"
              className="inline-flex items-center justify-center rounded-full border border-white/15 px-7 py-3 font-orbitron text-sm uppercase tracking-[0.22em] text-white transition hover:border-neonGreen hover:text-neonGreen"
            >
              Download Resume
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, ease: 'easeOut' }}
          className="relative mt-2 h-[28rem] self-start overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 shadow-glow backdrop-blur-lg md:h-[34rem] lg:mt-0 lg:h-[38rem]"
        >
          <div className="absolute inset-0 rounded-[2rem] bg-[radial-gradient(circle_at_center,rgba(77,246,255,0.12),transparent_65%)]" />
          <div className="pointer-events-none absolute inset-x-5 top-5 z-10 flex items-center justify-between rounded-[1.3rem] border border-white/10 bg-slate-950/65 px-4 py-3 backdrop-blur-xl">
            <div>
              <p className="font-orbitron text-[10px] uppercase tracking-[0.34em] text-cyanGlow">Engineer View</p>
              <p className="mt-1 text-sm text-white/72">Systems, structure, and execution in motion</p>
            </div>
            <div className="flex gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-cyanGlow shadow-[0_0_12px_rgba(77,246,255,0.8)]" />
              <span className="h-2.5 w-2.5 rounded-full bg-neonGreen shadow-[0_0_12px_rgba(118,255,122,0.8)]" />
              <span className="h-2.5 w-2.5 rounded-full bg-pulsePurple shadow-[0_0_12px_rgba(139,92,246,0.8)]" />
            </div>
          </div>
          <div className="pointer-events-none absolute bottom-5 left-5 z-10 right-5 rounded-[1.3rem] border border-white/10 bg-slate-950/65 p-4 backdrop-blur-xl">
            <div className="grid gap-3 md:grid-cols-3">
              {[
                ['Frontend', 'Responsive interfaces with React and Next.js'],
                ['Backend', 'Structured data flow, APIs, and database work'],
                ['Execution', 'Practical thinking, clean implementation, and polish'],
              ].map(([title, text]) => (
                <div key={title} className="rounded-2xl border border-white/8 bg-white/5 px-4 py-3">
                  <p className="font-orbitron text-[10px] uppercase tracking-[0.3em] text-neonGreen">{title}</p>
                  <p className="mt-2 text-sm leading-6 text-white/72">{text}</p>
                </div>
              ))}
            </div>
          </div>
          <Canvas dpr={[1, 2]} className="rounded-[2rem]">
            <HeroScene />
          </Canvas>
        </motion.div>
      </div>
    </section>
  );
}
