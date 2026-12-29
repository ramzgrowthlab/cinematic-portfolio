"use client";

import Image from "next/image";
import { useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { copy, testimonials } from "@/content/site";

const initials = (name: string) => name.split(" ").map((part) => part[0]).join("").slice(0, 2);

function Face({ item, size }: { item: (typeof testimonials)[number]; size: number }) {
  return (
    <span className="rec__face">
      {item.image ? <Image src={item.image} alt="" width={size} height={size} /> : <b aria-hidden="true">{initials(item.person)}</b>}
    </span>
  );
}

/** The whole recommendation, with its key passage picked out where it stands. */
function Quote({ quote, highlight }: { quote: string; highlight: string }) {
  const start = quote.indexOf(highlight);
  if (start < 0) return <p>{quote}</p>;
  return (
    <p>
      {quote.slice(0, start)}
      <strong>
        {highlight.split(" ").map((word, index) => <span data-word style={{ "--word": index } as CSSProperties} key={index}>{word} </span>)}
      </strong>
      {quote.slice(start + highlight.length).trimStart()}
    </p>
  );
}

/** One screen, every recommendation in full: pick a person to read theirs. */
export function Recommendations() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKey = (event: KeyboardEvent) => {
    const last = testimonials.length - 1;
    const next = {
      ArrowDown: active === last ? 0 : active + 1,
      ArrowRight: active === last ? 0 : active + 1,
      ArrowUp: active === 0 ? last : active - 1,
      ArrowLeft: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <section className="recs rail-layout" id="recommendations" aria-labelledby="recs-title" data-recs>
      <h2 id="recs-title" data-reveal>{copy.recommendations[0]}<br />{copy.recommendations[1]}</h2>
      <div className="recs__body">
        <div className="recs__people" role="tablist" aria-labelledby="recs-title" onKeyDown={onKey} style={{ "--active": active } as CSSProperties}>
          <span className="recs__marker" aria-hidden="true" />
          {testimonials.map((item, index) => (
            <button
              type="button"
              role="tab"
              id={`rec-tab-${index}`}
              key={item.person}
              aria-selected={active === index}
              aria-controls={`rec-panel-${index}`}
              tabIndex={active === index ? 0 : -1}
              ref={(element) => { tabs.current[index] = element; }}
              onClick={() => setActive(index)}
            >
              <Face item={item} size={52} />
              <span className="recs__name">{item.person}</span>
            </button>
          ))}
        </div>

        <div className="recs__panels">
          {testimonials.map((item, index) => (
            <figure
              className="rec"
              role="tabpanel"
              id={`rec-panel-${index}`}
              aria-labelledby={`rec-tab-${index}`}
              data-active={active === index ? "true" : undefined}
              key={item.person}
            >
              <blockquote><Quote quote={item.quote} highlight={item.highlight} /></blockquote>
              <figcaption>
                <span className="rec__who">
                  <strong>{item.person}</strong>
                  <span>{item.shortRole}</span>
                  <span>{item.relationship}</span>
                </span>
                {item.linkedin && <a href={item.linkedin} target="_blank" rel="noreferrer" aria-label={`${item.person} on LinkedIn`}>LinkedIn <i aria-hidden="true">↗</i></a>}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
