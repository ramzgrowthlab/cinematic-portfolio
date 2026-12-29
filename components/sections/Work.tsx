import { ViewTransition } from "react";
import Link from "next/link";
import { CaseVisual } from "@/components/visuals/CaseVisual";
import { caseNumber, caseStudies } from "@/content/case-studies";
import { copy, moreWork } from "@/content/site";

/**
 * Each case study fills the screen. The panels stack: one stays pinned while
 * its demo plays, then the next slides over it. The demo frame shares a
 * view-transition name with the case page, so it grows into that page.
 */
export function Work() {
  return (
    <section className="work" id="projects">
      <header className="work-intro" data-work-intro>
        <h2>{copy.work[0]}<br /><em>{copy.work[1]}</em></h2>
        <p>{copy.workIntro}</p>
      </header>

      <ol className="work-stack">
        {caseStudies.map((study, index) => (
          <li className="case-slot" key={study.slug} data-case-slot={study.visual.kind} style={{ zIndex: index + 1 }}>
            <article className={`case-panel case-panel--${(index % 4) + 1}`}>
              <div className="case-panel__inner" data-case-inner>
                <div className="case-panel__copy">
                  <p className="case-panel__kicker"><b>{caseNumber(study)}</b>{study.kicker}</p>
                  <h3>{study.shortTitle}</h3>
                  <p className="case-panel__problem">{study.problem}</p>
                  <p className="case-panel__did">{study.did}</p>
                  <Link className="case-panel__link" href={`/work/${study.slug}`} transitionTypes={["case-open"]}>
                    <span className="sr-only">{study.shortTitle}: </span>Open case study <i aria-hidden="true">→</i>
                  </Link>
                </div>
                <div className="case-panel__demo">
                  <ViewTransition name={`case-${study.slug}`} share="case-morph" default="none">
                    <div className="case-panel__frame"><CaseVisual study={study} /></div>
                  </ViewTransition>
                  <p>{study.caption}</p>
                </div>
              </div>
            </article>
          </li>
        ))}
      </ol>

      {moreWork.length > 0 && (
        <div className="more-work">
          <h3>{copy.moreWork}</h3>
          <ul>
            {moreWork.map((project) => <li key={project.title}><strong>{project.title}</strong><span>{project.outcome}</span></li>)}
          </ul>
        </div>
      )}
    </section>
  );
}
