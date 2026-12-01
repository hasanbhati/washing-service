/** The approved mark: a lowercase w drawn as one continuous wash pass (brand/logo/symbol.svg). */
export const SYMBOL_D =
  "M34 41V173A42 42 0 0 0 118 173V105A10 10 0 0 1 138 105V173A42 42 0 0 0 222 173V41H190V173A10 10 0 0 1 170 173V105A42 42 0 0 0 86 105V173A10 10 0 0 1 66 173V41Z";

export function Symbol({ className, title }: { className?: string; title?: string }) {
  return (
    <svg viewBox="30 38 196 180" className={className} role={title ? "img" : undefined} aria-hidden={title ? undefined : true}>
      {title ? <title>{title}</title> : null}
      <path d={SYMBOL_D} fill="currentColor" />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={`logo ${className ?? ""}`}>
      <Symbol className="logo__mark" />
      <span className="logo__text">
        <span className="logo__name">washing service</span>
        <span className="logo__place">Jelenia Góra</span>
      </span>
    </span>
  );
}
