import Link from "next/link";
import Footer from "./Footer";
import Header from "./Header";
import { ArrowRight } from "./Icons";

export type LegalSection = {
  id: string;
  heading: string;
  paragraphs: string[];
};

type LegalPageProps = {
  eyebrow: string;
  title: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
  related: { label: string; href: string };
};

export default function LegalPage({
  eyebrow,
  title,
  updated,
  intro,
  sections,
  related,
}: LegalPageProps) {
  return (
    <>
      <Header />

      <main className="relative overflow-x-clip bg-background pt-32 sm:pt-36">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[540px] bg-[radial-gradient(70%_100%_at_50%_0%,rgba(16,74,72,0.42)_0%,transparent_70%)]"
        />

        <div className="relative mx-auto w-full max-w-[1180px] px-5 pb-24 sm:px-8 lg:px-12 lg:pb-32">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-white/35"
          >
            <Link
              href="/"
              className="transition-colors hover:text-white"
            >
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-white/60" aria-current="page">
              {title}
            </span>
          </nav>

          <p className="mt-10 font-mono text-[11px] uppercase tracking-[0.22em] text-accent/80">
            {eyebrow}
          </p>

          <h1 className="mt-4 font-heading text-[clamp(2.2rem,4.6vw,3.6rem)] font-normal leading-[1.08] tracking-[-0.02em] text-white">
            {title}
          </h1>

          <p className="mt-5 font-mono text-[10.5px] uppercase tracking-[0.14em] text-white/35">
            Last updated: {updated}
          </p>

          <p className="mt-8 max-w-[760px] text-[15px] leading-[1.75] text-white/60">
            {intro}
          </p>

          <div className="mt-16 grid gap-12 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-16">
            <aside className="hidden lg:block">
              <div className="sticky top-32">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/30">
                  On this page
                </p>
                <ul className="mt-5 space-y-2.5 border-l border-white/10">
                  {sections.map((section) => (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        className="-ml-px block border-l border-transparent pl-4 text-[13px] leading-[1.5] text-white/45 transition-colors hover:border-accent hover:text-white"
                      >
                        {section.heading}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>

            <div>
              <div className="space-y-12">
                {sections.map((section) => (
                  <section
                    key={section.id}
                    id={section.id}
                    className="scroll-mt-32"
                  >
                    <h2 className="font-heading text-[21px] leading-[1.3] text-white sm:text-[24px]">
                      {section.heading}
                    </h2>
                    <div className="mt-4 space-y-4">
                      {section.paragraphs.map((paragraph, index) => (
                        <p
                          key={index}
                          className="text-[14.5px] leading-[1.8] text-white/60"
                        >
                          {paragraph}
                        </p>
                      ))}
                    </div>
                  </section>
                ))}
              </div>

              <div className="mt-16 rounded-xl border border-white/10 bg-white/[0.03] p-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/35">
                  Related
                </p>
                <Link
                  href={related.href}
                  className="group mt-3 inline-flex items-center gap-2 font-heading text-[19px] text-white transition-colors hover:text-accent"
                >
                  {related.label}
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
