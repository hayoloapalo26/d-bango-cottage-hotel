"use server";
import { RoomSchema, ReserveSchema } from "@/lib/zod";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import { del } from "@vercel/blob";
import { deleteUnusedRoomImage, roomImageKey } from "@/lib/room-media";
import { revalidatePath } from "next/cache";
import { auth } from "@/auth";
import { malangDateKey, parseMalangDate } from "@/lib/stay-dates";
import { isOnlineBookingConfigured } from "@/lib/booking-config";

// save room
export const saveRoom = async (
  image: string,
  prevState: unknown,
  formData: FormData
) => {
  if ((await auth())?.user?.role !== "admin") return { message: "Akses admin diperlukan." };
  if (!image) return { message: "Image is required." };

  const rawData = {
    name: formData.get("name"),
    category: formData.get("category") ?? "",
    description: formData.get("description"),
    capacity: formData.get("capacity"),
    price: formData.get("price"),
    amenities: formData.getAll("amenities"),
  };

  const validatedFields = RoomSchema.safeParse(rawData);
  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors,
    };
  }

  const { name, category, description, price, capacity, amenities } =
    validatedFields.data;

  try {
    await prisma.room.create({
      data: {
        name,
        category: category || null,
        description,
        image,
        price,
        capacity,
        RoomAmenities: {
          createMany: {
            data: amenities.map((item) => ({
              amenitiesId: item,
            })),
          },
        },
      },
    });
  } catch (error) {
    console.log(error);
    return { message: "Kamar tidak dapat disimpan. Silakan coba lagi." };
  }
  revalidatePath("/room");
  redirect("/admin/room");
};

// Update room
export const updateRoom = async (
  image: string,
  roomId: string,
  prevState: unknown,
  formData: FormData
) => {
  if ((await auth())?.user?.role !== "admin") return { message: "Akses admin diperlukan." };
  if (!image) return { message: "Image is required." };

  const rawData = {
    name: formData.get("name"),
    category: formData.get("category") ?? "",
    description: formData.get("description"),
    capacity: formData.get("capacity"),
    price: formData.get("price"),
    amenities: formData.getAll("amenities"),
  };

  const validatedFields = RoomSchema.safeParse(rawData);
  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors,
    };
  }

  const { name, category, description, price, capacity, amenities } =
    validatedFields.data;

  try {
    await prisma.$transaction([
      prisma.room.update({
        where: { id: roomId },
        data: {
          name,
          category: category || null,
          description,
          image,
          price,
          capacity,
          RoomAmenities: {
            deleteMany: {},
          },
        },
      }),
      // Insert new room amenities
      prisma.roomAmenities.createMany({
        data: amenities.map((item) => ({
          roomId,
          amenitiesId: item,
        })),
      }),
    ]);
  } catch (error) {
    console.log(error);
    return { message: "Perubahan kamar tidak dapat disimpan. Silakan coba lagi." };
  }
  revalidatePath("/admin/room");
  revalidatePath("/room");
  redirect("/admin/room");
};

// Delete Room
export const deleteRoom = async (id: string, image: string) => {
  if ((await auth())?.user?.role !== "admin") return;
  try {
    const deleted = await prisma.room.delete({
      where: { id },
      select: { image: true },
    });
    if (roomImageKey(deleted.image)) await deleteUnusedRoomImage(deleted.image);
    else if (process.env.BLOB_READ_WRITE_TOKEN && deleted.image.startsWith("https://") && deleted.image === image) await del(deleted.image);
  } catch (error) {
    console.log(error);
  }
  revalidatePath("/admin/room");
  revalidatePath("/room");
};

export const createReserve = async (
  roomId: string,
  prevState: unknown,
  formData: FormData
) => {
  const session = await auth();
  const userId = session?.user?.id;
  if (!userId) redirect(`/signin?redirect_url=${encodeURIComponent(`room/${roomId}`)}`);
  if (!isOnlineBookingConfigured()) return { message: "Reservasi online belum tersedia." };
  const validatedFields = ReserveSchema.safeParse({
    name: formData.get("name"),
    phone: formData.get("phone"),
  });
  if (!validatedFields.success) return { error: validatedFields.error.flatten().fieldErrors };

  const startDate = parseMalangDate(formData.get("arrival"));
  const endDate = parseMalangDate(formData.get("departure"));
  if (!startDate || !endDate || malangDateKey(startDate) < malangDateKey() || endDate <= startDate) {
    return { message: "Pilih tanggal mulai hari ini dengan minimal satu malam menginap." };
  }

  const { name, phone } = validatedFields.data;
  const arrivalDay = malangDateKey(startDate);
  const departureDay = malangDateKey(endDate);
  const nights = (endDate.getTime() - startDate.getTime()) / 86_400_000;

  let reservationId: string | null;
  try {
    reservationId = await prisma.$transaction(async (tx) => {
      const room = await tx.room.findUnique({ where: { id: roomId }, select: { price: true } });
      if (!room || room.price <= 0) return null;
      const existing = await tx.reservation.findMany({
        where: {
          roomId,
          starDate: { lt: endDate },
          endDate: { gt: startDate },
          Payment: { status: { not: "failure" } },
        },
        select: { starDate: true, endDate: true },
      });
      if (existing.some((reservation) =>
        malangDateKey(reservation.starDate) < departureDay && malangDateKey(reservation.endDate) > arrivalDay
      )) return null;

      await tx.user.update({
        data: { name, phone },
        where: { id: userId },
      });
      const reservation = await tx.reservation.create({
        data: {
          starDate: startDate,
          endDate,
          price: room.price,
          roomId,
          userId,
          Payment: { create: { amount: nights * room.price } },
        },
      });
      return reservation.id;
    }, { isolationLevel: "Serializable" });
  } catch (error) {
    console.log(error);
    return { message: "Reservasi belum dapat dibuat. Periksa kembali tanggal dan coba lagi." };
  }
  if (!reservationId) return { message: "Kamar tidak tersedia untuk tanggal yang dipilih." };
  redirect(`/checkout/${reservationId}`);
};
