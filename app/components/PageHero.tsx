import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

type Crumb = { label: string; href?: string };

type PageHeroProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  crumbs?: Crumb[];
  meta?: ReactNode;
  image?: string;
  imageAlt?: string;
};

export default function PageHero({
  eyebrow,
  title,
  description,
  crumbs,
  meta,
  image,
  imageAlt = "",
}: PageHeroProps) {
  return (
    <section className="relative overflow-x-clip bg-background pt-32 sm:pt-36">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-[radial-gradient(70%_100%_at_50%_0%,rgba(16,74,72,0.42)_0%,transparent_70%)]"
      />

      <div className="relative mx-auto w-full max-w-[1300px] px-5 pb-12 sm:px-8 lg:px-12 lg:pb-16">
        {crumbs && crumbs.length > 0 ? (
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-white/35"
          >
            {crumbs.map((crumb, index) => (
              <span key={crumb.label} className="inline-flex items-center gap-2">
                {index > 0 ? <span aria-hidden="true">/</span> : null}
                {crumb.href ? (
                  <Link
                    href={crumb.href}
                    className="transition-colors hover:text-white"
                  >
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-white/60" aria-current="page">
                    {crumb.label}
                  </span>
                )}
              </span>
            ))}
          </nav>
        ) : null}

        {eyebrow ? (
          <p className="mt-8 flex items-center gap-3 font-mono text-[10.5px] uppercase tracking-[0.22em] text-accent/85">
            <span className="h-px w-8 bg-accent/70" />
            {eyebrow}
          </p>
        ) : null}

        <h1 className="animate-fade-up mt-5 max-w-[920px] font-heading text-[clamp(2.1rem,4.4vw,3.4rem)] font-normal leading-[1.08] tracking-[-0.02em] text-white">
          {title}
        </h1>

        {description ? (
          <p className="animate-fade-up mt-6 max-w-[730px] text-[15px] leading-[1.75] text-white/60">
            {description}
          </p>
        ) : null}

        {meta ? <div className="mt-8">{meta}</div> : null}

        {image ? (
          <div className="relative mt-10 aspect-[21/9] overflow-hidden rounded-2xl border border-white/10 sm:aspect-[21/8]">
            <Image
              src={image}
              alt={imageAlt}
              fill
              priority
              sizes="(max-width: 1300px) 100vw, 1300px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
          </div>
        ) : null}
      </div>
    </section>
  );
}
