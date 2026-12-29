"use client";

import { useEffect, useRef, useState } from "react";
import { GitHubMark } from "@/components/ui/GitHubMark";
import { Monogram } from "@/components/ui/Monogram";
import { navItems, site } from "@/content/site";

const navGlyphs = ["⌂", "▰", "✦", "◒", "↗", "♟", "@"];

export function Header() {
  const [visible, setVisible] = useState(false);
  const [active, setActive] = useState("hero");
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > window.innerHeight * 0.72);
      const marker = window.innerHeight * 0.45;
      // Work rides over the pinned hero, so the later section wins when two overlap.
      const current = [...navItems].reverse().find(([id]) => {
        const section = document.getElementById(id);
        if (!section) return false;
        const bounds = section.getBoundingClientRect();
        return bounds.top <= marker && bounds.bottom > marker;
      });
      if (current) setActive(current[0]);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    if (!menuOpen) return () => { document.body.style.overflow = ""; };

    const menu = menuRef.current;
    const focusable = menu?.querySelectorAll<HTMLElement>("a, button");
    focusable?.[0]?.focus();
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        toggleRef.current?.focus();
        return;
      }
      if (event.key !== "Tab" || !focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [menuOpen]);

  const copyEmail = async () => {
    await navigator.clipboard.writeText(site.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <>
      <aside className={`side-rail ${visible ? "side-rail--visible" : ""}`} data-side-rail aria-label="Portfolio navigation">
        <div className="rail-card rail-intro" data-rail-panel>
          <div className="rail-brand-row">
            <a className="rail-brand" data-rail-brand href="#hero" aria-label={`${site.name}, home`}><Monogram /></a>
            <div className="rail-socials">
              {site.linkedin && <a href={site.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">in</a>}
              {site.github && <a data-rail-github href={site.github} target="_blank" rel="noreferrer" aria-label="GitHub"><GitHubMark /></a>}
              <a href={`mailto:${site.email}`} aria-label="Email">@</a>
            </div>
          </div>
          <p>{site.railIntro}</p>
        </div>

        <div className="rail-card rail-stats" data-rail-panel>
          {site.headlines.map(({ id, title, text }) => <div data-rail-stat={id} key={id}><strong>{title}</strong><span>{text}</span></div>)}
        </div>

        <nav className="rail-card rail-nav" data-rail-panel>
          {navItems.map(([id, label], index) => (
            <a className={active === id ? "active" : ""} data-rail-nav-item={id} href={`#${id}`} key={id}>
              <span>{navGlyphs[index]}</span>{label}
            </a>
          ))}
        </nav>

        <button className="rail-email" data-rail-panel type="button" onClick={copyEmail}><span>{copied ? "Copied" : site.email}</span><b>▣</b></button>
        <a className="rail-cta" data-rail-cta href={`mailto:${site.email}`}>{site.callToAction}</a>
      </aside>

      <button ref={toggleRef} className={`mobile-rail-toggle ${visible ? "show" : ""}`} onClick={() => setMenuOpen(true)} aria-label="Open menu" aria-expanded={menuOpen}>
        <Monogram /> <span>MENU</span>
      </button>
      {menuOpen && (
        <div ref={menuRef} className="mobile-rail-menu" role="dialog" aria-modal="true" aria-label="Mobile navigation">
          <button onClick={() => setMenuOpen(false)} aria-label="Close menu">CLOSE ×</button>
          <div className="mobile-rail-menu__logo"><Monogram /></div>
          <nav>{navItems.map(([id, label], index) => <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}><span>0{index + 1}</span>{label}</a>)}</nav>
          <div className="mobile-rail-menu__links">
            <a href={`mailto:${site.email}`}>{site.email} ↗</a>
            {site.linkedin && <a href={site.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>}
            {site.github && <a href={site.github} target="_blank" rel="noreferrer">GitHub ↗</a>}
          </div>
        </div>
      )}
    </>
  );
}
