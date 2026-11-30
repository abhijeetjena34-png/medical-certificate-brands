import type { BrandConfig } from "@/types/brand";

interface HeroProps {
  config: BrandConfig;
}

export function Hero({ config }: HeroProps) {
  const { theme } = config;

  return (
    <section
      aria-labelledby="hero-headline"
      className={`relative overflow-hidden ${theme.heroBg} py-20 sm:py-28`}
    >
      {/* Subtle background pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 50%, currentColor 1px, transparent 1px), radial-gradient(circle at 80% 20%, currentColor 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Trust badge */}
        {config.trustBadge && (
          <div className="mb-6 flex justify-center">
            <span
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-semibold uppercase tracking-wider ${theme.heroBadgeClass}`}
            >
              <span
                aria-hidden="true"
                className={`h-1.5 w-1.5 rounded-full ${theme.accentColor}`}
              />
              {config.trustBadge}
            </span>
          </div>
        )}

        {/* Headline */}
        <h1
          id="hero-headline"
          className={`mx-auto max-w-3xl text-center text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl ${theme.heroTitleClass}`}
        >
          {config.heroHeadline}
        </h1>

        {/* Subheadline */}
        <p
          className={`mx-auto mt-6 max-w-2xl text-center text-lg leading-relaxed sm:text-xl ${theme.heroSubClass}`}
        >
          {config.heroSubheadline}
        </p>

        {/* CTA row */}
        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <a
            href={config.heroCtaHref}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-2 rounded-full px-8 py-3.5 text-base font-semibold text-white shadow-lg ${theme.primaryColor} ${theme.primaryHover} transition-all hover:scale-105 hover:shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-current focus-visible:ring-offset-2`}
          >
            {config.heroCta}
            <svg
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
              />
            </svg>
          </a>

          {config.heroSecondaryCta && config.heroSecondaryCtaHref && (
            <a
              href={config.heroSecondaryCtaHref}
              className={`inline-flex items-center gap-2 rounded-full border px-8 py-3.5 text-base font-semibold backdrop-blur-sm transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-current focus-visible:ring-offset-2 ${theme.heroSecondaryBtnClass}`}
            >
              {config.heroSecondaryCta}
            </a>
          )}
        </div>

        {/* Pricing teaser */}
        <p className={`mt-6 text-center text-sm font-semibold ${theme.heroPriceText}`}>
          {config.pricing.display}
          <span className={`mx-2 ${theme.heroPriceMuted}`}>·</span>
          <span className={`font-normal ${theme.heroPriceMuted}`}>Doctor review included</span>
        </p>
      </div>
    </section>
  );
}
