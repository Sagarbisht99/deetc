import type { Metadata } from "next";
import Footer from "../components/Footer";
import Header from "../components/Header";
import PageHero from "../components/PageHero";

export const metadata: Metadata = {
  title: "Image Credits",
  description:
    "Credits and licensing for photography used on the DEETC website.",
  alternates: { canonical: "/credits" },
};

const CREDITS = [
  {
    title: "Magnetic Stirrer",
    author: "User:Ruhrfisch",
    license: "CC BY-SA 3.0",
    href: "https://commons.wikimedia.org/wiki/File:Magnetic_Stirrer.JPG",
  },
  {
    title: "Goniometer IMG 4841",
    author: "Rama",
    license: "CC BY-SA 2.0 FR",
    href: "https://commons.wikimedia.org/wiki/File:Goniometer_IMG_4841.jpg",
  },
  {
    title: "Fuel cell (NASA p48600ac)",
    author: "NASA",
    license: "Public domain",
    href: "https://commons.wikimedia.org/wiki/File:Fuel_cell_NASA_p48600ac.jpg",
  },
  {
    title: "Toxicology Research at FDA (NCTR 1193)",
    author: "U.S. Food and Drug Administration",
    license: "Public domain",
    href: "https://commons.wikimedia.org/wiki/File:Toxicology_Research_at_FDA_(NCTR_1193)_(6009043040).jpg",
  },
];

export default function CreditsPage() {
  return (
    <>
      <Header />

      <main>
        <PageHero
          eyebrow="Credits"
          title="Image credits"
          description="Product photography on this site is supplied by Dee Technocrates & Consultants or sourced from the manufacturers we represent. The images below are used under the licences listed."
          crumbs={[{ label: "Home", href: "/" }, { label: "Image credits" }]}
        />

        <section className="relative bg-background">
          <div className="mx-auto w-full max-w-[1300px] px-5 pb-24 sm:px-8 lg:px-12 lg:pb-28">
            <ul className="divide-y divide-white/10 border-y border-white/10">
              {CREDITS.map((credit) => (
                <li
                  key={credit.title}
                  className="flex flex-col gap-2 py-6 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8"
                >
                  <a
                    href={credit.href}
                    target="_blank"
                    rel="noreferrer"
                    className="font-heading text-[18px] text-white transition-colors hover:text-accent"
                  >
                    {credit.title}
                  </a>
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-white/45">
                    {credit.author} · {credit.license}
                  </p>
                </li>
              ))}
            </ul>

            <p className="mt-8 max-w-[720px] text-[13px] leading-[1.75] text-white/40">
              Creative Commons licensed images are attributed above and remain
              under their original licences. If you believe an image has been
              credited incorrectly, please write to{" "}
              <a
                href="mailto:info@deetc.in"
                className="text-white/70 underline decoration-white/20 underline-offset-4 transition-colors hover:text-accent"
              >
                info@deetc.in
              </a>{" "}
              and we will correct or remove it.
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
