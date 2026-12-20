import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { getProject, localized, projects } from "@/lib/portfolio";
import { useLanguage } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { ProjectCover } from "@/components/Ornaments";
import { Reveal } from "@/components/Reveal";
import { SampleWorkbench } from "@/components/SampleWorkbench";

export const Route = createFileRoute("/portfolio/$slug")({
  loader: ({ params }) => {
    const project = getProject(params.slug);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ loaderData }) => {
    const title = loaderData?.project ? `${loaderData.project.title} — Rabbit & Riddle` : "Demonstration Project — Rabbit & Riddle";
    const description = loaderData?.project?.summary.en ?? "A Rabbit & Riddle localization demonstration project.";
    return { meta: pageMeta(title, description) };
  },
  component: ProjectPage,
});

function ProjectPage() {
  const { project } = Route.useLoaderData();
  const { lang, text } = useLanguage();
  const index = projects.findIndex((item) => item.slug === project.slug);
  const next = projects[(index + 1) % projects.length] ?? projects[0];
  return (
    <>
      <section className="project-hero">
        <div className="project-hero-copy"><Link to="/portfolio" className="back-link"><ArrowLeft size={15} />{text.common.backPortfolio}</Link><p className="eyebrow">{text.common.demonstration} · {project.number}</p><h1>{project.title}</h1><p>{localized(project.summary, lang)}</p><div className="project-hero-tags">{project.skills[lang].map((skill) => <span key={skill}>{skill}</span>)}</div></div>
        <div className="project-hero-cover"><ProjectCover variant={project.cover} title={`${project.title} — ${localized(project.kind, lang)}`} /></div>
        <div className="project-facts"><div><span>{text.portfolio.category}</span><strong>{localized(project.kind, lang)}</strong></div><div><span>{text.portfolio.source}</span><strong>{project.source}</strong></div><div><span>{text.portfolio.target}</span><strong>{project.target}</strong></div><div><span>STATUS</span><strong>{text.common.sample}</strong></div></div>
      </section>
      <section className="paper-section project-study">
        <div className="study-grid">
          {[{ title: text.portfolio.context, body: project.context }, { title: text.portfolio.objectives, body: project.objectives }, { title: text.portfolio.challenges, body: project.challenges }, { title: text.portfolio.results, body: project.results }].map((section, sectionIndex) => <Reveal key={section.title} className="study-section"><span>0{sectionIndex + 1}</span><div><h2>{section.title}</h2><p>{localized(section.body, lang)}</p></div></Reveal>)}
        </div>
        <Reveal className="study-skills"><h2>{text.portfolio.skills}</h2><div>{project.skills[lang].map((skill) => <span key={skill}>{skill}</span>)}</div></Reveal>
      </section>
      <section className="dark-section samples-section">
        <Reveal><div className="samples-heading"><p className="eyebrow">EN ↔ PT-BR · COMPARATIVE STUDY</p><h2>{text.portfolio.samples}</h2><p>{text.portfolio.samplesBody}</p></div></Reveal>
        <SampleWorkbench samples={project.samples} />
      </section>
      {next && <Link to="/portfolio/$slug" params={{ slug: next.slug }} className="next-project"><span>{text.common.viewProject}</span><strong>{next.title}</strong><ArrowRight /></Link>}
    </>
  );
}
