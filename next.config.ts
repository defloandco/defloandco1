import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "defloandco.com",
        pathname: "/wp-content/uploads/**",
      },
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
      },
    ],
  },
  async redirects() {
    return [
      // Old WordPress project URLs → new routes
      { source: "/portfolio/chateau-marmont", destination: "/project/chateau-marmont", permanent: true },
      { source: "/portfolio/toy-factory-loft", destination: "/project/toy-factory-loft", permanent: true },
      { source: "/portfolio/sunset-park", destination: "/project/sunset-park", permanent: true },
      { source: "/portfolio/craftsman-bungalow", destination: "/project/craftsman-bungalow", permanent: true },
      { source: "/portfolio/venice-beach-house", destination: "/project/venice-beach-house", permanent: true },
      { source: "/portfolio/artisinal-ice-cream", destination: "/projects", permanent: true },
      { source: "/portfolio/artisanal-ice-cream", destination: "/projects", permanent: true },
      // Old WordPress root-level project URLs
      { source: "/chateau-marmont", destination: "/project/chateau-marmont", permanent: true },
      { source: "/toy-factory-loft", destination: "/project/toy-factory-loft", permanent: true },
      { source: "/sunset-park", destination: "/project/sunset-park", permanent: true },
      { source: "/craftsman-bungalow", destination: "/project/craftsman-bungalow", permanent: true },
      { source: "/venice-beach-house", destination: "/project/venice-beach-house", permanent: true },
      { source: "/artisanal-ice-cream", destination: "/projects", permanent: true },
      // Old WordPress blog post URLs
      { source: "/connecting-fan-art", destination: "/blog/connecting-fan-art", permanent: true },
      { source: "/early-interior-design", destination: "/blog/early-interior-design", permanent: true },
      { source: "/luxury-on-budget", destination: "/blog/luxury-on-budget", permanent: true },
      { source: "/supporting-community-fires", destination: "/blog/supporting-community-fires", permanent: true },
      // Old WordPress page URLs
      { source: "/portfolio", destination: "/projects", permanent: true },
      { source: "/contact", destination: "/#contact", permanent: true },
      { source: "/contact-us", destination: "/#contact", permanent: true },
      { source: "/services", destination: "/#services", permanent: true },
      { source: "/chronicles", destination: "/blog", permanent: true },
      // WordPress junk pages
      { source: "/sample-page", destination: "/", permanent: true },
      { source: "/hello-world", destination: "/", permanent: true },
      { source: "/careers", destination: "/", permanent: true },
      { source: "/press", destination: "/", permanent: true },
      { source: "/newsletter", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;
