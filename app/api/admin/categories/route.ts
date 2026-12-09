import { NextResponse } from "next/server";
import { revalidateTag } from "next/cache";
import { isAdmin } from "../../../../lib/admin-auth";
import { getCategories } from "../../../../lib/catalog";
import { getDb } from "../../../../lib/mongodb";

export async function GET() {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Unauthorised." }, { status: 401 });
  }
  return NextResponse.json({ categories: await getCategories() });
}

export async function POST(request: Request) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Unauthorised." }, { status: 401 });
  }
  const db = await getDb();
  if (!db) {
    return NextResponse.json({ error: "MONGODB_URI is not configured." }, { status: 503 });
  }

  const category = await request.json().catch(() => null);
  if (!category?.slug || !category?.name) {
    return NextResponse.json({ error: "Slug and name are required." }, { status: 400 });
  }

  const count = await db.collection("categories").countDocuments();
  await db.collection("categories").replaceOne(
    { _id: category.slug } as never,
    { ...category, _id: category.slug, order: count } as never,
    { upsert: true },
  );

  revalidateTag("catalog", "max");
  return NextResponse.json({ ok: true });
}

export async function PUT(request: Request) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Unauthorised." }, { status: 401 });
  }
  const db = await getDb();
  if (!db) {
    return NextResponse.json({ error: "MONGODB_URI is not configured." }, { status: 503 });
  }

  const category = await request.json().catch(() => null);
  if (!category?.slug) {
    return NextResponse.json({ error: "Slug is required." }, { status: 400 });
  }

  const existing = await db.collection("categories").findOne({ _id: category.slug } as never);
  await db.collection("categories").replaceOne(
    { _id: category.slug } as never,
    { ...category, _id: category.slug, order: existing?.order ?? 0 } as never,
    { upsert: true },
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

  const { slug } = await request.json().catch(() => ({}));
  if (!slug) {
    return NextResponse.json({ error: "Slug is required." }, { status: 400 });
  }
  await db.collection("categories").deleteOne({ _id: slug } as never);
  revalidateTag("catalog", "max");
  return NextResponse.json({ ok: true });
}
