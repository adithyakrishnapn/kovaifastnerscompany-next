import { put } from "@vercel/blob";
import { NextResponse } from "next/server";

export async function POST(request: Request): Promise<NextResponse> {
  const { searchParams } = new URL(request.url);
  const filename = searchParams.get("filename");

  if (!filename) {
    return NextResponse.json({ error: "Filename is required" }, { status: 400 });
  }

  if (!request.body) {
    return NextResponse.json({ error: "No file content received" }, { status: 400 });
  }

  const safeFilename = filename.replace(/[^a-zA-Z0-9._-]+/g, "-");

  try {
    const blob = await put(`products/${Date.now()}-${safeFilename}`, request.body, {
      access: "public",
    });

    return NextResponse.json(blob);
  } catch (error) {
    console.error("Product image upload failed:", error);
    return NextResponse.json(
      { error: "Failed to upload product image" },
      { status: 500 }
    );
  }
}