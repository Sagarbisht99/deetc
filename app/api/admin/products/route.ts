import { NextResponse } from "next/server";
import { revalidateTag } from "next/cache";
import { isAdmin } from "../../../../lib/admin-auth";
import { getDb } from "../../../../lib/mongodb";

export async function POST(request: Request) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Unauthorised." }, { status: 401 });
  }
  const db = await getDb();
  if (!db) {
    return NextResponse.json({ error: "MONGODB_URI is not configured." }, { status: 503 });
  }

  const { categorySlug, product } = await request.json().catch(() => ({}));
  if (!categorySlug || !product?.slug || !product?.name) {
    return NextResponse.json(
      { error: "Category slug, product slug and name are required." },
      { status: 400 },
    );
  }

  const category = await db.collection("categories").findOne({ _id: categorySlug } as never);
  if (!category) {
    return NextResponse.json({ error: "Category not found in MongoDB." }, { status: 404 });
  }

  const products = Array.isArray(category.products) ? category.products : [];
  const index = products.findIndex((item: { slug?: string }) => item.slug === product.slug);
  if (index >= 0) products[index] = product;
  else products.push(product);

  await db.collection("categories").updateOne(
    { _id: categorySlug } as never,
    { $set: { products } } as never,
  );

  revalidateTag("catalog", "max");
  return NextResponse.json({ ok: true });
}

export async function DELETE(request: Request) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Unauthorised." }, { status: 401 });
  }
  const db = await getDb();
  if (!db) {
    return NextResponse.json({ error: "MONGODB_URI is not configured." }, { status: 503 });
  }

  const { categorySlug, slug } = await request.json().catch(() => ({}));
  const category = await db.collection("categories").findOne({ _id: categorySlug } as never);
  if (!category) {
    return NextResponse.json({ error: "Category not found." }, { status: 404 });
  }

  const products = Array.isArray(category.products)
    ? category.products.filter((item: { slug?: string }) => item.slug !== slug)
    : [];
  await db.collection("categories").updateOne(
    { _id: categorySlug } as never,
    { $set: { products } } as never,
  );

  revalidateTag("catalog", "max");
  return NextResponse.json({ ok: true });
}
