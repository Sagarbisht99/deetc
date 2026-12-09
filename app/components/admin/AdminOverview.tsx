"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import type { Category } from "../../data/products";
import type { EnquiryRecord } from "../../../lib/enquiries";
import { MiniIcon, type MiniIconName } from "../Icons";
import { PageHeading, Pagination, Panel, usePaged } from "./ui";

function formatDate(value: string) {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export default function AdminOverview({
  categories,
  faqCount,
  blogCount,
  enquiries,
  enquiryTotal,
}: {
  categories: Category[];
  faqCount: number;
  blogCount: number;
  enquiries: EnquiryRecord[];
  enquiryTotal: number;
}) {
  const router = useRouter();
  const [seeding, setSeeding] = useState(false);
  const [seedNote, setSeedNote] = useState("");

  const productCount = categories.reduce(
    (sum, category) => sum + category.products.length,
    0,
  );
  const { page, pageCount, paged, setPage } = usePaged(enquiries);

  const seed = async () => {
    setSeeding(true);
    setSeedNote("");
    try {
      const response = await fetch("/api/admin/seed", { method: "POST" });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.error || "Seed failed.");
      setSeedNote(
        `Seeded ${data.categories} categories, ${data.products} products, ${data.posts} posts and ${data.faqs} FAQs.`,
      );
      router.refresh();
    } catch (error) {
      setSeedNote(error instanceof Error ? error.message : "Seed failed.");
    } finally {
      setSeeding(false);
    }
  };

  const stats: { label: string; value: number; icon: MiniIconName; href: string }[] = [
    {
      label: "Categories",
      value: categories.length,
      icon: "box",
      href: "/admin/dashboard/categories",
    },
    {
      label: "Products",
      value: productCount,
      icon: "tag",
      href: "/admin/dashboard/products",
    },
    {
      label: "FAQs",
      value: faqCount,
      icon: "help",
      href: "/admin/dashboard/faqs",
    },
    {
      label: "Blog posts",
      value: blogCount,
      icon: "book",
      href: "/admin/dashboard/blogs",
    },
    {
      label: "Enquiries",
      value: enquiryTotal,
      icon: "chat",
      href: "/admin/dashboard/enquiries",
    },
  ];

  return (
    <div>
      <PageHeading
        title="Overview"
        description="A quick look at the catalogue and the latest enquiries."
        action={
          <button
            type="button"
            onClick={seed}
            disabled={seeding}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2.5 text-[12px] text-white/65 transition-colors hover:border-accent hover:text-accent disabled:opacity-60"
          >
            <MiniIcon name="box" className="h-3.5 w-3.5" />
            {seeding ? "Seeding…" : "Seed database"}
          </button>
        }
      />

      {seedNote ? (
        <div className="mb-5 rounded-lg border border-accent/25 bg-accent/10 px-4 py-3 text-[12.5px] text-white/85">
          {seedNote}
        </div>
      ) : null}

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
        {stats.map((stat) => (
          <Link
            key={stat.label}
            href={stat.href}
            className="group rounded-xl border border-white/[0.08] bg-[#141818] p-5 transition-colors hover:border-accent/35"
          >
            <div className="flex items-center justify-between">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent/10 text-accent">
                <MiniIcon name={stat.icon} className="h-4 w-4" />
              </span>
              <span className="font-mono text-[8.5px] uppercase tracking-[0.16em] text-white/25 transition-colors group-hover:text-accent/70">
                Open →
              </span>
            </div>
            <p className="mt-5 font-heading text-[30px] leading-none text-white">
              {stat.value}
            </p>
            <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.16em] text-white/35">
              {stat.label}
            </p>
          </Link>
        ))}
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <Panel className="p-0 sm:p-0">
          <div className="flex items-center justify-between border-b border-white/[0.07] px-5 py-4">
            <h2 className="font-heading text-[17px] text-white">
              Recent enquiries
            </h2>
            <Link
              href="/admin/dashboard/enquiries"
              className="font-mono text-[9px] uppercase tracking-[0.14em] text-accent/70 transition-colors hover:text-accent"
            >
              View all
            </Link>
          </div>

          {enquiries.length === 0 ? (
            <p className="px-5 py-10 text-center text-[13px] text-white/40">
              No enquiries yet.
            </p>
          ) : (
            <ul className="divide-y divide-white/[0.06]">
              {paged.map((item, index) => (
                <li key={`${item.email}-${item.createdAt}-${index}`} className="px-5 py-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-[13.5px] text-white">{item.name}</p>
                    <p className="font-mono text-[9px] uppercase tracking-[0.1em] text-white/30">
                      {formatDate(item.createdAt)}
                    </p>
                  </div>
                  <p className="mt-1 font-mono text-[10px] text-white/40">
                    {item.email} · {item.phone}
                  </p>
                  <p className="mt-2 line-clamp-2 text-[12.5px] leading-[1.65] text-white/50">
                    {item.message}
                  </p>
                </li>
              ))}
            </ul>
          )}

          <div className="px-5 pb-5">
            <Pagination page={page} pageCount={pageCount} onChange={setPage} />
          </div>
        </Panel>

        <Panel className="p-0 sm:p-0">
          <div className="border-b border-white/[0.07] px-5 py-4">
            <h2 className="font-heading text-[17px] text-white">Catalogue</h2>
          </div>
          <ul className="divide-y divide-white/[0.06]">
            {categories.map((category) => (
              <li key={category.slug}>
                <Link
                  href={`/products/${category.slug}`}
                  className="flex items-center justify-between gap-3 px-5 py-3.5 transition-colors hover:bg-white/[0.02]"
                >
                  <span className="min-w-0">
                    <span className="block truncate text-[12.5px] text-white/75">
                      {category.shortName}
                    </span>
                    <span className="mt-0.5 block font-mono text-[8.5px] uppercase tracking-[0.12em] text-white/25">
                      {category.slug}
                    </span>
                  </span>
                  <span className="shrink-0 rounded-full bg-white/[0.06] px-2 py-0.5 font-mono text-[9px] text-white/45">
                    {category.products.length}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="border-t border-white/[0.07] px-5 py-4">
            <Link
              href="/products"
              className="font-mono text-[9px] uppercase tracking-[0.14em] text-accent/70 transition-colors hover:text-accent"
            >
              Open public catalogue →
            </Link>
          </div>
        </Panel>
      </div>
    </div>
  );
}
