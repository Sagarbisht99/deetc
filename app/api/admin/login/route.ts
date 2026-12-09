import { NextResponse } from "next/server";
import { ADMIN_COOKIE, adminToken } from "../../../../lib/admin-auth";

export async function POST(request: Request) {
  const { username, password } = await request.json().catch(() => ({}));
  const expectedPassword = process.env.ADMIN_PASSWORD;
  const expectedUsername = process.env.ADMIN_USERNAME || "admin";

  if (!expectedPassword) {
    return NextResponse.json(
      { error: "ADMIN_PASSWORD is not configured on the server." },
      { status: 503 },
    );
  }

  const usernameMatches =
    String(username || "").trim().toLowerCase() ===
    expectedUsername.trim().toLowerCase();

  if (!usernameMatches || password !== expectedPassword) {
    return NextResponse.json(
      { error: "Incorrect username or password." },
      { status: 401 },
    );
  }

  const response = NextResponse.json({ ok: true });
  response.cookies.set(ADMIN_COOKIE, adminToken(), {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 8,
    secure: process.env.NODE_ENV === "production",
  });
  return response;
}
