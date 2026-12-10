export function Card({ children, className = '', elevated = false, ...props }) {
  return (
    <div
      className={`theme-transition rounded-2xl border border-border ${
        elevated ? 'bg-elevated' : 'bg-surface'
      } ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
