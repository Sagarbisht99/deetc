import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import CtaSection from "../components/CtaSection";
import Footer from "../components/Footer";
import Header from "../components/Header";
import PageHero from "../components/PageHero";
import { ArrowUpRight } from "../components/Icons";
import { getPosts } from "../../lib/posts";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Field notes and engineering insights from DEETC's work in research labs, energy systems, forensic science and smart infrastructure.",
  alternates: { canonical: "/blog" },
};

export default async function BlogPage() {
  const posts = await getPosts();

  return (
    <>
      <Header />

      <main>
        <PageHero
          eyebrow="Blog"
          title="Notes from the field"
          description="Practical writing from the people who specify, install and support DEETC systems — what we learn on site and how it shapes the next project."
          crumbs={[{ label: "Home", href: "/" }, { label: "Blog" }]}
          meta={
            <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-white/40">
              {posts.length} articles
            </p>
          }
        />

        <section className="relative bg-background">
          <div className="mx-auto w-full max-w-[1300px] px-5 pb-24 sm:px-8 lg:px-12 lg:pb-28">
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {posts.map((post, index) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className={`group flex flex-col overflow-hidden rounded-xl border border-white/10 bg-white/[0.02] transition-all duration-300 hover:-translate-y-1 hover:border-white/25 hover:bg-white/[0.04] ${
                    index === posts.length - 1 ? "lg:col-start-2" : ""
                  }`}
                >
                  <div className="relative h-56 overflow-hidden">
                    <Image
                      src={post.image}
                      alt=""
                      fill
                      sizes="(max-width: 768px) 100vw, 640px"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.06]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent" />
                  </div>

                  <div className="flex flex-1 flex-col p-7">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[9.5px] uppercase tracking-[0.14em]">
                      <span className="text-white/35">{post.date}</span>
                      <span className="text-accent/80">{post.category}</span>
                      <span className="text-white/25">{post.readTime}</span>
                    </div>

                    <h2 className="mt-4 font-heading text-[21px] font-normal leading-[1.3] text-white transition-colors duration-300 group-hover:text-accent">
                      {post.title}
                    </h2>

                    <p className="mt-3 text-[13.5px] leading-[1.7] text-white/55">
                      {post.description}
                    </p>

                    <span className="mt-auto inline-flex items-center gap-2 pt-7 font-mono text-[10px] uppercase tracking-[0.16em] text-white/45 transition-colors group-hover:text-white">
                      Read article
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </Link>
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
