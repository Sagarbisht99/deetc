import { SITE_NAME, SITE_URL } from "./site";

type Identity = {
  companyName: string;
  brand: string;
  phone: string;
  email: string;
  address: string;
  linkedin: string;
  x: string;
  youtube: string;
};

export function organizationSchema(identity: Identity) {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: identity.companyName,
    alternateName: identity.brand || SITE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/deetc-mark.png`,
    image: `${SITE_URL}/hero.png`,
    email: identity.email,
    telephone: identity.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: "249, Nankari, IIT Kanpur",
      addressLocality: "Kanpur",
      addressRegion: "Uttar Pradesh",
      postalCode: "208016",
      addressCountry: "IN",
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: identity.phone,
        email: identity.email,
        contactType: "sales",
        areaServed: "IN",
        availableLanguage: ["en", "hi"],
      },
    ],
    sameAs: [identity.linkedin, identity.x, identity.youtube].filter(Boolean),
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: SITE_NAME,
    publisher: { "@id": `${SITE_URL}/#organization` },
    inLanguage: "en-IN",
  };
}

export function breadcrumbSchema(
  items: { name: string; path: string }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}

export function productSchema({
  name,
  description,
  image,
  category,
  slug,
}: {
  name: string;
  description: string;
  image: string;
  category: string;
  slug: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name,
    description,
    image: image.startsWith("http") ? image : `${SITE_URL}${image}`,
    category,
    url: `${SITE_URL}/products/${slug}`,
    brand: { "@type": "Brand", name: SITE_NAME },
    manufacturer: { "@id": `${SITE_URL}/#organization` },
  };
}

export function faqSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}
