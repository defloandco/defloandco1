"use client";

/**
 * Site-wide navigation bar.
 *
 * Transitions between transparent (over hero images) and solid (scrolled
 * or pages without dark heroes). Two logo variants swap via opacity.
 * Includes responsive mobile hamburger menu.
 */

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

type NavItem = {
  label: string;
  href: string;
};

const navItems: NavItem[] = [
  { label: "Projects", href: "/projects" },
  { label: "Our Team", href: "/our-team" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "#contact" },
];

type DefloNavbarProps = {
  activeHref?: string;
  /** When true, navbar renders in solid/dark mode from the start (for pages without a dark hero). */
  solid?: boolean;
};

export function DefloNavbar({ activeHref, solid: alwaysSolid }: DefloNavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    if (alwaysSolid) return;
    function onScroll() {
      setScrolled(window.scrollY > 50);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [alwaysSolid]);

  const solid = alwaysSolid || scrolled || menuOpen;

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        solid
          ? "bg-[var(--background)]/95 backdrop-blur-sm border-b border-[var(--deflo-rule-light)]"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex w-full max-w-[1200px] items-center justify-between px-6 py-5 md:px-10">
        {/* Logo - swap between light/dark based on navbar state */}
        <Link href="/" className="relative block h-8 w-[168px] shrink-0 md:h-10 md:w-[210px]">
          <Image
            src="/logo-light.png"
            alt="DeFlo & Co"
            fill
            sizes="210px"
            priority
            className={`object-contain transition-opacity duration-300 ${
              solid ? "opacity-0" : "opacity-100"
            }`}
          />
          <Image
            src="/logo-dark.png"
            alt="DeFlo & Co"
            fill
            sizes="210px"
            priority
            className={`object-contain transition-opacity duration-300 ${
              solid ? "opacity-100" : "opacity-0"
            }`}
          />
        </Link>

        {/* Desktop nav */}
        <div className="hidden items-center gap-10 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={`font-nav text-[11px] uppercase tracking-[0.2em] transition-colors duration-200 ${
                activeHref === item.href
                  ? solid
                    ? "text-[var(--deflo-primary)]"
                    : "text-white/70"
                  : solid
                    ? "text-[var(--foreground)] hover:text-[var(--deflo-primary)]"
                    : "text-white hover:text-white/70"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </div>

        {/* Mobile hamburger */}
        <button
          type="button"
          className="relative inline-flex h-5 w-6 flex-col justify-between md:hidden"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          <span
            className={`block h-[1.5px] w-full transition-all duration-300 ${
              solid ? "bg-[var(--foreground)]" : "bg-white"
            } ${menuOpen ? "translate-y-[9px] rotate-45" : ""}`}
          />
          <span
            className={`block h-[1.5px] w-full transition-all duration-300 ${
              solid ? "bg-[var(--foreground)]" : "bg-white"
            } ${menuOpen ? "opacity-0" : ""}`}
          />
          <span
            className={`block h-[1.5px] w-full transition-all duration-300 ${
              solid ? "bg-[var(--foreground)]" : "bg-white"
            } ${menuOpen ? "-translate-y-[9px] -rotate-45" : ""}`}
          />
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`overflow-hidden bg-[var(--background)] transition-all duration-300 md:hidden ${
          menuOpen
            ? "max-h-80 opacity-100 border-t border-[var(--deflo-rule-light)]"
            : "max-h-0 opacity-0"
        }`}
      >
        <div className="px-6 py-6">
          <ul className="space-y-5">
            {navItems.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className={`font-nav block text-[11px] uppercase tracking-[0.2em] transition-colors ${
                    activeHref === item.href
                      ? "text-[var(--deflo-primary)]"
                      : "text-[var(--foreground)] hover:text-[var(--deflo-primary)]"
                  }`}
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
}
