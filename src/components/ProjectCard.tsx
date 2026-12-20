import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { localized, type Project } from "@/lib/portfolio";
import { useLanguage } from "@/lib/i18n";
import { ProjectCover } from "./Ornaments";

export function ProjectCard({ project, index = 0 }: { project: Project; index?: number }) {
  const { lang, text } = useLanguage();
  return (
    <article className={`project-card project-card-${index % 3}`}>
      <Link to="/portfolio/$slug" params={{ slug: project.slug }} className="project-card-link" aria-label={`${text.common.viewProject}: ${project.title}`}>
        <div className="project-cover-wrap">
          <ProjectCover variant={project.cover} title={`${project.title} — ${localized(project.kind, lang)}`} />
          <span className="project-number">{project.number}</span>
          <span className="project-status">{text.common.demonstration}</span>
        </div>
        <div className="project-card-body">
          <div><p className="project-kind">{localized(project.kind, lang)}</p><h3>{project.title}</h3></div>
          <ArrowUpRight className="project-arrow" aria-hidden="true" />
          <p>{localized(project.summary, lang)}</p>
          <div className="project-meta"><span>{project.source} → PT-BR</span><span>{project.skills[lang].slice(0, 2).join(" · ")}</span></div>
        </div>
      </Link>
    </article>
  );
}
