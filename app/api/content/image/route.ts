import type { NextRequest } from "next/server";
import { getEditorField } from "@/lib/cms-fields";
import { cmsImageKey } from "@/lib/cms-keys";
import { getImageContent } from "@/lib/cms-store";

export async function GET(request: NextRequest) {
  const path = request.nextUrl.searchParams.get("path");
  if (!path || getEditorField(cmsImageKey(path))?.kind !== "image") return new Response(null, { status: 404 });
  const image = await getImageContent(cmsImageKey(path)).catch(() => undefined);
  if (!image) return new Response(null, { status: 404 });
  return new Response(new Uint8Array(Buffer.from(image, "base64")), {
    headers: { "Content-Type": "image/webp", "Cache-Control": "no-cache", "X-Content-Type-Options": "nosniff" },
  });
}
