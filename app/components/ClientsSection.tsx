import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { CLIENTS } from "../data/clients";
import { ArrowRight } from "./Icons";

function ClientLogo({
  client,
}: {
  client: (typeof CLIENTS)[number];
}) {
  return (
    <li className="client-tile w-[220px] shrink-0 sm:w-[258px]">
      <div className="client-card relative aspect-[3/2] overflow-hidden rounded-xl bg-white ring-1 ring-white/10">
        <Image
          src={client.logo}
          alt={client.name}
          fill
          sizes="(max-width: 640px) 220px, 258px"
          className="client-logo object-contain p-6 sm:p-7"
        />
        <div className="client-meta pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0b0c0d] via-[#0b0c0d]/92 to-transparent px-4 pb-3.5 pt-10">
          <p className="text-[12px] font-medium leading-snug text-white">
            {client.short}
          </p>
          <p className="mt-0.5 font-mono text-[8.5px] uppercase tracking-[0.14em] text-white/55">
            {client.sector}
          </p>
        </div>
      </div>
    </li>
  );
}

export default function ClientsSection() {
  const rowOne = [...CLIENTS, ...CLIENTS];
  const rowTwo = [...CLIENTS.slice().reverse(), ...CLIENTS.slice().reverse()];

  return (
    <section
      id="clients"
      className="relative scroll-mt-24 overflow-hidden bg-background"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-[radial-gradient(70%_100%_at_35%_0%,rgba(20,80,78,0.34)_0%,transparent_72%)]"
      />
      <div
        aria-hidden="true"
        className="animate-float-slow pointer-events-none absolute -left-24 top-32 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(163,211,79,0.1)_0%,transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="animate-glow-pulse pointer-events-none absolute -right-20 top-10 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(45,108,192,0.14)_0%,transparent_70%)]"
      />

      <div className="reveal-on-scroll relative z-10 mx-auto w-full max-w-[1300px] px-5 pb-28 pt-24 sm:px-8 lg:px-12 lg:pb-32 lg:pt-32">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[680px]">
            <div className="flex items-center gap-3">
              <span className="relative h-px w-12 overflow-hidden bg-accent/25">
                <span className="absolute inset-y-0 left-0 w-1/3 animate-[shimmer-line_6s_ease-in-out_infinite] bg-accent" />
              </span>
              <p className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-accent/85">
                Our Clients
              </p>
            </div>

            <h2 className="mt-6 font-heading text-[clamp(2rem,3.4vw,2.9rem)] font-normal leading-[1.12] tracking-[-0.02em] text-white">
              Trusted by India&apos;s leading institutions
            </h2>

            <p className="mt-5 max-w-[600px] text-[15px] leading-[1.75] text-white/60">
              We work with IITs, engineering colleges, urban transport
              authorities and government agencies — supplying, installing and
              supporting the systems behind their research and public
              infrastructure.
            </p>
          </div>

          <Link
            href="/contact"
            className="group inline-flex shrink-0 items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-white/50 transition-colors hover:text-white"
          >
            Work with us
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="mt-12 space-y-4">
          <div
            className="marquee relative"
            style={{ "--marquee-duration": "52s" } as CSSProperties}
          >
            <ul className="marquee-track gap-4 pr-4">
              {rowOne.map((client, index) => (
                <ClientLogo key={`${client.name}-${index}`} client={client} />
              ))}
            </ul>
          </div>

          <div
            className="marquee relative hidden sm:block"
            style={{ "--marquee-duration": "64s" } as CSSProperties}
          >
            <ul className="marquee-track marquee-track-reverse gap-4 pr-4">
              {rowTwo.map((client, index) => (
                <ClientLogo key={`${client.name}-rev-${index}`} client={client} />
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
          <p className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-white/35">
            {CLIENTS.length} institutions · 4 sectors
          </p>
          <p className="hidden font-mono text-[9.5px] uppercase tracking-[0.16em] text-white/25 sm:block">
            Hover to pause
          </p>
        </div>
      </div>
    </section>
  );
}
