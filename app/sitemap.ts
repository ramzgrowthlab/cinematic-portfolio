import type { MetadataRoute } from "next";
import { caseStudies } from "@/content/case-studies";
import { site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: site.url }, ...caseStudies.map(({ slug }) => ({ url: `${site.url}/work/${slug}` }))];
}
