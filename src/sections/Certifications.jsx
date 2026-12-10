import { motion } from 'framer-motion';
import { Award } from 'lucide-react';
import { achievements, certifications } from '../data/certifications';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { Section } from '../components/Section';
import { Reveal } from '../components/Reveal';
import { IssuerBadge } from '../components/IssuerBadge';

const EASE = [0.22, 1, 0.36, 1];

export function Certifications() {
  const reducedMotion = useReducedMotion();

  return (
    <Section
      id="certifications"
      eyebrow="04 · Credentials"
      titleLines={['Verified depth across', 'cloud, AI & craft.']}
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {certifications.map((cert, idx) => (
          <motion.div
            key={cert.id}
            initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
            whileInView={reducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: reducedMotion ? 0.2 : 0.55,
              delay: reducedMotion ? 0 : Math.min((idx % 3) * 0.06, 0.18),
              ease: EASE,
            }}
            className="theme-transition group flex items-start gap-4 rounded-2xl border border-border bg-surface p-5 hover:border-accent/40"
          >
            <IssuerBadge
              iconSlug={cert.iconSlug}
              monogram={cert.monogram}
              brandColor={cert.brandColor}
              issuer={cert.issuer}
            />
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] text-muted">{cert.issuer}</span>
                <span className="font-mono text-[11px] text-accent">{cert.year}</span>
              </div>
              <h3 className="mt-1 text-sm font-semibold leading-snug text-text">
                {cert.title}
              </h3>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Slim Patents & Achievements strip */}
      <Reveal direction="up" delay={0.12} className="mt-12">
        <div className="theme-transition rounded-2xl border border-border bg-elevated/60 p-6 sm:p-7">
          <div className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-accent">
            <Award className="h-4 w-4" />
            <span>Patents &amp; Achievements</span>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {achievements.map((item, idx) => (
              <div
                key={idx}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-text/90"
              >
                <span
                  aria-hidden="true"
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-mint"
                />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
