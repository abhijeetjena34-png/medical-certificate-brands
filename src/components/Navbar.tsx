"use client";

import { useState, useCallback } from "react";
import Link from "next/link";
import type { BrandConfig } from "@/types/brand";

interface NavbarProps {
  config: BrandConfig;
}

export function Navbar({ config }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggle = useCallback(() => setMenuOpen((o) => !o), []);

  const { theme } = config;

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b ${theme.navBg} ${theme.navBorder} shadow-sm`}
      role="banner"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Wordmark */}
        <Link
          href="/"
          className={`flex items-baseline gap-0.5 text-xl font-bold tracking-tight ${theme.primaryText} focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-current`}
          aria-label={`${config.wordmark}${config.wordmarkSub ?? ""} – go to homepage`}
        >
          <span>{config.wordmark}</span>
          {config.wordmarkSub && (
            <span className="text-slate-500 font-medium">{config.wordmarkSub}</span>
          )}
        </Link>

        {/* Desktop nav */}
        <nav
          aria-label="Main navigation"
          className="hidden md:flex items-center gap-6"
        >
          {config.navLinks.map((link) =>
            link.external ? (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`text-sm font-medium text-slate-600 ${theme.navLinkHover} transition-colors`}
              >
                {link.label}
              </a>
            ) : (
              <a
                key={link.label}
                href={link.href}
                className={`text-sm font-medium text-slate-600 ${theme.navLinkHover} transition-colors`}
              >
                {link.label}
              </a>
            )
          )}
        </nav>

        {/* Desktop CTA */}
        <a
          href={config.applicationUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`hidden md:inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm font-semibold text-white ${theme.primaryColor} ${theme.primaryHover} transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-current`}
        >
          {config.heroCta}
        </a>

        {/* Mobile menu button */}
        <button
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={toggle}
          className={`md:hidden rounded-md p-2 text-slate-600 hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-1 focus-visible:ring-current`}
        >
          <span className="sr-only">{menuOpen ? "Close" : "Menu"}</span>
          <svg
            className="h-6 w-6"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            {menuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <nav
          id="mobile-menu"
          aria-label="Mobile navigation"
          className={`md:hidden border-t ${theme.navBorder} ${theme.navBg} px-4 pb-4`}
        >
          <ul className="mt-2 flex flex-col gap-1">
            {config.navLinks.map((link) => (
              <li key={link.label}>
                {link.external ? (
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`block rounded-md px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 ${theme.navLinkHover}`}
                    onClick={() => setMenuOpen(false)}
                  >
                    {link.label}
                  </a>
                ) : (
                  <a
                    href={link.href}
                    className={`block rounded-md px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 ${theme.navLinkHover}`}
                    onClick={() => setMenuOpen(false)}
                  >
                    {link.label}
                  </a>
                )}
              </li>
            ))}
          </ul>
          <div className="mt-3 border-t pt-3">
            <a
              href={config.applicationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`block w-full rounded-full px-5 py-2.5 text-center text-sm font-semibold text-white ${theme.primaryColor} ${theme.primaryHover} transition-colors`}
            >
              {config.heroCta}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}

