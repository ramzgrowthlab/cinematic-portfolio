import { ViewTransition } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Monogram } from "@/components/ui/Monogram";
import { CaseVisual } from "@/components/visuals/CaseVisual";
import { caseNumber, caseStudies, getCaseStudy } from "@/content/case-studies";
import { site } from "@/content/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => caseStudies.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const study = getCaseStudy((await params).slug);
  if (!study) return {};
  const title = `${study.title} | ${site.name}`;
  const url = `/work/${study.slug}`;
  return { title, description: study.summary, alternates: { canonical: url }, openGraph: { title, description: study.summary, url, type: "article" } };
}

export default async function CaseStudyPage({ params }: Props) {
  const study = getCaseStudy((await params).slug);
  if (!study) notFound();
  const next = caseStudies[(caseStudies.indexOf(study) + 1) % caseStudies.length];

  return (
    <div className="portfolio case-page">
      <header className="case-top">
        <Link className="case-top__brand" href="/"><Monogram /><span>{site.name}</span></Link>
        <nav aria-label="Case study navigation">
          <Link href="/#projects" transitionTypes={["case-close"]}>← All case studies</Link>
          {site.cv && <a className="case-top__cv" href={site.cv} download>Download CV</a>}
        </nav>
      </header>

      <main id="main">
        <section className="case-hero">
          <div className="case-hero__copy">
            <p className="case-kicker"><span>Case study {caseNumber(study)}</span>{study.kicker}</p>
            <h1>{study.title}</h1>
            <p className="case-hero__summary">{study.summary}</p>
            <div className="case-hero__badges">
              {study.badge && <b>{study.badge}</b>}
              {study.link && <a href={study.link.href} target="_blank" rel="noreferrer">{study.link.label} ↗</a>}
            </div>
          </div>
          <div className="case-hero__visual">
            <ViewTransition name={`case-${study.slug}`} share="case-morph" default="none">
              <div><CaseVisual study={study} /></div>
            </ViewTransition>
            <p>{study.caption}</p>
          </div>
        </section>

        <div className="case-body">
          <section className="case-block">
            <h2>The problem</h2>
            <div>{study.context.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
          </section>
          <section className="case-block">
            <h2>What I built</h2>
            <ul className="case-list">{study.built.map((item) => <li key={item}>{item}</li>)}</ul>
          </section>
          <section className="case-block case-block--ai">
            <h2>{study.approach.heading}</h2>
            <div><p>{study.approach.text}</p></div>
          </section>
          <section className="case-block">
            <h2>Outcome</h2>
            <ul className="case-list case-list--outcome">{study.outcome.map((item) => <li key={item}>{item}</li>)}</ul>
          </section>
          <section className="case-block">
            <h2>Tools</h2>
            <ul className="case-stack">{study.stack.map((item) => <li key={item}>{item}</li>)}</ul>
          </section>
        </div>

        <section className="case-next" aria-label="What next">
          <Link className="case-next__link" href={`/work/${next.slug}`}>
            <span>Next case study</span>
            <strong>{next.title}&nbsp;→</strong>
          </Link>
          <div className="case-next__cta">
            <p>Like what you see?</p>
            <div>
              <a href={`mailto:${site.email}`}>{site.callToAction} ↗</a>
              {site.cv && <a href={site.cv} download>Download CV ↓</a>}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
