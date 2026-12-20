import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

export function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) {
        setVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.12, rootMargin: "0px 0px -30px" });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return <div ref={ref} className={`reveal ${visible ? "is-visible" : ""} ${className}`} style={{ "--reveal-delay": `${delay}ms` } as CSSProperties}>{children}</div>;
}

export function PageHero({ eyebrow, title, lead, children, variant = "default" }: { eyebrow: string; title: string; lead: string; children?: ReactNode; variant?: "default" | "portfolio" | "contact" }) {
  return (
    <section className={`page-hero page-hero-${variant}`}>
      <div className="page-hero-number" aria-hidden="true">R<span>&</span>R</div>
      <div className="page-hero-content">
        <p className="eyebrow hero-enter">{eyebrow}</p>
        <h1 className="hero-enter delay-1">{title}</h1>
        <p className="page-hero-lead hero-enter delay-2">{lead}</p>
        {children}
      </div>
      <div className="page-hero-sigil" aria-hidden="true"><span>?</span></div>
    </section>
  );
}

export function SectionHeading({ eyebrow, title, body, light = false }: { eyebrow: string; title: string; body?: string; light?: boolean }) {
  return (
    <div className={`section-heading ${light ? "section-heading-light" : ""}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {body && <p className="section-lead">{body}</p>}
    </div>
  );
}
