import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

export const ADMIN_COOKIE = "deetc_admin";

function sign(value: string) {
  return createHmac("sha256", process.env.ADMIN_SECRET || "deetc-dev-secret")
    .update(value)
    .digest("hex");
}

export function adminToken() {
  return sign("deetc-admin-session");
}

export function validToken(token?: string) {
  if (!token) return false;
  const expected = adminToken();
  if (token.length !== expected.length) return false;
  return timingSafeEqual(Buffer.from(token), Buffer.from(expected));
}

export async function isAdmin() {
  const store = await cookies();
  return validToken(store.get(ADMIN_COOKIE)?.value);
}
