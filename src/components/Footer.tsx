import type { BrandConfig } from "@/types/brand";

interface FooterProps {
  config: BrandConfig;
}

export function Footer({ config }: FooterProps) {
  const { theme } = config;
  const year = new Date().getFullYear();

  return (
    <footer
      className={`${theme.footerBg} py-12`}
      role="contentinfo"
      aria-label="Site footer"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top row */}
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          {/* Brand */}
          <div className="max-w-xs">
            <p className="text-lg font-bold text-white">
              {config.wordmark}
              {config.wordmarkSub && (
                <span className="text-slate-400">{config.wordmarkSub}</span>
              )}
            </p>
            <p className={`mt-2 text-sm leading-relaxed ${theme.footerText}`}>
              {config.footerTagline}
            </p>
          </div>

          {/* Legal links */}
          <nav aria-label="Footer legal links">
            <ul role="list" className="flex flex-wrap gap-x-6 gap-y-2">
              {config.footerLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`text-sm ${theme.footerText} hover:text-white transition-colors underline-offset-2 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900 rounded`}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Divider */}
        <div className="mt-8 border-t border-slate-700 pt-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className={`text-xs ${theme.footerText}`}>
              &copy; {year} {config.companyName}. All rights reserved.
            </p>
            <p className={`text-xs ${theme.footerText} max-w-md text-left sm:text-right`}>
              This service provides administrative documentation only and does not constitute medical diagnosis, treatment or prescription. For medical emergencies, contact your local emergency services immediately.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

