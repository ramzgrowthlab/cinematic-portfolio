import Link from "next/link";
import { approach, copy, gate } from "@/content/site";

export function Approach() {
  return (
    <section className="ai rail-layout" id="approach" aria-labelledby="approach-title">
      <header className="ai-heading" data-reveal>
        <h2 id="approach-title">{copy.approach[0]}<br /><em>{copy.approach[1]}</em></h2>
        <p>{copy.approachIntro}</p>
      </header>

      <ul className="ai-rows">
        {approach.map((row) => (
          <li key={row.title} data-ai-row>
            <h3>{row.title}</h3>
            <div>
              <p>{row.text}</p>
              {row.link && <Link href={row.link.href}>{row.link.label} <i aria-hidden="true">→</i></Link>}
            </div>
          </li>
        ))}
      </ul>

      <div className="ai-gate" data-ai-gate data-reveal>
        <h3>{copy.gate}</h3>
        <ol>
          {gate.map((step, index) => (
            <li key={step.title} className={index === 2 ? "is-human" : ""}>
              <i aria-hidden="true">{index === 2 ? <svg viewBox="0 0 24 24"><path d="M5 12.5 10 17.5 19.5 7" /></svg> : null}</i>
              <strong>{step.title}</strong>
              <span>{step.text}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
