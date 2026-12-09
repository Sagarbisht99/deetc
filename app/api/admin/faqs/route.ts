import { NextResponse } from "next/server";
import { revalidateTag } from "next/cache";
import { isAdmin } from "../../../../lib/admin-auth";
import { getDb } from "../../../../lib/mongodb";

const slugify = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "") || "faq";

export async function GET() {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Unauthorised." }, { status: 401 });
  }
  const db = await getDb();
  if (!db) {
    return NextResponse.json({ error: "MONGODB_URI is not configured." }, { status: 503 });
  }
  const faqs = await db.collection("faqs").find({}).sort({ order: 1 }).toArray();
  return NextResponse.json({ faqs });
}

export async function POST(request: Request) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Unauthorised." }, { status: 401 });
  }
  const db = await getDb();
  if (!db) {
    return NextResponse.json({ error: "MONGODB_URI is not configured." }, { status: 503 });
  }
  const { question, answer } = await request.json().catch(() => ({}));
  if (!question || !answer) {
    return NextResponse.json({ error: "Question and answer are required." }, { status: 400 });
  }
  const count = await db.collection("faqs").countDocuments();
  const id = slugify(String(question));
  await db.collection("faqs").replaceOne(
    { _id: id } as never,
    { _id: id, question, answer, order: count } as never,
    { upsert: true },
  );
  revalidateTag("faqs", "max");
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
  const { id, question, answer } = await request.json().catch(() => ({}));
  if (!id || !question || !answer) {
    return NextResponse.json({ error: "id, question and answer are required." }, { status: 400 });
  }
  const newId = slugify(String(question));
  const existing = await db.collection("faqs").findOne({ _id: id } as never);
  await db.collection("faqs").deleteOne({ _id: id } as never);
  await db.collection("faqs").replaceOne(
    { _id: newId } as never,
    { _id: newId, question, answer, order: existing?.order ?? 0 } as never,
    { upsert: true },
  );
  revalidateTag("faqs", "max");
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
  const { id } = await request.json().catch(() => ({}));
  if (!id) return NextResponse.json({ error: "id is required." }, { status: 400 });
  await db.collection("faqs").deleteOne({ _id: id } as never);
  revalidateTag("faqs", "max");
  return NextResponse.json({ ok: true });
}
