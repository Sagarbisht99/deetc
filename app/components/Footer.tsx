import Image from "next/image";
import HashLink from "./HashLink";
import {
  ArrowUpRight,
  LinkedInIcon,
  MiniIcon,
  type MiniIconName,
  XIcon,
  YouTubeIcon,
} from "./Icons";
import { getCategories } from "../../lib/catalog";
import { getSiteIdentity } from "../../lib/site-identity";

const CATEGORY_ICONS: MiniIconName[] = ["spark", "shield", "help", "grid"];

const FOOTER_COLUMNS: {
  title: string;
  links: { label: string; href: string; icon: MiniIconName }[];
}[] = [
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about", icon: "user" },
      { label: "Our Clients", href: "#clients", icon: "users" },
      { label: "Newsroom", href: "#news", icon: "news" },
      { label: "Contact", href: "/contact", icon: "chat" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Product Catalogue", href: "/products", icon: "box" },
      { label: "Blog", href: "/blog", icon: "book" },
      { label: "FAQs", href: "/#faq", icon: "help" },
      { label: "Request a Quote", href: "/contact", icon: "tag" },
    ],
  },
];

const footerLinkClass =
  "inline-flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.1em] text-white/55 transition-colors hover:text-white";

export default async function Footer() {
  const [identity, categories] = await Promise.all([
    getSiteIdentity(),
    getCategories(),
  ]);

  const columns = [
    {
      title: "Products",
      links: [
        ...categories.map((category, index) => ({
          label: category.shortName,
          href: `/products/${category.slug}`,
          icon: CATEGORY_ICONS[index % CATEGORY_ICONS.length],
        })),
        { label: "Full Catalogue", href: "/products", icon: "box" as MiniIconName },
      ],
    },
    ...FOOTER_COLUMNS,
  ];

  const socials = [
    { label: "LinkedIn", href: identity.linkedin, Icon: LinkedInIcon },
    { label: "X", href: identity.x, Icon: XIcon },
    { label: "YouTube", href: identity.youtube, Icon: YouTubeIcon },
  ].filter((social) => social.href);

  return (
    <footer id="footer" className="scroll-mt-24 bg-[#080a0a] text-white/70">
      <div className="mx-auto w-full max-w-[1300px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-14 py-16 lg:grid-cols-[1.1fr_2.4fr] lg:gap-10 lg:py-20">
          {/* Brand */}
          <div className="self-start">
            <HashLink
              href="#home"
              aria-label="DEETC home"
              className="flex items-start gap-3 transition-opacity hover:opacity-85"
            >
              <Image
                src="/deetc-mark.png"
                alt=""
                width={153}
                height={147}
                className="h-14 w-auto sm:h-16"
              />
              <span className="mt-2 font-heading text-[24px] font-bold tracking-[0.05em] text-[#4C93DD] sm:text-[26px]">
                DEETC
              </span>
            </HashLink>

            <p className="mt-6 max-w-[280px] font-mono text-[9.5px] uppercase leading-[1.9] tracking-[0.14em] text-white/30">
              {identity.companyName}
              <br />
              {identity.address}
            </p>

            <a
              href={identity.phoneHref}
              className="mt-4 inline-block font-mono text-[10px] tracking-[0.06em] text-white/45 transition-colors hover:text-white"
            >
              {identity.phone}
            </a>
          </div>

          {/* Link columns */}
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4">
            {columns.map((column) => (
              <div key={column.title}>
                <h3 className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-white/35">
                  {column.title}
                </h3>
                <ul className="mt-5 space-y-3.5">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <HashLink
                        href={link.href}
                        className={footerLinkClass}
                      >
                        <MiniIcon name={link.icon} className="h-3.5 w-3.5 shrink-0 text-accent/60" />
                        {link.label}
                      </HashLink>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            {/* Contact column */}
            <div>
              <h3 className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-white/35">
                Contact
              </h3>
              <ul className="mt-5 space-y-3.5">
                <li>
                  <a
                    href={`mailto:${identity.email}`}
                    className={footerLinkClass}
                  >
                    <MiniIcon name="mail" className="h-3.5 w-3.5 shrink-0 text-accent/60" />
                    {identity.email}
                  </a>
                </li>
                <li>
                  <a
                    href={identity.phoneHref}
                    className={footerLinkClass}
                  >
                    <MiniIcon name="phone" className="h-3.5 w-3.5 shrink-0 text-accent/60" />
                    {identity.phone}
                  </a>
                </li>
                <li>
                  <HashLink
                    href="/contact"
                    className={footerLinkClass}
                  >
                    <MiniIcon name="chat" className="h-3.5 w-3.5 shrink-0 text-accent/60" />
                    Enquire
                  </HashLink>
                </li>
                <li>
                  <HashLink
                    href="#clients"
                    className={footerLinkClass}
                  >
                    <MiniIcon name="users" className="h-3.5 w-3.5 shrink-0 text-accent/60" />
                    Our Clients
                  </HashLink>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="border-t border-white/10 py-8">
          <div className="rounded-lg border border-white/[0.07] bg-white/[0.02] px-5 py-4 sm:px-6 sm:py-5">
            <p className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-white/30">
              Disclaimer
            </p>
            <p className="mt-2.5 max-w-[980px] text-[11.5px] leading-[1.75] text-white/35">
              This website is provided for general informational purposes only.
              Product descriptions, specifications, images and availability are
              indicative and subject to change without notice. Nothing on this
              site constitutes a binding offer, warranty or guarantee of
              performance, and all supply is governed solely by a separate
              written quotation or agreement. References to partner
              institutions and clients are for identification purposes only and
              do not imply endorsement. Nothing here should be relied upon as
              engineering, legal or investment advice.
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col gap-8 border-t border-white/10 py-7 md:flex-row md:items-end md:justify-between">
          <p className="max-w-[640px] font-mono text-[10px] leading-[1.8] tracking-[0.04em] text-white/35">
            © 2026 {identity.companyName}. &nbsp;|&nbsp; {identity.address}{" "}
            &nbsp;|&nbsp;{" "}
            <a
              href={`mailto:${identity.email}`}
              className="transition-colors hover:text-white/70"
            >
              {identity.email}
            </a>
          </p>

          <div className="flex flex-col gap-5 md:items-end">
            <div className="flex items-center gap-3">
              {socials.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`DEETC on ${label}`}
                  className="flex h-9 w-9 items-center justify-center rounded-sm text-white/70 transition-colors hover:bg-white/10 hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[10px] uppercase tracking-[0.08em] text-white/35">
              <HashLink
                href="/privacy"
                className="transition-colors hover:text-white/70"
              >
                Privacy Policy
              </HashLink>
              <span aria-hidden="true">|</span>
              <HashLink
                href="/terms"
                className="transition-colors hover:text-white/70"
              >
                Terms &amp; Conditions
              </HashLink>
              <span aria-hidden="true">|</span>
              <HashLink
                href="/privacy#cookies"
                className="transition-colors hover:text-white/70"
              >
                Cookie Preferences
              </HashLink>
              <span aria-hidden="true">|</span>
              <HashLink
                href="/credits"
                className="transition-colors hover:text-white/70"
              >
                Image Credits
              </HashLink>
              <span aria-hidden="true">|</span>
              <HashLink
                href="/sitemap"
                className="transition-colors hover:text-white/70"
              >
                Sitemap
              </HashLink>
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-center pb-4">
        <HashLink
          href="#home"
          className="group inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-white/25 transition-colors hover:text-white/60"
        >
          Back to top
          <ArrowUpRight className="h-3 w-3 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </HashLink>
      </div>
    </footer>
  );
}
