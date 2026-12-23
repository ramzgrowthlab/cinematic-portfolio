"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { certifications, copy, skillDisciplines } from "@/content/site";

// three.js is ~700KB; only fetch it when the section nears the viewport.
const SkillsScene = dynamic(
  () => import("@/components/three/SkillsScene").then((m) => m.SkillsScene),
  { ssr: false, loading: () => null },
);

function LazySkillsScene() {
  const ref = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);
  useEffect(() => {
    const el = ref.current;
    // Phones and reduced-motion visitors never download the 3D scene.
    if (!el || show || !window.matchMedia("(min-width: 901px) and (prefers-reduced-motion: no-preference)").matches) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShow(true);
          io.disconnect();
        }
      },
      { rootMargin: "600px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [show]);
  return <div className="skills-scene" ref={ref} aria-hidden="true">{show && <SkillsScene />}</div>;
}

export function Skills() {
  const [active, setActive] = useState(0);
  const discipline = skillDisciplines[active];

  return (
    <section className="skills rail-layout" id="skills" aria-labelledby="skills-title">
      <LazySkillsScene />
      <header className="skills-heading" data-reveal>
        <h2 id="skills-title">{copy.skills[0]}<br /><em>{copy.skills[1]}</em></h2>
      </header>

      <div className="skills-body" data-reveal>
        <div className="skills-tabs" role="group" aria-label="Skill disciplines">
          {skillDisciplines.map((item, index) => (
            <button
              type="button"
              key={item.name}
              aria-pressed={active === index}
              aria-controls="skills-panel"
              onClick={() => setActive(index)}
            >
              {item.name}<small>{item.skills.length}</small>
            </button>
          ))}
        </div>
        <ul className="skills-chips" id="skills-panel" key={discipline.name} aria-label={`${discipline.name} skills`}>
          {discipline.skills.map((skill, index) => <li key={skill} style={{ "--i": index } as React.CSSProperties}>{skill}</li>)}
        </ul>
      </div>

      {certifications.length > 0 && <div className="certs">
        <h3>Certificates</h3>
        <ul>
          {certifications.map((certificate) => (
            <li key={certificate.title} data-cert>
              <a href={certificate.url} target="_blank" rel="noreferrer">
                <b aria-hidden="true">{certificate.mark}</b>
                <strong>{certificate.title}</strong>
                <span>{certificate.issuer}</span>
                <em>Verify <i aria-hidden="true">↗</i></em>
              </a>
            </li>
          ))}
        </ul>
      </div>}
    </section>
  );
}
