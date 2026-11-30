import type { BrandConfig } from "@/types/brand";

interface CertificatesProps {
  config: BrandConfig;
}

function CertificateIcon({ id }: { id: string }) {
  switch (id) {
    case "sick-leave":
      return (
        <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955a1.126 1.126 0 011.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75" />
        </svg>
      );
    case "medical-fitness":
    case "fitness":
      return (
        <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      );
    case "unfit-to-fly":
      return (
        <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
        </svg>
      );
    case "sports-fitness":
      return (
        <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.362 5.214A8.252 8.252 0 0112 21 8.25 8.25 0 016.038 7.048 8.287 8.287 0 009 9.6a8.983 8.983 0 013.361-6.867 8.21 8.21 0 003 2.48z" />
        </svg>
      );
    default:
      return (
        <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
        </svg>
      );
  }
}

export function Certificates({ config }: CertificatesProps) {
  const { theme } = config;

  return (
    <section
      id="certificates"
      aria-labelledby="certificates-heading"
      className="py-20 bg-white"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="mx-auto max-w-2xl text-center mb-14">
          <h2
            id="certificates-heading"
            className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl"
          >
            Certificate Types
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            Select the certificate that fits your situation. Each is reviewed by an independent registered doctor.
          </p>
        </div>

        {/* Grid */}
        <ul
          role="list"
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {config.certificates.map((cert) => (
            <li key={cert.id}>
              <article
                className={`group relative flex h-full flex-col rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5`}
              >
                {/* Badge */}
                {cert.badge && (
                  <span
                    className={`absolute -top-3 left-4 inline-flex items-center rounded-full px-3 py-0.5 text-xs font-semibold ${theme.accentText} ${theme.accentLight} border border-current/20`}
                  >
                    {cert.badge}
                  </span>
                )}

                {/* Icon */}
                <div
                  className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl ${theme.primaryLight} ${theme.primaryText}`}
                  aria-hidden="true"
                >
                  <CertificateIcon id={cert.id} />
                </div>

                {/* Title */}
                <h3 className="mb-2 text-lg font-semibold text-slate-900">
                  {cert.title}
                </h3>

                {/* Description */}
                <p className="mt-auto text-sm leading-relaxed text-slate-600">
                  {cert.description}
                </p>

                {/* CTA link */}
                <a
                  href={config.applicationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-5 inline-flex items-center gap-1 text-sm font-semibold ${theme.primaryText} group-hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-current rounded`}
                  aria-label={`Apply for ${cert.title}`}
                >
                  Apply now
                  <svg
                    className="h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                  </svg>
                </a>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

