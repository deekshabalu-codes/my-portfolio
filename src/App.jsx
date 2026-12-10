import { lazy, Suspense, useEffect } from 'react';
import Lenis from 'lenis';
import { useTheme } from './hooks/useTheme';
import { useReducedMotion } from './hooks/useReducedMotion';
import { NoiseOverlay } from './components/NoiseOverlay';
import { ScrollProgress } from './components/ScrollProgress';
import { CustomCursor } from './components/CustomCursor';
import { PageIntro } from './components/PageIntro';
import { Navbar } from './components/Navbar';
import { Hero } from './sections/Hero';

// Code-split below-the-fold sections for optimal initial load performance
const About = lazy(() =>
  import('./sections/About').then((m) => ({ default: m.About }))
);
const Experience = lazy(() =>
  import('./sections/Experience').then((m) => ({ default: m.Experience }))
);
const Projects = lazy(() =>
  import('./sections/Projects').then((m) => ({ default: m.Projects }))
);
const Certifications = lazy(() =>
  import('./sections/Certifications').then((m) => ({ default: m.Certifications }))
);
const Education = lazy(() =>
  import('./sections/Education').then((m) => ({ default: m.Education }))
);
const Writing = lazy(() =>
  import('./sections/Writing').then((m) => ({ default: m.Writing }))
);
const Contact = lazy(() =>
  import('./sections/Contact').then((m) => ({ default: m.Contact }))
);
const Footer = lazy(() =>
  import('./sections/Footer').then((m) => ({ default: m.Footer }))
);

export default function App() {
  const { isDark, toggleTheme } = useTheme();
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }

    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [reducedMotion]);

  return (
    <div className="relative min-h-screen bg-bg text-text">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[90] focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-xs focus:font-medium focus:text-white"
      >
        Skip to content
      </a>

      <PageIntro />
      <NoiseOverlay />
      <ScrollProgress />
      <CustomCursor />

      <Navbar isDark={isDark} onToggleTheme={toggleTheme} />

      <main id="main-content">
        <Hero />
        <Suspense fallback={<div className="min-h-[40vh]" aria-hidden="true" />}>
          <About />
          <Experience />
          <Projects />
          <Certifications />
          <Education />
          <Writing />
          <Contact />
        </Suspense>
      </main>

      <Suspense fallback={null}>
        <Footer />
      </Suspense>
    </div>
  );
}
