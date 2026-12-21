import { readFile } from "fs/promises";
import { NextResponse } from "next/server";
import { ensureDbInitialized } from "@/lib/db";
import { getUploadPath } from "@/lib/uploads";

type RouteContext = {
  params: Promise<{ token: string; filename: string }>;
};

const mimeTypes: Record<string, string> = {
  jpg: "image/jpeg",
  png: "image/png",
  gif: "image/gif",
  webp: "image/webp",
};

export async function GET(_request: Request, context: RouteContext) {
  const { token, filename } = await context.params;
  if (!/^[a-f0-9]{64}$/.test(token) || pathSafeName(filename) !== filename) {
    return new NextResponse("Not found", { status: 404 });
  }
  const db = await ensureDbInitialized();
  const result = await db.execute({
    sql: "SELECT image_paths FROM client_reports WHERE share_token = ? AND status = 'Published' LIMIT 1",
    args: [token],
  });
  const report = result.rows[0];
  if (!report) return new NextResponse("Not found", { status: 404 });
  const imagePaths = JSON.parse(String(report.image_paths || "[]")) as string[];
  if (!imagePaths.includes(filename)) return new NextResponse("Not found", { status: 404 });
  const extension = filename.split(".").pop()?.toLowerCase() || "";
  const contentType = mimeTypes[extension];
  if (!contentType) return new NextResponse("Not found", { status: 404 });

  try {
    const image = await readFile(getUploadPath("client-reports", filename));
    return new NextResponse(image, {
      headers: {
        "Content-Type": contentType,
        "Cache-Control": "private, no-store",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch (error) {
    console.error("Read client report image error:", error);
    return new NextResponse("Image unavailable", { status: 500 });
  }
}

function pathSafeName(filename: string): string {
  return /^[a-f0-9]{48}\.(jpg|png|gif|webp)$/.test(filename) ? filename : "";
}
