import type { Metadata } from "next";
import Link from "next/link";
import ContactForm from "../components/ContactForm";
import Footer from "../components/Footer";
import Header from "../components/Header";
import PageHero from "../components/PageHero";
import { ArrowUpRight, LinkedInIcon, XIcon, YouTubeIcon } from "../components/Icons";
import { getSiteIdentity } from "../../lib/site-identity";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Talk to DEETC about scientific equipment, energy and environmental systems, forensic laboratories or smart infrastructure projects.",
  alternates: { canonical: "/contact" },
};

export default async function ContactPage() {
  const identity = await getSiteIdentity();
  const mapQuery = encodeURIComponent(identity.address);
  const MAP_EMBED = `https://www.google.com/maps?q=${mapQuery}&output=embed`;
  const MAP_LINK = `https://www.google.com/maps/search/?api=1&query=${mapQuery}`;

  const DETAILS = [
    {
      label: "Office",
      lines: [identity.address],
    },
    {
      label: "Phone",
      lines: [identity.phone],
      href: identity.phoneHref,
    },
    {
      label: "Email",
      lines: [identity.email],
      href: `mailto:${identity.email}`,
    },
    {
      label: "Working hours",
      lines: [identity.hours],
    },
  ];

  const socials = [
    { label: "LinkedIn", href: identity.linkedin, Icon: LinkedInIcon },
    { label: "X", href: identity.x, Icon: XIcon },
    { label: "YouTube", href: identity.youtube, Icon: YouTubeIcon },
  ].filter((social) => social.href);

  return (
    <>
      <Header />

      <main>
        <PageHero
          eyebrow="Contact"
          title="Let's talk about your next project"
          crumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
          description="Tell us what you are building, installing or upgrading. Our engineers will help with specifications, site requirements and timelines."
        />

        <section className="relative bg-background">
          <div className="mx-auto w-full max-w-[1300px] px-5 pb-24 sm:px-8 lg:px-12 lg:pb-28">
            <div className="grid gap-12 lg:grid-cols-[360px_minmax(0,1fr)] lg:gap-16">
              {/* Details */}
              <div>
                <dl>
                  {DETAILS.map((detail) => (
                    <div
                      key={detail.label}
                      className="border-t border-white/10 py-5 first:border-t-0 first:pt-0"
                    >
                      <dt className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-white/35">
                        {detail.label}
                      </dt>
                      <dd className="mt-2 text-[14px] leading-[1.7] text-white/70">
                        {detail.href ? (
                          <a
                            href={detail.href}
                            className="transition-colors hover:text-accent"
                          >
                            {detail.lines[0]}
                          </a>
                        ) : (
                          detail.lines.map((line) => (
                            <span key={line} className="block">
                              {line}
                            </span>
                          ))
                        )}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-8 border-t border-white/10 pt-6">
                  <p className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-white/35">
                    Follow DEETC
                  </p>
                  <div className="mt-3 flex items-center gap-3">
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
                </div>

                <div className="mt-8 rounded-xl border border-white/10 bg-white/[0.03] p-5">
                  <p className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-white/35">
                    Looking for a product?
                  </p>
                  <p className="mt-2 text-[13px] leading-[1.7] text-white/55">
                    Browse the catalogue, then send us the product name and we
                    will quote it directly.
                  </p>
                  <Link
                    href="/products"
                    className="mt-3 inline-flex font-mono text-[10px] uppercase tracking-[0.16em] text-accent/80 transition-colors hover:text-accent"
                  >
                    View catalogue →
                  </Link>
                </div>
              </div>

              {/* Form */}
              <div>
                <h2 className="font-heading text-[24px] font-normal leading-[1.25] text-white sm:text-[27px]">
                  Send us a message
                </h2>
                <p className="mt-3 max-w-[560px] text-[14px] leading-[1.75] text-white/55">
                  Fields marked with an asterisk are required.
                </p>
                <div className="mt-7">
                  <ContactForm phone={identity.phone} />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="relative bg-background">
          <div className="mx-auto w-full max-w-[1300px] px-5 pb-24 sm:px-8 lg:px-12 lg:pb-28">
            <div className="border-t border-white/10 pt-12">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent/80">
                    Visit us
                  </p>
                  <h2 className="mt-3 font-heading text-[clamp(1.5rem,2.4vw,2rem)] font-normal leading-[1.2] tracking-[-0.015em] text-white">
                    Find us in Kanpur
                  </h2>
                </div>
                <a
                  href={MAP_LINK}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-white/45 transition-colors hover:text-white"
                >
                  Open in Google Maps
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </div>

              <div className="mt-7 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]">
                <iframe
                  src={MAP_EMBED}
                  title={`Map showing the DEETC office at ${identity.address}`}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                  className="h-[340px] w-full border-0 grayscale-[0.4] transition-all duration-500 hover:grayscale-0 sm:h-[440px]"
                />
              </div>

              <p className="mt-4 text-[13px] leading-[1.7] text-white/40">
                {identity.address} ·{" "}
                <a
                  href={identity.phoneHref}
                  className="transition-colors hover:text-white"
                >
                  {identity.phone}
                </a>
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
