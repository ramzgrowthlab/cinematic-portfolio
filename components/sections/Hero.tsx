import Image from "next/image";
import type { CSSProperties } from "react";
import { GitHubMark } from "@/components/ui/GitHubMark";
import { Monogram } from "@/components/ui/Monogram";
import { navItems, site } from "@/content/site";

const letters = [...site.heroWord.toUpperCase()];
/* Short names are set larger so every name fills the screen. */
const wordSize = `${Math.min(34, 138 / Math.max(letters.length, 1)).toFixed(1)}vw`;

/**
 * The name assembles behind the portrait on load (CSS only, so it never waits
 * for JavaScript). On large screens the scroll then flies through the stem of
 * a letter into the case studies: see the hero scene in MotionProvider.
 */
export function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="hero-stage" data-hero-stage>
        <div className="hero-word" data-hero-word aria-hidden="true" style={{ "--hero-size": wordSize } as CSSProperties}>
          <span className="hero-word__fill" data-hero-letters>
            {letters.map((letter, index) => (
              <span key={index} style={{ "--i": index } as CSSProperties} data-hero-letter={letter}>{letter}</span>
            ))}
          </span>
          <span className="hero-word__deep" data-hero-deep>
            {letters.map((letter, index) => <span key={index}>{letter}</span>)}
          </span>
        </div>

        <div className="hero-topline">
          <a className="hero-brand" data-hero-brand href="#hero" aria-label={`${site.name}, back to top`}><Monogram /></a>
          <nav className="hero-nav" aria-label="Primary navigation">
            {navItems.slice(1).map(([id, label]) => <a data-hero-nav-item={id} href={`#${id}`} key={id}>{label}</a>)}
          </nav>
        </div>

        <div className="hero-portrait" data-hero-portrait data-crop={site.portraitCrop}>
          <div className="hero-portrait__inner" data-hero-parallax>
            <Image src={site.portrait} alt={`Portrait of ${site.name}`} fill preload sizes="(max-width: 700px) 100vw, 62vw" />
          </div>
        </div>

        <div className="hero-title" data-hero-title>
          <p className="hero-status"><i aria-hidden="true" />{site.status}</p>
          <h1><span className="sr-only">{site.name}: </span>{site.headline}</h1>
          <p>{site.intro}</p>
          <div className="hero-actions">
            <a className="btn btn--primary" data-hero-cta data-magnetic href="#projects">View case studies</a>
            {site.cv && <a className="btn btn--dark" data-hero-cv data-magnetic href={site.cv} download>Download CV</a>}
          </div>
        </div>

        <div className="hero-aside">
          {site.github && (
            <a className="hero-github" data-hero-github href={site.github} target="_blank" rel="noreferrer">
              <i aria-hidden="true"><GitHubMark size={30} /></i>
              <span><strong>GitHub</strong> <span>{site.github.replace(/\/+$/, "").split("/").pop()}</span></span>
            </a>
          )}
          <ul className="hero-stats">
            {site.headlines.map(({ id, title, text }) => <li data-hero-stat={id} key={id}><strong>{title}</strong> <span>{text}</span></li>)}
          </ul>
        </div>

        <div className="hero-flood" data-hero-flood aria-hidden="true" />
      </div>
    </section>
  );
}
