"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowRight } from "./Icons";

const APPLICATIONS = [
  {
    code: "DEEV",
    name: "Automotive",
    image: "/sections/app-automotive.png",
    description:
      "Today's electric vehicles lack the performance, safety and affordability required to replace combustion engines. DEETC lithium-metal solid-state batteries will charge faster, go farther, last longer and operate more safely than today's EVs and gas-powered vehicles — bringing us closer to a more sustainable future.",
  },
  {
    code: "DEDC",
    name: "Data centers",
    image: "/sections/app-data-centers.png",
    description:
      "AI data centers require high-performance batteries to power their workloads. DEETC technology brings performance inspired by the racetrack together with improved safety to the billion-dollar data centers of the future. We are working with industry leaders on the open standards that infrastructure providers depend on.",
  },
  {
    code: "DEAS",
    name: "Aerospace",
    image: "/sections/app-aerospace.png",
    description:
      "Aerospace needs better energy density to power electric flight but accepts no compromises when it comes to safety. DEETC's nonflammable, noncombustible ceramic separator makes its technology safer, and the anode-free lithium-metal design offers remarkable energy and power performance.",
  },
  {
    code: "DEDF",
    name: "Defense",
    image: "/sections/app-defense.png",
    description:
      "Defense customers want a supply chain they can rely on when a global crisis strikes. DEETC offers dependable battery technology and a resilient supply chain at the cutting edge of performance to enable battlefield technologies of the future.",
  },
  {
    code: "DECE",
    name: "Consumer electronics",
    image: "/sections/app-consumer.webp",
    description:
      "Consumer electronics need more battery life in slimmer, lighter devices, and safety is critical in products people carry every day. DEETC's anode-free lithium-metal design packs more energy into a compact cell and our ceramic separator makes the technology safer for everyday use.",
  },
];

export default function ApplicationsSection() {
  const [active, setActive] = useState(0);
  const current = APPLICATIONS[active];

  return (
    <section
      id="applications"
      className="relative scroll-mt-24 overflow-hidden bg-background"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_75%_45%,rgba(22,74,78,0.28)_0%,transparent_70%)]"
      />

      <div className="reveal-on-scroll relative z-10 mx-auto w-full max-w-[1300px] px-5 pb-28 pt-24 sm:px-8 lg:px-12 lg:pb-36 lg:pt-32">
        <div className="grid gap-16 lg:grid-cols-[minmax(0,500px)_minmax(0,1fr)] lg:gap-20">
          {/* Application list */}
          <div>
            <h2 className="max-w-[500px] font-heading text-[clamp(2rem,2.9vw,2.5rem)] font-normal leading-[1.14] tracking-[-0.02em] text-white">
              Powering next-generation technology
            </h2>

            <ul className="mt-14 border-t border-white/15">
              {APPLICATIONS.map((app, index) => {
                const isActive = index === active;
                return (
                  <li key={app.name} className="border-b border-white/15">
                    <button
                      type="button"
                      onMouseEnter={() => setActive(index)}
                      onFocus={() => setActive(index)}
                      onClick={() => setActive(index)}
                      aria-pressed={isActive}
                      className="group flex w-full items-center justify-between gap-6 py-6 text-left"
                    >
                      <span>
                        <span className="block font-mono text-[10px] tracking-[0.22em] text-accent/80">
                          {app.code}
                        </span>
                        <span
                          className={`mt-1.5 block font-heading text-[22px] tracking-[-0.01em] transition-colors duration-300 sm:text-[24px] ${
                            isActive
                              ? "text-white"
                              : "text-white/35 group-hover:text-white"
                          }`}
                        >
                          {app.name}
                        </span>
                      </span>
                      <ArrowRight
                        className={`h-4 w-4 shrink-0 transition-all duration-300 group-hover:translate-x-1 group-hover:text-white ${
                          isActive
                            ? "translate-x-0 text-white"
                            : "-translate-x-2 text-white/30"
                        }`}
                      />
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Visual + description */}
          <div className="flex flex-col gap-10">
            <div className="relative mx-auto aspect-[16/10] w-full max-w-[760px]">
              <div
                aria-hidden="true"
                className="absolute left-1/2 top-1/2 h-[85%] w-[85%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(30,102,104,0.35),transparent_68%)] blur-2xl"
              />
              <Image
                key={current.image}
                src={current.image}
                alt={`DEETC battery technology for ${current.name.toLowerCase()}`}
                fill
                sizes="(max-width: 1024px) 100vw, 760px"
                className="animate-fade-in object-cover"
              />
            </div>

            <p
              key={`desc-${active}`}
              className="animate-fade-up max-w-[720px] text-[15px] leading-[1.75] text-white/70"
            >
              {current.description}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
