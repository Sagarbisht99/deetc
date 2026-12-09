import { NextResponse } from "next/server";
import { revalidateTag } from "next/cache";
import { isAdmin } from "../../../../lib/admin-auth";
import { getDb } from "../../../../lib/mongodb";
import { getSiteIdentity } from "../../../../lib/site-identity";

export async function GET() {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Unauthorised." }, { status: 401 });
  }
  return NextResponse.json({ identity: await getSiteIdentity() });
}

export async function PUT(request: Request) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Unauthorised." }, { status: 401 });
  }
  const db = await getDb();
  if (!db) {
    return NextResponse.json({ error: "MONGODB_URI is not configured." }, { status: 503 });
  }
  const values = await request.json().catch(() => null);
  if (!values || typeof values !== "object") {
    return NextResponse.json({ error: "Invalid data." }, { status: 400 });
  }
  await db.collection("site_identity").updateOne(
    { _id: "main" } as never,
    { $set: values } as never,
    { upsert: true },
  );
  revalidateTag("identity", "max");
  return NextResponse.json({ ok: true });
}
