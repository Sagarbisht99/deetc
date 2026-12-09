import type { Metadata } from "next";
import Link from "next/link";
import ApplicationsSection from "./components/ApplicationsSection";
import BlogSection from "./components/BlogSection";
import ClientsSection from "./components/ClientsSection";
import CtaSection from "./components/CtaSection";
import Footer from "./components/Footer";
import Header from "./components/Header";
import { ArrowUpRight } from "./components/Icons";
import FaqSection from "./components/FaqSection";
import IndustriesSection from "./components/IndustriesSection";
import JsonLd from "./components/JsonLd";
import NewsSection from "./components/NewsSection";
import ScaleSection from "./components/ScaleSection";
import TechnologySection from "./components/TechnologySection";
import { getFaqs } from "../lib/faqs";
import { getPosts } from "../lib/posts";
import { faqSchema } from "../lib/seo";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default async function Home() {
  const [faqs, posts] = await Promise.all([getFaqs(), getPosts()]);

  return (
    <>
      <JsonLd data={faqSchema(faqs)} />
      <div className="relative min-h-screen overflow-hidden bg-background">
        {/* Hero background */}
        <div aria-hidden="true" className="absolute inset-0">
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            poster="/hero.png"
            className="h-full w-full object-cover object-[74%_center] lg:object-[center_right]"
          >
            <source src="/hero.mp4" type="video/mp4" />
          </video>
          {/* Readability + blend overlays */}
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(11,12,13,0.97)_0%,rgba(11,12,13,0.88)_24%,rgba(11,12,13,0.55)_44%,rgba(11,12,13,0.14)_64%,rgba(11,12,13,0)_82%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(11,12,13,0.75)_0%,rgba(11,12,13,0)_22%,rgba(11,12,13,0)_68%,#0b0c0d_100%)]" />
          <div className="absolute inset-0 bg-background/55 sm:bg-background/40 lg:bg-transparent" />
        </div>

        <Header />

        <main
          id="home"
          className="relative z-10 mx-auto flex min-h-screen w-full max-w-[1500px] flex-col justify-center px-5 pb-24 pt-32 sm:px-8 lg:px-12"
        >
          <section className="max-w-[620px]">
            <div className="mb-7 flex items-center gap-3">
              <span className="h-px w-9 bg-accent/70" />
              <span className="font-mono text-[11px] tracking-[0.22em] text-white/45 uppercase">
                Turnkey Labs · Scientific Equipment · Integrated Systems
              </span>
            </div>

            <h1 className="font-heading text-[clamp(2.9rem,6vw,5.25rem)] font-medium leading-[1.04] tracking-[-0.02em] text-white">
              Laboratories, engineered end to end
              <span className="text-accent">.</span>
            </h1>

            <p className="mt-8 max-w-[33rem] text-[15px] leading-[1.8] text-white/55 sm:text-base">
              DEETC designs, supplies and integrates laboratory equipment for
              semiconductor, advanced materials, environmental technology,
              hydrogen energy, forensics, lab automation and smart
              infrastructure. From turnkey labs to specialised instruments, we
              build systems for research, industry and government.
            </p>

            <div className="mt-11 flex flex-wrap items-center gap-5">
              <Link
                href="#product"
                className="group inline-flex items-center gap-3 border border-white/20 px-7 py-4 text-[11.5px] font-medium uppercase tracking-[0.16em] text-white/85 transition-colors hover:border-accent hover:bg-accent/[0.06] hover:text-accent"
              >
                Explore solutions
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>

              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 text-[11.5px] font-medium uppercase tracking-[0.14em] text-white/55 transition-colors hover:text-white"
              >
                Request a quote
                <ArrowUpRight className="h-3 w-3 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </section>
        </main>
      </div>

      <TechnologySection />
      <NewsSection />
      <ApplicationsSection />
      <IndustriesSection />
      <CtaSection />
      <ScaleSection />
      <FaqSection faqs={faqs} />
      <BlogSection posts={posts} />
      <ClientsSection />
      <Footer />
    </>
  );
}
