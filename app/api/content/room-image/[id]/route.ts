import { prisma } from "@/lib/prisma";
import { roomImageKey } from "@/lib/room-media";

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const key = roomImageKey("/api/content/room-image/" + id);
  if (!key || !process.env.POSTGRES_PRISMA_URL) return new Response(null, { status: 404 });
  const image = await prisma.siteContent.findUnique({ where: { key }, select: { value: true } });
  if (!image) return new Response(null, { status: 404 });
  return new Response(new Uint8Array(Buffer.from(image.value, "base64")), {
    headers: { "Content-Type": "image/webp", "Cache-Control": "public, max-age=3600", "X-Content-Type-Options": "nosniff" },
  });
}
