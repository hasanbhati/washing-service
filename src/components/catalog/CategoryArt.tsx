/** One cut-paper poster image per category: three overprinted shapes, no clip-art. */
export const CATEGORY_INK: Record<string, { bg: string; fg: string; className: string }> = {
  mycie: { bg: "var(--ultra)", fg: "var(--paper)", className: "on-ultra" },
  malowanie: { bg: "var(--vermilion)", fg: "var(--ink)", className: "on-vermilion" },
  ogrod: { bg: "var(--mustard)", fg: "var(--ink)", className: "" },
  wykonczenia: { bg: "var(--ink)", fg: "var(--paper)", className: "on-ink" },
  wynajem: { bg: "var(--paper)", fg: "var(--ink)", className: "" },
};

export function CategoryArt({ slug, className }: { slug: string; className?: string }) {
  return (
    <svg viewBox="0 0 400 300" className={className} aria-hidden focusable="false" preserveAspectRatio="xMidYMid slice">
      {slug === "mycie" && (
        <>
          <rect width="400" height="300" fill="#1f3bd1" />
          <g filter="url(#cut-paper)">
          <rect x="40" y="60" width="300" height="200" fill="#6e6a4e" transform="rotate(-4 190 160)" />
          <rect x="30" y="120" width="330" height="70" fill="#fafaf7" transform="rotate(-4 190 160)" />
          <circle cx="320" cy="80" r="48" fill="#f2b30a" style={{ mixBlendMode: "multiply" }} />
          </g>
        </>
      )}
      {slug === "malowanie" && (
        <>
          <rect width="400" height="300" fill="#ee4123" />
          <g filter="url(#cut-paper)">
          <rect x="60" y="40" width="120" height="230" fill="#fafaf7" />
          <rect x="150" y="70" width="190" height="54" rx="6" fill="#f2b30a" style={{ mixBlendMode: "multiply" }} />
          <path d="M340 97h18v70h-120v60" fill="none" stroke="#121212" strokeWidth="14" />
          <rect x="224" y="220" width="28" height="70" fill="#121212" />
          </g>
        </>
      )}
      {slug === "ogrod" && (
        <>
          <rect width="400" height="300" fill="#f2b30a" />
          <g filter="url(#cut-paper)">
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <rect key={i} x={i * 60 - 10} y="210" width="30" height="90" fill="#d99d06" />
          ))}
          <rect x="40" y="110" width="250" height="110" rx="55" fill="#121212" />
          <circle cx="320" cy="90" r="52" fill="#ee4123" style={{ mixBlendMode: "multiply" }} />
          </g>
        </>
      )}
      {slug === "wykonczenia" && (
        <>
          <rect width="400" height="300" fill="#121212" />
          <g filter="url(#cut-paper)">
          <path d="M0 230 L400 200 L400 300 L0 300 Z" fill="#ee4123" />
          <rect x="230" y="40" width="100" height="180" fill="#1f3bd1" />
            <rect x="180" y="150" width="110" height="80" fill="#f2b30a" style={{ mixBlendMode: "multiply" }} />
          <circle cx="314" cy="135" r="7" fill="#f2b30a" />
          <rect x="60" y="120" width="130" height="90" fill="#fafaf7" />
          </g>
        </>
      )}
      {slug === "wynajem" && (
        <>
          <rect width="400" height="300" fill="#fafaf7" />
          <g filter="url(#cut-paper)">
          <rect x="70" y="110" width="250" height="100" fill="#1f3bd1" />
          <path d="M70 190 H22" stroke="#121212" strokeWidth="12" strokeLinecap="round" />
          <circle cx="195" cy="220" r="36" fill="#121212" />
          <circle cx="195" cy="220" r="12" fill="#f2b30a" />
          <rect x="230" y="70" width="90" height="44" fill="#ee4123" style={{ mixBlendMode: "multiply" }} />
          </g>
        </>
      )}
    </svg>
  );
}
