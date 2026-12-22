export type ContactLetter = {
  name: string;
  studio: string;
  email: string;
  project: string;
  service: string;
  message: string;
};

export const CONTACT_EMAIL = "breno.soares.roc@gmail.com";

export function buildMailto(
  letter: ContactLetter,
  subjectLabel: string,
  labels = {
    name: "Name",
    studio: "Studio or company",
    email: "Email",
    project: "Project",
    service: "Service",
  },
) {
  const project = letter.project.trim() || letter.service.trim() || "Wonderland";
  const subject = `${subjectLabel}: ${project}`;
  const body = [
    `${labels.name}: ${letter.name.trim()}`,
    `${labels.studio}: ${letter.studio.trim() || "—"}`,
    `${labels.email}: ${letter.email.trim()}`,
    `${labels.project}: ${letter.project.trim() || "—"}`,
    `${labels.service}: ${letter.service.trim() || "—"}`,
    "",
    letter.message.trim(),
  ].join("\n");
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
