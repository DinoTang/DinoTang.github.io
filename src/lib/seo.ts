import type { Metadata } from "next";
import { seo } from "@/content/site";

const host = process.env.NEXT_PUBLIC_SITE_URL ?? process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const siteUrl = host ? (host.startsWith("http") ? host : `https://${host}`).replace(/\/$/, "") : "http://localhost:3000";

export function pageMetadata(page: { title: string; description: string; path: string; absoluteTitle?: boolean }): Metadata {
  const title = page.absoluteTitle ? page.title : `${page.title} | Khanh`;
  return {
    title: { absolute: title },
    description: page.description,
    alternates: { canonical: page.path },
    openGraph: {
      type: "website",
      siteName: seo.title,
      title,
      description: page.description,
      url: page.path,
      images: [{ url: seo.image, width: 1200, height: 630, alt: "Khanh, Unity Game Developer, beside artwork from Pirate Match!" }],
    },
    twitter: { card: "summary_large_image", title, description: page.description, images: [seo.image] },
  };
}
