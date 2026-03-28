import type { MetadataRoute } from "next";

/** Robots.txt generation. Allows all crawlers, points to sitemap. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: "https://defloandco.com/sitemap.xml",
  };
}
