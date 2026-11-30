import type { BrandConfig } from "@/types/brand";

interface RestrictionsProps {
  config: BrandConfig;
}

export function Restrictions({ config }: RestrictionsProps) {
  if (config.restrictions.length === 0) return null;

  return (
    <section
      aria-labelledby="restrictions-heading"
      className="py-14 bg-white"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl rounded-2xl border border-amber-200 bg-amber-50 p-8">
          <h2
            id="restrictions-heading"
            className="mb-5 text-xl font-bold text-amber-900"
          >
            Important Limitations &amp; Restrictions
          </h2>
          <ul
            role="list"
            className="space-y-2.5"
            aria-label="Service restrictions"
          >
            {config.restrictions.map((r, idx) => (
              <li key={idx} className="flex items-start gap-3 text-sm text-amber-800">
                <span aria-hidden="true" className="mt-0.5 flex-shrink-0 font-bold">✕</span>
                <span>{r}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

