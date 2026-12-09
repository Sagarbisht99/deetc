"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import type { Post } from "../data/posts";
import { ArrowRight, ChevronLeft, ChevronRight } from "./Icons";

export default function BlogSection({ posts }: { posts: Post[] }) {
  const trackRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: number) => {
    const track = trackRef.current;
    const card = track?.querySelector("article");
    const step = (card?.getBoundingClientRect().width ?? 420) + 20;
    track?.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  return (
    <section
      id="blog"
      className="relative scroll-mt-24 overflow-hidden bg-[radial-gradient(85%_80%_at_50%_0%,#0d3032_0%,#0b1a1b_45%,#0b0c0d_100%)]"
    >
      <div className="reveal-on-scroll relative z-10 mx-auto w-full max-w-[1300px] px-5 pb-28 pt-28 sm:px-8 lg:px-12 lg:pb-32 lg:pt-36">
        <h2 className="text-center font-heading text-[clamp(2rem,3.5vw,2.9rem)] font-normal leading-[1.15] tracking-[-0.02em] text-white">
          Insights from the field
        </h2>

        <div
          ref={trackRef}
          className="mt-14 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-1 [scrollbar-width:none]"
        >
          {posts.map((post) => (
            <article
              key={post.slug}
              className="group flex min-h-[420px] w-[86%] shrink-0 snap-start flex-col overflow-hidden rounded-lg bg-white p-0 text-[#0d1b1a] transition-transform duration-500 hover:-translate-y-1 sm:w-[calc(50%-10px)] lg:w-[calc(33.333%-14px)]"
            >
              <div className="relative h-44 overflow-hidden">
                <Image
                  src={post.image}
                  alt=""
                  fill
                  sizes="(max-width: 640px) 86vw, 480px"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.06]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/25 to-transparent" />
              </div>

              <div className="flex flex-1 flex-col p-7 lg:p-8">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[10px] uppercase tracking-[0.12em]">
                  <span className="text-[#0d1b1a]/45">{post.date}</span>
                  <span className="text-[#0e6f66]">{post.category}</span>
                </div>

                <h3 className="mt-5 font-heading text-[clamp(1.4rem,2vw,1.85rem)] font-normal leading-[1.25] tracking-[-0.015em]">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="decoration-1 underline-offset-4 hover:underline"
                  >
                    {post.title}
                  </Link>
                </h3>

                <p className="mt-4 max-w-[540px] text-[14px] leading-[1.65] text-[#0d1b1a]/60">
                  {post.description}
                </p>

                <Link
                  href={`/blog/${post.slug}`}
                  className="mt-auto inline-flex items-center gap-2 pt-10 text-[11px] font-medium uppercase tracking-[0.16em] text-[#0d1b1a]/50 transition-colors hover:text-[#0d1b1a]"
                >
                  Read more
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-6 flex justify-end gap-2.5">
          <button
            type="button"
            onClick={() => scroll(-1)}
            aria-label="Previous blog post"
            className="flex h-12 w-12 items-center justify-center rounded-md border border-white/25 text-white/65 transition-colors hover:border-white hover:bg-white hover:text-[#0b0c0d]"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => scroll(1)}
            aria-label="Next blog post"
            className="flex h-12 w-12 items-center justify-center rounded-md border border-white/25 text-white/65 transition-colors hover:border-white hover:bg-white hover:text-[#0b0c0d]"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-14 flex justify-center">
          <Link
            href="/blog"
            className="group inline-flex items-center gap-3 text-[12px] font-medium uppercase tracking-[0.16em] text-white/70 transition-colors hover:text-white"
          >
            More from the blog
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
