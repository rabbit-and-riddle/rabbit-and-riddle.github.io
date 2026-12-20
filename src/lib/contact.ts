export type ContactLetter = {
  name: string;
  studio: string;
  email: string;
  project: string;
  service: string;
  message: string;
};

export const CONTACT_EMAIL = "breno.soares.roc@gmail.com";

export function buildMailto(letter: ContactLetter, subjectLabel: string) {
  const project = letter.project.trim() || letter.service.trim() || "Wonderland";
  const subject = `${subjectLabel}: ${project}`;
  const body = [
    `Name: ${letter.name.trim()}`,
    `Studio or company: ${letter.studio.trim() || "—"}`,
    `Email: ${letter.email.trim()}`,
    `Project: ${letter.project.trim() || "—"}`,
    `Service: ${letter.service.trim() || "—"}`,
    "",
    letter.message.trim(),
  ].join("\n");
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
