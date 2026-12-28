import Link from "next/link";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { siteConfig } from "../../site-config";

const linkColumns = [
  {
    title: "Services",
    links: [
      { label: "All Services", href: "/services" },
      { label: "FAQ", href: "/faq" },
      { label: "Our Process", href: "/process" },
    ],
  },
  {
    title: "Service Areas",
    links: [
      { label: "All Service Areas", href: "/service-areas" },
      { label: "Portland, OR", href: "/contact?area=portland" },
      { label: "Beaverton, OR", href: "/contact?area=beaverton" },
      { label: "Lake Oswego, OR", href: "/contact?area=lake-oswego" },
      { label: "Tigard, OR", href: "/contact?area=tigard" },
      { label: "Vancouver, WA", href: "/contact?area=vancouver" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Home", href: "/" },
      { label: "About", href: "/about" },
      { label: "Blog", href: "/blog" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

export default function SiteFooter() {
  const contact = siteConfig.footer?.contact ?? null;
  const logoImageSrc = siteConfig.footer?.logoImageSrc || "/assets/brand/logo.png";
  const brandName = siteConfig.footer?.siteName || siteConfig.header?.siteName || "Alder & Stone Landscaping";
  const tagline = siteConfig.footer?.tagline;
  const legal = siteConfig.footer?.legal;
  const serviceAreas = contact?.serviceAreas ?? [];

  return (
    <footer className="w-full border-t border-[var(--color-border,#d8d4c8)] bg-[var(--color-surface,#ffffff)] text-[var(--color-foreground,#1e2a24)]">
      <div className="mx-auto w-full max-w-7xl px-6 py-16 sm:py-20 lg:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          {/* Brand + contact block */}
          <div className="lg:col-span-5">
            <Link
              href="/"
              data-track-label="logo"
              className="inline-flex items-center rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary,#5f7a5c)] focus-visible:ring-offset-2"
            >
              <img
                src={logoImageSrc}
                alt={brandName}
                loading="eager"
                decoding="sync"
                className="h-11 sm:h-14 w-auto max-w-[240px] sm:max-w-[320px] object-contain"
              />
              <span className="sr-only">{brandName}</span>
            </Link>

            {tagline ? (
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-[var(--color-foreground,#1e2a24)]/70">
                {tagline}
              </p>
            ) : null}

            {contact ? (
              <ul className="mt-8 space-y-4 text-sm">
                {contact.phone ? (
                  <li className="flex items-start gap-3">
                    <Phone
                      aria-hidden="true"
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-primary,#5f7a5c)]"
                    />
                    <a
                      href={`tel:${contact.phone.replace(/[^0-9+]/g, "")}`}
                      data-track-label="phone_call"
                      className="font-medium text-[var(--color-foreground,#1e2a24)] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary,#5f7a5c)] focus-visible:ring-offset-2 rounded-sm tabular-nums"
                    >
                      {contact.phone}
                    </a>
                  </li>
                ) : null}

                {contact.email ? (
                  <li className="flex items-start gap-3">
                    <Mail
                      aria-hidden="true"
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-primary,#5f7a5c)]"
                    />
                    <a
                      href={`mailto:${contact.email}`}
                      className="break-words text-[var(--color-foreground,#1e2a24)]/80 underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary,#5f7a5c)] focus-visible:ring-offset-2 rounded-sm"
                    >
                      {contact.email}
                    </a>
                  </li>
                ) : null}

                {contact.address ? (
                  <li className="flex items-start gap-3">
                    <MapPin
                      aria-hidden="true"
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-primary,#5f7a5c)]"
                    />
                    <span className="max-w-xs leading-relaxed text-[var(--color-foreground,#1e2a24)]/80">
                      {contact.address}
                    </span>
                  </li>
                ) : null}

                {contact.hours ? (
                  <li className="flex items-start gap-3">
                    <Clock
                      aria-hidden="true"
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-primary,#5f7a5c)]"
                    />
                    <span className="max-w-xs leading-relaxed text-[var(--color-foreground,#1e2a24)]/80">
                      {contact.hours}
                    </span>
                  </li>
                ) : null}
              </ul>
            ) : null}

            {serviceAreas.length > 0 ? (
              <div className="mt-8">
                <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-foreground,#1e2a24)]/60">
                  Areas We Serve
                </h2>
                <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm text-[var(--color-foreground,#1e2a24)]/80">
                  {serviceAreas.map((area) => (
                    <li key={area} className="whitespace-nowrap">
                      {area}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>

          {/* Link columns */}
          <nav
            aria-label="Footer"
            className="grid grid-cols-1 gap-10 sm:grid-cols-3 lg:col-span-7 lg:gap-8"
          >
            {linkColumns.map((column) => (
              <div key={column.title} className="min-w-0">
                <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-foreground,#1e2a24)]/60">
                  {column.title}
                </h2>
                <ul className="mt-4 space-y-3 text-sm">
                  {column.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="inline-block rounded-sm text-[var(--color-foreground,#1e2a24)]/80 underline-offset-4 transition-colors hover:text-[var(--color-primary,#5f7a5c)] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary,#5f7a5c)] focus-visible:ring-offset-2"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
      </div>

      <div className="border-t border-[var(--color-border,#d8d4c8)]">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-2 px-6 py-6 text-xs text-[var(--color-foreground,#1e2a24)]/65 sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <p>{legal || `© 2026 ${brandName}. All rights reserved.`}</p>
          <p className="sm:text-right">
            Custom patios, planting, and lawn care across the Portland metro.
          </p>
        </div>
      </div>
    </footer>
  );
}
