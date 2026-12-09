"use client";

import { useState } from "react";
import type { Faq } from "../data/faqs";

export default function FaqSection({ faqs }: { faqs: Faq[] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="relative scroll-mt-24 overflow-hidden bg-background"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-[radial-gradient(60%_100%_at_50%_0%,rgba(16,74,72,0.32)_0%,transparent_72%)]"
      />

      <div className="relative mx-auto w-full max-w-[1300px] px-5 pb-24 pt-24 sm:px-8 lg:px-12 lg:pb-28 lg:pt-28">
        <div className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-white/[0.03] px-4 py-1.5 font-mono text-[9.5px] uppercase tracking-[0.2em] text-accent/85">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            Frequently asked questions
          </span>
          <h2 className="mt-5 font-heading text-[clamp(1.8rem,3.2vw,2.6rem)] font-normal leading-[1.15] tracking-[-0.02em] text-white">
            Have questions in mind? Find answers here…
          </h2>
          <p className="mx-auto mt-4 max-w-[560px] text-[14px] leading-[1.7] text-white/55">
            The things institutions most often ask before starting a project
            with us.
          </p>
        </div>

        <div className="mt-12 grid gap-4 lg:grid-cols-2">
          {faqs.map((faq, index) => {
            const isOpen = open === index;

            return (
              <div
                key={faq.question}
                className={`overflow-hidden rounded-xl border bg-white/[0.02] transition-colors duration-300 ${
                  isOpen
                    ? "border-accent/35 bg-accent/[0.04]"
                    : "border-white/10 hover:border-white/25"
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? null : index)}
                  className="flex w-full items-center justify-between gap-5 px-5 py-5 text-left sm:px-6"
                >
                  <span className="text-[14px] font-medium leading-[1.45] text-white/85 transition-colors group-hover:text-white">
                    {faq.question}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                      isOpen
                        ? "rotate-180 border-accent/50 bg-accent/15 text-accent"
                        : "border-white/15 text-white/50"
                    }`}
                  >
                    <svg viewBox="0 0 16 16" fill="none" className="h-3 w-3">
                      <path
                        d="M2.5 8h11"
                        stroke="currentColor"
                        strokeWidth="1.4"
                        strokeLinecap="round"
                      />
                      {!isOpen ? (
                        <path
                          d="M8 2.5v11"
                          stroke="currentColor"
                          strokeWidth="1.4"
                          strokeLinecap="round"
                        />
                      ) : null}
                    </svg>
                  </span>
                </button>

                <div
                  className={`grid transition-all duration-500 ease-out ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="border-t border-white/[0.07] px-5 pb-6 pt-4 text-[13px] leading-[1.75] text-white/55 sm:px-6">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
