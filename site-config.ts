/**
 * site-config — the per-site content boundary (spec §3.2, Q9): chrome
 * components are generic STRUCTURE owned by the registry; everything a
 * visitor reads (nav links, logo, CTA, footer columns, contact) lives HERE.
 * Edit this file for site-wide content changes. Placeholder structure is
 * honest by design (D-017) — fill it with real site content, never fake data.
 */
const REGISTRY_SYNC_ITEMS = [
  "wlr-theme",
  "use-analytics",
  "bind-analytics",
  "button",
  "card",
  "hero-block",
  "wlr-header",
  "wlr-nav",
  "wlr-footer",
  "wlr-themed-footer",
] as const;
import type { WlrFooterProps } from "./components/chrome/wlr-footer";
import type { WlrHeaderProps } from "./components/chrome/wlr-header";

export interface SiteConfig {
  header: WlrHeaderProps;
  footer: WlrFooterProps & { footerVariants?: string[] };
}

export const siteConfig: SiteConfig = {
  header: {
    siteName: "Alder & Stone Landscaping",
    logoImageSrc: "/assets/brand/logo.png",
    nav: { links: [{"label":"Services","href":"/services"},{"label":"Areas","href":"/service-areas"},{"label":"Process","href":"/process"},{"label":"About","href":"/about"},{"label":"Contact","href":"/contact"}] },
    cta: {"label":"Request a Free Landscape Quote","href":"/contact","action":"open_modal","target":"popup-get-a-quote","variant":"pill"},
    topBar: {"background":"#3871b0","phone":"(503) 555-0167","email":"hello@alderandstonelandscaping.com","promoText":"Portland, OR · Beaverton, OR · Lake Oswego, OR · Tigard, OR · Vancouver, WA"},
    headerBackground: "#f7f5ef",
    navAlignment: "center",
  },
  footer: {
    siteName: "Alder & Stone Landscaping",
    columns: [{"title":"Services","links":[{"label":"All Services","href":"/services"},{"label":"FAQ","href":"/faq"},{"label":"Our Process","href":"/process"}]},{"title":"Service Areas","links":[{"label":"All Service Areas","href":"/service-areas"},{"label":"Portland, OR","href":"/contact?area=portland"},{"label":"Beaverton, OR","href":"/contact?area=beaverton"},{"label":"Lake Oswego, OR","href":"/contact?area=lake-oswego"},{"label":"Tigard, OR","href":"/contact?area=tigard"}]},{"title":"Company","links":[{"label":"Home","href":"/"},{"label":"About","href":"/about"},{"label":"Blog","href":"/blog"},{"label":"Contact","href":"/contact"}]}],
    footerVariants: [],
    backgroundColor: "#ffffff",
    logoImageSrc: "/assets/brand/logo.png",
    tagline: "Custom patio and paver installation, native drought-tolerant planting, sod and turf installation, retaining walls, seasonal yard cleanups, irrigation setup, and ongoing lawn maintenance. Based in…",
    contact: {"phone":"(503) 555-0167","address":"1522 SE Hawthorne Boulevard, Suite 2B, Portland, OR 97214","serviceAreas":["Portland, OR","Beaverton, OR","Lake Oswego, OR","Tigard, OR","Vancouver, WA"],"email":"hello@alderandstonelandscaping.com"},
    legal: "© 2026 Alder & Stone Landscaping. All rights reserved.",
  },
};
