import { NextResponse } from "next/server";
import { isAdmin } from "../../../../lib/admin-auth";
import { getDb } from "../../../../lib/mongodb";

export async function GET() {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Unauthorised." }, { status: 401 });
  }
  const db = await getDb();
  if (!db) {
    return NextResponse.json({ error: "MONGODB_URI is not configured." }, { status: 503 });
  }
  const enquiries = await db
    .collection("enquiries")
    .find({})
    .sort({ createdAt: -1 })
    .limit(200)
    .toArray();
  return NextResponse.json({ enquiries });
}
