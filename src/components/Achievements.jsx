import { motion } from 'framer-motion';

const achievements = [
  {
    title: 'Sports Captain',
    detail: 'Kho-Kho District Champion with leadership instincts shaped on the field as much as in projects.',
    accent: 'from-amber-300 to-yellow-500',
  },
  {
    title: 'Micron Women Mentorship',
    detail: 'Selected for a mentorship experience focused on growth, guidance, and industry exposure.',
    accent: 'from-cyan-300 to-blue-500',
  },
  {
    title: 'LeetCode Journey',
    detail: 'Consistent problem solving practice sharpening algorithmic thinking and coding fluency.',
    accent: 'from-orange-400 to-rose-500',
    link: 'https://leetcode.com/',
  },
];

export default function Achievements() {
  return (
    <section id="achievements" className="px-6 py-24 md:px-10 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.8 }}
          className="mb-12 max-w-3xl"
        >
          <p className="font-orbitron text-xs uppercase tracking-[0.4em] text-neonGreen">Achievements</p>
          <h2 className="mt-4 font-orbitron text-4xl text-white md:text-5xl">
            Highlights that reflect leadership, consistency, and growth.
          </h2>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-3">
          {achievements.map((item, index) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: -40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.65, delay: index * 0.12, type: 'spring' }}
              className="rounded-[2rem] border border-white/10 bg-white/5 p-7 backdrop-blur-xl"
            >
              <div className={`mb-6 h-16 w-16 rounded-2xl bg-gradient-to-br ${item.accent} p-[1px] shadow-glow`}>
                <div className="flex h-full w-full items-center justify-center rounded-2xl bg-slate-950 text-2xl text-white">
                  {index === 0 ? 'T' : index === 1 ? 'M' : 'F'}
                </div>
              </div>
              <h3 className="font-orbitron text-2xl text-white">{item.title}</h3>
              <p className="mt-4 text-sm leading-7 text-white/68">{item.detail}</p>
              {item.link ? (
                <a
                  href={item.link}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 inline-block text-sm uppercase tracking-[0.25em] text-cyanGlow"
                >
                  Open Profile
                </a>
              ) : null}
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
