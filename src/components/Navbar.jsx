import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { profile } from '../data/profile';
import { useScrollSpy } from '../hooks/useScrollSpy';
import { ThemeToggle } from './ThemeToggle';

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'certifications', label: 'Credentials' },
  { id: 'writing', label: 'Writing' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar({ isDark, onToggleTheme }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const activeId = useScrollSpy(['hero', ...NAV_ITEMS.map((item) => item.id)], 160);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`theme-transition fixed top-0 left-0 right-0 z-40 ${
          scrolled
            ? 'border-b border-border bg-bg/85 backdrop-blur-md'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <nav
          aria-label="Primary navigation"
          className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8"
        >
          <a
            href="#hero"
            className="group flex items-center gap-2.5 text-sm font-medium tracking-tight text-text"
          >
            <img
              src={profile.photo}
              alt={profile.name}
              className="h-7 w-7 rounded-full border border-border object-cover object-top transition-transform duration-300 group-hover:scale-105"
            />
            <span className="font-serif text-lg tracking-tight">
              Deeksha<span className="text-accent">.</span>
            </span>
          </a>

          <div className="hidden items-center gap-7 md:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`relative py-1 text-xs font-medium tracking-wide transition-colors duration-200 ${
                    isActive ? 'text-text' : 'text-muted hover:text-text'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-accent"
                    />
                  )}
                </a>
              );
            })}
          </div>

          <div className="flex items-center gap-2.5">
            <ThemeToggle isDark={isDark} onToggle={onToggleTheme} />
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="theme-transition flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface text-text md:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-30 flex flex-col justify-between bg-bg/95 px-6 pt-24 pb-10 backdrop-blur-lg md:hidden"
          >
            <div className="flex flex-col gap-5">
              {NAV_ITEMS.map((item, idx) => (
                <motion.a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMobileOpen(false)}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
                  className={`font-serif text-4xl tracking-tight ${
                    activeId === item.id ? 'text-accent' : 'text-text'
                  }`}
                >
                  {item.label}
                </motion.a>
              ))}
            </div>

            <div className="border-t border-border pt-6 font-mono text-xs text-muted">
              <p>{profile.location}</p>
              <p className="mt-1 text-text">{profile.status}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
