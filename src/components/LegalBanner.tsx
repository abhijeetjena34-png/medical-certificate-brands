import type { BrandConfig } from "@/types/brand";

interface LegalBannerProps {
  config: BrandConfig;
}

export function LegalBanner({ config }: LegalBannerProps) {
  if (config.legalNotices.length === 0) return null;

  return (
    <section
      aria-label="Important legal notices"
      className="bg-slate-100 border-y border-slate-200 py-6"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3">
          {config.legalNotices.map((notice, idx) => {
            const isEmergency = notice.type === "emergency";
            const isWarning = notice.type === "warning";

            return (
              <div
                key={idx}
                role={isEmergency || isWarning ? "alert" : undefined}
                className={`flex items-start gap-3 rounded-lg px-4 py-3 text-sm ${
                  isEmergency
                    ? "border border-red-200 bg-red-50 text-red-900"
                    : isWarning
                    ? "border border-amber-200 bg-amber-50 text-amber-900"
                    : "border border-slate-200 bg-white text-slate-700"
                }`}
              >
                <span aria-hidden="true" className="mt-0.5 flex-shrink-0 text-base">
                  {isEmergency ? "🚨" : isWarning ? "⚠️" : "ℹ️"}
                </span>
                <p>{notice.text}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

