import { cacheLife, cacheTag } from "next/cache";
import { FAQS as SEED_FAQS, type Faq } from "../app/data/faqs";
import { getDb } from "./mongodb";

export async function getFaqs(): Promise<Faq[]> {
  "use cache";
  cacheTag("faqs");
  cacheLife("hours");

  const db = await getDb();
  if (!db) return SEED_FAQS;

  try {
    const docs = await db
      .collection<Faq & { _id: string }>("faqs")
      .find({})
      .sort({ order: 1 })
      .toArray();
    if (!docs.length) return SEED_FAQS;
    return docs.map(({ question, answer }) => ({ question, answer }));
  } catch {
    return SEED_FAQS;
  }
}
