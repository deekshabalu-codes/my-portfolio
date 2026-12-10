import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Globe, MapPin } from 'lucide-react';
import { profile } from '../data/profile';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { Section } from '../components/Section';
import { Reveal } from '../components/Reveal';
import { Tag } from '../components/Tag';

function CountUpStat({ value, decimals = 0, prefix = '', suffix = '', label }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const reducedMotion = useReducedMotion();
  const [display, setDisplay] = useState(reducedMotion ? value : 0);

  useEffect(() => {
    if (!inView) return;
    if (reducedMotion) {
      setDisplay(value);
      return;
    }

    const duration = 1100;
    const start = performance.now();
    let frameId;

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(value * eased);
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        setDisplay(value);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [inView, value, reducedMotion]);

  const formatted = decimals > 0 ? display.toFixed(decimals) : Math.round(display).toString();

  return (
    <div
      ref={ref}
      className="theme-transition rounded-2xl border border-border bg-surface p-4 sm:p-5"
    >
      <div className="font-serif text-3xl tracking-tight text-text sm:text-4xl">
        <span className="text-accent">{prefix}</span>
        <span>{formatted}</span>
        <span className="text-accent">{suffix}</span>
      </div>
      <p className="mt-1.5 font-mono text-[11px] uppercase tracking-wider text-muted">
        {label}
      </p>
    </div>
  );
}

function PortraitFrame() {
  const reducedMotion = useReducedMotion();
  const cardRef = useRef(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [6, -6]), {
    stiffness: 200,
    damping: 24,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-6, 6]), {
    stiffness: 200,
    damping: 24,
  });

  const handleMouseMove = (e) => {
    if (reducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div style={{ perspective: 900 }} className="relative mx-auto max-w-sm lg:mx-0">
      {/* Thin offset accent border */}
      <div
        aria-hidden="true"
        className="absolute inset-0 translate-x-3 translate-y-3 rounded-3xl border border-accent/60"
      />
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={reducedMotion ? undefined : { rotateX, rotateY }}
        className="theme-transition relative overflow-hidden rounded-3xl border border-border bg-surface"
      >
        <img
          src={profile.photo}
          alt={profile.photoAlt}
          loading="lazy"
          className="aspect-[3/4] w-full object-cover object-top"
        />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent p-5 text-white">
          <div className="flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-wider">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-mint" />
              {profile.location}
            </span>
            <span className="text-sand">{profile.relocation}</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export function About() {
  return (
    <Section
      id="about"
      eyebrow="01 · About"
      titleLines={['Engineering precision,', 'editorial clarity.']}
    >
      <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
        {/* Left: Portrait */}
        <Reveal direction="left" className="lg:col-span-5">
          <PortraitFrame />
        </Reveal>

        {/* Right: Bio + Stats + Languages */}
        <div className="space-y-8 lg:col-span-7">
          <Reveal direction="right" className="space-y-4">
            {profile.bioParagraphs.map((para, idx) => (
              <p key={idx} className="text-base leading-relaxed text-muted sm:text-lg">
                {para}
              </p>
            ))}

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-muted">
                <Globe className="h-3.5 w-3.5 text-accent" />
                Languages:
              </span>
              {profile.languages.map((lang) => (
                <Tag key={lang.name} variant="sand">
                  {lang.name} ({lang.level})
                </Tag>
              ))}
            </div>
          </Reveal>

          {/* Animated count-up stats */}
          <Reveal direction="up" delay={0.1}>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
              {profile.stats.map((stat) => (
                <CountUpStat key={stat.id} {...stat} />
              ))}
            </div>
          </Reveal>
        </div>
      </div>

      {/* Grouped skills */}
      <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {profile.skillGroups.map((group, idx) => (
          <Reveal key={group.category} direction="up" delay={idx * 0.06}>
            <div className="theme-transition h-full rounded-2xl border border-border bg-surface p-5">
              <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
                {group.category}
              </h3>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {group.items.map((skill) => (
                  <Tag key={skill}>{skill}</Tag>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      {/* Slow infinite marquee of tool names */}
      <Reveal direction="up" delay={0.15} className="mt-12">
        <div className="theme-transition relative overflow-hidden rounded-full border border-border bg-surface/70 py-3">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-bg to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-bg to-transparent"
          />
          <div className="animate-marquee items-center gap-8 px-4">
            {[...profile.marqueeTools, ...profile.marqueeTools].map((tool, index) => (
              <span
                key={`${tool}-${index}`}
                className="inline-flex shrink-0 items-center gap-3 font-mono text-xs uppercase tracking-[0.15em] text-muted"
              >
                <span className="h-1 w-1 rounded-full bg-accent/70" />
                {tool}
              </span>
            ))}
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
