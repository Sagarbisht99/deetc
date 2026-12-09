import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowUpRight } from "./Icons";

const INDUSTRIES = [
  "Research Institutes",
  "Semiconductor Labs",
  "Energy & Environment",
  "Forensic Science",
  "Government",
  "Urban Transport",
  "Smart Cities",
  "Industrial QA",
  "Data Centres",
  "Testing Labs",
];

const SECTORS = [
  {
    title: "Research & Education",
    description:
      "IITs, universities and R&D centres building the next generation of materials and devices.",
    image: "/images/categories/scientific-research-lab-solutions.jpg",
    href: "/products/scientific-research-lab-solutions",
  },
  {
    title: "Energy & Environment",
    description:
      "Hydrogen, battery and water programmes that need measurable, repeatable results.",
    image: "/images/categories/energy-environmental-technologies.jpg",
    href: "/products/energy-environmental-technologies",
  },
  {
    title: "Public Infrastructure",
    description:
      "Command centres, transport authorities and city systems that keep people moving.",
    image: "/images/categories/smart-infrastructure.jpg",
    href: "/products/smart-infrastructure",
  },
];

const RADIUS = 36;

export default function IndustriesSection() {
  return (
    <section
      id="industries"
      className="relative scroll-mt-24 overflow-hidden bg-background"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[620px] bg-[radial-gradient(70%_100%_at_50%_10%,rgba(16,74,72,0.42)_0%,transparent_72%)]"
      />
      <div
        aria-hidden="true"
        className="animate-float-slow pointer-events-none absolute -left-24 top-40 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(163,211,79,0.09)_0%,transparent_70%)]"
      />

      <div className="reveal-on-scroll relative mx-auto w-full max-w-[1300px] px-5 pb-24 pt-24 sm:px-8 lg:px-12 lg:pb-28 lg:pt-28">
        <div className="text-center">
          <span className="inline-flex rounded-full border border-accent/30 bg-white/[0.03] px-4 py-1.5 font-mono text-[9.5px] uppercase tracking-[0.2em] text-accent/85">
            Markets we serve
          </span>
          <h2 className="mt-5 font-heading text-[clamp(1.9rem,3.4vw,2.8rem)] font-normal leading-[1.15] tracking-[-0.02em] text-white">
            Industries &amp; Businesses We Serve
          </h2>
          <p className="mx-auto mt-4 max-w-[620px] text-[14px] leading-[1.7] text-white/55">
            One integration team, many sectors. We adapt the same engineering
            discipline to research benches, field investigations, energy
            programmes and city-scale infrastructure.
          </p>
        </div>

        {/* Circular hub-and-spoke animation */}
        <div className="relative mx-auto mt-14 aspect-square w-full max-w-[720px]">
          <div className="absolute inset-[2%] animate-[spin_90s_linear_infinite] rounded-full border border-dashed border-white/10" />
          <div className="absolute inset-[6%] animate-[spin-reverse_70s_linear_infinite] rounded-full border border-transparent border-t-accent/40 border-r-accent/10" />
          <div className="absolute inset-[13%] rounded-full border border-white/[0.08]" />
          <div className="absolute inset-[19%] animate-[spin_120s_linear_infinite] rounded-full border border-dashed border-accent/15" />

          {INDUSTRIES.map((industry, index) => {
            const angle = -90 + index * (360 / INDUSTRIES.length);
            const rad = (angle * Math.PI) / 180;
            const position: CSSProperties = {
              left: `${50 + RADIUS * Math.cos(rad)}%`,
              top: `${50 + RADIUS * Math.sin(rad)}%`,
            };
            const spoke: CSSProperties = {
              transform: `rotate(${angle}deg)`,
              width: `${RADIUS}%`,
            };

            return (
              <div key={industry}>
                <span
                  aria-hidden="true"
                  className="absolute left-1/2 top-1/2 h-px origin-left bg-gradient-to-r from-accent/60 to-transparent"
                  style={spoke}
                />
                <div
                  className="absolute z-10 w-[clamp(78px,13vw,132px)] -translate-x-1/2 -translate-y-1/2 rounded-lg border border-white/10 bg-[#121516] px-1 py-2 text-center shadow-[0_8px_24px_rgba(0,0,0,0.5)] transition-all duration-300 hover:scale-110 hover:border-accent/60 hover:bg-white/[0.06] sm:px-2 sm:py-2.5"
                  style={position}
                >
                  <span className="mx-auto mb-1 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-accent/15 sm:h-4 sm:w-4">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  </span>
                  <span className="block text-[7.5px] font-medium leading-[1.25] text-white/70 sm:text-[10px]">
                    {industry}
                  </span>
                </div>
              </div>
            );
          })}

          <div className="absolute left-1/2 top-1/2 z-20 flex h-[86px] w-[86px] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-accent/50 bg-[#0b0c0d] shadow-[0_16px_50px_rgba(0,0,0,0.6)] sm:h-[118px] sm:w-[118px]">
            <div
              aria-hidden="true"
              className="animate-glow-pulse absolute -inset-3 rounded-full bg-[radial-gradient(circle,rgba(163,211,79,0.28)_0%,transparent_70%)]"
            />
            <Image
              src="/deetc-mark.png"
              alt=""
              width={153}
              height={147}
              className="relative h-8 w-auto sm:h-11"
            />
            <span className="relative mt-1 font-heading text-[13px] font-bold tracking-[0.06em] text-[#4C93DD] sm:text-[17px]">
              DEETC
            </span>
          </div>
        </div>

        {/* Three image cards */}
        <div className="mt-16 grid gap-5 md:grid-cols-3">
          {SECTORS.map((sector) => (
            <Link
              key={sector.title}
              href={sector.href}
              className="group overflow-hidden rounded-xl border border-white/10 bg-white/[0.02] transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:bg-white/[0.05]"
            >
              <div className="relative aspect-[16/9] overflow-hidden">
                <Image
                  src={sector.image}
                  alt={sector.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 420px"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.06]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent" />
              </div>
              <div className="p-6">
                <h3 className="font-heading text-[19px] font-normal leading-[1.25] text-white transition-colors group-hover:text-accent">
                  {sector.title}
                </h3>
                <p className="mt-2 text-[13px] leading-[1.65] text-white/55">
                  {sector.description}
                </p>
                <span className="mt-5 inline-flex items-center gap-2 font-mono text-[9.5px] uppercase tracking-[0.14em] text-white/45 transition-colors group-hover:text-accent">
                  Explore solutions
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
