import { useCallback, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight, Download } from 'lucide-react';
import { profile } from '../data/profile';
import { socials } from '../data/socials';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { Typewriter } from '../components/Typewriter';
import { SocialIcon } from '../components/SocialIcon';

const EASE = [0.22, 1, 0.36, 1];

export function Hero() {
  const reducedMotion = useReducedMotion();
  const [typedDone, setTypedDone] = useState(reducedMotion);

  const handleTypingComplete = useCallback(() => {
    setTypedDone(true);
  }, []);

  const reveal = typedDone || reducedMotion;

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden pt-20 pb-16"
    >
      {/* Subtle Electric Indigo radial glow behind hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 h-[520px] w-[780px] -translate-x-1/2 rounded-full opacity-20 blur-[120px] dark:opacity-25"
        style={{
          background:
            'radial-gradient(circle, rgba(91,91,255,0.55) 0%, rgba(91,91,255,0.12) 45%, transparent 72%)',
        }}
      />

      <div className="relative mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="max-w-4xl">
          {/* Status chip */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-border bg-surface/80 px-3.5 py-1.5 backdrop-blur-sm"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-mint opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-mint" />
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-text">
              {profile.status}
            </span>
            <span className="hidden text-muted sm:inline">·</span>
            <span className="hidden font-mono text-[11px] text-muted sm:inline">
              {profile.location}
            </span>
          </motion.div>

          {/* Name with custom typewriter + blinking accent cursor */}
          <h1 className="font-serif text-[clamp(2.5rem,7.6vw,6.25rem)] leading-[0.98] tracking-tight text-text">
            <Typewriter
              text={profile.name}
              speed={70}
              startDelay={reducedMotion ? 0 : 320}
              onComplete={handleTypingComplete}
            />
          </h1>

          {/* Fade/slide in after typewriter completes */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={reveal ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
            transition={{ duration: 0.65, ease: EASE }}
          >
            <p className="mt-6 font-mono text-xs uppercase tracking-[0.12em] text-accent sm:text-sm">
              {profile.headline}
            </p>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
              {profile.shortIntro}
            </p>

            {/* Primary CTAs */}
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2.5 rounded-full bg-text px-6 py-3 text-sm font-medium text-bg transition-all duration-300 hover:bg-accent hover:text-white"
              >
                <span>View Projects</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>

              <a
                href={profile.resumeUrl}
                download="Deeksha-Balakrishnan-Resume.pdf"
                className="theme-transition inline-flex items-center gap-2.5 rounded-full border border-border bg-surface px-6 py-3 text-sm font-medium text-text hover:border-accent hover:text-accent"
              >
                <Download className="h-4 w-4" />
                <span>Download Resume</span>
              </a>
            </div>

            {/* Social icon row */}
            <div className="mt-10 flex flex-wrap items-center gap-3">
              <span className="mr-2 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                Connect
              </span>
              {socials.links.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  target={item.id === 'email' ? undefined : '_blank'}
                  rel={item.id === 'email' ? undefined : 'noopener noreferrer'}
                  aria-label={`${item.label} (${item.handle})`}
                  title={item.label}
                  className="theme-transition flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-muted hover:-translate-y-0.5 hover:border-accent hover:text-accent"
                >
                  <SocialIcon id={item.id} className="h-4 w-4" />
                </a>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.a
          href="#about"
          aria-label="Scroll to About section"
          initial={reducedMotion ? false : { opacity: 0 }}
          animate={reveal ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mt-16 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-muted transition-colors hover:text-text sm:mt-20"
        >
          <span>Scroll</span>
          <motion.span
            animate={reducedMotion ? {} : { y: [0, 4, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ArrowDown className="h-3.5 w-3.5 text-accent" />
          </motion.span>
        </motion.a>
      </div>
    </section>
  );
}
