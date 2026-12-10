import { MaskedHeading, Reveal } from './Reveal';

export function Section({
  id,
  eyebrow,
  titleLines,
  subtitle,
  children,
  className = '',
  headerRight = null,
}) {
  return (
    <section
      id={id}
      className={`relative overflow-x-clip py-20 sm:py-28 lg:py-32 ${className}`}
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {(eyebrow || titleLines) && (
          <div className="mb-12 flex flex-col justify-between gap-6 border-b border-border pb-8 sm:mb-16 md:flex-row md:items-end">
            <div className="max-w-2xl">
              {eyebrow && (
                <Reveal direction="up" duration={0.5}>
                  <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-muted">
                    <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-accent align-middle" />
                    {eyebrow}
                  </p>
                </Reveal>
              )}
              {titleLines && (
                <MaskedHeading
                  lines={titleLines}
                  className="font-serif text-4xl leading-[1.06] tracking-tight text-text sm:text-5xl lg:text-6xl"
                />
              )}
              {subtitle && (
                <Reveal direction="up" delay={0.12}>
                  <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
                    {subtitle}
                  </p>
                </Reveal>
              )}
            </div>
            {headerRight && <div className="shrink-0">{headerRight}</div>}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
