import { Link } from "@tanstack/react-router";

export function BrandSymbol({ className = "", title }: { className?: string; title?: string }) {
  return (
    <svg className={className} viewBox="0 0 72 82" fill="none" role={title ? "img" : "presentation"} aria-label={title} aria-hidden={title ? undefined : true}>
      <path d="M27 55C17 47 17 32 25 25C31 20 39 19 45 20C41 10 44 3 48 3C53 3 54 13 51 22C58 14 61 7 65 9C70 13 62 26 54 31C58 37 57 45 53 50C50 54 45 56 40 56" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M45 20C48 23 50 27 51 31M27 55C29 63 37 69 47 67C57 65 61 57 58 49M24 29L17 31L23 35M29 27L31 27" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="30" cy="26" r="1.8" fill="currentColor" />
      <path d="M38 58C38 54 41 52 44 52C47 52 50 54 50 58C50 60 49 62 47 63L49 72H39L41 63C39 62 38 60 38 58Z" fill="currentColor" />
      <path d="M15 77H57" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M11 77L14 74L17 77L14 80L11 77Z" fill="currentColor" />
    </svg>
  );
}

export function Brand({ compact = false, onClick }: { compact?: boolean; onClick?: () => void }) {
  return (
    <Link to="/" className={`brand ${compact ? "brand-compact" : ""}`} aria-label="Rabbit & Riddle — Home" onClick={onClick}>
      <BrandSymbol className="brand-symbol" />
      {!compact && (
        <span className="brand-type">
          <span>Rabbit <i>&</i> Riddle</span>
          <small>LOCALIZATION · LQA · TECHNICAL</small>
        </span>
      )}
    </Link>
  );
}
