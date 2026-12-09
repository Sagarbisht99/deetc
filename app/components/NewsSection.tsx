"use client";

import { useRef } from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "./Icons";

const NEWS = [
  {
    date: "11/11/26",
    title:
      "DEETC Expands Commercial Roadmap with Its Open All-Solid-State Platform",
  },
  {
    date: "10/21/26",
    title:
      "DEETC Announces Plans for 100 MWh Solid-State Battery Production Line",
  },
  {
    date: "10/08/26",
    title:
      "DEETC Unveils PowerBlock for In-Rack Energy Storage in AI Data Centers",
  },
  {
    date: "08/18/26",
    title: "DEETC Announces Agreement on Solid-State Battery Technology",
  },
];

export default function NewsSection() {
  const trackRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: number) => {
    trackRef.current?.scrollBy({
      left: direction * 340,
      behavior: "smooth",
    });
  };

  return (
    <section
      id="news"
      className="relative scroll-mt-24 overflow-hidden bg-[radial-gradient(120%_120%_at_15%_0%,#ffffff_0%,#f3fdfa_42%,#d9f7ef_100%)] text-[#0d1b1a]"
    >
      <div className="reveal-on-scroll mx-auto w-full max-w-[1300px] px-5 pb-24 pt-28 sm:px-8 lg:px-12 lg:pb-32 lg:pt-36">
        <h2 className="font-heading text-[clamp(2rem,3.5vw,2.9rem)] font-normal leading-[1.1] tracking-[-0.02em]">
          Latest news &amp; updates
        </h2>

        <div
          ref={trackRef}
          className="mt-14 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-1 [scrollbar-width:none] lg:grid lg:grid-cols-4 lg:overflow-visible"
        >
          {NEWS.map((item) => (
            <article
              key={item.title}
              className="flex min-h-[240px] w-[85%] shrink-0 snap-start flex-col rounded-lg border border-[#0d2b27]/15 bg-white/45 p-6 backdrop-blur-sm sm:w-[340px] lg:w-auto lg:min-w-0"
            >
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[10px] uppercase tracking-[0.12em]">
                <span className="text-[#0d1b1a]/45">{item.date}</span>
                <span className="text-[#0e6f66]">Press release</span>
              </div>

              <h3 className="mt-5 font-heading text-[19px] font-normal leading-[1.35] tracking-[-0.01em]">
                <a
                  href="#blog"
                  className="decoration-1 underline-offset-4 hover:underline"
                >
                  {item.title}
                </a>
              </h3>

              <a
                href="#blog"
                className="mt-auto inline-flex items-center gap-2 pt-9 text-[11px] font-medium uppercase tracking-[0.16em] text-[#0d1b1a]/50 transition-colors hover:text-[#0d1b1a]"
              >
                Read more
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </article>
          ))}
        </div>

        <div className="mt-6 flex justify-end gap-2.5">
          <button
            type="button"
            onClick={() => scroll(-1)}
            aria-label="Previous news"
            className="flex h-12 w-12 items-center justify-center rounded-md border border-[#0d2b27]/25 text-[#0d1b1a]/70 transition-colors hover:border-[#0d1b1a] hover:bg-[#0d1b1a] hover:text-white"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => scroll(1)}
            aria-label="Next news"
            className="flex h-12 w-12 items-center justify-center rounded-md border border-[#0d2b27]/25 text-[#0d1b1a]/70 transition-colors hover:border-[#0d1b1a] hover:bg-[#0d1b1a] hover:text-white"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
