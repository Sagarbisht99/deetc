import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CtaSection from "../../components/CtaSection";
import Footer from "../../components/Footer";
import Header from "../../components/Header";
import JsonLd from "../../components/JsonLd";
import PageHero from "../../components/PageHero";
import ProductCard from "../../components/ProductCard";
import { CATEGORIES as SEED_CATEGORIES } from "../../data/products";
import { getCategory } from "../../../lib/catalog";
import { breadcrumbSchema } from "../../../lib/seo";
import { SITE_URL } from "../../../lib/site";

type Props = { params: Promise<{ category: string }> };

export function generateStaticParams() {
  return SEED_CATEGORIES.map((category) => ({ category: category.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category: slug } = await params;
  const category = await getCategory(slug);

  if (!category) {
    return { title: "Category not found" };
  }

  const url = `${SITE_URL}/products/${slug}`;

  return {
    title: category.name,
    description: category.tagline,
    keywords: [
      category.shortName,
      "DEETC",
      "laboratory equipment",
      "turnkey lab",
      "India",
    ],
    alternates: { canonical: url },
    openGraph: {
      title: `${category.name} | DEETC`,
      description: category.tagline,
      url,
      images: [{ url: category.image }],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${category.name} | DEETC`,
      description: category.tagline,
      images: [category.image],
    },
  };
}

export default async function CategoryPage({ params }: Props) {
  const { category: slug } = await params;
  const category = await getCategory(slug);

  if (!category) {
    notFound();
  }

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Products", path: "/products" },
          { name: category.shortName, path: `/products/${category.slug}` },
        ])}
      />
      <Header />

      <main>
        <PageHero
          crumbs={[
            { label: "Home", href: "/" },
            { label: "Products", href: "/products" },
            { label: category.shortName },
          ]}
          eyebrow={category.code}
          title={category.name}
          description={category.description}
          image={category.image}
          imageAlt={category.name}
          meta={
            <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-white/40">
              {category.products.length} product lines
            </p>
          }
        />

        <section className="relative bg-background">
          <div className="mx-auto w-full max-w-[1300px] px-5 sm:px-8 lg:px-12">
            <ul className="grid gap-3 border-y border-white/10 py-6 sm:grid-cols-3">
              {category.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex items-start gap-3 text-[13px] leading-[1.6] text-white/55"
                >
                  <span
                    aria-hidden="true"
                    className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent/80"
                  />
                  {highlight}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="relative bg-background">
          <div className="mx-auto w-full max-w-[1300px] px-5 pb-24 pt-12 sm:px-8 lg:px-12 lg:pb-28">
            <div className="grid gap-5 md:grid-cols-2">
              {category.products.map((product, index) => (
                <ProductCard
                  key={product.slug}
                  categorySlug={category.slug}
                  index={index}
                  product={product}
                />
              ))}
            </div>

            <div className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-white/10 pt-8">
              <Link
                href="/products"
                className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/45 transition-colors hover:text-white"
              >
                ← All categories
              </Link>
              <p className="text-[13px] text-white/40">
                Not sure which configuration fits?{" "}
                <Link
                  href="/contact"
                  className="text-white/70 underline decoration-white/20 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                >
                  Talk to our team
                </Link>
                .
              </p>
            </div>
          </div>
        </section>

        <CtaSection />
      </main>

      <Footer />
    </>
  );
}
