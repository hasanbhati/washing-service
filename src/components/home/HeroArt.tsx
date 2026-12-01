import { SYMBOL_D } from "@/components/Logo";

/**
 * Static cut-paper composition of the hero scene. It is the LCP-safe first paint,
 * the no-WebGL fallback and the reduced-motion version all at once.
 */
export function HeroArt({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 600 640" className={className} aria-hidden focusable="false" overflow="visible">
      <defs>
        <pattern id="grime" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(18)">
          <rect width="9" height="9" fill="#6e6a4e" />
          <circle cx="2.5" cy="2.5" r="1.6" fill="#5a5740" />
          <circle cx="7" cy="6.5" r="1.1" fill="#7d795c" />
        </pattern>
        <filter id="hero-cut-paper" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="7" />
          <feDisplacementMap in="SourceGraphic" scale="5" />
        </filter>
        <filter id="paper-shadow" x="-20%" y="-20%" width="140%" height="150%">
          <feDropShadow dx="0" dy="14" stdDeviation="12" floodColor="#121212" floodOpacity="0.32" />
        </filter>
      </defs>

      {/* grime-covered wall */}
      <g filter="url(#paper-shadow)">
        <rect x="60" y="170" width="470" height="380" fill="url(#grime)" transform="rotate(-3 295 360)" />
      </g>
      {/* the clean pass, overprinting the grime */}
      <rect x="58" y="300" width="476" height="132" fill="#fafaf7" transform="rotate(-3 295 360)" filter="url(#hero-cut-paper)" />
      {/* sun disc overprinting the wall, like a second screen-print pass */}
      <circle cx="120" cy="170" r="140" fill="#f2b30a" style={{ mixBlendMode: "multiply" }} filter="url(#hero-cut-paper)" />
      {/* roof gable */}
      <path d="M290 190 L410 70 L530 190 Z" fill="#121212" style={{ mixBlendMode: "multiply" }} filter="url(#hero-cut-paper)" />
      {/* the w, one continuous pass */}
      <g filter="url(#paper-shadow)">
        <path d={SYMBOL_D} fill="#1f3bd1" transform="translate(178 228) scale(1.08) rotate(-6 128 128)" />
      </g>
    </svg>
  );
}
