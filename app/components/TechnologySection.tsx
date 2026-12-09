import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "./Icons";

export default function TechnologySection() {
  return (
    <section
      id="product"
      className="relative scroll-mt-24 overflow-hidden bg-background"
    >
      {/* Teal glow rising from the section floor */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[75%] bg-[radial-gradient(75%_70%_at_50%_100%,rgba(20,92,88,0.5)_0%,rgba(13,52,51,0.25)_45%,transparent_72%)]"
      />
      <div className="reveal-on-scroll relative z-10 mx-auto w-full max-w-[1300px] px-5 pb-28 pt-28 sm:px-8 lg:px-12 lg:pb-40 lg:pt-36">
        <div className="mx-auto max-w-[820px] text-center">
          <h2 className="font-heading text-[clamp(2.3rem,4vw,3.3rem)] font-normal leading-[1.1] tracking-[-0.02em] text-white">
            Our Technology
          </h2>
          <p className="mx-auto mt-7 max-w-[780px] text-[16px] leading-[1.68] text-white/80 sm:text-[17.5px]">
            DEETC developed a groundbreaking anode-free lithium-metal cell
            design, which delivers high energy density while eliminating
            material inputs and simplifying manufacturing. Our innovative
            battery cell technology can store more energy than today&apos;s
            lithium-ion batteries while enabling higher performance and
            improved safety.
          </p>
        </div>

        <div className="mx-auto mt-20 grid max-w-[980px] grid-cols-1 gap-12 sm:grid-cols-2 sm:gap-10 lg:gap-20">
          <figure>
            <div className="relative mx-auto h-[240px] w-full max-w-[460px] sm:h-[260px] lg:h-[300px]">
              <Image
                src="/sections/tech-discharged.webp"
                alt="Cross-section of a DEETC cell in the discharged state"
                fill
                sizes="(max-width: 640px) 90vw, 460px"
                className="object-contain object-bottom"
              />
            </div>
            <figcaption className="mt-8 text-center font-heading text-[21px] text-accent">
              Discharged
            </figcaption>
          </figure>

          <figure>
            <div className="relative mx-auto h-[240px] w-full max-w-[460px] sm:h-[260px] lg:h-[300px]">
              <Image
                src="/sections/tech-charged.webp"
                alt="Cross-section of a DEETC cell in the charged state"
                fill
                sizes="(max-width: 640px) 90vw, 460px"
                className="object-contain object-bottom"
              />
            </div>
            <figcaption className="mt-8 text-center font-heading text-[21px] text-accent">
              Charged
            </figcaption>
          </figure>
        </div>

        <div className="mt-16 flex justify-center">
          <Link
            href="#applications"
            className="group inline-flex items-center gap-3 text-[12px] font-medium uppercase tracking-[0.16em] text-white/85 transition-colors hover:text-accent"
          >
            Learn more about our battery platform
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
