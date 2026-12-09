import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { getDb } from "../../../lib/mongodb";

export async function POST(request: Request) {
  let payload: Record<string, unknown>;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const name = String(payload.name || "").trim();
  const email = String(payload.email || "").trim();
  const phone = String(payload.phone || "").trim();
  const message = String(payload.message || "").trim();

  if (!name || !email || !phone || !message || !email.includes("@")) {
    return NextResponse.json(
      { error: "Please fill in all required fields with a valid email." },
      { status: 400 },
    );
  }

  const enquiry = {
    name,
    email,
    phone,
    message,
    interest: String(payload.interest || "").trim(),
    createdAt: new Date().toISOString(),
  };

  const db = await getDb();
  if (db) {
    try {
      await db.collection("enquiries").insertOne(enquiry);
    } catch (error) {
      console.error("Could not save enquiry:", error);
    }
  }

  let emailSent = false;
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;
  const to = process.env.ENQUIRY_TO || SMTP_USER;

  if (SMTP_HOST && SMTP_USER && SMTP_PASS && to) {
    try {
      const transporter = nodemailer.createTransport({
        host: SMTP_HOST,
        port: Number(SMTP_PORT || 587),
        secure: Number(SMTP_PORT) === 465,
        auth: { user: SMTP_USER, pass: SMTP_PASS },
      });

      await transporter.sendMail({
        from: `"DEETC Enquiries" <${SMTP_USER}>`,
        to,
        replyTo: email,
        subject: `New enquiry from ${name} — DEETC`,
        text: [
          `Name: ${name}`,
          `Email: ${email}`,
          `Phone: ${phone}`,
          `Interested in: ${enquiry.interest || "—"}`,
          "",
          message,
        ].join("\n"),
      });
      emailSent = true;
    } catch (error) {
      console.error("Could not send enquiry email:", error);
    }
  }

  return NextResponse.json({ ok: true, emailSent });
}
