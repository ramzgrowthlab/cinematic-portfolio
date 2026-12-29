"use client";

import Image from "next/image";
import { useState, type CSSProperties } from "react";
import { JourneyVehicle, LaneVehicle } from "@/components/sections/JourneyVehicle";
import { MAP, PHOTO, PLACES, REST, ROUTE, STOPS, type Point } from "@/content/map";
import { copy, milestones, site } from "@/content/site";

const at = ([x, y]: Point): CSSProperties => ({ left: `${(x / MAP.width) * 100}%`, top: `${(y / MAP.height) * 100}%` });
/* MotionProvider owns the scroll position, so ask it to travel to a stop. */
const goTo = (index: number) => window.dispatchEvent(new CustomEvent("portfolio:go-to", { detail: { index } }));

const byCar = site.vehicle === "car";
const end = STOPS[STOPS.length - 1];

export function CareerMap() {
  const [open, setOpen] = useState<number | null>(null);
  const sizes = { "--stops": milestones.length, "--map-ratio": MAP.width / MAP.height, "--rest-x": `${(REST[0] / MAP.width) * 100}%`, "--rest-y": `${(REST[1] / MAP.height) * 100}%` } as CSSProperties;

  return (
    <section className="career" id="about" data-vehicle={site.vehicle} aria-labelledby="career-title" style={sizes}>
      <div className="career-intro rail-layout">
        <h2 id="career-title">{copy.career[0]}<br /><em>{copy.career[1]}</em></h2>
        <p>{copy.careerIntro}</p>
      </div>

      <div className="career-track" data-career-track>
        <div className="career-stage rail-layout">
          <div className="career-map">
            {/* The photo is larger than the map on every side, so the edges never show. */}
            <Image
              className="career-photo" src="/portfolio/map.webp" alt="" width={PHOTO.width} height={PHOTO.height}
              style={{ left: `${PHOTO.left}%`, top: `${PHOTO.top}%`, width: `${PHOTO.scale}%` }} sizes="(min-width: 1100px) 135vw, 165vw"
            />
            <svg viewBox={`0 0 ${MAP.width} ${MAP.height}`} aria-hidden="true">
              {byCar ? (
                <>
                  <path className="career-road" d={ROUTE} />
                  <path className="career-road__tarmac" d={ROUTE} />
                  <path className="career-road__lane" d={ROUTE} />
                  <path className="career-road__driven" d={ROUTE} data-career-route />
                </>
              ) : (
                <>
                  <path className="career-path" d={ROUTE} />
                  <path className="career-path__flown" d={ROUTE} data-career-route />
                </>
              )}
            </svg>
            {PLACES.map((place) => <span className="career-place" data-align={place.side} style={at(place.at)} key={place.text} aria-hidden="true">{place.text}</span>)}
            {milestones.map((item, index) => (
              <button
                className="career-stop"
                style={at(STOPS[index])}
                type="button"
                key={item.period}
                data-career-stop
                aria-label={`Go to ${item.company}, ${item.period}`}
                onClick={() => goTo(index)}
              />
            ))}
            <JourneyVehicle />
            <p className="career-finish" data-career-finish data-side={end[0] > MAP.width * 0.6 ? "left" : "right"} style={at(end)}>{copy.careerFinish}</p>
          </div>

          <ol className="career-cards" data-career-cards>
            <li className="career-lane" aria-hidden="true">
              <span data-career-lane-vehicle><LaneVehicle /></span>
            </li>
            {milestones.map((item, index) => (
              <li className="career-card" key={item.period} data-career-card data-active={index === 0 ? "true" : undefined}>
                <span className="career-card__year" aria-hidden="true">{item.year}</span>
                <h3>{item.role}</h3>
                <p className="career-card__job">{item.jobTitle}, <strong>{item.company}</strong></p>
                <p className="career-card__when">{item.period} · {item.location}</p>
                <p className="career-card__text" id={`career-text-${index}`} aria-live="polite">{open === index ? item.detail : item.text}</p>
                <button
                  type="button"
                  aria-expanded={open === index}
                  aria-controls={`career-text-${index}`}
                  onFocus={() => goTo(index)}
                  onClick={() => setOpen(open === index ? null : index)}
                >
                  {open === index ? "Show less" : "Read more"}
                </button>
              </li>
            ))}
          </ol>
          <p className="career-credit">
            Satellite imagery: NASA Blue Marble
            {/* The car's licence asks for this credit, so it appears whenever the car does. */}
            {byCar && <>. Car: <a href="https://github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models/CarConcept" target="_blank" rel="noreferrer">Car Concept</a> by Eric Chadwick / DGG (<a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noreferrer">CC BY 4.0</a>, modified)</>}
          </p>
        </div>
      </div>
    </section>
  );
}
