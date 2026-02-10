import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import Navbar from "./components/Navbar";

export const metadata: Metadata = {
  title: {
    default: "DeFlo & Co - Interior Design Studio",
    template: "%s - DeFlo & Co",
  },
  description:
    "Award-winning interior design studio specializing in personalized design solutions.",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta charSet="UTF-8" />
        <link rel="stylesheet" href="/css/global/critical.css" />
        <link rel="stylesheet" href="/css/partials/navbar-critical.css" />
        <link rel="stylesheet" href="/css/pages/index/critical.css" />
        <link rel="stylesheet" href="/css/pages/contact/critical.css" />
        <link rel="stylesheet" href="/css/pages/our_team/critical.css" />
        <link rel="stylesheet" href="/css/pages/blog/critical.css" />
        <link rel="stylesheet" href="/css/global/style.css" />
        <link rel="stylesheet" href="/css/partials/navbar.css" />
        <link rel="stylesheet" href="/css/pages/index/style.css" />
        <link rel="stylesheet" href="/css/pages/contact/style.css" />
        <link rel="stylesheet" href="/css/pages/our_team/style.css" />
        <link rel="stylesheet" href="/css/pages/blog/style.css" />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="icon" type="image/png" href="/favicon.png" />
      </head>
      <body>
        <Navbar />
        {children}
        <Script src="/js/nav.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
