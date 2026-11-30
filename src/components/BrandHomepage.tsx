// BrandHomepage — the shared page template used by both brands.
// Each section pulls exclusively from the typed BrandConfig prop.
// No global state or cross-brand imports exist here.

import type { BrandConfig } from "@/types/brand";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { LegalBanner } from "@/components/LegalBanner";
import { Certificates } from "@/components/Certificates";
import { HowItWorks } from "@/components/HowItWorks";
import { Pricing } from "@/components/Pricing";
import { Restrictions } from "@/components/Restrictions";
import { Faq } from "@/components/Faq";
import { Footer } from "@/components/Footer";

interface BrandHomepageProps {
  config: BrandConfig;
}

export function BrandHomepage({ config }: BrandHomepageProps) {
  return (
    <div className="flex min-h-screen flex-col">
      {/* Skip-to-content link for keyboard/screen reader users */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-current"
      >
        Skip to main content
      </a>

      <Navbar config={config} />

      <main id="main-content" className="flex-1">
        <Hero config={config} />
        <LegalBanner config={config} />
        <Certificates config={config} />
        <HowItWorks config={config} />
        <Pricing config={config} />
        <Restrictions config={config} />
        <Faq config={config} />
      </main>

      <Footer config={config} />
    </div>
  );
}

