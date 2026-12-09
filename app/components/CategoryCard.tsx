import Image from "next/image";
import Link from "next/link";
import CategoryIcon from "./CategoryIcon";
import type { Category } from "../data/products";
import { ArrowUpRight } from "./Icons";

export default function CategoryCard({
  category,
  index,
  centered = false,
}: {
  category: Category;
  index: number;
  centered?: boolean;
}) {
  return (
    <Link
      href={`/products/${category.slug}`}
      className={`group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] transition-colors duration-300 hover:border-white/25 hover:bg-white/[0.04] ${
        centered ? "lg:col-start-2" : ""
      }`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-16 z-10 h-48 w-48 rounded-full bg-[radial-gradient(circle,rgba(163,211,79,0.16)_0%,transparent_70%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
      />

      <div className="relative aspect-[16/8] overflow-hidden border-b border-white/[0.06]">
        <Image
          src={category.image}
          alt=""
          fill
          sizes="(max-width: 768px) 100vw, 640px"
          className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.05]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0b0c0d] via-[#0b0c0d]/25 to-[#0b0c0d]/10" />
        <div className="absolute inset-x-0 top-0 flex items-start justify-between p-6 lg:p-7">
          <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-black/25 backdrop-blur-md">
            <CategoryIcon
              name={category.iconKey}
              className="h-5 w-5 text-accent"
            />
          </span>
          <span className="rounded-full border border-white/10 bg-black/30 px-2.5 py-1 font-mono text-[9.5px] tracking-[0.16em] text-white/70 backdrop-blur-md">
            {String(index + 1).padStart(2, "0")} · {category.code}
          </span>
        </div>
      </div>

      <div className="relative flex flex-1 flex-col p-7 lg:p-8">
        <h3 className="font-heading text-[23px] font-normal leading-[1.25] tracking-[-0.015em] text-white transition-colors duration-300 group-hover:text-accent">
          {category.name}
        </h3>

        <p className="mt-3 text-[14px] leading-[1.7] text-white/55">
          {category.tagline}
        </p>

        <div className="mt-auto flex items-center justify-between gap-4 pt-8">
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/40">
            {category.products.length} product lines
          </span>
          <ArrowUpRight className="h-4 w-4 shrink-0 text-white/40 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
        </div>
      </div>
    </Link>
  );
}
