import type { Metadata } from "next";
import "./globals.css";

/**
 * Default metadata for the application shell.
 * Staging policy: request that crawlers do not index or follow this site.
 */
export const metadata: Metadata = {
  title: "DeFlo & Co — Interior Design & Remodeling",
  description: "Los Angeles interior design and remodeling studio. Residential and commercial spaces crafted with intention.",
  robots: {
    index: false,
    follow: false,
    noarchive: true,
    nosnippet: true,
    noimageindex: true,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
      noarchive: true,
      nosnippet: true,
      noimageindex: true,
      nocache: true,
    },
  },
};

/**
 * Root application layout for all routes.
 * Loads Adobe Typekit fonts (Ivyora Display + IvyPresto Display)
 * and wraps route content in the HTML/body shell.
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="https://use.typekit.net/eej3ikh.css" />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
