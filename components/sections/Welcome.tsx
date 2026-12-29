"use client";

import { useLayoutEffect, type CSSProperties } from "react";
import { runWelcome } from "@/components/motion/welcome";
import { greetings } from "@/content/site";

/* Matches the timing in globals.css: the first word holds longer, then 190 ms each. */
const DURATION = 580 + greetings.length * 190;

/** A short hello while the page settles. Any click, key or scroll skips it. */
export function Welcome() {
  useLayoutEffect(() => { if (greetings.length) runWelcome(DURATION); }, []);
  if (!greetings.length) return null;
  return (
    <>
      <div className="welcome" aria-hidden="true">
        <p>
          {greetings.map(([lang, word], index) => (
            <span lang={lang} style={{ "--i": index } as CSSProperties} key={lang}>{word}</span>
          ))}
        </p>
      </div>
      <script dangerouslySetInnerHTML={{ __html: `(${runWelcome.toString()})(${DURATION})` }} />
    </>
  );
}
