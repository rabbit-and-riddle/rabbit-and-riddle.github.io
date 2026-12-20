import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Check } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { PageHero, Reveal } from "@/components/Reveal";
import { ServiceIcon } from "@/components/Ornaments";

export const Route = createFileRoute("/services")({
  head: () => ({ meta: pageMeta("Localization Services — Rabbit & Riddle", "Game localization, linguistic review, LQA, cultural adaptation and technical workflow support for Brazilian Portuguese.") }),
  component: Services,
});

function Services() {
  const { text } = useLanguage();
  return (
    <>
      <PageHero eyebrow={text.servicesPage.eyebrow} title={text.servicesPage.title} lead={text.servicesPage.lead} />
      <section className="paper-section services-ledger">
        {text.servicesList.map((service, index) => (
          <Reveal key={service.id} className="service-ledger-entry">
            <article>
              <div className="ledger-index"><span>{service.number}</span><ServiceIcon id={service.id} /></div>
              <div className="ledger-main"><p className="eyebrow">{index === 0 ? "THE FIRST INSTRUMENT" : index === 4 ? "THE LAST INSTRUMENT" : "ANOTHER INSTRUMENT"}</p><h2>{service.title}</h2><p className="ledger-description">{service.description}</p><div className="ledger-outcome"><strong>{text.servicesPage.outcome}</strong><p>{service.outcome}</p></div></div>
              <div className="ledger-details"><h3>{text.servicesPage.include}</h3><ul>{service.details.map((detail) => <li key={detail}><Check size={15} />{detail}</li>)}</ul><Link to="/contact" className="text-link">{text.common.work}<ArrowUpRight size={15} /></Link></div>
            </article>
          </Reveal>
        ))}
        <Reveal className="scope-note"><span aria-hidden="true">*</span><div><h2>{text.servicesPage.noteTitle}</h2><p>{text.servicesPage.note}</p></div></Reveal>
      </section>
    </>
  );
}
