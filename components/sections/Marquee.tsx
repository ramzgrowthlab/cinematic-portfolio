import { marquee } from "@/content/site";

/** Decorative: everything here is also listed as text in the skills section. */
export function Marquee() {
  return (
    <div className="tool-marquee" aria-hidden="true">
      <div data-marquee>
        {[0, 1].map((round) => (
          <span key={round}>{marquee.map((name, index) => <b key={name} className={index % 2 ? "outline" : ""}>{name}</b>)}</span>
        ))}
      </div>
    </div>
  );
}
