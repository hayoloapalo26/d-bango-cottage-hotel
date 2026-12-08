import { put, del } from "@vercel/blob";
import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { deleteUnusedRoomImage, roomImageKey, uploadRoomImage } from "@/lib/room-media";

export const PUT = async (request: Request) => {
  if ((await auth())?.user?.role !== "admin") return NextResponse.json({ message: "Akses admin diperlukan." }, { status: 403 });
  const form = await request.formData();
  const file = form.get("file");

  if (!(file instanceof File) || file.size === 0) {
    return NextResponse.json({ message: "File is required" }, { status: 400 });
  }
  if (file.size > 4000000) {
    return NextResponse.json(
      { message: "File must be less than 4MB" },
      { status: 400 }
    );
  }
  if (!file.type.startsWith("image/")) {
    return NextResponse.json(
      { message: "File must be an image" },
      { status: 400 }
    );
  }
  if (!process.env.BLOB_READ_WRITE_TOKEN && !process.env.POSTGRES_PRISMA_URL) {
    return NextResponse.json({ message: "Penyimpanan foto belum tersedia." }, { status: 503 });
  }
  try {
    if (!process.env.BLOB_READ_WRITE_TOKEN) return NextResponse.json({ url: await uploadRoomImage(file) });
    return NextResponse.json(await put(file.name, file, { access: "public", multipart: true }));
  } catch {
    return NextResponse.json({ message: "Foto gagal diunggah. Gunakan JPG, PNG, WebP, atau AVIF." }, { status: 400 });
  }
};

export const DELETE = async (request: Request) => {
  if ((await auth())?.user?.role !== "admin") return NextResponse.json({ message: "Akses admin diperlukan." }, { status: 403 });
  const { searchParams } = new URL(request.url);
  const imageUrl = searchParams.get("imageUrl");
  if (!imageUrl) return NextResponse.json({ message: "URL gambar diperlukan." }, { status: 400 });
  if (roomImageKey(imageUrl)) await deleteUnusedRoomImage(imageUrl);
  else if (process.env.BLOB_READ_WRITE_TOKEN && imageUrl.startsWith("https://")) await del(imageUrl);
  return NextResponse.json({ status: 200 });
};
