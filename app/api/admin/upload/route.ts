import { NextResponse } from "next/server";
import { isAdmin } from "../../../../lib/admin-auth";

const MAX_SIZE = 8 * 1024 * 1024;

export async function POST(request: Request) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Unauthorised." }, { status: 401 });
  }

  const privateKey = process.env.IMAGEKIT_PRIVATE_KEY;
  if (!privateKey) {
    return NextResponse.json(
      { error: "IMAGEKIT_PRIVATE_KEY is not configured." },
      { status: 503 },
    );
  }

  const form = await request.formData().catch(() => null);
  const file = form?.get("file");

  if (!(file instanceof File)) {
    return NextResponse.json({ error: "No image file received." }, { status: 400 });
  }
  if (!file.type.startsWith("image/")) {
    return NextResponse.json({ error: "Only image files are allowed." }, { status: 400 });
  }
  if (file.size > MAX_SIZE) {
    return NextResponse.json(
      { error: "Image is too large. Maximum size is 8 MB." },
      { status: 400 },
    );
  }

  const upload = new FormData();
  upload.append("file", file);
  upload.append("fileName", file.name || `upload-${Date.now()}`);
  upload.append("folder", "/deetc");
  upload.append("useUniqueFileName", "true");

  try {
    const response = await fetch("https://upload.imagekit.io/api/v1/files/upload", {
      method: "POST",
      headers: {
        Authorization: `Basic ${Buffer.from(`${privateKey}:`).toString("base64")}`,
      },
      body: upload,
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      return NextResponse.json(
        { error: data.message || "ImageKit upload failed." },
        { status: 502 },
      );
    }

    return NextResponse.json({
      ok: true,
      url: data.url,
      fileId: data.fileId,
      name: data.name,
      width: data.width,
      height: data.height,
    });
  } catch (error) {
    console.error("ImageKit upload failed:", error);
    return NextResponse.json({ error: "Image upload failed." }, { status: 502 });
  }
}
