import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import { projects, localized } from "@/lib/portfolio";
import { pageMeta } from "@/lib/seo";
import { WonderlandIllustration } from "@/components/WonderlandIllustration";
import { Ornament, ServiceIcon } from "@/components/Ornaments";
import { Reveal, SectionHeading } from "@/components/Reveal";
import { ProjectCard } from "@/components/ProjectCard";

export const Route = createFileRoute("/")({
  head: () => ({ meta: pageMeta("Rabbit & Riddle — Game Localization & Technical Development", "Independent game localization into Brazilian Portuguese, linguistic review, LQA, cultural adaptation and technical development.") }),
  component: Home,
});

function Home() {
  const { text, lang } = useLanguage();
  return (
    <>
      <section className="home-hero">
        <div className="hero-grain" aria-hidden="true" />
        <div className="home-hero-copy">
          <p className="eyebrow hero-enter">{text.hero.eyebrow}</p>
          <h1 className="hero-enter delay-1">{text.hero.title} <em>{text.hero.titleEm}</em></h1>
          <p className="hero-body hero-enter delay-2">{text.hero.body}</p>
          <div className="hero-actions hero-enter delay-3">
            <Link to="/portfolio" className="button button-primary">{text.common.explore}<ArrowRight size={17} /></Link>
            <Link to="/contact" className="button button-ghost">{text.common.work}<ArrowUpRight size={16} /></Link>
          </div>
        </div>
        <div className="home-hero-art hero-enter delay-2"><WonderlandIllustration label={text.hero.door} /></div>
        <div className="hero-rabbit-note"><span className="note-line" />{text.hero.narrative}<span aria-hidden="true">↘</span></div>
        <a href="#down-the-rabbit-hole" className="hero-scroll"><span>{text.hero.scroll}</span><ArrowDown size={15} /></a>
      </section>

      <section id="down-the-rabbit-hole" className="paper-section studio-intro">
        <div className="paper-watermark" aria-hidden="true">?</div>
        <Reveal className="studio-intro-grid">
          <div><SectionHeading eyebrow={text.home.introLabel} title={text.home.introTitle} /><Ornament /></div>
          <div className="editorial-copy">
            <p className="editorial-lead">{text.home.introLead}</p>
            <p className="drop-cap">{text.home.introBody1}</p>
            <p>{text.home.introBody2}</p>
            <Link to="/about" className="text-link">{text.nav.about}<ArrowRight size={15} /></Link>
          </div>
          <aside className="margin-note"><span>※</span><p>{text.home.margin}</p></aside>
        </Reveal>
      </section>

      <section className="dark-section services-showcase">
        <Reveal><SectionHeading eyebrow={text.home.servicesLabel} title={text.home.servicesTitle} body={text.home.servicesBody} light /></Reveal>
        <div className="service-collection">
          {text.servicesList.map((service, index) => (
            <Reveal key={service.id} className={`service-object service-object-${index + 1}`} delay={index * 60}>
              <Link to="/services" className="service-object-link">
                <div className="service-icon-wrap"><ServiceIcon id={service.id} /></div>
                <div className="service-copy"><span className="service-number">{service.number}</span><h3>{service.title}</h3><p>{service.short}</p><span className="service-discover">{text.common.learn}<ArrowUpRight size={15} /></span></div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="paper-section featured-work">
        <Reveal><div className="section-heading-row"><SectionHeading eyebrow={text.home.workLabel} title={text.home.workTitle} body={text.home.workBody} /><Link to="/portfolio" className="text-link">{text.common.viewAll}<ArrowRight size={15} /></Link></div></Reveal>
        <div className="project-grid home-project-grid">{projects.map((project, index) => <Reveal key={project.slug} delay={index * 100}><ProjectCard project={project} index={index} /></Reveal>)}</div>
      </section>

      <section className="dark-section process-section">
        <Reveal><SectionHeading eyebrow={text.home.processLabel} title={text.home.processTitle} body={text.home.processBody} light /></Reveal>
        <ol className="process-path">
          {text.process.map((step, index) => <Reveal key={step.title} className="process-step" delay={index * 55}><li><span className="process-dot">{String(index + 1).padStart(2, "0")}</span><h3>{step.title}</h3><p>{step.text}</p></li></Reveal>)}
        </ol>
        <div className="process-signature" aria-hidden="true">Curiosity <span>→</span> Context <span>→</span> Clarity</div>
      </section>

      <section className="closing-cta">
        <div className="cta-door" aria-hidden="true"><span>?</span></div>
        <Reveal><p className="eyebrow">{text.home.ctaLabel}</p><h2>{text.home.ctaTitle}</h2><p>{text.home.ctaBody}</p><Link to="/contact" className="button button-ivory">{text.home.ctaButton}<ArrowUpRight size={16} /></Link></Reveal>
      </section>
    </>
  );
}
