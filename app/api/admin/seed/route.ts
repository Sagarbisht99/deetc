import { NextResponse } from "next/server";
import { revalidateTag } from "next/cache";
import { isAdmin } from "../../../../lib/admin-auth";
import { getDb } from "../../../../lib/mongodb";
import { DEFAULT_IDENTITY } from "../../../../lib/site-identity";
import { CATEGORIES } from "../../../data/products";
import { POSTS } from "../../../data/posts";
import { FAQS } from "../../../data/faqs";

export async function POST() {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Unauthorised." }, { status: 401 });
  }

  const db = await getDb();
  if (!db) {
    return NextResponse.json(
      { error: "MONGODB_URI is not configured or the connection failed." },
      { status: 503 },
    );
  }

  for (const [index, category] of CATEGORIES.entries()) {
    await db
      .collection("categories")
      .updateOne(
        { slug: category.slug },
        { $set: { ...category, order: index } },
        { upsert: true },
      );
  }

  for (const post of POSTS) {
    await db
      .collection("posts")
      .updateOne({ slug: post.slug }, { $set: { ...post } }, { upsert: true });
  }

  for (const faq of FAQS) {
    await db
      .collection("faqs")
      .updateOne({ question: faq.question }, { $set: { ...faq } }, { upsert: true });
  }

  const identity = await db
    .collection("site_identity")
    .findOne({ _id: "main" } as never);
  if (!identity) {
    await db
      .collection("site_identity")
      .insertOne({ _id: "main", ...DEFAULT_IDENTITY } as never);
  }

  revalidateTag("catalog", "max");
  revalidateTag("posts", "max");
  revalidateTag("faqs", "max");
  revalidateTag("identity", "max");

  return NextResponse.json({
    ok: true,
    categories: CATEGORIES.length,
    products: CATEGORIES.reduce(
      (sum, category) => sum + category.products.length,
      0,
    ),
    posts: POSTS.length,
    faqs: FAQS.length,
  });
}
