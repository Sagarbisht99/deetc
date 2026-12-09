import { cacheLife, cacheTag } from "next/cache";
import { getDb } from "./mongodb";

export const DEFAULT_IDENTITY = {
  companyName: "Dee Technocrates & Consultants",
  brand: "DEETC",
  phone: "+91 63942 02297",
  phoneHref: "tel:+916394202297",
  whatsapp: "916394202297",
  email: "info@deetc.in",
  address: "249, Nankari, IIT Kanpur, Uttar Pradesh 208016, India",
  hours: "Mon–Fri 10:00–17:00 · Sat 10:00–16:00",
  linkedin: "https://www.linkedin.com",
  x: "https://x.com",
  youtube: "https://www.youtube.com",
};

export type SiteIdentity = typeof DEFAULT_IDENTITY;

export async function getSiteIdentity(): Promise<SiteIdentity> {
  "use cache";
  cacheTag("identity");
  cacheLife("hours");

  const db = await getDb();
  if (!db) return DEFAULT_IDENTITY;

  try {
    const doc = await db
      .collection("site_identity")
      .findOne({ _id: "main" } as never);
    if (!doc) return DEFAULT_IDENTITY;

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { _id, ...rest } = doc as Record<string, unknown> & { _id: unknown };
    return { ...DEFAULT_IDENTITY, ...rest } as SiteIdentity;
  } catch {
    return DEFAULT_IDENTITY;
  }
}
