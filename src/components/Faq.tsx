"use client";

import { useState } from "react";
import type { BrandConfig } from "@/types/brand";

interface FaqProps {
  config: BrandConfig;
}

export function Faq({ config }: FaqProps) {
  const { theme } = config;
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="py-20 bg-slate-50"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="mb-12 text-center">
          <h2
            id="faq-heading"
            className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl"
          >
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            Everything you need to know before you apply.
          </p>
        </div>

        {/* FAQ items */}
        <dl className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white shadow-sm">
          {config.faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${config.id}-${idx}`;
            const buttonId = `faq-btn-${config.id}-${idx}`;

            return (
              <div key={idx}>
                <dt>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggle(idx)}
                    className={`flex w-full items-start justify-between gap-4 px-6 py-5 text-left font-medium text-slate-900 transition-colors hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-current ${isOpen ? theme.primaryText : ""}`}
                  >
                    <span className="text-base">{faq.question}</span>
                    <span
                      aria-hidden="true"
                      className={`mt-0.5 flex-shrink-0 h-5 w-5 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                    >
                      <svg
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2}
                        viewBox="0 0 24 24"
                        className="h-5 w-5"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="m19 9-7 7-7-7" />
                      </svg>
                    </span>
                  </button>
                </dt>
                <dd
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  hidden={!isOpen}
                  className="px-6 pb-5"
                >
                  <p className="text-sm leading-relaxed text-slate-600">{faq.answer}</p>
                </dd>
              </div>
            );
          })}
        </dl>
      </div>
    </section>
  );
}

