import { ArrowUp } from 'lucide-react';
import { profile } from '../data/profile';

export function Footer() {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="theme-transition border-t border-border py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 px-5 sm:flex-row sm:px-8">
        <div className="flex items-center gap-3">
          <img
            src={profile.photo}
            alt={profile.name}
            loading="lazy"
            className="h-8 w-8 rounded-full border border-border object-cover object-top"
          />
          <p className="font-mono text-xs text-muted">
            Designed &amp; built by{' '}
            <span className="text-text">{profile.name}</span> · {year}
          </p>
        </div>

        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          className="theme-transition group inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2 font-mono text-xs text-muted hover:border-accent hover:text-accent"
        >
          <span>Back to top</span>
          <ArrowUp className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" />
        </button>
      </div>
    </footer>
  );
}
