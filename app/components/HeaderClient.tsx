"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, useCallback } from "react";
import CategoryIcon from "./CategoryIcon";
import HashLink from "./HashLink";
import QuoteModal from "./QuoteModal";
import {
  ArrowRight,
  ChevronDown,
  LinkedInIcon,
  XIcon,
  YouTubeIcon,
} from "./Icons";
import type { Category } from "../data/products";
import type { SiteIdentity } from "../../lib/site-identity";

export type NavCategory = {
  slug: string;
  shortName: string;
  iconKey: Category["iconKey"];
  productCount: number;
};

const NAV_LINKS = [
  { label: "Home", href: "#home", match: "/" },
  { label: "About Us", href: "/about", match: "/about" },
  { label: "Product", href: "/products", match: "/products" },
  { label: "Blog", href: "/blog", match: "/blog" },
  { label: "Contact", href: "/contact", match: "/contact" },
] as const;

function TopIcon({
  name,
  className = "",
}: {
  name: "phone" | "mail";
  className?: string;
}) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className={className}>
      {name === "phone" ? (
        <path
          d="M4.4 2.3h2l1 2.7-1.4 1a9 9 0 0 0 4 4l1-1.4 2.7 1v2c0 .7-.6 1.3-1.3 1.3A11 11 0 0 1 3.1 3.6c0-.7.6-1.3 1.3-1.3Z"
          stroke="currentColor"
          strokeWidth="1.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ) : (
        <>
          <rect x="2" y="3.5" width="12" height="9" rx="1.2" stroke="currentColor" strokeWidth="1.1" />
          <path d="m2.6 4.2 5.4 4 5.4-4" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
        </>
      )}
    </svg>
  );
}

function ArrowUpRight({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M4.5 11.5L11.5 4.5M11.5 4.5H5.5M11.5 4.5V10.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function HeaderClient({
  identity,
  categories,
}: {
  identity: SiteIdentity;
  categories: NavCategory[];
}) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [quoteOpen, setQuoteOpen] = useState(false);
  const closeQuote = useCallback(() => setQuoteOpen(false), []);

  const isActive = (match: string | null) => {
    if (!match) return false;
    if (match === "/") return pathname === "/";
    return pathname.startsWith(match);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const socials = [
    { label: "LinkedIn", href: identity.linkedin, Icon: LinkedInIcon },
    { label: "X", href: identity.x, Icon: XIcon },
    { label: "YouTube", href: identity.youtube, Icon: YouTubeIcon },
  ].filter((social) => social.href);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || menuOpen
          ? "border-b border-white/10 bg-[#0b0c0d]/85 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      {/* Top contact strip */}
      <div className="border-b border-white/[0.07] bg-[#080a0a]/90">
        <div className="mx-auto flex h-9 w-full max-w-[1500px] items-center justify-between gap-3 px-5 sm:px-8 lg:px-12">
          <div className="flex min-w-0 items-center gap-3 font-mono text-[9px] uppercase tracking-[0.1em] text-white sm:gap-4 sm:text-[9.5px]">
            <a
              href={identity.phoneHref}
              className="inline-flex shrink-0 items-center gap-1.5 transition-colors hover:text-accent"
            >
              <TopIcon name="phone" className="h-3 w-3 text-accent/80" />
              <span>{identity.phone}</span>
            </a>
            <span aria-hidden="true" className="hidden h-3 w-px bg-white/10 sm:block" />
            <a
              href={`mailto:${identity.email}`}
              className="hidden items-center gap-1.5 transition-colors hover:text-accent sm:inline-flex"
            >
              <TopIcon name="mail" className="h-3 w-3 text-accent/80" />
              <span>{identity.email}</span>
            </a>
          </div>

          <div className="flex shrink-0 items-center gap-0.5">
            {socials.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={`DEETC on ${label}`}
                className="flex h-7 w-7 items-center justify-center rounded-sm text-white/80 transition-colors hover:bg-white/10 hover:text-white"
              >
                <Icon className="h-3 w-3" />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto flex h-20 w-full max-w-[1500px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
        {/* Logo */}
        <HashLink
          href="#home"
          aria-label="DEETC home"
          className="flex shrink-0 items-center gap-2.5 transition-opacity hover:opacity-85 sm:gap-3"
        >
          <Image
            src="/deetc-mark.png"
            alt=""
            width={153}
            height={147}
            priority
            className="h-10 w-auto sm:h-11"
          />
          <span className="font-heading text-[19px] font-bold tracking-[0.05em] text-[#4C93DD] sm:text-[21px]">
            DEETC
          </span>
        </HashLink>

        {/* Desktop nav */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-1 rounded-full border border-white/[0.08] bg-white/[0.04] p-1.5 backdrop-blur-md lg:flex"
        >
          {NAV_LINKS.map((link) => {
            const active = isActive(link.match);
            const itemClass = `rounded-full px-4 py-2 text-[14.5px] transition-colors ${
              active
                ? "bg-white/[0.08] text-white"
                : "text-white/60 hover:bg-white/[0.06] hover:text-white"
            }`;

            if (link.label === "Product") {
              return (
                <div key={link.label} className="group relative">
                  <HashLink
                    href={link.href}
                    aria-haspopup="true"
                    className={`${itemClass} inline-flex items-center gap-1`}
                  >
                    {link.label}
                    <ChevronDown className="h-3 w-3 text-white/40 transition-transform duration-300 group-hover:rotate-180" />
                  </HashLink>

                  <div className="invisible absolute left-1/2 top-full z-50 w-[560px] -translate-x-1/2 pt-4 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                    <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0b0c0d]/95 shadow-[0_24px_60px_rgba(0,0,0,0.6)] backdrop-blur-xl">
                      <p className="px-4 pb-2 pt-4 font-mono text-[9px] uppercase tracking-[0.2em] text-white/30">
                        Product categories
                      </p>

                      <div className="grid gap-1 px-2 pb-2 sm:grid-cols-2">
                        {categories.map((category) => (
                          <Link
                            key={category.slug}
                            href={`/products/${category.slug}`}
                            className="group/item flex items-start gap-3 rounded-xl px-3 py-3 transition-colors hover:bg-white/[0.06]"
                          >
                            <CategoryIcon
                              name={category.iconKey}
                              className="mt-0.5 h-5 w-5 shrink-0 text-accent/70"
                            />
                            <span className="min-w-0">
                              <span className="block text-[13px] leading-snug text-white/85 transition-colors group-hover/item:text-white">
                                {category.shortName}
                              </span>
                              <span className="mt-1 block font-mono text-[9px] uppercase tracking-[0.12em] text-white/30">
                                {category.productCount} products
                              </span>
                            </span>
                          </Link>
                        ))}
                      </div>

                      <div className="border-t border-white/[0.07] px-4 py-3">
                        <Link
                          href="/products"
                          className="group/all inline-flex items-center gap-2 font-mono text-[9.5px] uppercase tracking-[0.16em] text-accent/80 transition-colors hover:text-accent"
                        >
                          View full catalogue
                          <ArrowRight className="h-3 w-3 transition-transform duration-300 group-hover/all:translate-x-1" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              );
            }

            return (
              <HashLink key={link.label} href={link.href} className={itemClass}>
                {link.label}
              </HashLink>
            );
          })}
        </nav>

        {/* Right side */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              setQuoteOpen(true);
            }}
            className="group hidden items-center gap-1.5 rounded-full bg-accent px-5 py-2.5 text-[13.5px] font-semibold text-[#0b1205] transition-colors hover:bg-accent-soft sm:inline-flex"
          >
            Get a Quote
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </button>

          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white lg:hidden"
          >
            <span className="relative block h-3.5 w-4.5">
              <span
                className={`absolute left-0 top-0 h-px w-full bg-current transition-all duration-300 ${
                  menuOpen ? "top-1/2 rotate-45" : ""
                }`}
              />
              <span
                className={`absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-current transition-all duration-300 ${
                  menuOpen ? "opacity-0" : ""
                }`}
              />
              <span
                className={`absolute bottom-0 left-0 h-px w-full bg-current transition-all duration-300 ${
                  menuOpen ? "bottom-1/2 -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-nav"
        className={`overflow-hidden border-white/10 transition-[max-height,opacity] duration-300 lg:hidden ${
          menuOpen
            ? "max-h-[calc(100dvh-7.5rem)] border-t opacity-100"
            : "max-h-0 opacity-0"
        }`}
      >
        <nav
          aria-label="Mobile navigation"
          className="mx-auto flex max-h-[calc(100dvh-7.5rem)] w-full max-w-[1500px] flex-col gap-1 overflow-y-auto px-5 py-5 sm:px-8"
        >
          {NAV_LINKS.map((link) => {
            const active = isActive(link.match);

            return (
              <div key={link.label}>
                <HashLink
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className={`block rounded-xl px-4 py-3 text-[15px] transition-colors ${
                    active
                      ? "bg-white/[0.06] text-white"
                      : "text-white/65 hover:bg-white/[0.05] hover:text-white"
                  }`}
                >
                  {link.label}
                </HashLink>

                {link.label === "Product" ? (
                  <ul className="mb-2 ml-3 mt-1 space-y-0.5 border-l border-white/10 pl-3">
                    {categories.map((category) => (
                      <li key={category.slug}>
                        <Link
                          href={`/products/${category.slug}`}
                          onClick={() => setMenuOpen(false)}
                          className="flex items-center gap-2.5 py-2.5 text-[13.5px] text-white/50 transition-colors hover:text-white"
                        >
                          <CategoryIcon
                            name={category.iconKey}
                            className="h-4 w-4 shrink-0 text-accent/60"
                          />
                          {category.shortName}
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            );
          })}

          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              setQuoteOpen(true);
            }}
            className="mt-2 inline-flex items-center justify-center gap-1.5 rounded-xl bg-accent px-4 py-3 text-[14px] font-semibold text-[#0b1205]"
          >
            Get a Quote
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </nav>
      </div>

      <QuoteModal open={quoteOpen} onClose={closeQuote} phone={identity.phone} />
    </header>
  );
}
