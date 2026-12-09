import { connection } from "next/server";
import { getDb } from "./mongodb";

export type EnquiryRecord = {
  name: string;
  email: string;
  phone: string;
  message: string;
  interest: string;
  createdAt: string;
};

export async function countEnquiries(): Promise<number> {
  await connection();
  const db = await getDb();
  if (!db) return 0;

  try {
    return await db.collection("enquiries").countDocuments();
  } catch {
    return 0;
  }
}

export async function getEnquiries(limit = 200): Promise<EnquiryRecord[]> {
  await connection();
  const db = await getDb();
  if (!db) return [];

  try {
    const docs = await db
      .collection("enquiries")
      .find({})
      .sort({ createdAt: -1 })
      .limit(limit)
      .toArray();

    return docs.map((item) => ({
      name: String(item.name || ""),
      email: String(item.email || ""),
      phone: String(item.phone || ""),
      message: String(item.message || ""),
      interest: String(item.interest || ""),
      createdAt: item.createdAt ? String(item.createdAt) : "",
    }));
  } catch {
    return [];
  }
}
