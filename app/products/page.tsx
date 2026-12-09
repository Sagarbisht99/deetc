import type { Metadata } from "next";
import CategoryCard from "../components/CategoryCard";
import CtaSection from "../components/CtaSection";
import Footer from "../components/Footer";
import Header from "../components/Header";
import PageHero from "../components/PageHero";
import { getCategories } from "../../lib/catalog";


export async function generateMetadata(): Promise<Metadata> {
  const categories = await getCategories();
  const total = categories.reduce(
    (sum, category) => sum + category.products.length,
    0,
  );
  const description = `Explore ${total} product lines across ${categories.length} practice areas: scientific research, energy and environmental technologies, forensic laboratory systems, semiconductors, advanced materials, lab automation and smart infrastructure.`;

  return {
    title: "Product Catalogue",
    description,
    alternates: { canonical: "/products" },
    openGraph: {
      title: "Product Catalogue | DEETC",
      description,
      url: "/products",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: "Product Catalogue | DEETC",
      description,
    },
  };
}

export default async function ProductsPage() {
  const categories = await getCategories();
  const total = categories.reduce((sum, category) => sum + category.products.length, 0);

  return (
    <>
      <Header />

      <main>
        <PageHero
          eyebrow="Catalogue"
          title="Product catalogue"
          crumbs={[{ label: "Home", href: "/" }, { label: "Products" }]}
          description={`${categories.length} practice areas, one integration team. Every system we supply is specified around your application, installed on site and supported for the life of the equipment.`}
          meta={
            <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-white/40">
              {total} product lines · {categories.length} categories
            </p>
          }
        />

        <section className="relative bg-background">
          <div className="mx-auto w-full max-w-[1300px] px-5 pb-24 sm:px-8 lg:px-12 lg:pb-28">
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {categories.map((category, index) => (
                <CategoryCard
                  key={category.slug}
                  category={category}
                  index={index}
                  centered={index === categories.length - 1}
                />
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
