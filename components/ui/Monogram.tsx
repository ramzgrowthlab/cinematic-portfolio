import { site } from "@/content/site";

/** Your initials as a logo. Swap this for an <Image> if you have a real one. */
export function Monogram() {
  return <span className="monogram" aria-hidden="true">{site.initials}</span>;
}
