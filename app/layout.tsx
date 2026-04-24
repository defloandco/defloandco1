/*!
 * DeFlo & Co - defloandco.com
 * Site design and build: Nick Takemori - https://ntakemori.com
 * See /humans.txt for credits.
 */
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DeFlo & Co - Interior Design & Remodeling",
  description:
    "Los Angeles interior design and remodeling studio. Residential and commercial spaces crafted with intention.",
  metadataBase: new URL("https://defloandco.com"),
  authors: [{ name: "Nick Takemori", url: "https://ntakemori.com" }],
  creator: "Nick Takemori",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    siteName: "DeFlo & Co",
    title: "DeFlo & Co - Interior Design & Remodeling",
    description:
      "Los Angeles interior design and remodeling studio. Residential and commercial spaces crafted with intention.",
    locale: "en_US",
    images: [
      {
        url: "/hero-poster.jpg",
        width: 1920,
        height: 1080,
        alt: "DeFlo & Co - Interior Design & Remodeling",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/hero-poster.jpg"],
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
        <link rel="author" href="/humans.txt" />
        <link rel="preconnect" href="https://use.typekit.net" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://p.typekit.net" crossOrigin="anonymous" />
        <link rel="stylesheet" href="https://use.typekit.net/eej3ikh.css" />
      </head>
      <body className="antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              name: "DeFlo & Co",
              description:
                "Los Angeles interior design and remodeling studio. Residential and commercial spaces crafted with intention.",
              url: "https://defloandco.com",
              address: {
                "@type": "PostalAddress",
                addressLocality: "Los Angeles",
                addressRegion: "CA",
                addressCountry: "US",
              },
              sameAs: [
                "https://www.instagram.com/defloandco",
                "https://www.pinterest.com/defloandco",
                "https://www.facebook.com/defloandco",
              ],
            }),
          }}
        />
        {children}
      </body>
    </html>
  );
}
