import { Link, Outlet, useRouterState } from "@tanstack/react-router";
import { ArrowUpRight, Github, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Brand, BrandSymbol } from "./Brand";
import { Ornament } from "./Ornaments";
import { useLanguage, type Language } from "@/lib/i18n";
import { CONTACT_EMAIL } from "@/lib/contact";

const paths = [
  { to: "/", key: "home" },
  { to: "/about", key: "about" },
  { to: "/services", key: "services" },
  { to: "/portfolio", key: "portfolio" },
  { to: "/contact", key: "contact" },
] as const;

function LanguageSwitch({ onChange }: { onChange?: () => void }) {
  const { lang, setLang, text } = useLanguage();
  const choose = (next: Language) => {
    setLang(next);
    onChange?.();
  };
  return (
    <div className="language-switch" role="group" aria-label={text.common.language}>
      {(["en", "pt"] as const).map((item) => (
        <button key={item} type="button" className={lang === item ? "active" : ""} aria-pressed={lang === item} onClick={() => choose(item)}>
          {item === "pt" ? "PT-BR" : "EN"}
        </button>
      ))}
    </div>
  );
}

function Header() {
  const { text } = useLanguage();
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <header className="site-header">
      <div className="header-inner">
        <Brand />
        <nav className="desktop-nav" aria-label="Main navigation">
          {paths.map(({ to, key }) => (
            <Link key={to} to={to} className="nav-link" activeOptions={{ exact: to === "/" }} activeProps={{ "aria-current": "page" }}>
              {text.nav[key]}
            </Link>
          ))}
        </nav>
        <div className="header-actions">
          <LanguageSwitch />
          <button className="menu-toggle" type="button" aria-label={open ? text.common.close : text.common.menu} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen((value) => !value)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      <div id="mobile-menu" className={`mobile-menu ${open ? "is-open" : ""}`} aria-hidden={!open}>
        <div className="mobile-menu-ornament" aria-hidden="true">✦</div>
        <nav aria-label="Mobile navigation">
          {paths.map(({ to, key }, index) => (
            <Link key={to} to={to} tabIndex={open ? 0 : -1} activeOptions={{ exact: to === "/" }} activeProps={{ "aria-current": "page" }}>
              <span>0{index + 1}</span>{text.nav[key]}
            </Link>
          ))}
        </nav>
        <div className="mobile-menu-bottom">
          <LanguageSwitch onChange={() => setOpen(false)} />
          <p>{text.hero.narrative}</p>
        </div>
      </div>
    </header>
  );
}

function Intro() {
  const { text } = useLanguage();
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (window.sessionStorage.getItem("rabbit-riddle-entered") || reduced) {
      setVisible(false);
      return;
    }
    const timer = window.setTimeout(() => {
      window.sessionStorage.setItem("rabbit-riddle-entered", "true");
      setVisible(false);
    }, 1450);
    return () => window.clearTimeout(timer);
  }, []);
  if (!visible) return null;
  const dismiss = () => {
    window.sessionStorage.setItem("rabbit-riddle-entered", "true");
    setVisible(false);
  };
  return (
    <div className="intro" role="dialog" aria-label="Rabbit & Riddle">
      <div className="intro-door" aria-hidden="true"><BrandSymbol /></div>
      <p className="intro-kicker">{text.hero.narrative}</p>
      <div className="intro-logo">Rabbit <i>&</i> Riddle</div>
      <button type="button" onClick={dismiss}>{text.common.skip}</button>
    </div>
  );
}

function Footer() {
  const { text } = useLanguage();
  const [secret, setSecret] = useState(false);
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <Brand />
        <p className="footer-line">{text.footer.line}</p>
      </div>
      <Ornament dark />
      <div className="footer-grid">
        <div>
          <p className="footer-label">{text.footer.navigation}</p>
          <nav className="footer-nav" aria-label="Footer navigation">
            {paths.map(({ to, key }) => <Link key={to} to={to}>{text.nav[key]}</Link>)}
          </nav>
        </div>
        <div>
          <p className="footer-label">{text.footer.contact}</p>
          <a className="footer-email" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}<ArrowUpRight size={14} /></a>
        </div>
        <div>
          <p className="footer-label">{text.footer.elsewhere}</p>
          <a className="footer-email" href="https://github.com/rabbit-and-riddle" target="_blank" rel="noreferrer"><Github size={15} />{text.footer.github}<ArrowUpRight size={14} /></a>
        </div>
        <div><p className="footer-label">{text.common.language}</p><LanguageSwitch /></div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} {text.footer.rights}</span>
        <span>{text.footer.crafted}</span>
        <button className="rabbit-secret" type="button" aria-label={text.footer.secretButton} aria-expanded={secret} onClick={() => setSecret((value) => !value)}><BrandSymbol /></button>
      </div>
      {secret && <p className="secret-message" role="status">{text.footer.secret}</p>}
    </footer>
  );
}

export function SiteLayout() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  return (
    <>
      <a href="#main-content" className="skip-link">Skip to content</a>
      <Intro />
      <Header />
      <main id="main-content" key={pathname} className="page-transition"><Outlet /></main>
      <Footer />
    </>
  );
}
