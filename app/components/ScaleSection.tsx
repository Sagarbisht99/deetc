import Image from "next/image";

export default function ScaleSection() {
  return (
    <section
      id="about"
      className="relative scroll-mt-24 overflow-hidden bg-[linear-gradient(180deg,#0b0c0d_0%,#0b0c0d_32%,#0a2b2c_100%)]"
    >
      <div className="reveal-on-scroll relative z-10 mx-auto w-full max-w-[1300px] px-5 py-28 sm:px-8 lg:px-12 lg:py-36">
        <h2 className="font-heading text-[clamp(2rem,3.4vw,2.9rem)] font-normal leading-[1.1] tracking-[-0.02em] text-white">
          Built to Scale
        </h2>

        <div className="mt-14 grid items-start gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-black/20">
            <Image
              src="/sections/scale-production.png"
              alt="Robotic equipment on the DEETC cell production line"
              fill
              sizes="(max-width: 1024px) 100vw, 600px"
              className="object-cover"
            />
          </div>

          <div>
            <h3 className="max-w-[620px] font-heading text-[clamp(1.6rem,2.4vw,2.1rem)] font-normal leading-[1.3] tracking-[-0.01em] text-white">
              DEETC technology is designed for gigafactory scale from the
              ground up.
            </h3>

            <div className="mt-8 max-w-[640px] space-y-6 text-[15px] leading-[1.72] text-white/80">
              <p>
                With our proprietary manufacturing process, we can produce our
                ceramic separator in a fraction of the time of conventional
                ceramics.
              </p>
              <p>
                Our pilot line is the proving ground for our production process,
                providing a scalable blueprint for a global network of
                gigafactories.
              </p>
              <p>
                We are working with top partners to scale the global DEETC
                ecosystem and are shipping our solid-state lithium-metal cells
                to customers across applications and industries.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
