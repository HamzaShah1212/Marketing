import { randomBytes } from "crypto";
import { mkdir, writeFile } from "fs/promises";
import path from "path";
import { NextRequest, NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { ensureDbInitialized } from "@/lib/db";
import { getUploadDirectory } from "@/lib/uploads";

type RouteContext = { params: Promise<{ id: string }> };

const imageTypes = {
  "image/jpeg": { extension: "jpg", signature: (b: Buffer) => b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff },
  "image/png": { extension: "png", signature: (b: Buffer) => b.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10])) },
  "image/gif": { extension: "gif", signature: (b: Buffer) => b.subarray(0, 3).toString() === "GIF" },
  "image/webp": { extension: "webp", signature: (b: Buffer) => b.subarray(0, 4).toString() === "RIFF" && b.subarray(8, 12).toString() === "WEBP" },
} as const;
const maxImageSize = 8 * 1024 * 1024;
const maxImages = 10;

export async function POST(request: NextRequest, context: RouteContext) {
  const session = await getSessionUser();
  if (
    !session ||
    (session.role !== "Admin" && session.role !== "SuperAdmin")
  ) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  const id = Number((await context.params).id);
  if (!Number.isInteger(id) || id < 1) {
    return NextResponse.json({ error: "Invalid report ID." }, { status: 400 });
  }

  try {
    const db = await ensureDbInitialized();
    const result = await db.execute({
      sql: "SELECT organization_id, image_paths FROM client_reports WHERE id = ? LIMIT 1",
      args: [id],
    });
    const report = result.rows[0];
    if (
      !report ||
      (session.role !== "SuperAdmin" &&
        Number(report.organization_id) !== (session.organization_id || 1))
    ) {
      return NextResponse.json({ error: "Report not found." }, { status: 404 });
    }

    const existing = JSON.parse(String(report.image_paths || "[]")) as string[];
    const formData = await request.formData();
    const files = formData.getAll("images").filter((entry): entry is File => entry instanceof File);
    if (!files.length || existing.length + files.length > maxImages) {
      return NextResponse.json(
        { error: `Upload between 1 and ${maxImages - existing.length} images.` },
        { status: 400 }
      );
    }

    const validatedFiles: { buffer: Buffer; extension: string }[] = [];
    for (const file of files) {
      const imageType = imageTypes[file.type as keyof typeof imageTypes];
      if (!imageType || file.size < 1 || file.size > maxImageSize) {
        return NextResponse.json(
          { error: "Images must be JPEG, PNG, GIF, or WEBP and no larger than 8 MB." },
          { status: 400 }
        );
      }
      const buffer = Buffer.from(await file.arrayBuffer());
      if (!imageType.signature(buffer)) {
        return NextResponse.json({ error: "Image file content does not match its type." }, { status: 400 });
      }
      validatedFiles.push({ buffer, extension: imageType.extension });
    }

    const directory = getUploadDirectory("client-reports");
    await mkdir(directory, { recursive: true });
    const storedNames: string[] = [];
    for (const { buffer, extension } of validatedFiles) {
      const filename = `${randomBytes(24).toString("hex")}.${extension}`;
      await writeFile(path.join(directory, filename), buffer, { flag: "wx" });
      storedNames.push(filename);
    }

    await db.execute({
      sql: "UPDATE client_reports SET image_paths = ?, updated_at = datetime('now') WHERE id = ?",
      args: [JSON.stringify([...existing, ...storedNames]), id],
    });
    return NextResponse.json({ image_paths: [...existing, ...storedNames] });
  } catch (error) {
    console.error("Upload client report images error:", error);
    return NextResponse.json(
      { error: "Failed to upload report images." },
      { status: 500 }
    );
  }
}
