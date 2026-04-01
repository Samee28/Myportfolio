import emailjs from '@emailjs/browser';
import { motion } from 'framer-motion';
import { useRef, useState } from 'react';

const socials = [
  { label: 'GitHub', href: 'https://github.com/Samee28' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/sameeksha-rai-50b995217/' },
  { label: 'Email', href: 'mailto:raisameeksha174@gmail.com' },
  { label: 'Portfolio', href: 'https://my-portfolio-3-gaq0.onrender.com/' },
];

export default function Contact() {
  const formRef = useRef(null);
  const [status, setStatus] = useState('idle');
  const [statusMessage, setStatusMessage] = useState('');
  const [form, setForm] = useState({
    name: '',
    email: '',
    signal: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

  const handleChange = (field) => (event) => {
    const value = event.target.value;
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: '' }));
    if (status !== 'idle') {
      setStatus('idle');
      setStatusMessage('');
    }
  };

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!form.email.trim()) {
      nextErrors.email = 'Please enter your email.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.signal.trim()) nextErrors.signal = 'Please add a project, role, or subject.';
    if (!form.message.trim()) {
      nextErrors.message = 'Please write a short message.';
    } else if (form.message.trim().length < 20) {
      nextErrors.message = 'Message should be at least 20 characters.';
    }
    return nextErrors;
  };

  return (
    <section id="contact" className="px-6 py-24 md:px-10 lg:px-16">
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.95fr_1.05fr]">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="rounded-[2rem] border border-white/10 bg-white/5 p-8 backdrop-blur-xl"
        >
          <p className="font-orbitron text-xs uppercase tracking-[0.4em] text-neonGreen">Send Signal</p>
          <h2 className="mt-4 font-orbitron text-4xl text-white md:text-5xl">Let&apos;s connect and build something meaningful.</h2>
          <p className="mt-5 text-base leading-7 text-white/68">
            Reach out for collaborations, internships, product ideas, or simply to talk engineering and AI.
          </p>
          <div className="mt-8 space-y-4">
            <p className="text-sm uppercase tracking-[0.25em] text-white/45">Direct Line</p>
            <a href="mailto:raisameeksha174@gmail.com" className="block font-orbitron text-lg text-cyanGlow">
              raisameeksha174@gmail.com
            </a>
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-white/10 px-4 py-2 text-sm text-white/70 transition hover:border-cyanGlow/50 hover:text-cyanGlow"
              >
                {social.label}
              </a>
            ))}
          </div>
        </motion.div>

        <motion.form
          ref={formRef}
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          onSubmit={async (event) => {
            event.preventDefault();
            const nextErrors = validate();
            if (Object.keys(nextErrors).length > 0) {
              setErrors(nextErrors);
              setStatus('error');
              setStatusMessage('');
              return;
            }
            if (!serviceId || !templateId || !publicKey) {
              setStatus('config-error');
              setStatusMessage('');
              return;
            }

            try {
              setStatus('sending');
              setStatusMessage('');
              await emailjs.sendForm(serviceId, templateId, formRef.current, {
                publicKey,
              });
              setStatus('success');
              setStatusMessage('');
              setForm({
                name: '',
                email: '',
                signal: '',
                message: '',
              });
            } catch (error) {
              setStatus('send-error');
              setStatusMessage(
                error?.text || error?.message || 'EmailJS rejected the request.',
              );
              console.error('EmailJS send failed:', error);
            }
          }}
          className="relative overflow-hidden rounded-[2rem] border border-cyanGlow/15 bg-slate-950/80 p-8 shadow-glow"
        >
          <div className="pointer-events-none absolute inset-x-0 top-0 h-20 animate-scan bg-gradient-to-b from-cyanGlow/10 to-transparent" />
          <div className="space-y-5">
            {[
              ['Name', 'name', 'text'],
              ['Email', 'email', 'email'],
              ['Project Signal', 'signal', 'text'],
            ].map(([label, field, type]) => (
              <label key={label} className="block">
                <span className="mb-2 block font-orbitron text-xs uppercase tracking-[0.35em] text-white/45">
                  {label}
                </span>
                <input
                  type={type}
                  name={field === 'name' ? 'name' : field === 'email' ? 'email' : 'title'}
                  placeholder={`> ${label.toLowerCase().replace(' ', '_')}`}
                  value={form[field]}
                  onChange={handleChange(field)}
                  className={`w-full rounded-2xl border bg-white/5 px-4 py-4 font-mono text-sm text-cyanGlow outline-none transition focus:border-cyanGlow/50 ${
                    errors[field] ? 'border-rose-400/70' : 'border-white/10'
                  }`}
                />
                {errors[field] ? <p className="mt-2 text-sm text-rose-300">{errors[field]}</p> : null}
              </label>
            ))}
            <label className="block">
              <span className="mb-2 block font-orbitron text-xs uppercase tracking-[0.35em] text-white/45">Message</span>
              <textarea
                rows="6"
                name="message"
                placeholder="> describe_the_mission"
                value={form.message}
                onChange={handleChange('message')}
                className={`w-full rounded-2xl border bg-white/5 px-4 py-4 font-mono text-sm text-cyanGlow outline-none transition focus:border-cyanGlow/50 ${
                  errors.message ? 'border-rose-400/70' : 'border-white/10'
                }`}
              />
              {errors.message ? <p className="mt-2 text-sm text-rose-300">{errors.message}</p> : null}
            </label>
            <button
              type="submit"
              disabled={status === 'sending'}
              className="inline-flex items-center justify-center rounded-full bg-cyanGlow px-7 py-3 font-orbitron text-sm uppercase tracking-[0.24em] text-slate-950 transition hover:-translate-y-0.5 hover:shadow-glow"
            >
              {status === 'sending'
                ? 'Sending...'
                : status === 'success'
                  ? 'Message Sent Successfully'
                  : 'Transmit →'}
            </button>
            {status === 'success' ? (
              <p className="text-sm text-emerald-300">
                Your message was sent successfully.
              </p>
            ) : null}
            {status === 'error' ? (
              <p className="text-sm text-rose-300">
                Please fix the highlighted fields before sending.
              </p>
            ) : null}
            {status === 'send-error' ? (
              <p className="text-sm text-rose-300">
                Message could not be sent. {statusMessage || 'Please try again.'}
              </p>
            ) : null}
            {status === 'config-error' ? (
              <p className="text-sm text-amber-300">
                EmailJS is not configured yet. Add your service ID, template ID, and public key first.
              </p>
            ) : null}
            {status === 'idle' ? (
              <p className="text-sm text-white/50">
                Fill all fields and send the message directly from the site.
              </p>
            ) : null}
          </div>
        </motion.form>
      </div>
    </section>
  );
}
