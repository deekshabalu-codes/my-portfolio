const variants = {
  default: 'border-border bg-elevated/70 text-muted',
  accent: 'border-accent/30 bg-accent/10 text-accent',
  sand: 'border-sand/40 bg-sand/15 text-text dark:text-sand',
  mint: 'border-mint/35 bg-mint/10 text-emerald-700 dark:text-mint',
};

export function Tag({ children, variant = 'default', className = '' }) {
  return (
    <span
      className={`theme-transition inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[11px] tracking-tight ${
        variants[variant] || variants.default
      } ${className}`}
    >
      {children}
    </span>
  );
}
