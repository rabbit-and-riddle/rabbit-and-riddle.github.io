import { createFileRoute, Link } from "@tanstack/react-router";
import { z } from "zod";
import { useLanguage } from "@/lib/i18n";
import { filterProjects } from "@/lib/portfolio";
import { pageMeta } from "@/lib/seo";
import { PageHero, Reveal } from "@/components/Reveal";
import { ProjectCard } from "@/components/ProjectCard";

const searchSchema = z.object({ category: z.string().optional().catch(undefined) });

export const Route = createFileRoute("/portfolio/")({
  validateSearch: searchSchema,
  head: () => ({ meta: pageMeta("The Cabinet of Curiosities — Rabbit & Riddle", "Explore demonstration projects in narrative localization, game UI and localization quality assurance.") }),
  component: PortfolioIndex,
});

function PortfolioIndex() {
  const { text } = useLanguage();
  const { category } = Route.useSearch();
  const visibleProjects = filterProjects(category);
  const filters = ["all", "narrative", "ui", "cultural", "lqa", "technical"] as const;
  return (
    <>
      <PageHero eyebrow={text.portfolio.eyebrow} title={text.portfolio.title} lead={text.portfolio.lead} variant="portfolio"><p className="portfolio-disclaimer">{text.portfolio.disclaimer}</p></PageHero>
      <section className="paper-section cabinet-section">
        <div className="portfolio-filters" role="group" aria-label={text.portfolio.filter}>
          {filters.map((filter) => <Link key={filter} to="/portfolio" search={{ category: filter === "all" ? undefined : filter }} className={(!category && filter === "all") || category === filter ? "active" : ""} aria-pressed={(!category && filter === "all") || category === filter}>{text.portfolio.filters[filter]}</Link>)}
        </div>
        <div className="project-grid cabinet-grid">{visibleProjects.map((project, index) => <Reveal key={project.slug} delay={index * 90}><ProjectCard project={project} index={index} /></Reveal>)}</div>
        {visibleProjects.length === 0 && <p>{text.portfolio.empty}</p>}
      </section>
    </>
  );
}
