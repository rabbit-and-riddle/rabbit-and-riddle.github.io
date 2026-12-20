import { createFileRoute } from "@tanstack/react-router";
import { useLanguage } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { PageHero } from "@/components/Reveal";
import { ContactForm } from "@/components/ContactForm";

export const Route = createFileRoute("/contact")({
  head: () => ({ meta: pageMeta("Send a Letter to Wonderland — Rabbit & Riddle", "Start a conversation about localizing your independent game into Brazilian Portuguese.") }),
  component: Contact,
});

function Contact() {
  const { text } = useLanguage();
  return (
    <>
      <PageHero eyebrow={text.contact.eyebrow} title={text.contact.title} lead={text.contact.lead} variant="contact" />
      <section className="contact-section"><ContactForm /></section>
    </>
  );
}
