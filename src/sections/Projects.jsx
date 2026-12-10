import { useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowUpRight, Github } from 'lucide-react';
import { projectCategories, projects } from '../data/projects';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { Section } from '../components/Section';
import { Tag } from '../components/Tag';
import { ProjectModal } from '../components/ProjectModal';

const EASE = [0.22, 1, 0.36, 1];

function ProjectThumbnail({ category, index }) {
  const gradients = {
    Development:
      'radial-gradient(circle at 20% 20%, rgba(91,91,255,0.22), transparent 58%), linear-gradient(135deg, rgba(255,255,255,0.04) 0%, transparent 100%)',
    Documentation:
      'radial-gradient(circle at 80% 25%, rgba(217,205,180,0.22), transparent 55%), linear-gradient(135deg, rgba(91,91,255,0.08) 0%, transparent 100%)',
    'SEO & Content':
      'radial-gradient(circle at 75% 70%, rgba(94,234,176,0.2), transparent 55%), linear-gradient(135deg, rgba(91,91,255,0.12) 0%, transparent 100%)',
    'Research & Patents':
      'radial-gradient(circle at 30% 75%, rgba(91,91,255,0.2), transparent 55%), linear-gradient(135deg, rgba(217,205,180,0.15) 0%, transparent 100%)',
  };

  return (
    <div
      className="relative h-32 w-full overflow-hidden rounded-xl border border-border bg-elevated"
      style={{ backgroundImage: gradients[category] || gradients.Development }}
    >
      {/* Subtle architectural grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            'linear-gradient(to right, var(--border) 1px, transparent 1px), linear-gradient(to bottom, var(--border) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      />
      <div className="relative flex h-full items-end justify-between p-4">
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
          {String(index + 1).padStart(2, '0')} · {category}
        </span>
        <span className="h-2 w-2 rounded-full bg-accent/80" />
      </div>
    </div>
  );
}

function ProjectCard({ project, index, onSelect }) {
  const reducedMotion = useReducedMotion();
  const cardRef = useRef(null);
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50, active: false });

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [4.5, -4.5]), {
    stiffness: 240,
    damping: 26,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-4.5, 4.5]), {
    stiffness: 240,
    damping: 26,
  });

  const handleMouseMove = (e) => {
    if (reducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    mouseX.set(px - 0.5);
    mouseY.set(py - 0.5);
    setSpotlight({ x: px * 100, y: py * 100, active: true });
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    setSpotlight((prev) => ({ ...prev, active: false }));
  };

  return (
    <motion.div
      layout
      initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 24 }}
      whileInView={reducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
      exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: reducedMotion ? 0.2 : 0.55,
        delay: reducedMotion ? 0 : Math.min((index % 3) * 0.07, 0.21),
        ease: EASE,
      }}
      style={{ perspective: 900 }}
      className="h-full"
    >
      <motion.article
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={() => onSelect(project)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onSelect(project);
          }
        }}
        tabIndex={0}
        role="button"
        aria-label={`View case study for ${project.title}`}
        style={reducedMotion ? undefined : { rotateX, rotateY }}
        className="theme-transition group relative flex h-full cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border border-border bg-surface p-5 hover:border-accent/50"
      >
        {/* Cursor-following spotlight */}
        {!reducedMotion && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-300"
            style={{
              opacity: spotlight.active ? 1 : 0,
              background: `radial-gradient(360px circle at ${spotlight.x}% ${spotlight.y}%, rgba(91, 91, 255, 0.11), transparent 60%)`,
            }}
          />
        )}

        <div className="relative">
          <ProjectThumbnail category={project.category} index={index} />

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
            {project.badge && <Tag variant="sand">{project.badge}</Tag>}
            <span className="font-mono text-[11px] text-muted">{project.year}</span>
          </div>

          <h3 className="mt-3 text-lg font-semibold leading-snug text-text transition-colors group-hover:text-accent">
            {project.title}
          </h3>

          <p className="mt-2 text-sm leading-relaxed text-muted">
            {project.shortDesc}
          </p>
        </div>

        <div className="relative mt-5">
          <div className="flex flex-wrap gap-1.5">
            {project.stack.slice(0, 4).map((item) => (
              <Tag key={item}>{item}</Tag>
            ))}
          </div>

          <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
            <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-text group-hover:text-accent">
              <span>View case study</span>
              <ArrowUpRight className="h-3.5 w-3.5 -translate-x-0.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>

            <div
              className="flex items-center gap-2"
              onClick={(e) => e.stopPropagation()}
            >
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.title} on GitHub`}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-border bg-elevated text-muted transition-colors hover:border-accent hover:text-accent"
                >
                  <Github className="h-3.5 w-3.5" />
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${project.title}`}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-border bg-elevated text-muted transition-colors hover:border-accent hover:text-accent"
                >
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>
      </motion.article>
    </motion.div>
  );
}

export function Projects() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const filtered =
    activeCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <Section
      id="projects"
      eyebrow="03 · Selected Work"
      titleLines={['Systems built,', 'stories shipped.']}
      subtitle="Full-stack software, AI automation, SaaS documentation, search-led content programs, and published patent R&D."
    >
      {/* Animated filter tabs */}
      <div
        role="tablist"
        aria-label="Filter projects by category"
        className="mb-10 flex flex-wrap gap-2"
      >
        {projectCategories.map((cat) => {
          const active = activeCategory === cat;
          return (
            <button
              key={cat}
              role="tab"
              aria-selected={active}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`relative rounded-full px-4 py-2 font-mono text-xs transition-colors ${
                active ? 'text-white' : 'text-muted hover:text-text'
              }`}
            >
              {active && (
                <motion.span
                  layoutId="project-filter-pill"
                  transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                  className="absolute inset-0 rounded-full bg-accent"
                />
              )}
              <span className="relative z-10">{cat}</span>
            </button>
          );
        })}
      </div>

      {/* Reordering project grid */}
      <motion.div
        layout
        className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
      >
        <AnimatePresence mode="popLayout">
          {filtered.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={idx}
              onSelect={setSelectedProject}
            />
          ))}
        </AnimatePresence>
      </motion.div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </Section>
  );
}
