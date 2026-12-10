import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { education } from '../data/education';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { Section } from '../components/Section';
import { Reveal } from '../components/Reveal';
import { Tag } from '../components/Tag';

function CgpaRing({ cgpa, maxCgpa }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const reducedMotion = useReducedMotion();

  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const targetRatio = cgpa / maxCgpa;
  const strokeDashoffset = circumference * (1 - targetRatio);

  return (
    <div ref={ref} className="relative flex h-36 w-36 shrink-0 items-center justify-center">
      <svg className="h-full w-full -rotate-90" viewBox="0 0 124 124" aria-hidden="true">
        <circle
          cx="62"
          cy="62"
          r={radius}
          fill="none"
          stroke="var(--border)"
          strokeWidth="6"
        />
        <motion.circle
          cx="62"
          cy="62"
          r={radius}
          fill="none"
          stroke="var(--accent)"
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: reducedMotion ? strokeDashoffset : circumference }}
          animate={
            inView
              ? { strokeDashoffset }
              : { strokeDashoffset: reducedMotion ? strokeDashoffset : circumference }
          }
          transition={{ duration: reducedMotion ? 0 : 1.2, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <span className="font-serif text-3xl tracking-tight text-text">{cgpa}</span>
        <span className="font-mono text-[10px] uppercase tracking-widest text-muted">
          / {maxCgpa} CGPA
        </span>
      </div>
    </div>
  );
}

export function Education() {
  return (
    <Section
      id="education"
      eyebrow="05 · Education"
      titleLines={['Academic foundation.']}
    >
      <div className="space-y-6">
        {education.map((edu) => (
          <Reveal key={edu.id} direction="left">
            <div className="theme-transition flex flex-col justify-between gap-8 rounded-3xl border border-border bg-surface p-7 sm:p-9 md:flex-row md:items-center">
              <div className="max-w-2xl space-y-3">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-elevated text-accent">
                    <GraduationCap className="h-4 w-4" />
                  </span>
                  <Tag variant="accent">{edu.period}</Tag>
                  <Tag variant="sand">{edu.location}</Tag>
                </div>

                <h3 className="font-serif text-3xl tracking-tight text-text sm:text-4xl">
                  {edu.degree}
                </h3>
                <p className="font-mono text-xs uppercase tracking-[0.12em] text-accent">
                  Specialization: {edu.specialization}
                </p>
                <p className="text-base font-medium text-text/90">{edu.institution}</p>

                <ul className="space-y-1.5 pt-2 text-sm leading-relaxed text-muted">
                  {edu.highlights.map((item, idx) => (
                    <li key={idx} className="flex gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex items-center justify-center md:justify-end">
                <CgpaRing cgpa={edu.cgpa} maxCgpa={edu.maxCgpa} />
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
