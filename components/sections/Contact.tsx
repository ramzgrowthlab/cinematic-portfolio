import Image from "next/image";
import { contactFacts, copy, faqs, site } from "@/content/site";

const picture = site.contactImage || (site.vehicle === "car" ? "/portfolio/contact-car.webp" : "/portfolio/contact.webp");

export function Contact() {
  return (
    <section className="contact rail-layout" id="contact" aria-labelledby="contact-title">
      <div className="contact-lead">
        <div data-reveal>
          <h2 id="contact-title">{copy.contact[0]}<br />{copy.contact[1]}</h2>
          <div className="contact-actions">
            <a className="btn btn--dark btn--large" data-magnetic href={`mailto:${site.email}`}>{site.callToAction}</a>
            {site.cv && <a className="btn btn--line btn--large" data-magnetic href={site.cv} download>Download CV</a>}
            {site.linkedin && <a className="btn btn--line btn--large" data-magnetic href={site.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>}
            {site.github && <a className="btn btn--line btn--large" data-magnetic href={site.github} target="_blank" rel="noreferrer">GitHub</a>}
          </div>
        </div>
        <Image className="contact-avatar" src={picture} alt="" width={1000} height={588} sizes="(max-width: 900px) 60vw, 34vw" data-contact-avatar />
      </div>

      <dl className="contact-facts" data-reveal>
        {contactFacts.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
      </dl>

      {faqs.length > 0 && (
        <div className="contact-faq">
          <h3>{copy.faq}</h3>
          <div>
            {faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}
          </div>
        </div>
      )}
    </section>
  );
}
