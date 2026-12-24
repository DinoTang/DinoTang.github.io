import type { MetadataRoute } from "next";
import { publishedCaseStudies } from "@/content/case-studies";
import { siteUrl } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/projects/pirate-match", ...publishedCaseStudies.map((study) => `/projects/pirate-match/${study.slug}`), "/about", "/resume"];
  return pages.map((page) => ({ url: `${siteUrl}${page}/` }));
}
