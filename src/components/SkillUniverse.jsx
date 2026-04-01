import { Suspense, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Html, PerspectiveCamera } from '@react-three/drei';
import { motion } from 'framer-motion';
import { skills } from '../data/skills';

const profileImage = '/profile.jpg';

function SkillOrb({ skill, index, activeSkill, setActiveSkill }) {
  const meshRef = useRef(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    const angle = state.clock.elapsedTime * 0.16 + index * 0.75;
    const radius = skill.orbit;
    const hoverBoost = activeSkill?.name === skill.name ? 1.12 : 1;
    meshRef.current.position.x = Math.cos(angle) * radius * hoverBoost;
    meshRef.current.position.z = Math.sin(angle) * radius * hoverBoost;
    meshRef.current.position.y = Math.sin(angle * 1.8) * 0.55;
    meshRef.current.rotation.y += 0.01;
    meshRef.current.scale.setScalar(activeSkill?.name === skill.name ? 1.35 : 1);
  });

  return (
    <mesh
      ref={meshRef}
      onPointerOver={() => setActiveSkill(skill)}
      onPointerOut={() => setActiveSkill(null)}
      onClick={() => setActiveSkill(skill)}
    >
      <sphereGeometry args={[skill.size, 32, 32]} />
      <meshStandardMaterial
        color={skill.color}
        emissive={skill.color}
        emissiveIntensity={activeSkill?.name === skill.name ? 1.8 : 0.6}
        roughness={0.2}
        metalness={0.45}
      />
      <Html center distanceFactor={18}>
        <div className="rounded-full border border-white/10 bg-slate-950/65 px-3 py-1 text-[10px] uppercase tracking-[0.3em] text-white/80 backdrop-blur-md">
          {skill.name}
        </div>
      </Html>
    </mesh>
  );
}

function OrbitRings() {
  const rings = useMemo(() => [2.1, 2.9, 3.7, 4.5, 5.3, 6.1, 6.9], []);
  return rings.map((radius) => (
    <mesh key={radius} rotation={[-Math.PI / 2, 0, 0]}>
      <ringGeometry args={[radius, radius + 0.02, 128]} />
      <meshBasicMaterial color="#4df6ff" transparent opacity={0.12} side={2} />
    </mesh>
  ));
}

function SkillScene({ activeSkill, setActiveSkill }) {
  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 5.5, 10]} />
      <ambientLight intensity={0.95} />
      <pointLight position={[0, 4, 2]} color="#4df6ff" intensity={18} />
      <pointLight position={[0, -1, -3]} color="#8b5cf6" intensity={12} />
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[0.6, 32, 32]} />
        <meshStandardMaterial color="#112240" emissive="#4df6ff" emissiveIntensity={1.1} />
      </mesh>
      <OrbitRings />
      {skills.map((skill, index) => (
        <SkillOrb
          key={skill.name}
          skill={skill}
          index={index}
          activeSkill={activeSkill}
          setActiveSkill={setActiveSkill}
        />
      ))}
    </>
  );
}

function MobileSkills({ setActiveSkill }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {skills.map((skill) => (
        <button
          key={skill.name}
          type="button"
          onClick={() => setActiveSkill(skill)}
          className="rounded-3xl border border-white/10 bg-white/5 p-5 text-left backdrop-blur-md transition hover:-translate-y-1 hover:border-cyanGlow/50"
        >
          <div
            className="mb-4 h-3 w-14 rounded-full"
            style={{ background: `linear-gradient(90deg, ${skill.color}, transparent)` }}
          />
          <p className="font-orbitron text-lg text-white">{skill.name}</p>
          <p className="mt-2 text-sm text-cyanGlow">{skill.group}</p>
          <p className="mt-3 text-sm leading-6 text-white/65">{skill.proficiency}</p>
        </button>
      ))}
    </div>
  );
}

export default function SkillUniverse({ isMobile }) {
  const [activeSkill, setActiveSkill] = useState(skills[5]);

  return (
    <section id="skills" className="relative px-6 py-24 md:px-10 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.8 }}
          className="mb-12 max-w-3xl"
        >
          <p className="font-orbitron text-xs uppercase tracking-[0.4em] text-neonGreen">Capabilities</p>
          <h2 className="mt-4 font-orbitron text-4xl text-white md:text-5xl">
            A stronger view of how I build, learn, and deliver.
          </h2>
          <p className="mt-5 text-base leading-7 text-white/68">
            This section brings together my technical stack, project context, and the kind of engineering strengths I bring to a team.
          </p>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="relative h-[34rem] overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 backdrop-blur-xl md:h-[38rem]">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(77,246,255,0.1),transparent_60%)]" />
            <div className="pointer-events-none absolute left-6 top-6 z-10 w-[15rem] rounded-[1.75rem] border border-white/10 bg-slate-950/72 p-3 shadow-glow backdrop-blur-xl">
              <div className="overflow-hidden rounded-[1.4rem] border border-cyanGlow/20">
                <img
                  src={profileImage}
                  alt="Sameeksha Rai portrait"
                  className="h-[15rem] w-full object-cover object-top"
                />
              </div>
              <div className="mt-4 space-y-2">
                <p className="font-orbitron text-xs uppercase tracking-[0.32em] text-cyanGlow">Sameeksha Rai</p>
                <p className="text-sm leading-6 text-white/70">
                  Software engineer with strong fundamentals, steady execution, and a clear product mindset.
                </p>
              </div>
            </div>
            <div className="pointer-events-none absolute right-6 top-6 z-10 hidden w-[19rem] rounded-[1.75rem] border border-white/10 bg-slate-950/72 p-5 shadow-glow backdrop-blur-xl lg:block">
              <p className="font-orbitron text-[11px] uppercase tracking-[0.34em] text-neonGreen">What Stands Out</p>
              <div className="mt-5 space-y-3">
                {[
                  ['Full-stack range', 'Comfortable across frontend, backend, databases, and APIs.'],
                  ['Practical mindset', 'Builds for usability, clarity, and dependable delivery.'],
                  ['Growth curve', 'Learns quickly and adapts well to new tools and systems.'],
                ].map(([title, text]) => (
                  <div key={title} className="rounded-[1.35rem] border border-white/10 bg-white/5 p-4">
                    <p className="font-orbitron text-[10px] uppercase tracking-[0.32em] text-cyanGlow">{title}</p>
                    <p className="mt-2 text-sm leading-6 text-white/70">{text}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="pointer-events-none absolute bottom-5 left-6 z-10 hidden max-w-[15rem] rounded-[1.5rem] border border-white/10 bg-slate-950/70 p-4 backdrop-blur-xl lg:block">
              <p className="font-orbitron text-[10px] uppercase tracking-[0.32em] text-cyanGlow">Working Style</p>
              <p className="mt-2 text-sm leading-6 text-white/72">
                Calm under pressure, organized in execution, and focused on building software that teams can trust.
              </p>
            </div>
            {isMobile ? (
              <div className="absolute inset-0 overflow-y-auto p-5">
                <MobileSkills setActiveSkill={setActiveSkill} />
              </div>
            ) : (
              <Canvas dpr={[1, 2]}>
                <Suspense fallback={null}>
                  <SkillScene activeSkill={activeSkill} setActiveSkill={setActiveSkill} />
                </Suspense>
              </Canvas>
            )}
          </div>

          <motion.aside
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8 }}
            className="rounded-[2rem] border border-white/10 bg-slate-950/60 p-8 shadow-glow backdrop-blur-xl"
          >
            <p className="font-orbitron text-xs uppercase tracking-[0.35em] text-cyanGlow">Selected Skill</p>
            <h3 className="mt-6 font-orbitron text-3xl text-white">{activeSkill.name}</h3>
            <p className="mt-3 text-sm uppercase tracking-[0.28em] text-neonGreen">{activeSkill.group}</p>
            <p className="mt-6 text-base leading-7 text-white/70">{activeSkill.proficiency}</p>
            <div className="mt-8 rounded-3xl border border-white/10 bg-white/5 p-5">
              <p className="text-xs uppercase tracking-[0.3em] text-white/45">Project Example</p>
              <p className="mt-3 font-orbitron text-xl text-cyanGlow">{activeSkill.project}</p>
            </div>
            <div className="mt-8 rounded-3xl border border-neonGreen/15 bg-neonGreen/5 p-5">
              <p className="text-xs uppercase tracking-[0.3em] text-white/45">Why It Matters</p>
              <p className="mt-3 text-sm leading-7 text-white/72">
                This skill supports the kind of work I enjoy most: building clear, reliable software with practical value.
              </p>
            </div>
            <div className="mt-8 grid grid-cols-2 gap-3">
              {skills.slice(0, 6).map((skill) => (
                <button
                  key={skill.name}
                  type="button"
                  onClick={() => setActiveSkill(skill)}
                  className="rounded-2xl border border-white/10 px-3 py-3 text-left text-sm text-white/65 transition hover:border-cyanGlow/40 hover:text-white"
                >
                  {skill.name}
                </button>
              ))}
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
