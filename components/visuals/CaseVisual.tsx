import Image from "next/image";
import type { CaseStudy, CaseVisual as Visual } from "@/content/case-studies";

/* Small drawings of a product, made of plain HTML so they stay sharp and can
   be animated on scroll. All words and numbers come from case-studies.ts. */

type Of<Kind extends Visual["kind"]> = Extract<Visual, { kind: Kind }>;

function Journey({ visual }: { visual: Of<"journey"> }) {
  return (
    <div className="cv cv--journey">
      <div className="cv-bar"><span>{visual.title}</span><b>{visual.note}</b></div>
      <div className="cv-journey-wrap">
        <span className="cv-journey__line" aria-hidden="true" />
        <ol className="cv-journey">
          {visual.steps.map((step, index) => <li key={step.label} className={`cv-tone-${"abcd"[index % 4]}`}><i /><strong>{step.label}</strong><small>{step.day}</small></li>)}
          <li className="cv-journey__goal"><i /><strong>{visual.goal.label}</strong><small>{visual.goal.day}</small></li>
        </ol>
      </div>
      <div className="cv-models">
        {visual.models.map((model) => (
          <div key={model.name} className="cv-model">
            <span>{model.name}</span>
            <div className="cv-model__bar">
              {model.split.map((share, index) => share > 0 && <i key={index} className={`cv-tone-${"abcd"[index % 4]}`} style={{ width: `${share}%` }}>{share}%</i>)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const states = { ok: ["✓", "Healthy"], warn: ["!", "Review"], gap: ["+", "Gap"] } as const;

function Matrix({ visual }: { visual: Of<"matrix"> }) {
  return (
    <div className="cv cv--matrix">
      <div className="cv-bar"><span>{visual.title}</span><b>{visual.note}</b></div>
      <table className="cv-matrix">
        <thead><tr><td />{visual.columns.map((column) => <th scope="col" key={column}>{column}</th>)}</tr></thead>
        <tbody>
          {visual.rows.map((row) => (
            <tr key={row.name}>
              <th scope="row">{row.name}</th>
              {row.cells.map((cell, index) => <td key={index}><span className={`cv-cell cv-cell--${cell}`}><span aria-hidden="true">{states[cell][0]}</span><span className="sr-only">{states[cell][1]}</span></span></td>)}
            </tr>
          ))}
        </tbody>
      </table>
      <div className="cv-matrix__foot">
        {Object.entries(states).map(([state, [, label]]) => <span key={state}><i className={`cv-cell--${state}`} />{label}</span>)}
        <b>{visual.footer}</b>
      </div>
    </div>
  );
}

function Ranking({ visual }: { visual: Of<"ranking"> }) {
  return (
    <div className="cv cv--agent">
      <div className="cv-bar"><span>{visual.title}</span><b>{visual.note}</b></div>
      <div className="cv-agent__input"><span>{visual.input}</span><i>→</i><strong>{visual.output}</strong></div>
      <ol className="cv-agent__list">
        {visual.items.map((item, index) => (
          <li key={item.term}>
            <span className="cv-agent__rank">{index + 1}</span>
            <span className="cv-agent__term">{item.term}{item.win && <em>{visual.badge}</em>}</span>
            <span className="cv-agent__market">{item.tag}</span>
            <span className="cv-agent__score"><i style={{ width: `${item.score}%` }} /></span>
          </li>
        ))}
      </ol>
    </div>
  );
}

function Screenshot({ visual, alt }: { visual: Of<"screenshot">; alt: string }) {
  return (
    <div className="cv cv--shot">
      <div className="cv-bar cv-bar--browser"><span><i /><i /><i /></span><b>{visual.address}</b></div>
      <div className="cv-shot__frame"><Image src={visual.src} alt={alt} fill sizes="(max-width: 900px) 92vw, 46vw" /></div>
    </div>
  );
}

export function CaseVisual({ study }: { study: CaseStudy }) {
  const { visual, alt } = study;
  return (
    <figure className="case-visual" aria-label={alt}>
      {visual.kind === "journey" && <Journey visual={visual} />}
      {visual.kind === "matrix" && <Matrix visual={visual} />}
      {visual.kind === "ranking" && <Ranking visual={visual} />}
      {visual.kind === "screenshot" && <Screenshot visual={visual} alt={alt} />}
    </figure>
  );
}
