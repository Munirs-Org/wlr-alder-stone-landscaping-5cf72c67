"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { siteConfig } from "../../site-config";
import { WlrNavLink } from "@/components/chrome/wlr-nav-link";

type SiteHeaderProps = {
  theme?: "dark" | "light" | string;
  variant?: "dark" | "light" | string;
  className?: string;
};

const QUOTE_CTA_LABEL = "Request a Free Landscape Quote";

export default function SiteHeader({ className = "" }: SiteHeaderProps = {}) {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = siteConfig.header?.nav?.links ?? [];
  const logoSrc = siteConfig.header?.logoImageSrc || "/assets/brand/logo.png";
  const siteName = siteConfig.header?.siteName || "Alder & Stone Landscaping";

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const openQuoteModal = () => {
    setMenuOpen(false);
    window.dispatchEvent(
      new CustomEvent("wlr:open-quote", {
        detail: { mode: "quote", ctaLabel: QUOTE_CTA_LABEL },
      }),
    );
  };

  return (
    <header
      className={`sticky top-0 z-50 isolate [transform:translateZ(0)] w-full border-b border-[var(--color-border,#d8d4c8)] bg-[var(--color-background,#f7f5ef)]/95 backdrop-blur supports-[backdrop-filter]:bg-[var(--color-background,#f7f5ef)]/85 ${className}`}
    >
      <div className="mx-auto flex h-[72px] w-full max-w-[1280px] items-center justify-between gap-4 px-5 sm:px-8 lg:h-[80px]">
        {/* Brand lockup */}
        <Link
          href="/"
          data-track-label="logo"
          aria-label={siteName}
          className="flex shrink-0 items-center rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary,#5f7a5c)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-background,#f7f5ef)]"
        >
          <img
            src={logoSrc}
            alt={siteName}
            loading="eager"
            decoding="sync"
            className="h-11 w-auto max-w-[240px] object-contain sm:h-14 sm:max-w-[320px]"
          />
          <span className="sr-only">{siteName}</span>
        </Link>

        {/* Desktop navigation */}
        <nav
          aria-label="Primary"
          className="hidden min-w-0 flex-1 items-center justify-center lg:flex"
        >
          <div className="flex min-w-0 flex-wrap items-center justify-center gap-x-5 gap-y-1.5">
            {links.map((link) => (
              <WlrNavLink
                key={link.href}
                link={link}
                className="whitespace-nowrap rounded-md px-1 py-2 text-[0.9375rem] font-medium text-[var(--color-foreground,#1e2a24)] transition-colors hover:text-[var(--color-primary,#5f7a5c)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary,#5f7a5c)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-background,#f7f5ef)]"
              />
            ))}
          </div>
        </nav>

        {/* Action cluster */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={openQuoteModal}
            data-track-label="header_request_quote"
            className="hidden shrink-0 whitespace-nowrap rounded-[var(--radius-button,var(--radius-md,0.5rem))] bg-[var(--primary)] px-5 py-2.5 text-sm font-semibold text-[var(--primary-foreground)] transition-colors hover:bg-[var(--color-primary,#5f7a5c)]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary,#5f7a5c)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-background,#f7f5ef)] sm:inline-flex"
          >
            Request a Free Quote
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="site-header-mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            data-track-label="header_mobile_menu"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--color-border,#d8d4c8)] bg-[var(--color-surface,#ffffff)] text-[var(--color-foreground,#1e2a24)] transition-colors hover:border-[var(--color-primary,#5f7a5c)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary,#5f7a5c)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-background,#f7f5ef)] lg:hidden"
          >
            {menuOpen ? (
              <X aria-hidden="true" className="h-5 w-5" />
            ) : (
              <Menu aria-hidden="true" className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {menuOpen ? (
        <div
          id="site-header-mobile-menu"
          className="border-t border-[var(--color-border,#d8d4c8)] bg-[var(--color-background,#f7f5ef)] lg:hidden"
        >
          <nav
            aria-label="Mobile"
            className="mx-auto flex w-full max-w-[1280px] flex-col gap-1 px-5 py-4 sm:px-8"
          >
            {links.map((link) => (
              <WlrNavLink
                key={link.href}
                link={link}
                stacked
                onNavigate={() => setMenuOpen(false)}
                className="block rounded-md px-2 py-3 text-base font-medium text-[var(--color-foreground,#1e2a24)] transition-colors hover:bg-[var(--color-surface-alt,#eae7de)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary,#5f7a5c)]"
              />
            ))}
            <button
              type="button"
              onClick={openQuoteModal}
              data-track-label="mobile_menu_request_quote"
              className="mt-3 inline-flex w-full items-center justify-center whitespace-nowrap rounded-[var(--radius-button,var(--radius-md,0.5rem))] bg-[var(--primary)] px-5 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-colors hover:bg-[var(--color-primary,#5f7a5c)]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary,#5f7a5c)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-background,#f7f5ef)]"
            >
              Request a Free Quote
            </button>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
