import type { MetadataRoute } from "next";

/**
 * Staging robots policy.
 * Disallow all crawler paths for this deployment.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      disallow: "/",
    },
  };
}
