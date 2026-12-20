import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { PageHero, Reveal, SectionHeading } from "@/components/Reveal";
import { Ornament, Stars } from "@/components/Ornaments";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: pageMeta("Behind the Rabbit Hole — Rabbit & Riddle", "Meet the principles behind Rabbit & Riddle: context, linguistic access, independent games and technical care.") }),
  component: About,
});

function About() {
  const { text } = useLanguage();
  const chapters = [
    { number: "01", title: text.about.whoTitle, body: text.about.whoBody, note: "AN INDEPENDENT INITIATIVE" },
    { number: "02", title: text.about.approachTitle, body: text.about.approachBody, note: "CONTEXT BEFORE EQUIVALENCE" },
    { number: "03", title: text.about.indieTitle, body: text.about.indieBody, note: "STRANGE WORLDS WELCOME" },
    { number: "04", title: text.about.accessTitle, body: text.about.accessBody, note: "LANGUAGE AS A DOORWAY" },
    { number: "05", title: text.about.techTitle, body: text.about.techBody, note: "THE QUIET MACHINERY" },
  ];
  return (
    <>
      <PageHero eyebrow={text.about.eyebrow} title={text.about.title} lead={text.about.lead} />
      <section className="paper-section about-editorial">
        <div className="about-chapters">
          {chapters.map((chapter, index) => <Reveal key={chapter.number} className="about-chapter"><div className="about-chapter-number">{chapter.number}<span /></div><div><h2>{chapter.title}</h2><p>{chapter.body}</p></div><aside>{chapter.note}</aside>{index === 2 && <Stars className="about-stars" />}</Reveal>)}
        </div>
        <Reveal className="manifesto">
          <div><p className="eyebrow">R&R · FIELD NOTES</p><h2>{text.about.promiseTitle}</h2><Ornament /></div>
          <ol>{text.about.promises.map((promise, index) => <li key={promise}><span>0{index + 1}</span>{promise}</li>)}</ol>
        </Reveal>
        <Reveal className="about-quote"><span aria-hidden="true">“</span><blockquote>{text.about.quote}</blockquote><p>— Rabbit & Riddle</p></Reveal>
      </section>
      <section className="inline-next"><p>{text.home.ctaTitle}</p><Link to="/portfolio" className="button button-primary">{text.common.explore}<ArrowRight size={16} /></Link></section>
    </>
  );
}
