import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import BottomMarquee from "./components/BottomMarquee";
import FloatingContact from "./components/FloatingContact";
import JsonLd from "./components/JsonLd";
import SiteChrome from "./components/SiteChrome";
import { organizationSchema, websiteSchema } from "../lib/seo";
import {
  SITE_DESCRIPTION,
  SITE_KEYWORDS,
  SITE_NAME,
  SITE_URL,
} from "../lib/site";
import { getSiteIdentity } from "../lib/site-identity";
import "./globals.css";

// Exact typefaces used by the reference design.
const spaceGrotesk = localFont({
  src: "./fonts/SpaceGrotesk-Variable.ttf",
  variable: "--font-space-grotesk",
  weight: "300 700",
  display: "swap",
});

const ibmPlexSans = localFont({
  src: "./fonts/IBMPlexSans-Variable.ttf",
  variable: "--font-ibm-plex-sans",
  weight: "100 700",
  display: "swap",
});

const spaceMono = localFont({
  src: "./fonts/SpaceMono-Regular.ttf",
  variable: "--font-space-mono",
  weight: "400",
  display: "swap",
});

const DEFAULT_TITLE =
  "DEETC — Lab Equipment, Turnkey Labs & Integrated Systems";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: DEFAULT_TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  keywords: SITE_KEYWORDS,
  applicationName: SITE_NAME,
  authors: [{ name: "Dee Technocrates & Consultants", url: SITE_URL }],
  creator: "DEETC",
  publisher: "DEETC",
  category: "Science & Technology",
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: SITE_NAME,
    title: DEFAULT_TITLE,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: "/hero.png",
        width: 1672,
        height: 941,
        alt: "DEETC laboratory equipment and integrated systems",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: DEFAULT_TITLE,
    description: SITE_DESCRIPTION,
    images: ["/hero.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#0b0c0d",
  colorScheme: "dark",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const identity = await getSiteIdentity();

  return (
    <html
      lang="en-IN"
      className={`${spaceGrotesk.variable} ${ibmPlexSans.variable} ${spaceMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background pb-12 text-foreground">
        <JsonLd data={[organizationSchema(identity), websiteSchema()]} />
        {children}
        <SiteChrome>
          <FloatingContact />
          <BottomMarquee />
        </SiteChrome>
      </body>
    </html>
  );
}
