import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Clock, Sparkles } from 'lucide-react';
import { articles, writingCategories, writingFeature } from '../data/writing';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { Section } from '../components/Section';
import { Reveal } from '../components/Reveal';
import { Tag } from '../components/Tag';
import { SocialIcon } from '../components/SocialIcon';

const EASE = [0.22, 1, 0.36, 1];

function ArticleThumbnail({ category, pattern }) {
  const patternStyles = {
    grid: {
      backgroundImage:
        'linear-gradient(to right, var(--border) 1px, transparent 1px), linear-gradient(to bottom, var(--border) 1px, transparent 1px)',
      backgroundSize: '20px 20px',
    },
    dots: {
      backgroundImage:
        'radial-gradient(var(--muted) 1px, transparent 1px)',
      backgroundSize: '14px 14px',
      opacity: 0.25,
    },
    rings: {
      backgroundImage:
        'repeating-radial-gradient(circle at 85% 20%, transparent 0, transparent 14px, var(--border) 14px, var(--border) 15px)',
    },
    diagonal: {
      backgroundImage:
        'repeating-linear-gradient(-45deg, transparent, transparent 12px, var(--border) 12px, var(--border) 13px)',
    },
  };

  return (
    <div className="relative h-28 w-full overflow-hidden rounded-xl border border-border bg-elevated">
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-65 transition-transform duration-500 group-hover:scale-105"
        style={patternStyles[pattern] || patternStyles.grid}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-tr from-bg/70 via-transparent to-accent/10"
      />
      <div className="relative flex h-full items-end justify-between p-3.5">
        <Tag variant="default" className="bg-surface/90 text-text backdrop-blur-sm">
          {category}
        </Tag>
      </div>
    </div>
  );
}

export function Writing() {
  const [activeCategory, setActiveCategory] = useState('All');
  const reducedMotion = useReducedMotion();

  const filteredArticles =
    activeCategory === 'All'
      ? articles
      : articles.filter((a) => a.filterGroup === activeCategory);

  return (
    <Section
      id="writing"
      eyebrow="06 · Writing & SEO"
      titleLines={['Words engineered', 'to rank and teach.']}
    >
      {/* Featured Banner: AllCollegeEvent.com */}
      <Reveal direction="up">
        <div className="theme-transition relative mb-10 overflow-hidden rounded-3xl border border-border bg-surface p-7 sm:p-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full opacity-20 blur-3xl"
            style={{ background: 'radial-gradient(circle, #5B5BFF 0%, transparent 70%)' }}
          />
          <div className="relative flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div>
              <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-emerald-700 dark:text-mint">
                <Sparkles className="h-3.5 w-3.5" />
                Featured Publication
              </span>
              <h3 className="mt-3 font-serif text-3xl tracking-tight text-text sm:text-4xl">
                {writingFeature.heading}
              </h3>
              <p className="mt-2 font-mono text-xs text-muted sm:text-sm">
                {writingFeature.subline}
              </p>
            </div>

            <a
              href={writingFeature.ctaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex shrink-0 items-center gap-2.5 self-start rounded-full bg-accent px-6 py-3 text-sm font-medium text-white transition-all hover:opacity-90 md:self-auto"
            >
              <span>{writingFeature.ctaLabel}</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>
      </Reveal>

      {/* Category Filter Chips */}
      <div
        role="tablist"
        aria-label="Filter articles by category"
        className="mb-8 flex flex-wrap gap-2"
      >
        {writingCategories.map((cat) => {
          const active = activeCategory === cat;
          return (
            <button
              key={cat}
              role="tab"
              aria-selected={active}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`relative rounded-full px-3.5 py-1.5 font-mono text-xs transition-colors ${
                active ? 'text-white' : 'text-muted hover:text-text'
              }`}
            >
              {active && (
                <motion.span
                  layoutId="writing-filter-pill"
                  transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                  className="absolute inset-0 rounded-full bg-accent"
                />
              )}
              <span className="relative z-10">{cat}</span>
            </button>
          );
        })}
      </div>

      {/* Editorial Grid of ACE Blog Posts */}
      <motion.div layout className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {filteredArticles.map((article, idx) => (
            <motion.a
              key={article.id}
              layout
              href={article.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
              whileInView={reducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: reducedMotion ? 0.2 : 0.5,
                delay: reducedMotion ? 0 : Math.min((idx % 3) * 0.06, 0.18),
                ease: EASE,
              }}
              className="theme-transition group flex h-full flex-col justify-between rounded-2xl border border-border bg-surface p-5 hover:border-accent/50"
            >
              <div>
                <ArticleThumbnail
                  category={article.category}
                  pattern={article.pattern}
                />
                <h4 className="mt-4 text-base font-semibold leading-snug text-text transition-colors group-hover:text-accent">
                  {article.title}
                </h4>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-border pt-3.5 font-mono text-xs">
                <span className="inline-flex items-center gap-1.5 text-muted">
                  <Clock className="h-3.5 w-3.5" />
                  {article.readTime} read
                </span>
                <span className="inline-flex items-center gap-1 text-text transition-colors group-hover:text-accent">
                  <span>Read</span>
                  <ArrowUpRight className="h-3.5 w-3.5 -translate-x-0.5 opacity-80 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                </span>
              </div>
            </motion.a>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Secondary row: Medium & Substack */}
      <Reveal direction="up" delay={0.1} className="mt-12">
        <div className="theme-transition flex flex-col items-start justify-between gap-5 rounded-2xl border border-border bg-elevated/50 p-6 sm:flex-row sm:items-center">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted">
              {writingFeature.secondaryHeading}
            </p>
            <p className="mt-1 text-sm text-text">
              Essays, developer notes, and long-form reflections on Medium and Substack.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            {writingFeature.platforms.map((p) => (
              <a
                key={p.platform}
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className="theme-transition group inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2 text-xs font-medium text-text hover:border-accent hover:text-accent"
              >
                <SocialIcon id={p.platform} className="h-3.5 w-3.5" />
                <span>{p.label}</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            ))}
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
