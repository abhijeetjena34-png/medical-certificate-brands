import type { BrandConfig } from "@/types/brand";

interface PricingProps {
  config: BrandConfig;
}

export function Pricing({ config }: PricingProps) {
  const { theme } = config;

  return (
    <section
      aria-labelledby="pricing-heading"
      className="py-20 bg-white"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <div
            className={`rounded-3xl border border-slate-200 ${theme.primaryLight} p-8 sm:p-12 text-center`}
          >
            {/* Heading */}
            <h2
              id="pricing-heading"
              className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl"
            >
              Transparent Pricing
            </h2>

            {/* Price */}
            <div className={`mt-8 text-6xl font-extrabold tracking-tight ${theme.primaryText}`}>
              {config.pricing.display}
            </div>

            {/* Note */}
            <p className="mt-4 text-base leading-relaxed text-slate-600 max-w-xl mx-auto">
              {config.pricing.note}
            </p>

            {/* Important refund notice */}
            <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-4 text-left">
              <p className="text-sm font-medium text-amber-900">
                <strong>Important:</strong>{" "}
                {config.refundPolicy}
              </p>
            </div>

            {/* CTA */}
            <div className="mt-8">
              <a
                href={config.applicationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 rounded-full px-8 py-3.5 text-base font-semibold text-white shadow-md ${theme.primaryColor} ${theme.primaryHover} transition-all hover:scale-105 hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-current focus-visible:ring-offset-2`}
              >
                {config.heroCta}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

