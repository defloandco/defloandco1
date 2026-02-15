"use client";

import Link from "next/link";
import { useState } from "react";

/** Shared shape for single navigation links. */
type NavLinkItem = {
  label: string;
  href: string;
};

/** Shared shape for dropdown navigation groups. */
type NavDropdownItem = {
  label: string;
  links: NavLinkItem[];
};

/** Shared shape for direct (non-dropdown) navigation items. */
type NavDirectItem = {
  label: string;
  href: string;
};

/** Configurable options for rendering active states and logo destination. */
type DefloNavbarProps = {
  activeItemLabel?: string;
  activeDropdownLabel?: string;
  activeDropdownLinkHref?: string;
  logoHref?: string;
};

/** Canonical navigation structure reused across all Deflo views. */
const navItems: (NavDropdownItem | NavDirectItem)[] = [
  {
    label: "The Studio",
    links: [
      { label: "Our Team", href: "/our-team" },
      { label: "Our Process", href: "/our-process" },
    ],
  },
  {
    label: "Projects",
    links: [
      { label: "Toy Factory Loft", href: "/project/toy-factory-loft" },
      { label: "Chateau Marmont", href: "/project/chateau-marmont" },
      { label: "Sunset Park", href: "/project/sunset-park" },
      { label: "Craftsman Bungalow", href: "/project/craftsman-bungalow" },
      { label: "Venice Beach House", href: "/project/venice-beach-house" },
      { label: "Artisanal Ice Cream", href: "/project/artisanal-ice-cream" },
    ],
  },
  { label: "Blog", href: "/blog" },
  { label: "Contact Us", href: "#contact" },
];

/** Type guard to distinguish dropdown items from direct links. */
function isDropdownItem(item: NavDropdownItem | NavDirectItem): item is NavDropdownItem {
  return "links" in item;
}

/**
 * Desktop dropdown menu trigger and list.
 * Supports highlighting both the parent label and a specific child link.
 */
function Dropdown({
  label,
  links,
  active,
  activeLinkHref,
}: {
  label: string;
  links: NavLinkItem[];
  active?: boolean;
  activeLinkHref?: string;
}) {
  return (
    <div className="group relative -my-2 py-2">
      <button
        type="button"
        className={`font-nav text-xs uppercase tracking-[0.28em] transition hover:text-[#c4b5a5] ${
          active ? "text-[#c4b5a5]" : "text-[#f5f5f0]"
        }`}
      >
        {label}
      </button>
      <div className="invisible absolute left-0 top-full z-20 min-w-52 pt-1 opacity-0 transition group-hover:visible group-hover:opacity-100">
        <ul className="min-w-52 bg-[#8a574a] p-0 shadow-xl shadow-black/10">
          {links.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className={`font-nav block border-b border-black/5 px-5 py-3 text-[0.68rem] uppercase tracking-[0.2em] transition hover:bg-transparent hover:text-white ${
                  activeLinkHref === link.href ? "bg-white/10 text-[#f4ddd4]" : "text-white"
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/**
 * Shared Deflo site navbar used by all route-sized views.
 * Includes desktop dropdown navigation and a mobile expandable menu.
 */
export function DefloNavbar({
  activeItemLabel,
  activeDropdownLabel,
  activeDropdownLinkHref,
  logoHref = "/",
}: DefloNavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-40 border-b border-black/15 bg-[#844b40]">
      <div className="mx-auto flex w-full max-w-[1350px] items-center justify-between px-5 py-5 md:px-8 lg:px-12">
        <Link href={logoHref} className="block w-[168px] shrink-0 md:w-[220px]">
          <img
            src="https://defloandco.com/wp-content/uploads/2025/07/deflo-and-co-logo-interior-design-firm.png"
            alt="DeFlo & Co"
            className="w-full object-contain"
          />
        </Link>

        <button
          type="button"
          className="inline-flex h-[25px] w-[30px] flex-col justify-between bg-transparent p-[5px] md:hidden"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          <span
            className={`block h-[3px] w-full origin-center bg-white transition-all duration-300 ease-in-out ${
              menuOpen ? "translate-x-[6px] translate-y-[6px] rotate-45" : ""
            }`}
          />
          <span
            className={`block h-[3px] w-full origin-center bg-white transition-all duration-300 ease-in-out ${
              menuOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block h-[3px] w-full origin-center bg-white transition-all duration-300 ease-in-out ${
              menuOpen ? "translate-x-[7px] -translate-y-[6px] -rotate-45" : ""
            }`}
          />
        </button>

        <div className="hidden items-center gap-8 md:flex lg:gap-11">
          {navItems.map((item) => {
            if (isDropdownItem(item)) {
              return (
                <Dropdown
                  key={item.label}
                  label={item.label}
                  links={item.links}
                  active={item.label === activeDropdownLabel}
                  activeLinkHref={activeDropdownLinkHref}
                />
              );
            }

            return (
              <a
                key={item.label}
                href={item.href}
                className={`font-nav text-xs uppercase tracking-[0.28em] transition hover:text-[#c4b5a5] ${
                  item.label === activeItemLabel ? "text-[#c4b5a5]" : "text-[#f5f5f0]"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </div>
      </div>

      {menuOpen ? (
        <div className="border-t border-black/20 bg-[#844b40] px-5 py-4 md:hidden">
          <ul className="space-y-3">
            {navItems.map((item) => (
              <li key={item.label} className="space-y-2">
                {isDropdownItem(item) ? (
                  <>
                    <p className="font-nav text-xs uppercase tracking-[0.28em] text-white/70">
                      {item.label}
                    </p>
                    <ul className="space-y-2 border-l border-white/20 pl-4">
                      {item.links.map((link) => (
                        <li key={link.label}>
                          <a
                            href={link.href}
                            className="font-nav text-[0.68rem] uppercase tracking-[0.24em] text-[#f5f5f0]"
                            onClick={() => setMenuOpen(false)}
                          >
                            {link.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </>
                ) : (
                  <a
                    href={item.href}
                    className="font-nav text-xs uppercase tracking-[0.28em] text-[#f5f5f0]"
                    onClick={() => setMenuOpen(false)}
                  >
                    {item.label}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </nav>
  );
}
