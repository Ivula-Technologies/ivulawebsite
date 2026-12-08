import type { Metadata } from "next";
import { site } from "@/lib/site";

/**
 * Gives a page its own link preview. A page that sets only `title` and
 * `description` would otherwise inherit the homepage's Open Graph and Twitter
 * tags, so shared links to inner pages showed the homepage.
 */
export function withShare(meta: Metadata): Metadata {
  const title = typeof meta.title === "string" ? `${meta.title} · ${site.name}` : undefined;
  const description = meta.description ?? site.description;
  const url = meta.alternates?.canonical?.toString();
  // Setting openGraph replaces the inherited one, so keep the site's share image.
  const images = [{ url: "/opengraph-image", width: 1200, height: 630, alt: site.name }];
  return {
    ...meta,
    openGraph: {
      title,
      description,
      url,
      siteName: site.name,
      type: "website",
      locale: "en_US",
      images,
      ...meta.openGraph,
    },
    twitter: { card: "summary_large_image", title, description, images: ["/opengraph-image"], ...meta.twitter },
  };
}
