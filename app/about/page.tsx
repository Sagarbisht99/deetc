import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import CategoryIcon from "../components/CategoryIcon";
import CtaSection from "../components/CtaSection";
import Footer from "../components/Footer";
import Header from "../components/Header";
import { ArrowRight, MiniIcon, type MiniIconName } from "../components/Icons";
import PageHero from "../components/PageHero";
import { getCategories } from "../../lib/catalog";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Dee Technocrates & Consultants (DEETC) designs, supplies and supports scientific, energy, forensic and smart-infrastructure systems for Indian institutions.",
  alternates: { canonical: "/about" },
};

const STEPS: { title: string; text: string; icon: MiniIconName }[] = [
  {
    title: "Understand",
    text: "We start with your application — the experiment, the process or the public service you need to deliver.",
    icon: "help",
  },
  {
    title: "Specify",
    text: "Our engineers configure equipment, utilities and workflows around that requirement, not around a catalogue.",
    icon: "grid",
  },
  {
    title: "Install & commission",
    text: "We deliver, install and commission on site, including training for the people who will run the system.",
    icon: "box",
  },
  {
    title: "Support",
    text: "Calibration, spares, service contracts and upgrades keep the system useful long after handover.",
    icon: "shield",
  },
];

export default async function AboutPage() {
  const categories = await getCategories();
  const productCount = categories.reduce(
    (total, category) => total + category.products.length,
    0,
  );

  return (
    <>
      <Header />

      <main>
        <PageHero
          eyebrow="About Us"
          title="Engineering that works where it matters"
          description="DEETC is a Kanpur-based integration team supplying scientific research equipment, energy and environmental systems, forensic laboratories and smart infrastructure across India."
          crumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]}
          image="/images/categories/scientific-research-lab-solutions.jpg"
          imageAlt="A DEETC-supplied research instrument installed in a laboratory"
        />

        {/* Who we are */}
        <section className="relative bg-background">
          <div className="mx-auto grid w-full max-w-[1300px] gap-12 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:px-12 lg:py-24">
            <div>
              <p className="flex items-center gap-3 font-mono text-[10.5px] uppercase tracking-[0.22em] text-accent/85">
                <span className="h-px w-8 bg-accent/70" />
                Who we are
              </p>
              <h2 className="mt-6 font-heading text-[clamp(1.8rem,3vw,2.5rem)] font-normal leading-[1.15] tracking-[-0.02em] text-white">
                A single team from specification to support
              </h2>
              <div className="mt-6 space-y-4 text-[14.5px] leading-[1.8] text-white/60">
                <p>
                  Dee Technocrates &amp; Consultants — DEETC — is based at
                  Nankari, IIT Kanpur. We work with research institutions,
                  government agencies and industry to specify, supply, install
                  and support the systems behind their work.
                </p>
                <p>
                  We are not a box-moving vendor. Most projects begin before an
                  order is placed: understanding the process, the utilities
                  available on site and the people who will operate the
                  equipment. That is why our recommendations tend to be
                  practical, serviceable and built to last.
                </p>
                <p>
                  Our work spans semiconductor and thin-film labs, hydrogen and
                  battery test benches, forensic facilities and integrated
                  command-and-control centres — connected by one engineering
                  discipline.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-[12.5px] font-semibold text-[#0b1205] transition-colors hover:bg-accent-soft"
                >
                  Talk to our team
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
                <Link
                  href="/#clients"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-[11px] font-medium uppercase tracking-[0.14em] text-white/75 transition-colors hover:border-white/45 hover:text-white"
                >
                  Our clients
                </Link>
              </div>
            </div>

            <div className="relative min-h-[360px] overflow-hidden rounded-2xl border border-white/10">
              <Image
                src="/images/categories/energy-environmental-technologies.jpg"
                alt="DEETC energy and environmental test systems"
                fill
                sizes="(max-width: 1024px) 100vw, 600px"
                className="object-cover transition-transform duration-700 hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 rounded-xl border border-white/10 bg-black/40 p-4 backdrop-blur-md">
                <p className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-accent/80">
                  Based in Kanpur · Serving India
                </p>
                <p className="mt-1.5 text-[13px] leading-[1.6] text-white/75">
                  249, Nankari, IIT Kanpur, Uttar Pradesh 208016
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* What we do */}
        <section className="relative bg-background">
          <div className="mx-auto w-full max-w-[1300px] px-5 pb-20 sm:px-8 lg:px-12 lg:pb-24">
            <div className="border-t border-white/10 pt-14">
              <h2 className="font-heading text-[clamp(1.6rem,2.6vw,2.1rem)] font-normal tracking-[-0.015em] text-white">
                {categories.length} practice areas, one integration team
              </h2>
              <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {categories.map((category) => (
                  <Link
                    key={category.slug}
                    href={`/products/${category.slug}`}
                    className="group rounded-xl border border-white/10 bg-white/[0.02] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:bg-white/[0.05]"
                  >
                    <CategoryIcon name={category.iconKey} className="h-8 w-8 text-accent/75" />
                    <h3 className="mt-6 font-heading text-[18px] font-normal leading-[1.3] text-white transition-colors group-hover:text-accent">
                      {category.shortName}
                    </h3>
                    <p className="mt-2 text-[12.5px] leading-[1.6] text-white/50">
                      {category.tagline}
                    </p>
                    <span className="mt-5 inline-flex items-center gap-2 font-mono text-[9.5px] uppercase tracking-[0.14em] text-white/40 transition-colors group-hover:text-white">
                      {category.products.length} product lines
                      <ArrowRight className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-1" />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* How we work */}
        <section className="relative bg-background">
          <div className="mx-auto w-full max-w-[1300px] px-5 pb-20 sm:px-8 lg:px-12 lg:pb-24">
            <div className="border-t border-white/10 pt-14">
              <h2 className="font-heading text-[clamp(1.6rem,2.6vw,2.1rem)] font-normal tracking-[-0.015em] text-white">
                How we work
              </h2>
              <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {STEPS.map((step, index) => (
                  <div
                    key={step.title}
                    className="rounded-xl border border-white/10 bg-white/[0.02] p-6"
                  >
                    <div className="flex items-center justify-between">
                      <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-accent/25 bg-accent/[0.08]">
                        <MiniIcon name={step.icon} className="h-5 w-5 text-accent" />
                      </span>
                      <span className="font-mono text-[10px] text-white/25">
                        0{index + 1}
                      </span>
                    </div>
                    <h3 className="mt-6 font-heading text-[18px] font-normal text-white">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-[12.5px] leading-[1.65] text-white/50">
                      {step.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* By the numbers */}
        <section className="relative bg-background">
          <div className="mx-auto w-full max-w-[1300px] px-5 pb-20 sm:px-8 lg:px-12 lg:pb-24">
            <div className="grid gap-8 rounded-2xl border border-white/10 bg-white/[0.03] p-8 sm:grid-cols-2 lg:grid-cols-4 lg:p-10">
              {[
                { value: "2009", label: "Working since" },
                { value: String(categories.length), label: "Practice areas" },
                { value: String(productCount), label: "Product lines" },
                { value: "9+", label: "Institutions served" },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="font-heading text-[38px] font-normal leading-none text-accent">
                    {stat.value}
                  </p>
                  <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-white/40">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <CtaSection />
      </main>

      <Footer />
    </>
  );
}
