import { useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion';
import { ArrowRight, CheckCircle2, Mail, Send } from 'lucide-react';
import { socials } from '../data/socials';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { Section } from '../components/Section';
import { Reveal } from '../components/Reveal';
import { SocialIcon } from '../components/SocialIcon';

function MagneticButton({ children, onClick }) {
  const reducedMotion = useReducedMotion();
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 250, damping: 18 });
  const springY = useSpring(y, { stiffness: 250, damping: 18 });

  const onMove = (e) => {
    if (reducedMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - (rect.left + rect.width / 2)) * 0.22);
    y.set((e.clientY - (rect.top + rect.height / 2)) * 0.22);
  };

  const onLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.button
      ref={ref}
      type="button"
      onClick={onClick}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={reducedMotion ? undefined : { x: springX, y: springY }}
      className="group inline-flex items-center gap-3 rounded-full bg-accent px-7 py-3.5 text-sm font-medium text-white shadow-lg shadow-accent/20 transition-opacity hover:opacity-95"
    >
      {children}
    </motion.button>
  );
}

export function Contact() {
  const formInputRef = useRef(null);
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error
  const [serverError, setServerError] = useState('');

  const formspreeId = import.meta.env.VITE_FORMSPREE_ID;
  const isFormspreeConfigured =
    Boolean(formspreeId) && formspreeId !== 'your_formspree_id';

  const validate = () => {
    const next = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = 'Please enter your name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = 'Please share a brief message (at least 10 characters).';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError('');
    if (!validate()) return;

    if (!isFormspreeConfigured) {
      // Open pre-filled email client when Formspree ID is not yet set in .env
      const subject = encodeURIComponent(`Portfolio Inquiry from ${form.name.trim()}`);
      const body = encodeURIComponent(
        `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`
      );
      window.location.href = `mailto:${socials.email}?subject=${subject}&body=${body}`;
      setStatus('success');
      setForm({ name: '', email: '', message: '' });
      return;
    }

    setStatus('submitting');
    try {
      const response = await fetch(`https://formspree.io/f/${formspreeId}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          message: form.message.trim(),
          _replyto: form.email.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error('Unable to submit message right now.');
      }

      setStatus('success');
      setForm({ name: '', email: '', message: '' });
    } catch {
      setStatus('error');
      setServerError(
        `Message could not be sent automatically. Please email ${socials.email} directly.`
      );
    }
  };

  return (
    <Section id="contact" eyebrow="07 · Contact">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
        {/* Left: Editorial headline + magnetic CTA + socials */}
        <div className="lg:col-span-5">
          <Reveal direction="left">
            <h2 className="font-serif text-4xl leading-[1.04] tracking-tight text-text sm:text-5xl lg:text-6xl">
              Let&apos;s build something worth reading.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-muted">
              Available for full-time software development, technical writing, SaaS
              product documentation, and SEO content roles. Based in Coimbatore and open
              to relocation.
            </p>

            <div className="mt-8">
              <MagneticButton
                onClick={() => formInputRef.current?.focus()}
              >
                <span>Start a conversation</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </MagneticButton>
            </div>

            <div className="mt-10 border-t border-border pt-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                Direct Email
              </p>
              <a
                href={`mailto:${socials.email}`}
                className="mt-2 inline-flex items-center gap-2 text-sm font-medium text-text transition-colors hover:text-accent"
              >
                <Mail className="h-4 w-4 text-accent" />
                {socials.email}
              </a>

              <div className="mt-6 flex flex-wrap gap-2.5">
                {socials.links.map((item) => (
                  <a
                    key={item.id}
                    href={item.href}
                    target={item.id === 'email' ? undefined : '_blank'}
                    rel={item.id === 'email' ? undefined : 'noopener noreferrer'}
                    aria-label={item.label}
                    className="theme-transition inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-2 text-xs text-muted hover:border-accent hover:text-accent"
                  >
                    <SocialIcon id={item.id} className="h-3.5 w-3.5" />
                    <span>{item.label}</span>
                  </a>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        {/* Right: Contact Form */}
        <div className="lg:col-span-7">
          <Reveal direction="right">
            <div className="theme-transition rounded-3xl border border-border bg-surface p-6 sm:p-8">
              <AnimatePresence mode="wait">
                {status === 'success' ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex min-h-[340px] flex-col items-center justify-center text-center"
                  >
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-mint/15 text-emerald-700 dark:text-mint">
                      <CheckCircle2 className="h-7 w-7" />
                    </div>
                    <h3 className="mt-5 font-serif text-3xl text-text">
                      Message received.
                    </h3>
                    <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">
                      {isFormspreeConfigured
                        ? 'Thank you for reaching out. I will respond within 1–2 business days.'
                        : `Your email client has been prepared for ${socials.email}.`}
                    </p>
                    <button
                      type="button"
                      onClick={() => setStatus('idle')}
                      className="mt-6 rounded-full border border-border bg-elevated px-5 py-2 font-mono text-xs text-text transition-colors hover:border-accent"
                    >
                      Send another message
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    noValidate
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-5"
                  >
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block font-mono text-xs uppercase tracking-wider text-muted"
                      >
                        Name
                      </label>
                      <input
                        ref={formInputRef}
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, name: e.target.value }));
                          if (errors.name) setErrors((prev) => ({ ...prev, name: '' }));
                        }}
                        placeholder="Your name"
                        className="theme-transition mt-2 w-full rounded-xl border border-border bg-elevated px-4 py-3 text-sm text-text placeholder:text-muted/60 focus:border-accent focus:outline-none"
                      />
                      {errors.name && (
                        <p className="mt-1.5 font-mono text-[11px] text-red-500">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block font-mono text-xs uppercase tracking-wider text-muted"
                      >
                        Email
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, email: e.target.value }));
                          if (errors.email) setErrors((prev) => ({ ...prev, email: '' }));
                        }}
                        placeholder="you@company.com"
                        className="theme-transition mt-2 w-full rounded-xl border border-border bg-elevated px-4 py-3 text-sm text-text placeholder:text-muted/60 focus:border-accent focus:outline-none"
                      />
                      {errors.email && (
                        <p className="mt-1.5 font-mono text-[11px] text-red-500">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block font-mono text-xs uppercase tracking-wider text-muted"
                      >
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={4}
                        required
                        value={form.message}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, message: e.target.value }));
                          if (errors.message) {
                            setErrors((prev) => ({ ...prev, message: '' }));
                          }
                        }}
                        placeholder="Tell me about the role, product, or documentation project..."
                        className="theme-transition mt-2 w-full resize-y rounded-xl border border-border bg-elevated px-4 py-3 text-sm text-text placeholder:text-muted/60 focus:border-accent focus:outline-none"
                      />
                      {errors.message && (
                        <p className="mt-1.5 font-mono text-[11px] text-red-500">
                          {errors.message}
                        </p>
                      )}
                    </div>

                    {serverError && (
                      <p className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-2.5 text-xs text-red-500">
                        {serverError}
                      </p>
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                      <span className="font-mono text-[11px] text-muted">
                        Delivered to {socials.email}
                      </span>
                      <button
                        type="submit"
                        disabled={status === 'submitting'}
                        className="inline-flex items-center gap-2 rounded-full bg-text px-6 py-3 text-sm font-medium text-bg transition-colors hover:bg-accent hover:text-white disabled:opacity-60"
                      >
                        <span>
                          {status === 'submitting' ? 'Sending...' : 'Send Message'}
                        </span>
                        <Send className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
