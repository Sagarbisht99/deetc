import HashLink from "./HashLink";
import { ArrowUpRight } from "./Icons";

export default function CtaSection() {
  return (
    <section id="cta" className="relative scroll-mt-24 bg-background">
      <div className="reveal-on-scroll mx-auto w-full max-w-[1300px] px-5 pb-24 pt-4 sm:px-8 lg:px-12 lg:pb-28">
        <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[linear-gradient(125deg,#123f3d_0%,#0d2628_42%,#0b0c0d_78%)]">
          {/* Accent glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-32 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(163,211,79,0.16)_0%,transparent_68%)]"
          />
          {/* Grid texture */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.16] bg-[linear-gradient(to_right,rgba(255,255,255,0.14)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.14)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(80%_120%_at_85%_0%,black,transparent_72%)]"
          />

          <div className="relative px-6 py-16 sm:px-10 lg:px-14 lg:py-20">
            <div className="max-w-[720px]">
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-accent/70" />
                <p className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-accent/85">
                  Partner with DEETC
                </p>
              </div>

              <h2 className="mt-6 font-heading text-[clamp(2rem,3.6vw,3.1rem)] font-normal leading-[1.1] tracking-[-0.02em] text-white">
                Let&apos;s build what&apos;s next.
              </h2>

              <p className="mt-5 max-w-[580px] text-[15px] leading-[1.75] text-white/60">
                Whether you are equipping a research lab, commissioning an
                energy system, setting up a forensic facility or integrating
                smart infrastructure, our team can walk you through
                specifications, site requirements and timelines.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <HashLink
                  href="/contact"
                  className="group inline-flex items-center gap-2.5 rounded-full bg-accent px-6 py-3.5 text-[13px] font-semibold text-[#0b1205] transition-colors hover:bg-accent-soft"
                >
                  Get a Quote
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </HashLink>

                <HashLink
                  href="/products"
                  className="group inline-flex items-center gap-2.5 rounded-full border border-white/20 px-6 py-3.5 text-[12px] font-medium uppercase tracking-[0.14em] text-white/80 transition-colors hover:border-white/45 hover:text-white"
                >
                  Browse the catalogue
                  <ArrowUpRight className="h-3 w-3 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </HashLink>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
