// Shared TypeScript types for brand configuration
// Each brand has its own typed config object — no cross-brand data leakage possible at compile time.

export interface NavLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface CertificateCard {
  id: string;
  title: string;
  description: string;
  icon: string; // SVG path or emoji character used as icon
  badge?: string; // e.g., "Most Popular"
}

export interface HowItWorksStep {
  step: number;
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface LegalNotice {
  type: "warning" | "info" | "emergency";
  text: string;
}

export interface LegalLink {
  label: string;
  href: string;
}

export interface PricingInfo {
  display: string; // e.g., "From €34.99" or "From SGD 25"
  note: string;    // e.g., "Varies by country. See pricing page."
}

export interface BrandTheme {
  // Primary brand colour used for buttons, highlights
  primaryColor: string;        // Tailwind class string e.g. "bg-teal-700"
  primaryHover: string;        // e.g. "hover:bg-teal-800"
  primaryText: string;         // e.g. "text-teal-700"
  primaryBorder: string;       // e.g. "border-teal-700"
  primaryLight: string;        // e.g. "bg-teal-50"
  // Accent for secondary CTAs / badges
  accentColor: string;         // e.g. "bg-emerald-500"
  accentText: string;          // e.g. "text-emerald-700"
  accentLight: string;         // e.g. "bg-emerald-50"
  // Hero tokens (supports light or dark hero per brand)
  heroBg: string;              // e.g. "bg-gradient-to-b from-teal-50 via-white to-white"
  heroTitleClass: string;      // e.g. "text-slate-900" or "text-white"
  heroSubClass: string;        // e.g. "text-slate-600" or "text-blue-100"
  heroSecondaryBtnClass: string; // e.g. "border-teal-700/30 text-teal-800 hover:bg-teal-50"
  heroBadgeClass: string;      // e.g. "border-teal-400/40 text-teal-300 bg-teal-500/10"
  heroPriceText: string;       // e.g. "text-teal-700" or "text-blue-200"
  heroPriceMuted: string;      // e.g. "text-slate-500" or "text-blue-200/80"
  // Navbar
  navBg: string;               // e.g. "bg-white"
  navBorder: string;           // e.g. "border-slate-100"
  navLinkHover: string;        // e.g. "hover:text-teal-700"
  // Footer
  footerBg: string;            // e.g. "bg-slate-900"
  footerText: string;          // e.g. "text-slate-300"
}

export interface BrandConfig {
  id: "drcertificate" | "getmedicalcertificate";
  // Meta
  siteTitle: string;
  metaDescription: string;
  officialUrl: string;
  applicationUrl: string; // Verified CTA destination
  // Branding
  wordmark: string;         // Text wordmark used in nav
  wordmarkSub?: string;     // Optional subtext in wordmark
  tagline: string;
  heroHeadline: string;
  heroSubheadline: string;
  heroCta: string;
  heroCtaHref: string;
  heroSecondaryCta?: string;
  heroSecondaryCtaHref?: string;
  theme: BrandTheme;
  // Nav
  navLinks: NavLink[];
  // Content
  trustBadge?: string;       // e.g. "10 SE Asian countries"
  certificates: CertificateCard[];
  howItWorks: HowItWorksStep[];
  pricing: PricingInfo;
  faqs: FaqItem[];
  // Legal
  legalNotices: LegalNotice[];
  legalLinks: LegalLink[];
  restrictions: string[];    // Explicit "not suitable for" list
  refundPolicy: string;      // Single source-of-truth statement
  // Footer
  companyName: string;
  footerTagline: string;
  footerLinks: LegalLink[];
}

