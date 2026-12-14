import { readFile } from "node:fs/promises";
import { extname, join, resolve, sep } from "node:path";

const assetRoot = resolve(process.cwd(), "Assets");
const contentTypes: Record<string, string> = {
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".pdf": "application/pdf",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
};

export async function GET(
  _request: Request,
  context: { params: Promise<{ path: string[] }> },
) {
  const { path } = await context.params;
  const filePath = resolve(assetRoot, ...path);

  if (!filePath.startsWith(`${assetRoot}${sep}`)) {
    return new Response("Not found", { status: 404 });
  }

  try {
    const file = await readFile(join(assetRoot, ...path));
    return new Response(file, {
      headers: {
        "Content-Type": contentTypes[extname(filePath).toLowerCase()] ?? "application/octet-stream",
        "Cache-Control": "public, max-age=86400",
      },
    });
  } catch {
    return new Response("Not found", { status: 404 });
  }
}
