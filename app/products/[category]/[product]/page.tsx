import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight } from "../../../components/Icons";
import Footer from "../../../components/Footer";
import Header from "../../../components/Header";
import JsonLd from "../../../components/JsonLd";
import PageHero from "../../../components/PageHero";
import ProductCard from "../../../components/ProductCard";
import { CATEGORIES as SEED_CATEGORIES } from "../../../data/products";
import { getProduct } from "../../../../lib/catalog";
import { breadcrumbSchema, productSchema } from "../../../../lib/seo";
import { SITE_URL } from "../../../../lib/site";

type Props = { params: Promise<{ category: string; product: string }> };

export function generateStaticParams() {
  return SEED_CATEGORIES.flatMap((category) =>
    category.products.map((product) => ({
      category: category.slug,
      product: product.slug,
    })),
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category: categorySlug, product: productSlug } = await params;
  const match = await getProduct(categorySlug, productSlug);

  if (!match) {
    return { title: "Product not found" };
  }

  const { category, product } = match;
  const url = `${SITE_URL}/products/${categorySlug}/${productSlug}`;

  return {
    title: `${product.name} — ${category.shortName}`,
    description: product.summary,
    keywords: [
      product.name,
      category.shortName,
      "DEETC",
      "laboratory equipment",
      "India",
    ],
    alternates: { canonical: url },
    openGraph: {
      title: `${product.name} | DEETC`,
      description: product.summary,
      url,
      images: [{ url: product.image }],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${product.name} | DEETC`,
      description: product.summary,
      images: [product.image],
    },
  };
}

export default async function ProductPage({ params }: Props) {
  const { category: categorySlug, product: productSlug } = await params;
  const match = await getProduct(categorySlug, productSlug);

  if (!match) {
    notFound();
  }

  const { category, product } = match;
  const productIndex = category.products.findIndex(
    (item) => item.slug === product.slug,
  );
  const catalogueCode = `${category.code}-${String(productIndex + 1).padStart(3, "0")}`;
  const related = category.products
    .filter((item) => item.slug !== product.slug)
    .slice(0, 3);

  return (
    <>
      <JsonLd
        data={[
          productSchema({
            name: product.name,
            description: product.summary,
            image: product.image,
            category: category.name,
            slug: `${category.slug}/${product.slug}`,
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Products", path: "/products" },
            { name: category.shortName, path: `/products/${category.slug}` },
            {
              name: product.name,
              path: `/products/${category.slug}/${product.slug}`,
            },
          ]),
        ]}
      />
      <Header />

      <main>
        <PageHero
          crumbs={[
            { label: "Home", href: "/" },
            { label: "Products", href: "/products" },
            { label: category.shortName, href: `/products/${category.slug}` },
            { label: product.name },
          ]}
          eyebrow={catalogueCode}
          title={product.name}
          description={product.summary}
        />

        <section className="relative bg-background">
          <div className="mx-auto w-full max-w-[1300px] px-5 pb-20 sm:px-8 lg:px-12 lg:pb-24">
            <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-16">
              {/* Content */}
              <div>
                <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-white/10 bg-[#141819]">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 820px"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/45 via-transparent to-transparent" />
                </div>

                <h2 className="mt-10 font-heading text-[24px] font-normal leading-[1.25] text-white sm:text-[27px]">
                  Overview
                </h2>

                <div className="mt-5 max-w-[720px] space-y-4 text-[14.5px] leading-[1.8] text-white/60">
                  <p>
                    {product.name} is part of DEETC&apos;s {category.name}{" "}
                    portfolio, supplied as a configured, installed and supported
                    system rather than a standalone product.
                  </p>
                  <p>
                    Every system is configured to your application during
                    technical evaluation, installed and commissioned by our
                    engineers, and supported through calibration, service
                    contracts and operator training. Site planning, procurement
                    and integration are handled by a single team, so there is no
                    gap between the equipment and the workflow it supports.
                  </p>
                  <p>
                    Specifications are finalised with you before order and can
                    be adapted to your process, throughput and compliance
                    requirements. Get in touch with your application details and
                    we will come back with a configuration and indicative
                    timeline.
                  </p>
                </div>

                <div className="mt-12 border-t border-white/10 pt-9">
                  <h2 className="font-heading text-[20px] font-normal leading-[1.3] text-white">
                    Solution highlights
                  </h2>
                  <ul className="mt-5 space-y-3">
                    {category.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-3 text-[14px] leading-[1.7] text-white/60"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent/80"
                        />
                        {highlight}
                      </li>
                    ))}
                    <li className="flex items-start gap-3 text-[14px] leading-[1.7] text-white/60">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent/80"
                      />
                      Application-specific configuration, documentation and
                      after-sales support
                    </li>
                  </ul>
                </div>
              </div>

              {/* Enquiry card */}
              <aside className="lg:pt-1">
                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 lg:sticky lg:top-32">
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/35">
                    Product details
                  </p>

                  <dl className="mt-5 space-y-4 text-[13px]">
                    <div className="flex items-start justify-between gap-4 border-b border-white/[0.07] pb-4">
                      <dt className="text-white/40">Catalogue code</dt>
                      <dd className="font-mono text-[11px] tracking-[0.06em] text-white/75">
                        {catalogueCode}
                      </dd>
                    </div>
                    <div className="flex items-start justify-between gap-4 border-b border-white/[0.07] pb-4">
                      <dt className="text-white/40">Category</dt>
                      <dd className="text-right text-white/75">
                        {category.shortName}
                      </dd>
                    </div>
                    <div className="flex items-start justify-between gap-4">
                      <dt className="text-white/40">Supply</dt>
                      <dd className="text-right text-white/75">
                        Pan-India · Installed
                      </dd>
                    </div>
                  </dl>

                  <Link
                    href="/contact"
                    className="group mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-5 py-3 text-[12.5px] font-semibold text-[#0b1205] transition-colors hover:bg-accent-soft"
                  >
                    Request a quote
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </Link>

                  <Link
                    href={`/products/${category.slug}`}
                    className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/15 px-5 py-3 text-[11px] font-medium uppercase tracking-[0.14em] text-white/70 transition-colors hover:border-white/35 hover:text-white"
                  >
                    Back to category
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {related.length > 0 ? (
          <section className="relative bg-background">
            <div className="mx-auto w-full max-w-[1300px] px-5 pb-24 sm:px-8 lg:px-12 lg:pb-28">
              <div className="border-t border-white/10 pt-12">
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <h2 className="font-heading text-[clamp(1.5rem,2.4vw,2rem)] font-normal leading-[1.2] tracking-[-0.015em] text-white">
                    More in {category.shortName}
                  </h2>
                  <Link
                    href={`/products/${category.slug}`}
                    className="group inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-white/45 transition-colors hover:text-white"
                  >
                    View category
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </div>

                <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                  {related.map((item, index) => (
                    <ProductCard
                      key={item.slug}
                      categorySlug={category.slug}
                      index={index}
                      product={item}
                    />
                  ))}
                </div>
              </div>
            </div>
          </section>
        ) : null}
      </main>

      <Footer />
    </>
  );
}
