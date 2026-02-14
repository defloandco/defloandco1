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

/** Default metadata for the application shell. */
export const metadata: Metadata = {
  title: "Deflo & Co Replica",
  description: "Tailwind-based Next.js reconstruction of the Deflo & Co homepage.",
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
