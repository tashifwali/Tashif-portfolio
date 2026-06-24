import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { Upload } from "@/lib/models";

export async function GET(
  req: Request,
  { params }: { params: Promise<{ filename: string }> }
) {
  try {
    await connectDB();
    const { filename } = await params;

    const upload = await Upload.findOne({ filename });
    if (!upload) {
      return new NextResponse("File Not Found", { status: 404 });
    }

    const buffer = Buffer.from(upload.data, "base64");

    return new NextResponse(buffer, {
      headers: {
        "Content-Type": upload.mimeType,
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  } catch (error: any) {
    console.error("GET Upload Error:", error);
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}
