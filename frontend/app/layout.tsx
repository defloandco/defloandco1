import type { Metadata } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import "./globals.css";

/** Display font used across headings and hero typography. */
const display = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

/** Navigation/body font used for labels and supporting copy. */
const nav = Jost({
  variable: "--font-nav",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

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
 * Applies global fonts and wraps route content in the HTML/body shell.
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${display.variable} ${nav.variable} antialiased`}>{children}</body>
    </html>
  );
}
