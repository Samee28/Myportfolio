import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { projects } from '../data/projects';

function ProjectCard({ project, activeId, setActiveId, setHoverBoost }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const isFlipped = activeId === project.id;

  const gradient = useMemo(
    () =>
      `linear-gradient(140deg, ${project.theme[0]}33 0%, rgba(5, 8, 22, 0.9) 45%, ${project.theme[1]}26 100%)`,
    [project.theme],
  );

  const handleMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientY - rect.top) / rect.height - 0.5) * -18;
    const y = ((event.clientX - rect.left) / rect.width - 0.5) * 18;
    setTilt({ x, y });
  };

  const resetTilt = () => setTilt({ x: 0, y: 0 });

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.7 }}
      className="project-card group relative h-[28rem] [perspective:1800px]"
      onMouseEnter={() => setHoverBoost(project.id)}
      onMouseLeave={() => {
        setHoverBoost(null);
        resetTilt();
      }}
      onMouseMove={handleMove}
    >
      <div
        role="button"
        tabIndex={0}
        onClick={() => setActiveId(isFlipped ? null : project.id)}
        onKeyDown={(event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            setActiveId(isFlipped ? null : project.id);
          }
        }}
        className="relative h-full w-full cursor-pointer text-left"
      >
        <motion.div
          animate={{
            rotateX: tilt.x,
            rotateY: isFlipped ? 180 + tilt.y : tilt.y,
            y: [0, -8, 0],
          }}
          transition={{
            rotateX: { type: 'spring', stiffness: 120, damping: 14 },
            rotateY: { type: 'spring', stiffness: 120, damping: 14 },
            y: { duration: 5.6, repeat: Infinity, ease: 'easeInOut' },
          }}
          style={{ transformStyle: 'preserve-3d' }}
          className="relative h-full w-full"
        >
          <div
            className="absolute inset-0 rounded-[2rem] border border-white/10 p-7 shadow-glow backdrop-blur-xl [backface-visibility:hidden]"
            style={{ background: gradient }}
          >
            <div className="flex h-full flex-col justify-between">
              <div>
                <p className="font-orbitron text-xs uppercase tracking-[0.32em] text-white/60">Project</p>
                <h3 className="mt-5 font-orbitron text-3xl text-white">{project.title}</h3>
                <p className="mt-4 text-sm leading-7 text-white/68">{project.description}</p>
              </div>
              <div>
                <div className="flex flex-wrap gap-2">
                  {project.stack.slice(0, 4).map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-white/10 px-3 py-1 text-xs uppercase tracking-[0.2em] text-white/72"
                    >
                      {item}
                    </span>
                  ))}
                </div>
                <p className="mt-6 text-sm uppercase tracking-[0.28em] text-cyanGlow">Click to flip</p>
              </div>
            </div>
          </div>

          <div
            className="absolute inset-0 rounded-[2rem] border border-white/10 bg-slate-950/90 p-7 shadow-neon [backface-visibility:hidden]"
            style={{ transform: 'rotateY(180deg)' }}
          >
            <div className="flex h-full flex-col justify-between">
              <div>
                <p className="font-orbitron text-xs uppercase tracking-[0.32em] text-neonGreen">Project Details</p>
                <h3 className="mt-4 font-orbitron text-3xl text-white">{project.title}</h3>
                <p className="mt-5 text-sm leading-7 text-white/70">{project.highlight}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {project.stack.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-cyanGlow/20 bg-cyanGlow/5 px-3 py-1 text-xs uppercase tracking-[0.2em] text-cyanGlow"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex items-center justify-between">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  onClick={(event) => event.stopPropagation()}
                  className="rounded-full border border-white/15 px-5 py-3 font-orbitron text-xs uppercase tracking-[0.24em] text-white transition hover:border-cyanGlow hover:text-cyanGlow"
                >
                  View GitHub
                </a>
                <span className="text-xs uppercase tracking-[0.3em] text-white/45">Tap card to close</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.article>
  );
}

export default function ProjectCards() {
  const [activeId, setActiveId] = useState(null);
  const [hoverBoost, setHoverBoost] = useState(null);

  return (
    <section id="projects" className="relative overflow-hidden px-6 py-24 md:px-10 lg:px-16">
      <div
        className={`absolute inset-0 transition duration-700 ${
          hoverBoost ? 'bg-[radial-gradient(circle_at_center,rgba(77,246,255,0.08),transparent_38%)]' : ''
        }`}
      />
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.8 }}
          className="mb-12 max-w-3xl"
        >
          <p className="font-orbitron text-xs uppercase tracking-[0.4em] text-neonGreen">Selected Work</p>
          <h2 className="mt-4 font-orbitron text-4xl text-white md:text-5xl">
            Projects that reflect how I solve problems and ship complete solutions.
          </h2>
          <p className="mt-5 text-base leading-7 text-white/68">
            Each project highlights a different strength, from product thinking and backend logic to machine learning and user experience.
          </p>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              activeId={activeId}
              setActiveId={setActiveId}
              setHoverBoost={setHoverBoost}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
