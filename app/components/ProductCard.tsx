import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "./Icons";
import type { Product } from "../data/products";

type ProductCardProps = {
  categorySlug: string;
  index: number;
  product: Product;
};

export default function ProductCard({
  categorySlug,
  index,
  product,
}: ProductCardProps) {
  return (
    <Link
      href={`/products/${categorySlug}/${product.slug}`}
      className="group flex flex-col overflow-hidden rounded-xl border border-white/10 bg-white/[0.02] transition-colors duration-300 hover:border-white/25 hover:bg-white/[0.04]"
    >
      <div className="relative h-52 overflow-hidden border-b border-white/[0.06] bg-[#141819]">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 100vw, 640px"
          className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.06]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0b0c0d] via-[#0b0c0d]/15 to-transparent" />
        <div className="absolute inset-0 bg-[#0b0c0d]/10 transition-opacity duration-500 group-hover:opacity-0" />
        <span className="absolute left-5 top-4 rounded-full border border-white/10 bg-black/30 px-2.5 py-1 font-mono text-[9.5px] tracking-[0.18em] text-white/60 backdrop-blur-md">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <h3 className="font-heading text-[19px] font-normal leading-[1.32] tracking-[-0.01em] text-white transition-colors duration-300 group-hover:text-accent">
          {product.name}
        </h3>
        <p className="mt-3 text-[13.5px] leading-[1.7] text-white/55">
          {product.summary}
        </p>
        <span className="mt-auto inline-flex items-center gap-2 pt-7 font-mono text-[10px] uppercase tracking-[0.18em] text-white/45 transition-colors group-hover:text-white">
          Read more
          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}
