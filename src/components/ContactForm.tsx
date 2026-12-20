import { useState, type FormEvent } from "react";
import { Check, Copy, Mail, Send } from "lucide-react";
import { buildMailto, CONTACT_EMAIL, type ContactLetter } from "@/lib/contact";
import { useLanguage } from "@/lib/i18n";

const emptyLetter: ContactLetter = { name: "", studio: "", email: "", project: "", service: "", message: "" };

export function ContactForm() {
  const { text } = useLanguage();
  const [letter, setLetter] = useState(emptyLetter);
  const [error, setError] = useState(false);
  const [copied, setCopied] = useState(false);
  const update = (field: keyof ContactLetter, value: string) => {
    setLetter((current) => ({ ...current, [field]: value }));
    setError(false);
  };
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!letter.name.trim() || !letter.email.trim() || !letter.message.trim()) {
      setError(true);
      return;
    }
    window.location.href = buildMailto(letter, text.contact.subject);
  };
  const copyEmail = async () => {
    await navigator.clipboard.writeText(CONTACT_EMAIL);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };
  const field = (key: keyof ContactLetter, label: string, placeholder: string, required = false, type = "text") => (
    <label className="letter-field"><span>{label}{required ? <b aria-hidden="true"> *</b> : <small>{text.contact.optional}</small>}</span><input type={type} value={letter[key]} required={required} placeholder={placeholder} onChange={(event) => update(key, event.target.value)} /></label>
  );
  return (
    <div className="contact-layout">
      <aside className="contact-aside">
        <div className="wax-seal" aria-hidden="true">R<span>&</span>R</div>
        <p>{text.contact.direct}</p>
        <a href={`mailto:${CONTACT_EMAIL}`}><Mail size={17} />{CONTACT_EMAIL}</a>
        <button type="button" className="copy-button" onClick={copyEmail}>{copied ? <Check size={15} /> : <Copy size={15} />}{copied ? text.contact.copied : text.contact.copy}</button>
        <div className="contact-postmark" aria-hidden="true"><span>WONDERLAND</span><span>EN → PT-BR</span><span>✦ ✦ ✦</span></div>
      </aside>
      <form className="letter-form" onSubmit={submit} noValidate={false}>
        <div className="letter-heading"><span>RABBIT & RIDDLE</span><span>EN · PT-BR</span></div>
        <div className="letter-fields-two">{field("name", text.contact.name, text.contact.placeholderName, true)}{field("studio", text.contact.studio, text.contact.placeholderStudio)}</div>
        <div className="letter-fields-two">{field("email", text.contact.email, text.contact.placeholderEmail, true, "email")}{field("project", text.contact.project, text.contact.placeholderProject)}</div>
        <label className="letter-field"><span>{text.contact.service}<small>{text.contact.optional}</small></span><select value={letter.service} onChange={(event) => update("service", event.target.value)}><option value="">{text.contact.select}</option>{text.servicesList.map((service) => <option key={service.id} value={service.title}>{service.title}</option>)}<option value={text.contact.general}>{text.contact.general}</option></select></label>
        <label className="letter-field"><span>{text.contact.message}<b aria-hidden="true"> *</b></span><textarea required rows={6} value={letter.message} placeholder={text.contact.placeholderMessage} onChange={(event) => update("message", event.target.value)} /></label>
        {error && <p className="form-error" role="alert">{text.contact.error}</p>}
        <div className="letter-submit"><p>{text.contact.notice}</p><button className="button button-primary" type="submit">{text.contact.submit}<Send size={16} /></button></div>
        <div className="letter-signoff" aria-hidden="true">Yours curiously, <i>the next chapter</i></div>
      </form>
    </div>
  );
}
