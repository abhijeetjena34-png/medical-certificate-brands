import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Medical Certificate Brands – Next.js Assignment",
  description:
    "A Next.js hiring assignment: two distinct brand homepages built from one shared component system.",
};

export default function RootPage() {
  return (
    <div className="min-h-screen bg-slate-950 flex flex-col">
      {/* Skip link */}
      <a
        href="#brands"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:rounded focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-slate-900 focus:shadow-lg"
      >
        Skip to brand selection
      </a>

      {/* Top bar */}
      <div className="border-b border-slate-800 bg-slate-900/60 px-6 py-3 text-center">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
          Next.js Hiring Assignment · Two Brand Homepages · One App
        </span>
      </div>

      <main id="brands" className="flex flex-1 flex-col items-center justify-center px-4 py-16 sm:px-6">
        {/* Header */}
        <div className="mb-16 max-w-2xl text-center">
          <h1 className="text-5xl font-extrabold tracking-tight text-white sm:text-6xl">
            Pick a Brand
          </h1>
          <p className="mt-5 text-lg text-slate-400">
            One Next.js app. Two fully independent homepages. Same shared components, zero shared data.
          </p>
        </div>

        {/* Brand cards */}
        <div
          id="brands"
          className="grid w-full max-w-5xl gap-6 sm:grid-cols-2"
          role="list"
          aria-label="Brand homepages"
        >
          {/* ── DrCertificate ─────────────────────────────────── */}
          <div role="listitem">
            <Link
              href="/drcertificate"
              aria-label="Open DrCertificate homepage"
              className="group relative flex h-full flex-col overflow-hidden rounded-3xl bg-gradient-to-br from-teal-950 via-teal-900/80 to-slate-900 p-8 ring-1 ring-teal-700/30 transition-all duration-300 hover:ring-teal-500/70 hover:shadow-2xl hover:shadow-teal-900/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 sm:p-10"
            >
              {/* Glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full bg-teal-500/10 blur-3xl transition-all duration-500 group-hover:bg-teal-500/20"
              />

              {/* Region pill */}
              <span className="mb-6 inline-flex w-fit items-center gap-1.5 rounded-full bg-teal-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-teal-400 ring-1 ring-teal-500/30">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-teal-400" />
                Southeast Asia
              </span>

              {/* Wordmark */}
              <h2 className="mb-4 text-3xl font-extrabold tracking-tight text-teal-300 transition-colors group-hover:text-teal-200 sm:text-4xl">
                DrCertificate
              </h2>

              {/* Description */}
              <p className="flex-1 text-base leading-relaxed text-slate-400">
                Online medical certificates for 10 SE Asian countries. Sick leave, medical fitness, unfit to fly and general medical — for people aged 16+.
              </p>

              {/* Stats row */}
              <div className="mt-8 flex flex-wrap gap-4">
                {["10 Countries", "Ages 16+", "From SGD 25"].map((s) => (
                  <span
                    key={s}
                    className="rounded-full bg-teal-900/60 px-3 py-1 text-xs font-medium text-teal-300 ring-1 ring-teal-700/50"
                  >
                    {s}
                  </span>
                ))}
              </div>

              {/* CTA row */}
              <div className="mt-8 flex items-center justify-between">
                <span className="text-sm font-semibold text-teal-400 group-hover:text-teal-300 transition-colors">
                  View Homepage →
                </span>
                <code className="rounded-lg bg-slate-900/80 px-2.5 py-1 text-xs text-slate-500">
                  /drcertificate
                </code>
              </div>
            </Link>
          </div>

          {/* ── GetMedicalCertificate ─────────────────────────── */}
          <div role="listitem">
            <Link
              href="/getmedicalcertificate"
              aria-label="Open GetMedicalCertificate homepage"
              className="group relative flex h-full flex-col overflow-hidden rounded-3xl bg-gradient-to-br from-blue-950 via-blue-900/80 to-slate-900 p-8 ring-1 ring-blue-700/30 transition-all duration-300 hover:ring-blue-500/70 hover:shadow-2xl hover:shadow-blue-900/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 sm:p-10"
            >
              {/* Glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full bg-blue-500/10 blur-3xl transition-all duration-500 group-hover:bg-blue-500/20"
              />

              {/* Region pill */}
              <span className="mb-6 inline-flex w-fit items-center gap-1.5 rounded-full bg-blue-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-blue-400 ring-1 ring-blue-500/30">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-blue-400" />
                Europe &amp; EEA
              </span>

              {/* Wordmark */}
              <h2 className="mb-4 text-3xl font-extrabold tracking-tight text-blue-300 transition-colors group-hover:text-blue-200 sm:text-4xl">
                GetMedical<span className="text-blue-500">Certificate</span>
              </h2>

              {/* Description */}
              <p className="flex-1 text-base leading-relaxed text-slate-400">
                Online medical certificates across 40+ European and EEA countries. Sick leave, fitness, sports fitness and general medical — same-day PDF delivery.
              </p>

              {/* Stats row */}
              <div className="mt-8 flex flex-wrap gap-4">
                {["40+ Countries", "Same-Day PDF", "From €34.99"].map((s) => (
                  <span
                    key={s}
                    className="rounded-full bg-blue-900/60 px-3 py-1 text-xs font-medium text-blue-300 ring-1 ring-blue-700/50"
                  >
                    {s}
                  </span>
                ))}
              </div>

              {/* CTA row */}
              <div className="mt-8 flex items-center justify-between">
                <span className="text-sm font-semibold text-blue-400 group-hover:text-blue-300 transition-colors">
                  View Homepage →
                </span>
                <code className="rounded-lg bg-slate-900/80 px-2.5 py-1 text-xs text-slate-500">
                  /getmedicalcertificate
                </code>
              </div>
            </Link>
          </div>
        </div>

        {/* Footer note — minimal, not distracting */}
        <p className="mt-14 text-center text-xs text-slate-600">
          Shared components: BrandHomepage · Navbar · Hero · Certificates · HowItWorks · Pricing · FAQ · Footer
          <span className="mx-2">·</span>
          Brand config: fully isolated per route
        </p>
      </main>
    </div>
  );
}
