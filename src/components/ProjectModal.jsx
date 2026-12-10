import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Github, X } from 'lucide-react';
import { Tag } from './Tag';

export function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="theme-transition relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-border bg-surface p-6 shadow-2xl sm:p-8"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close case study"
              className="theme-transition absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-full border border-border bg-elevated text-muted hover:border-accent/50 hover:text-text"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="pr-10">
              <div className="flex flex-wrap items-center gap-2">
                <Tag variant="accent">{project.category}</Tag>
                {project.badge && <Tag variant="sand">{project.badge}</Tag>}
                <span className="font-mono text-xs text-muted">{project.year}</span>
              </div>

              <h3
                id="project-modal-title"
                className="mt-4 font-serif text-3xl leading-tight tracking-tight text-text sm:text-4xl"
              >
                {project.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
                {project.shortDesc}
              </p>
            </div>

            <div className="mt-7 space-y-5 border-t border-border pt-6 text-sm leading-relaxed">
              <div>
                <h4 className="font-mono text-[11px] uppercase tracking-widest text-accent">
                  Problem
                </h4>
                <p className="mt-1.5 text-text/90">{project.problem}</p>
              </div>
              <div>
                <h4 className="font-mono text-[11px] uppercase tracking-widest text-accent">
                  Role
                </h4>
                <p className="mt-1.5 text-text/90">{project.role}</p>
              </div>
              <div>
                <h4 className="font-mono text-[11px] uppercase tracking-widest text-accent">
                  Approach
                </h4>
                <p className="mt-1.5 text-text/90">{project.approach}</p>
              </div>
              <div>
                <h4 className="font-mono text-[11px] uppercase tracking-widest text-emerald-700 dark:text-mint">
                  Outcome
                </h4>
                <p className="mt-1.5 text-text/90">{project.outcome}</p>
              </div>
            </div>

            <div className="mt-6 border-t border-border pt-5">
              <h4 className="mb-2.5 font-mono text-[11px] uppercase tracking-widest text-muted">
                Stack &amp; Craft
              </h4>
              <div className="flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <Tag key={tech}>{tech}</Tag>
                ))}
              </div>
            </div>

            {(project.githubUrl || project.liveUrl) && (
              <div className="mt-7 flex flex-wrap gap-3 border-t border-border pt-5">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-border bg-elevated px-4 py-2 text-xs font-medium text-text transition-colors hover:border-accent"
                  >
                    <Github className="h-3.5 w-3.5" />
                    GitHub Repository
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-xs font-medium text-white transition-opacity hover:opacity-90"
                  >
                    Visit Live Work
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
