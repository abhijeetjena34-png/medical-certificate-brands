import type { BrandConfig } from "@/types/brand";

interface HowItWorksProps {
  config: BrandConfig;
}

export function HowItWorks({ config }: HowItWorksProps) {
  const { theme } = config;

  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="py-20 bg-slate-50"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="mx-auto max-w-2xl text-center mb-14">
          <h2
            id="how-it-works-heading"
            className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl"
          >
            How It Works
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            Three clear steps from request to certificate delivery.
          </p>
        </div>

        {/* Steps */}
        <ol
          role="list"
          className="relative grid gap-8 md:grid-cols-3"
          aria-label="Process steps"
        >
          {/* Connector line (desktop only) */}
          <div
            aria-hidden="true"
            className="absolute top-7 left-0 right-0 hidden h-px bg-slate-200 md:block mx-16"
          />

          {config.howItWorks.map((step) => (
            <li
              key={step.step}
              className="relative flex flex-col items-center rounded-2xl border border-slate-200/80 bg-white p-8 text-center shadow-sm"
            >
              {/* Step number circle */}
              <div
                className={`relative z-10 mb-5 flex h-14 w-14 items-center justify-center rounded-full text-xl font-bold text-white shadow-md ${theme.primaryColor}`}
                aria-hidden="true"
              >
                {step.step}
              </div>

              {/* Content */}
              <h3 className="mb-2 text-lg font-semibold text-slate-900">
                <span className="sr-only">Step {step.step}: </span>
                {step.title}
              </h3>
              <p className="text-sm leading-relaxed text-slate-600 max-w-xs">
                {step.description}
              </p>
            </li>
          ))}
        </ol>

        {/* CTA */}
        <div className="mt-14 text-center">
          <a
            href={config.applicationUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-2 rounded-full px-8 py-3.5 text-base font-semibold text-white ${theme.primaryColor} ${theme.primaryHover} shadow-md transition-all hover:scale-105 hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-current focus-visible:ring-offset-2`}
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
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}

