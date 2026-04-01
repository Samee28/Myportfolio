import { motion } from 'framer-motion';

const navItems = [
  { label: 'Hero', href: '#hero' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className="fixed inset-x-0 top-0 z-50 mx-auto mt-4 flex w-[min(94vw,1120px)] items-center justify-between rounded-full border border-white/10 bg-white/6 px-4 py-3 backdrop-blur-xl md:px-6"
    >
      <a href="#hero" className="font-orbitron text-sm uppercase tracking-[0.35em] text-cyanGlow">
        Sameeksha
      </a>
      <nav className="hidden items-center gap-5 text-sm text-white/75 md:flex">
        {navItems.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="transition hover:text-cyanGlow"
          >
            {item.label}
          </a>
        ))}
      </nav>
      <a
        href="mailto:raisameeksha174@gmail.com"
        className="rounded-full border border-cyanGlow/30 px-4 py-2 text-xs uppercase tracking-[0.25em] text-cyanGlow transition hover:border-cyanGlow hover:bg-cyanGlow/10"
      >
        Connect
      </a>
    </motion.header>
  );
}
