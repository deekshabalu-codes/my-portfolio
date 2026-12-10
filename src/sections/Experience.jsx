import { useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { earlierInternships, experiences } from '../data/experience';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { Section } from '../components/Section';
import { Reveal } from '../components/Reveal';
import { Tag } from '../components/Tag';

const EASE = [0.22, 1, 0.36, 1];

export function Experience() {
  const timelineRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const [showEarlier, setShowEarlier] = useState(false);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 75%'],
  });
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <Section
      id="experience"
      eyebrow="02 · Experience"
      titleLines={['Where engineering', 'meets publication.']}
      subtitle="Shipping full-stack workflows, scaling organic search visibility, and turning complex technical subjects into clear documentation."
    >
      <div ref={timelineRef} className="relative">
        {/* Static track */}
        <div
          aria-hidden="true"
          className="absolute top-2 bottom-2 left-4 w-px bg-border md:left-1/2 md:-translate-x-1/2"
        />

        {/* Animated drawing line */}
        <motion.div
          aria-hidden="true"
          className="absolute top-2 bottom-2 left-4 w-[1.5px] origin-top bg-accent md:left-1/2 md:-translate-x-1/2"
          style={{ scaleY: reducedMotion ? 1 : lineScaleY }}
        />

        <div className="space-y-10 sm:space-y-12">
          {experiences.map((exp, idx) => {
            const isLeft = idx % 2 === 0;
            return (
              <div
                key={exp.id}
                className={`relative grid items-start gap-6 pl-12 md:grid-cols-2 md:gap-12 md:pl-0`}
              >
                {/* Timeline node */}
                <span
                  aria-hidden="true"
                  className={`absolute top-6 left-4 flex h-3.5 w-3.5 -translate-x-1/2 items-center justify-center rounded-full border-2 border-bg md:left-1/2 ${
                    exp.current ? 'bg-mint ring-4 ring-mint/20' : 'bg-accent'
                  }`}
                />

                {/* Card placement alternating left & right on md+ */}
                <div
                  className={
                    isLeft
                      ? 'md:col-start-1 md:pr-6'
                      : 'md:col-start-2 md:pl-6'
                  }
                >
                  <Reveal direction={isLeft ? 'left' : 'right'} delay={0.05}>
                    <article className="theme-transition rounded-2xl border border-border bg-surface p-6 hover:border-accent/40 sm:p-7">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-center gap-3.5">
                          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border bg-elevated font-mono text-xs font-semibold tracking-tight text-text">
                            {exp.monogram}
                          </div>
                          <div>
                            <h3 className="text-lg font-semibold leading-snug text-text">
                              {exp.role}
                            </h3>
                            <p className="text-sm text-muted">
                              {exp.company} · {exp.location}
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="mt-4 flex flex-wrap items-center gap-2">
                        <Tag variant={exp.current ? 'mint' : 'default'}>
                          {exp.period}
                        </Tag>
                      </div>

                      <ul className="mt-4 space-y-2 text-sm leading-relaxed text-muted">
                        {exp.highlights.map((bullet, bIdx) => (
                          <li key={bIdx} className="flex gap-2.5">
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent"
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-5 flex flex-wrap gap-1.5 border-t border-border pt-4">
                        {exp.tags.map((tag) => (
                          <Tag key={tag}>{tag}</Tag>
                        ))}
                      </div>
                    </article>
                  </Reveal>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Compact expandable "Earlier" internships row */}
      <Reveal direction="up" delay={0.1} className="mt-14">
        <div className="theme-transition rounded-2xl border border-border bg-surface">
          <button
            type="button"
            onClick={() => setShowEarlier((prev) => !prev)}
            aria-expanded={showEarlier}
            className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left"
          >
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
                Earlier Internships
              </span>
              <p className="mt-1 text-sm text-muted">
                4 foundational engineering &amp; data internships (Nurture Infotech, CogniFyz, Main Flow, Mach IT)
              </p>
            </div>
            <ChevronDown
              className={`h-5 w-5 shrink-0 text-muted transition-transform duration-300 ${
                showEarlier ? 'rotate-180 text-accent' : ''
              }`}
            />
          </button>

          <AnimatePresence initial={false}>
            {showEarlier && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.35, ease: EASE }}
                className="overflow-hidden"
              >
                <div className="grid gap-4 border-t border-border p-6 sm:grid-cols-2">
                  {earlierInternships.map((item) => (
                    <div
                      key={item.id}
                      className="theme-transition rounded-xl border border-border bg-elevated/60 p-4"
                    >
                      <h4 className="text-sm font-semibold text-text">{item.role}</h4>
                      <p className="mt-0.5 font-mono text-[11px] text-accent">
                        {item.company}
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-muted">
                        {item.summary}
                      </p>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </Reveal>
    </Section>
  );
}
