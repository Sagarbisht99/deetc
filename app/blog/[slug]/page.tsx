import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import CtaSection from "../../components/CtaSection";
import Footer from "../../components/Footer";
import Header from "../../components/Header";
import JsonLd from "../../components/JsonLd";
import PageHero from "../../components/PageHero";
import { ArrowRight } from "../../components/Icons";
import { POSTS as SEED_POSTS } from "../../data/posts";
import { getPost, getPosts } from "../../../lib/posts";
import { breadcrumbSchema } from "../../../lib/seo";
import { SITE_URL } from "../../../lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return SEED_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);

  if (!post) {
    return { title: "Article not found" };
  }

  const url = `${SITE_URL}/blog/${post.slug}`;

  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      title: `${post.title} | DEETC`,
      description: post.description,
      url,
      images: [{ url: post.image }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${post.title} | DEETC`,
      description: post.description,
      images: [post.image],
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getPost(slug);

  if (!post) {
    notFound();
  }

  const allPosts = await getPosts();
  const related = allPosts.filter((item) => item.slug !== post.slug).slice(0, 3);
  const published = post.date.replace(
    /(\d+)\/(\d+)\/(\d+)/,
    "20$3-$1-$2",
  );

  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: post.title,
            description: post.description,
            image: `${SITE_URL}${post.image}`,
            datePublished: published,
            dateModified: published,
            articleSection: post.category,
            url: `${SITE_URL}/blog/${post.slug}`,
            author: { "@id": `${SITE_URL}/#organization` },
            publisher: { "@id": `${SITE_URL}/#organization` },
            mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
          },
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog" },
            { name: post.title, path: `/blog/${post.slug}` },
          ]),
        ]}
      />
      <Header />

      <main>
        <PageHero
          crumbs={[
            { label: "Home", href: "/" },
            { label: "Blog", href: "/blog" },
            { label: post.title },
          ]}
          eyebrow={`${post.category} · ${post.readTime}`}
          title={post.title}
          description={post.description}
          image={post.image}
          imageAlt={post.title}
        />

        <section className="relative bg-background">
          <div className="mx-auto w-full max-w-[1300px] px-5 pb-24 sm:px-8 lg:px-12 lg:pb-28">
            <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-16">
              <article>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/35">
                  {post.date} · DEETC Editorial
                </p>

                <div className="mt-6 max-w-[760px] space-y-5 text-[15px] leading-[1.85] text-white/65">
                  {post.body.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>

                <div className="mt-12 max-w-[760px] rounded-2xl border border-white/10 bg-white/[0.03] p-7">
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/35">
                    Key takeaways
                  </p>
                  <ul className="mt-5 space-y-3">
                    {post.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-3 text-[14px] leading-[1.7] text-white/65"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent/80"
                        />
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/10 pt-7">
                  <Link
                    href="/blog"
                    className="group inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-white/45 transition-colors hover:text-white"
                  >
                    <ArrowRight className="h-3.5 w-3.5 rotate-180 transition-transform duration-300 group-hover:-translate-x-1" />
                    All articles
                  </Link>
                  <Link
                    href="/contact"
                    className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent/80 transition-colors hover:text-accent"
                  >
                    Talk to our team →
                  </Link>
                </div>
              </article>

              <aside className="lg:pt-1">
                <div className="lg:sticky lg:top-32">
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/35">
                    Related reading
                  </p>
                  <ul className="mt-5 space-y-4">
                    {related.map((item) => (
                      <li key={item.slug}>
                        <Link
                          href={`/blog/${item.slug}`}
                          className="group flex gap-3.5 rounded-xl border border-white/[0.07] bg-white/[0.02] p-3 transition-colors hover:border-white/20 hover:bg-white/[0.05]"
                        >
                          <span className="relative h-16 w-20 shrink-0 overflow-hidden rounded-lg">
                            <Image
                              src={item.image}
                              alt=""
                              fill
                              sizes="80px"
                              className="object-cover transition-transform duration-500 group-hover:scale-110"
                            />
                          </span>
                          <span>
                            <span className="block font-mono text-[8.5px] uppercase tracking-[0.12em] text-accent/70">
                              {item.category}
                            </span>
                            <span className="mt-1.5 block text-[12.5px] leading-[1.4] text-white/75 transition-colors group-hover:text-white">
                              {item.title}
                            </span>
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </aside>
            </div>
          </div>
        </section>

        <CtaSection />
      </main>

      <Footer />
    </>
  );
}
