import { NextResponse } from "next/server";
import { revalidateTag } from "next/cache";
import { isAdmin } from "../../../../lib/admin-auth";
import { getDb } from "../../../../lib/mongodb";
import { POSTS as SEED_POSTS, type Post } from "../../../data/posts";

function toPost(input: Record<string, unknown>): Post {
  return {
    slug: String(input.slug || "").trim(),
    title: String(input.title || "").trim(),
    description: String(input.description || "").trim(),
    date: String(input.date || "").trim(),
    category: String(input.category || "").trim(),
    readTime: String(input.readTime || "").trim(),
    image: String(input.image || "").trim(),
    body: Array.isArray(input.body)
      ? input.body.map(String)
      : String(input.body || "")
          .split(/\n\s*\n/)
          .map((paragraph) => paragraph.trim())
          .filter(Boolean),
    highlights: Array.isArray(input.highlights)
      ? input.highlights.map(String)
      : String(input.highlights || "")
          .split("\n")
          .map((item) => item.trim())
          .filter(Boolean),
  };
}

async function ensureSeeded(db: NonNullable<Awaited<ReturnType<typeof getDb>>>) {
  if ((await db.collection("posts").countDocuments()) === 0) {
    await db.collection("posts").insertMany(
      SEED_POSTS.map((post) => ({ ...post })),
    );
  }
}

export async function GET() {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Unauthorised." }, { status: 401 });
  }
  const db = await getDb();
  if (!db) {
    return NextResponse.json({ posts: SEED_POSTS });
  }
  const posts = await db.collection("posts").find({}).toArray();
  return NextResponse.json({ posts });
}

async function save(request: Request, replaceSlug: boolean) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Unauthorised." }, { status: 401 });
  }
  const db = await getDb();
  if (!db) {
    return NextResponse.json(
      { error: "MONGODB_URI is not configured." },
      { status: 503 },
    );
  }

  const payload = await request.json().catch(() => null);
  if (!payload || typeof payload !== "object") {
    return NextResponse.json({ error: "Invalid data." }, { status: 400 });
  }

  const source = replaceSlug ? payload.post : payload;
  const originalSlug = replaceSlug ? String(payload.originalSlug || "") : "";
  const post = toPost(source as Record<string, unknown>);

  if (!post.slug || !post.title) {
    return NextResponse.json(
      { error: "Slug and title are required." },
      { status: 400 },
    );
  }

  await ensureSeeded(db);

  if (originalSlug && originalSlug !== post.slug) {
    await db.collection("posts").deleteOne({ slug: originalSlug });
  }

  await db
    .collection("posts")
    .updateOne({ slug: post.slug }, { $set: post }, { upsert: true });

  revalidateTag("posts", "max");
  return NextResponse.json({ ok: true });
}

export async function POST(request: Request) {
  return save(request, false);
}

export async function PUT(request: Request) {
  return save(request, true);
}

export async function DELETE(request: Request) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Unauthorised." }, { status: 401 });
  }
  const db = await getDb();
  if (!db) {
    return NextResponse.json(
      { error: "MONGODB_URI is not configured." },
      { status: 503 },
    );
  }

  const { slug } = await request.json().catch(() => ({}));
  if (!slug) {
    return NextResponse.json({ error: "Slug is required." }, { status: 400 });
  }

  await db.collection("posts").deleteOne({ slug: String(slug) });
  revalidateTag("posts", "max");
  return NextResponse.json({ ok: true });
}
