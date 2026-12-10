import { siGooglecloud, siInfosys, siTata } from 'simple-icons';

// Clean geometric SVG marks for Microsoft & IBM (where simple-icons v14 omits trademarked glyphs)
const customMarks = {
  microsoft: (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
      <rect x="2" y="2" width="9" height="9" fill="#F25022" />
      <rect x="13" y="2" width="9" height="9" fill="#7FBA00" />
      <rect x="2" y="13" width="9" height="9" fill="#00A4EF" />
      <rect x="13" y="13" width="9" height="9" fill="#FFB900" />
    </svg>
  ),
  ibm: (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
      <path d="M2 7h3.5v1.5H2V7zm0 3h3.5v1.5H2V10zm0 3h3.5v1.5H2V13zm0 3h3.5v1.5H2V16zm5.5-9H13c1.6 0 2.5.8 2.5 2 0 .9-.5 1.5-1.3 1.8.9.3 1.5 1 1.5 2 0 1.4-1.1 2.2-2.7 2.2H7.5V7zm2.2 3.3h2.8c.6 0 1-.3 1-.8s-.4-.8-1-.8H9.7v1.6zm0 3.7h3c.7 0 1.1-.3 1.1-.9s-.4-.9-1.1-.9h-3v1.8zm7.8-7h4.5v1.5h-4.5V7zm0 3l1.6 4.2L20.7 10H22v7.5h-1.8v-4.2l-1.5 4.2h-1.2L16 13.3v4.2h-1.5V10h3z" />
    </svg>
  ),
};

const simpleIconMap = {
  infosys: siInfosys,
  tata: siTata,
  googlecloud: siGooglecloud,
};

/**
 * Renders issuer logo in monochrome by default and reveals brand color on card hover.
 * Falls back to a refined typographic monogram badge when no official mark is available.
 */
export function IssuerBadge({ iconSlug, monogram, brandColor, issuer }) {
  const siIcon = iconSlug ? simpleIconMap[iconSlug] : null;
  const customMark = iconSlug ? customMarks[iconSlug] : null;

  return (
    <div
      className="theme-transition relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border bg-elevated text-text/80 transition-all duration-300 group-hover:border-transparent"
      aria-label={`${issuer} badge`}
    >
      {/* Monochrome layer (default) */}
      <div className="flex items-center justify-center grayscale transition-opacity duration-300 group-hover:opacity-0">
        {siIcon ? (
          <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
            <path d={siIcon.path} />
          </svg>
        ) : customMark ? (
          <span className="text-text opacity-80">{customMark}</span>
        ) : (
          <span className="font-mono text-xs font-medium tracking-tighter text-text">
            {monogram}
          </span>
        )}
      </div>

      {/* Brand color layer (revealed on hover) */}
      <div
        className="absolute inset-0 flex items-center justify-center rounded-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          backgroundColor: `${brandColor}16`,
          border: `1px solid ${brandColor}45`,
          color: brandColor,
        }}
      >
        {siIcon ? (
          <svg
            viewBox="0 0 24 24"
            className="h-5 w-5"
            fill={brandColor}
            aria-hidden="true"
          >
            <path d={siIcon.path} />
          </svg>
        ) : customMark ? (
          customMark
        ) : (
          <span className="font-mono text-xs font-semibold tracking-tighter">
            {monogram}
          </span>
        )}
      </div>
    </div>
  );
}
