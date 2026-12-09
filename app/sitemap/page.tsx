import type { Metadata } from "next";
import Link from "next/link";
import Footer from "../components/Footer";
import Header from "../components/Header";
import PageHero from "../components/PageHero";
import { ArrowUpRight } from "../components/Icons";
import { getCategories } from "../../lib/catalog";
import { getPosts } from "../../lib/posts";

export const metadata: Metadata = {
  title: "Sitemap",
  description: "A complete index of every page on the DEETC website.",
  alternates: { canonical: "/sitemap" },
};

const SITE_LINKS = [
  { label: "Home", href: "/#home" },
  { label: "About Us", href: "/about" },
  { label: "Our Technology", href: "/#product" },
  { label: "Latest News", href: "/#news" },
  { label: "Applications", href: "/#applications" },
  { label: "Industries We Serve", href: "/#industries" },
  { label: "Our Clients", href: "/#clients" },
  { label: "Contact", href: "/contact" },
];

const LEGAL_LINKS = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms & Conditions", href: "/terms" },
  { label: "Image Credits", href: "/credits" },
  { label: "Sitemap", href: "/sitemap" },
];

function LinkGrid({
  links,
}: {
  links: { label: string; href: string }[];
}) {
  return (
    <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
      {links.map((link) => (
        <li key={`${link.label}-${link.href}`}>
          <Link
            href={link.href}
            className="group inline-flex items-start gap-2 text-[13.5px] leading-[1.5] text-white/55 transition-colors hover:text-accent"
          >
            <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent/50 transition-transform duration-300 group-hover:scale-150" />
            {link.label}
            <ArrowUpRight className="mt-0.5 h-3 w-3 shrink-0 opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:opacity-100" />
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default async function SitemapPage() {
  const [CATEGORIES, POSTS] = await Promise.all([getCategories(), getPosts()]);

  return (
    <>
      <Header />

      <main>
        <PageHero
          eyebrow="Sitemap"
          title="Every page, in one place"
          description="Browse the full structure of the DEETC site — company pages, product categories, individual products, articles and legal information."
          crumbs={[{ label: "Home", href: "/" }, { label: "Sitemap" }]}
        />

        <section className="relative bg-background">
          <div className="mx-auto w-full max-w-[1300px] space-y-14 px-5 pb-24 sm:px-8 lg:px-12 lg:pb-28">
            <div className="border-t border-white/10 pt-10">
              <h2 className="font-heading text-[22px] font-normal text-white sm:text-[25px]">
                Company
              </h2>
              <div className="mt-6">
                <LinkGrid links={SITE_LINKS} />
              </div>
            </div>

            <div className="border-t border-white/10 pt-10">
              <h2 className="font-heading text-[22px] font-normal text-white sm:text-[25px]">
                Product catalogue
              </h2>
              <p className="mt-2 text-[13px] text-white/40">
                {CATEGORIES.length} categories ·{" "}
                {CATEGORIES.reduce((n, c) => n + c.products.length, 0)} products
              </p>
              <div className="mt-6 space-y-8">
                {CATEGORIES.map((category) => (
                  <div key={category.slug}>
                    <Link
                      href={`/products/${category.slug}`}
                      className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent/80 transition-colors hover:text-accent"
                    >
                      {category.name} →
                    </Link>
                    <div className="mt-4">
                      <LinkGrid
                        links={category.products.map((product) => ({
                          label: product.name,
                          href: `/products/${category.slug}/${product.slug}`,
                        }))}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t border-white/10 pt-10">
              <h2 className="font-heading text-[22px] font-normal text-white sm:text-[25px]">
                Blog
              </h2>
              <div className="mt-6">
                <LinkGrid
                  links={[
                    { label: "All articles", href: "/blog" },
                    ...POSTS.map((post) => ({
                      label: post.title,
                      href: `/blog/${post.slug}`,
                    })),
                  ]}
                />
              </div>
            </div>

            <div className="border-t border-white/10 pt-10">
              <h2 className="font-heading text-[22px] font-normal text-white sm:text-[25px]">
                Legal &amp; resources
              </h2>
              <div className="mt-6">
                <LinkGrid links={LEGAL_LINKS} />
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
